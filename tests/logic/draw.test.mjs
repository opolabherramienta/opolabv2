import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function load(file) {
  const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(js, { exports, Math, Number, Array });
  return exports;
}

const {
  chanceOfOwnTopic,
  topicsForChance,
  formatChance,
  drawBalls,
  parseExamBalls,
  resolveExamBalls,
} = load('lib/exam/draw.ts');

// 1 - C(T-E, N) / C(T, N), worked out with whole numbers.
function exact(total, chosen, drawn) {
  const c = (n, k) => {
    if (k < 0 || k > n) return 0n;
    let r = 1n;
    for (let i = 0n; i < BigInt(k); i += 1n) r = (r * (BigInt(n) - i)) / (i + 1n);
    return r;
  };
  return 1 - Number(c(total - chosen, drawn)) / Number(c(total, drawn));
}

test('los ejemplos apuntados en ESTADO', () => {
  // Biología: 75 temas, 4 bolas.
  assert.equal(formatChance(chanceOfOwnTopic(75, 30, 4)), '88 %');
  assert.equal(formatChance(chanceOfOwnTopic(75, 20, 4)), '72 %');
  // Servicios a la Comunidad: 49 temas, 4 bolas.
  assert.equal(formatChance(chanceOfOwnTopic(49, 20, 4)), '89 %');
  assert.equal(formatChance(chanceOfOwnTopic(49, 30, 4)), '98 %');
});

test('la cuenta coincide con la de combinaciones', () => {
  for (const total of [25, 49, 75, 90]) {
    for (const drawn of [1, 2, 4, 6]) {
      for (const chosen of [0, 1, 10, Math.floor(total / 2), total - 3, total]) {
        assert.ok(
          Math.abs(chanceOfOwnTopic(total, chosen, drawn) - exact(total, chosen, drawn)) < 1e-12,
          `${total} temas, ${chosen} elegidos, ${drawn} bolas`,
        );
      }
    }
  }
});

test('casos límite', () => {
  assert.equal(chanceOfOwnTopic(75, 0, 4), 0);
  assert.equal(chanceOfOwnTopic(75, 75, 4), 1);
  assert.equal(chanceOfOwnTopic(75, 72, 4), 1); // solo 3 sin elegir: siempre sale uno
  assert.equal(chanceOfOwnTopic(0, 0, 4), 0);
  assert.equal(chanceOfOwnTopic(75, 10, 0), 0);
  assert.equal(formatChance(0.999), 'más del 99 %');
  assert.equal(formatChance(0.001), 'menos del 1 %');
});

test('temas que hacen falta para cada porcentaje', () => {
  const needed = topicsForChance(75, 4, 0.9);
  assert.ok(chanceOfOwnTopic(75, needed, 4) >= 0.9);
  assert.ok(chanceOfOwnTopic(75, needed - 1, 4) < 0.9);
});

test('el sorteo saca bolas distintas y de las que hay', () => {
  const items = Array.from({ length: 75 }, (_, i) => i + 1);
  for (let round = 0; round < 200; round += 1) {
    const out = drawBalls(items, 4);
    assert.equal(out.length, 4);
    assert.equal(new Set(out).size, 4);
    for (const ball of out) assert.ok(items.includes(ball));
  }
  assert.equal(drawBalls(items.slice(0, 2), 4).length, 2);
  assert.equal(items.length, 75, 'no toca la lista original');
});

test('número de bolas: el propio, luego el de la comunidad, luego 4', () => {
  assert.equal(resolveExamBalls(null, null), 4);
  assert.equal(resolveExamBalls(null, 5), 5);
  assert.equal(resolveExamBalls(3, 5), 3);
  assert.equal(resolveExamBalls('', 2), 2);
  assert.equal(parseExamBalls('3'), 3);
  assert.equal(parseExamBalls('0'), null);
  assert.equal(parseExamBalls('11'), null);
  assert.equal(parseExamBalls('2.5'), null);
  assert.equal(parseExamBalls('cuatro'), null);
});
