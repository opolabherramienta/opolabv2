import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// Fase F: clasificación con apodos, Temarios (WhatsApp) y Parte B. Runs the
// real TS modules (pure logic, no network) and follows relative imports.
const cache = new Map();
function load(file) {
  const full = path.resolve(file);
  if (cache.has(full)) return cache.get(full);
  const js = ts.transpileModule(fs.readFileSync(full, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  cache.set(full, exports);
  vm.runInNewContext(js, { exports, Date, Math, Number, Map, Set, Intl, JSON, Array, String, encodeURIComponent, require(name) {
    if (!name.startsWith('.')) throw new Error(`Unexpected dependency: ${name}`);
    return load(path.join(path.dirname(full), `${name}.ts`));
  }});
  return exports;
}

const nick = load('lib/leaderboard/nickname.ts');
const partB = load('lib/part-b/units.ts');
const contact = load('lib/contact.ts');
const { XP_BY_KIND } = load('lib/study/gamification.ts');
const { CHECKIN_XP } = load('lib/study/checkins.ts');
const sql = fs.readFileSync('supabase/proposals/20261208_fase_f_clasificacion_temarios_parte_b.sql', 'utf8');

test('apodo: se limpia y se aceptan letras con tilde, números, espacios y guiones', () => {
  assert.equal(nick.cleanNickname('  La   de  las 75 '), 'La de las 75');
  assert.equal(nick.cleanNickname(42), '');
  for (const good of ['Bola 4821', 'Ñandú_7', 'María-José', 'abc', 'Opositora en ruta 20'])
    assert.equal(nick.nicknameProblem(good), null, good);
});

test('apodo: se rechazan los cortos, los largos, los correos y las palabras feas', () => {
  for (const bad of ['ab', 'x'.repeat(21), 'ana@correo.es', ' espacio', '-guion', 'fin.', 'a<b>c', 'El Admin', 'p.u.t.a 7'])
    assert.notEqual(nick.nicknameProblem(bad), null, bad);
});

test('apodo automático: siempre vale, también en los extremos del azar', () => {
  for (const value of [0, 0.5, 0.999999, 1]) {
    const made = nick.autoNickname(() => value);
    assert.equal(nick.nicknameProblem(made), null, made);
    assert.match(made, /^\p{L}+ \d{4}$/u);
  }
  assert.equal(nick.autoNickname(() => 0), 'Bola 1000');
});

test('clasificación: podio, resto y la fila propia', () => {
  const rows = Array.from({ length: 6 }, (_, index) => ({
    pos: index + 1, nickname: `P${index + 1}`, specialty: 'Biología', points: 100 - index,
    active_days: 3, is_me: index === 4, participants: 6,
  }));
  const table = nick.shapeLeaderboard(rows);
  assert.deepEqual(table.podium.map((row) => row.pos), [1, 2, 3]);
  assert.deepEqual(table.rest.map((row) => row.pos), [4, 5, 6]);
  assert.equal(table.me.nickname, 'P5');
  assert.equal(table.meBelow, false);
  assert.equal(table.participants, 6);
});

test('clasificación: quien va por debajo de lo que se enseña ve su fila aparte; quien no sale, sin puesto', () => {
  const below = nick.shapeLeaderboard([
    { pos: 1, nickname: 'A', points: 9, active_days: 1, is_me: false, participants: 80 },
    { pos: 70, nickname: 'Yo', points: 2, active_days: 1, is_me: true, participants: 80 },
  ]);
  assert.equal(below.meBelow, true);
  assert.equal(below.rest.length, 0);
  assert.equal(below.me.pos, 70);

  const hidden = nick.shapeLeaderboard([
    { pos: null, nickname: 'Yo', points: 40, active_days: 2, is_me: true, participants: 0 },
  ]);
  assert.equal(hidden.me.pos, null);
  assert.equal(hidden.podium.length, 0);
  assert.equal(nick.shapeLeaderboard(null).me, null);
});

test('clasificación: el SQL puntúa igual que la experiencia y no enseña datos personales', () => {
  // The same numbers the app uses for XP, written in the database function.
  assert.match(sql, new RegExp(`'practical' then ${XP_BY_KIND.practical}\\b`));
  assert.match(sql, new RegExp(`like 'repaso%' then ${XP_BY_KIND.review}\\b`));
  assert.match(sql, new RegExp(`like 'simulacro%' then ${XP_BY_KIND.simulation}\\b`));
  assert.match(sql, new RegExp(`else ${XP_BY_KIND.study}\\b`));
  assert.match(sql, new RegExp(`least\\(${nick.DAILY_POINTS_CAP}, sum\\(d\\.xp\\)\\)`));
  assert.match(sql, new RegExp(`\\(${nick.CHECKIN_POINTS} \\* count\\(\\*\\)\\)`));
  assert.equal(nick.CHECKIN_POINTS, CHECKIN_XP);

  const returns = sql.slice(sql.indexOf('returns table'), sql.indexOf('language sql'));
  assert.doesNotMatch(returns, /user_id|email|full_name/);
  assert.match(sql, /security definer\s+set search_path = ''/);
  assert.match(sql, /revoke all on function public\.get_weekly_leaderboard\(text, integer, integer\) from public, anon/);
  assert.match(sql, /where sc\.is_visible and sc\.points > 0/);
});

test('fase F: las cuatro tablas nuevas tienen RLS y nadie anónimo entra', () => {
  for (const table of ['leaderboard_profiles', 'topic_store_interest', 'user_part_b', 'user_didactic_units']) {
    assert.match(sql, new RegExp(`alter table public\\.${table} enable row level security`), table);
    assert.match(sql, new RegExp(`revoke all on public\\.${table} from public, anon, authenticated`), table);
  }
  // Nobody can read other people's nicknames straight from the table.
  assert.match(sql, /create policy leaderboard_profiles_read[^;]+using \(user_id = \(select auth\.uid\(\)\)\);/);
});

test('WhatsApp: solo con un número de verdad, y con el mensaje ya escrito', () => {
  assert.equal(contact.whatsappLink(undefined, 'hola'), null);
  assert.equal(contact.whatsappLink('', 'hola'), null);
  assert.equal(contact.whatsappLink('123', 'hola'), null);
  assert.equal(contact.parseWhatsappNumber('+34 600 11 22 33'), '34600112233');
  assert.equal(contact.parseWhatsappNumber('0034600112233'), '34600112233');
  assert.equal(
    contact.whatsappLink('+34 600 11 22 33', contact.storeWhatsappMessage('Biología y Geología')),
    'https://wa.me/34600112233?text=Hola%2C%20uso%20OpoLab%20y%20me%20interesan%20los%20temas%20desarrollados%20de%20Biolog%C3%ADa%20y%20Geolog%C3%ADa.',
  );
});

test('parte B: sin nada guardado salen 12 unidades vacías, 3 bolas y 60 páginas', () => {
  const settings = partB.parsePartBSettings(null);
  assert.equal(settings.unitsTotal, 12);
  assert.equal(settings.unitsDrawn, 3);
  assert.equal(settings.programmingMaxPages, 60);
  assert.equal(settings.programmingPages, null);
  const units = partB.buildUnits([], settings.unitsTotal);
  assert.equal(units.length, 12);
  assert.deepEqual(units.map((unit) => unit.number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.ok(units.every((unit) => unit.status === 'todo' && unit.title === '' && unit.rehearsalCount === 0));
});

test('parte B: lo guardado se coloca en su número y lo raro se corrige', () => {
  const units = partB.buildUnits([
    { unit_number: 3, title: 'La célula', status: 'done', rehearsal_count: 2, last_rehearsed_on: '2026-12-01' },
    { unit_number: 14, title: 'Fuera', status: 'done' },
    { unit_number: 1, title: 'X', status: 'inventado', rehearsal_count: -4 },
  ], 12);
  assert.equal(units[2].title, 'La célula');
  assert.equal(units[2].lastRehearsedOn, '2026-12-01');
  assert.equal(units[0].status, 'todo');
  assert.equal(units[0].rehearsalCount, 0);
  assert.equal(units.some((unit) => unit.title === 'Fuera'), false);
  assert.equal(partB.unitName(units[2]), 'Unidad 3: La célula');
  assert.equal(partB.unitName(units[5]), 'Unidad 6');

  const summary = partB.summarizeUnits(units);
  assert.equal(summary.ready, 1);
  assert.equal(summary.rehearsals, 2);
  assert.equal(summary.neverRehearsed.length, 11);

  const settings = partB.parsePartBSettings({ units_total: 2, units_drawn: 9, programming_pages: '41', delivery_date: '2027-05-10T00:00:00' });
  assert.equal(settings.unitsDrawn, 2);
  assert.equal(settings.programmingPages, 41);
  assert.equal(settings.deliveryDate, '2027-05-10');
});

test('parte B: el reloj del ensayo descuenta las pausas y no baja de cero', () => {
  const state = { target: 3, minutes: 30, startedAt: 0, pausedAt: null, pausedMs: 0 };
  assert.equal(partB.rehearsalRemainingMs(state, 10 * 60000), 20 * 60000);
  assert.equal(partB.rehearsalRemainingMs({ ...state, pausedMs: 5 * 60000 }, 10 * 60000), 25 * 60000);
  assert.equal(partB.rehearsalRemainingMs({ ...state, pausedAt: 4 * 60000 }, 50 * 60000), 26 * 60000);
  assert.equal(partB.rehearsalRemainingMs(state, 90 * 60000), 0);
  assert.equal(partB.rehearsalRemainingMs(state, 30000, 60), 0);

  assert.deepEqual({ ...partB.parseRehearsalState(JSON.stringify(state)) }, state);
  assert.equal(partB.parseRehearsalState(JSON.stringify({ ...state, target: 'defense' })).target, 'defense');
  assert.equal(partB.parseRehearsalState(JSON.stringify({ ...state, target: 99 })), null);
  assert.equal(partB.parseRehearsalState('roto'), null);
  assert.equal(partB.parseRehearsalState(null), null);
});
