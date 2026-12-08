import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

// Fase G: "OpoLab Pro, próximamente". The app opens free; the screen only
// notes who wants to hear about the paid plan and what price they find fair.
function load(file) {
  const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function('module', 'exports', js)(mod, mod.exports);
  return mod.exports;
}

const pro = load('lib/pro/interest.ts');
const sql = fs.readFileSync('supabase/proposals/20261208_fase_g_interes_pro.sql', 'utf8');

test('Pro: el precio elegido solo vale si es una de las opciones', () => {
  for (const option of pro.PRO_PRICE_OPTIONS) assert.equal(pro.parseProPrice(option.value), option.value);
  for (const bad of ['', null, undefined, 'gratis', '10', 42, 'under_10 '])
    assert.equal(pro.parseProPrice(bad), null, String(bad));
  assert.equal(pro.proPriceLabel('10_15'), 'De 10 a 15 € al mes');
  assert.equal(pro.proPriceLabel(null), 'No lo ha dicho');
});

test('Pro: el SQL admite las mismas opciones de precio que la app', () => {
  const inList = sql.match(/monthly_price in \(([^)]+)\)/)[1];
  const values = [...inList.matchAll(/'([^']+)'/g)].map((match) => match[1]);
  assert.deepEqual(values, pro.PRO_PRICE_OPTIONS.map((option) => option.value));
});

test('Pro: la tabla tiene RLS, nadie anónimo entra y cada uno solo toca lo suyo', () => {
  assert.match(sql, /alter table public\.pro_interest enable row level security/);
  assert.match(sql, /revoke all on public\.pro_interest from public, anon, authenticated/);
  assert.match(sql, /grant insert \(specialty_id, monthly_price\) on public\.pro_interest to authenticated/);
  assert.doesNotMatch(sql, /grant[^;]*update[^;]*pro_interest/);
  assert.match(sql, /create policy pro_interest_insert[^;]+with check \(user_id = \(select auth\.uid\(\)\)\);/);
  assert.match(sql, /create policy pro_interest_delete[^;]+using \(user_id = \(select auth\.uid\(\)\)\);/);
});

test('Pro: la ruta pide entrar y la lista de interesados es solo para admin', () => {
  const proxy = fs.readFileSync('proxy.ts', 'utf8');
  assert.match(proxy, /"\/pro",/);
  assert.match(proxy, /"\/pro\/:path\*",/);
  assert.match(fs.readFileSync('app/admin/interes-pro/page.tsx', 'utf8'), /await requireAdmin\(\)/);
});

test('Pro: portada, correo y pantalla dicen lo mismo: gratis, y Pro sin precio todavía', () => {
  const note = fs.readFileSync('components/landing/pricing-note.tsx', 'utf8');
  const email = fs.readFileSync('lib/email/welcome.ts', 'utf8');
  const teaser = fs.readFileSync('components/pro/pro-teaser.tsx', 'utf8');
  for (const [name, text] of [['portada', note], ['correo', email], ['pantalla', teaser]]) {
    assert.match(text, /gratis/, name);
    assert.match(text, /OpoLab Pro/, name);
    assert.match(text, /[Tt]odavía no (está ni\s+)?tiene precio/, name);
    // No figure until Dani decides the price.
    assert.doesNotMatch(text.replace(/al mes/g, ''), /\d+[.,]\d{2}\s*€/, name);
  }
  for (const file of ['components/landing/teaser.tsx', 'app/page.tsx'])
    assert.match(fs.readFileSync(file, 'utf8'), /<PricingNote tense=/, file);
});
