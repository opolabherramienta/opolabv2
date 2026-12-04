import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// Fase E: premio diario, medallas, simulacro y planning en PDF. Runs the real
// TS modules (pure logic, no network) and follows relative imports.
const cache = new Map();
function load(file) {
  const full = path.resolve(file);
  if (cache.has(full)) return cache.get(full);
  const js = ts.transpileModule(fs.readFileSync(full, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  cache.set(full, exports);
  vm.runInNewContext(js, { exports, Date, Math, Number, Map, Set, Intl, JSON, Array, require(name) {
    if (!name.startsWith('.')) throw new Error(`Unexpected dependency: ${name}`);
    return load(path.join(path.dirname(full), `${name}.ts`));
  }});
  return exports;
}

const { summarizeCheckIns, CHECKIN_XP } = load('lib/study/checkins.ts');
const { getMedals } = load('lib/study/medals.ts');
const sim = load('lib/study/simulacro.ts');
const { getPrintRange } = load('lib/study/print-range.ts');
const { summarizeGame } = load('lib/study/gamification.ts');
const { addDays } = load('lib/study/sessions.ts');

function run(from, count) {
  return Array.from({ length: count }, (_, index) => addDays(from, index));
}

test('premio diario: 5 XP por día y racha de días seguidos', () => {
  const summary = summarizeCheckIns(['2026-12-01', '2026-12-02', '2026-12-03'], '2026-12-03');
  assert.equal(summary.streak, 3);
  assert.equal(summary.xpTotal, 3 * CHECKIN_XP);
  assert.equal(summary.checkedInToday, true);
  assert.equal(summary.todayXp, 5);
  assert.equal(summary.daysToFreeDay, 4);
});

test('premio diario: desde 7 días seguidos da 10 XP y un día libre', () => {
  const summary = summarizeCheckIns(run('2026-12-01', 8), '2026-12-08');
  assert.equal(summary.streak, 8);
  assert.equal(summary.todayXp, 10);
  // 6 días a 5 y 2 días (el 7.º y el 8.º) a 10.
  assert.equal(summary.xpTotal, 6 * 5 + 2 * 10);
  assert.equal(summary.freeDays, 1);
});

test('premio diario: un día libre salva la racha y se gasta', () => {
  const days = [...run('2026-12-01', 7), '2026-12-09'];
  const summary = summarizeCheckIns(days, '2026-12-09');
  assert.equal(summary.streak, 8);
  assert.deepEqual([...summary.protectedDays], ['2026-12-08']);
  assert.equal(summary.freeDays, 0);
});

test('premio diario: sin días libres, un hueco rompe la racha', () => {
  const summary = summarizeCheckIns(['2026-12-01', '2026-12-02', '2026-12-04'], '2026-12-04');
  assert.equal(summary.streak, 1);
  assert.equal(summary.bestStreak, 2);
});

test('premio diario: hoy aún sin entrar no rompe; ayer sin entrar sí', () => {
  assert.equal(summarizeCheckIns(['2026-12-01', '2026-12-02'], '2026-12-03').streak, 2);
  assert.equal(summarizeCheckIns(['2026-12-01', '2026-12-02'], '2026-12-04').streak, 0);
  // Con un día libre guardado, faltar ayer no la rompe todavía.
  assert.equal(summarizeCheckIns(run('2026-12-01', 7), '2026-12-09').streak, 7);
});

test('premio diario: como mucho 2 días libres guardados', () => {
  const summary = summarizeCheckIns(run('2026-11-01', 30), '2026-11-30');
  assert.equal(summary.freeDays, 2);
  assert.equal(summary.daysToFreeDay, null);
});

test('la XP del premio se suma al nivel', () => {
  const game = summarizeGame([], '2026-12-04', { total: 200, thisWeek: 20 });
  assert.equal(game.xpTotal, 200);
  assert.equal(game.xpThisWeek, 20);
  assert.equal(game.level.number, 2);
});

test('medallas: se ganan con lo hecho y enseñan cuánto falta', () => {
  const medals = getMedals({
    sessionsDone: 1, topicsSelected: 20, topicsStudied: 20, reviewsDone: 10,
    simulationsDone: 3, practicalsMastered: 0, bestStudyStreak: 8,
    bestCheckInStreak: 2, level: 5,
  });
  const byId = Object.fromEntries(medals.map((medal) => [medal.id, medal]));
  assert.equal(byId['primera-sesion'].earned, true);
  assert.equal(byId['primera-vuelta'].earned, true);
  assert.equal(byId['diez-simulacros'].earned, false);
  assert.equal(byId['diez-simulacros'].current, 3);
  assert.equal(byId['diez-simulacros'].target, 10);
  assert.equal(byId['racha-7'].earned, true);
  assert.equal(byId['nivel-5'].earned, true);
});

test('medallas: sin temas elegidos no hay primera vuelta', () => {
  const medals = getMedals({
    sessionsDone: 0, topicsSelected: 0, topicsStudied: 0, reviewsDone: 0,
    simulationsDone: 0, practicalsMastered: 0, bestStudyStreak: 0,
    bestCheckInStreak: 0, level: 1,
  });
  assert.equal(medals.find((medal) => medal.id === 'primera-vuelta').earned, false);
  assert.equal(medals.filter((medal) => medal.earned).length, 0);
});

test('simulacro: el día completo son teoría, descanso y práctico', () => {
  assert.equal(sim.totalMs('theory'), 2 * 3600000);
  assert.equal(sim.totalMs('full'), 4.5 * 3600000);
  const minute = 60000;
  assert.equal(sim.getPosition('full', 10 * minute).phase.label, 'Teoría');
  const rest = sim.getPosition('full', 125 * minute);
  assert.equal(rest.phase.kind, 'break');
  assert.equal(rest.phaseRemainingMs, 25 * minute);
  assert.equal(sim.getPosition('full', 160 * minute).phase.label, 'Práctico');
  assert.equal(sim.getPosition('full', 270 * minute).done, true);
});

test('simulacro: las pausas no cuentan y la cuenta atrás se lee bien', () => {
  const state = { mode: 'theory', sessionId: null, startedAt: 0, pausedAt: null, pausedMs: 60000 };
  assert.equal(sim.elapsedMs(state, 600000), 540000);
  assert.equal(sim.elapsedMs({ ...state, pausedAt: 300000 }, 900000), 240000);
  assert.equal(sim.formatCountdown(2 * 3600000), '2:00:00');
  assert.equal(sim.formatCountdown(15 * 60000 - 1), '15:00');
  assert.equal(sim.formatCountdown(65000), '1:05');
  assert.equal(sim.parseSimulacroState('{"mode":"otra"}'), null);
  assert.equal(sim.parseSimulacroState('roto'), null);
});

test('simulacro: el apuntado cuenta como simulacro en el calendario', () => {
  const { getSessionKind } = load('lib/study/sessions.ts');
  for (const mode of ['theory', 'practical', 'full']) {
    assert.equal(getSessionKind('study_topic', sim.simulacroSessionTitle(mode)), 'simulation');
  }
});

test('planning en PDF: la semana va de lunes a domingo', () => {
  const range = getPrintRange('semana', '2026-12-10', '2026-12-04');
  assert.equal(range.fromKey, '2026-12-07');
  assert.equal(range.toKey, '2026-12-13');
  assert.equal(range.nextKey, '2026-12-14');
});

test('planning en PDF: mes y trimestre', () => {
  const month = getPrintRange('mes', '2027-02-15', '2026-12-04');
  assert.equal(month.fromKey, '2027-02-01');
  assert.equal(month.toKey, '2027-02-28');
  const quarter = getPrintRange('trimestre', '2026-12-01', '2026-12-04');
  assert.deepEqual([...quarter.months], ['2026-12-01', '2027-01-01', '2027-02-01']);
  assert.equal(quarter.toKey, '2027-02-28');
  assert.equal(quarter.nextKey, '2027-03-01');
  assert.equal(quarter.previousKey, '2026-09-01');
});

test('planning en PDF: lo que no se entiende vale la semana de hoy', () => {
  const range = getPrintRange('otra', 'no-es-fecha', '2026-12-04');
  assert.equal(range.view, 'semana');
  assert.equal(range.fromKey, '2026-11-30');
});
