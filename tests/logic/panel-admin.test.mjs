import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

// Panel de administrador: el contador de visitas no guarda nada personal y
// los números de todos los usuarios solo los ve el administrador.
function load(file) {
  const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function('module', 'exports', js)(mod, mod.exports);
  return mod.exports;
}

const panel = load('lib/admin/panel.ts');
const sql = fs.readFileSync('supabase/proposals/20261208_panel_admin.sql', 'utf8');

test('Visitas: solo se cuenta la página, sin consulta ni identificadores', () => {
  assert.equal(panel.normalizeVisitPath('/'), '/');
  assert.equal(panel.normalizeVisitPath('/Temario/biologia-y-geologia?utm_source=x#temas'), '/temario/biologia-y-geologia');
  assert.equal(panel.normalizeVisitPath('/temas/123'), '/temas/id');
  assert.equal(
    panel.normalizeVisitPath('/practicos/0b9f6c1e-2a3b-4c5d-8e9f-001122334455/'),
    '/practicos/id',
  );
  for (const bad of [null, 42, '', 'temario', 'https://otra.web/', '/a b', '/<script>', `/${'a'.repeat(130)}`])
    assert.equal(panel.normalizeVisitPath(bad), null, String(bad));
});

test('Visitas: la zona de administrador y las de servicio no cuentan', () => {
  for (const path of ['/admin', '/admin/usuarios', '/dev-preview/hoy', '/api/visita', '/auth/callback'])
    assert.equal(panel.normalizeVisitPath(path), null, path);
  assert.equal(panel.normalizeVisitPath('/administracion'), '/administracion');
});

test('Visitas: la procedencia es un dominio o un nombre de campaña, nada más', () => {
  assert.equal(panel.normalizeVisitSource('www.Google.com'), 'google.com');
  assert.equal(panel.normalizeVisitSource(' instagram '), 'instagram');
  for (const bad of [null, 7, '', 'https://google.com/search?q=opolab', 'a b', 'x'.repeat(61)])
    assert.equal(panel.normalizeVisitSource(bad), '', String(bad));
});

test('Visitas: los robots no cuentan', () => {
  for (const agent of [null, '', 'Googlebot/2.1', 'facebookexternalhit/1.1', 'WhatsApp/2.23', 'curl/8.0'])
    assert.equal(panel.isBotUserAgent(agent), true, String(agent));
  assert.equal(
    panel.isBotUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1'),
    false,
  );
});

test('Panel: una serie por días rellena con ceros y acaba hoy', () => {
  const series = panel.dailySeries(new Map([['2026-12-08', 3], ['2026-11-30', 2]]), '2026-12-08', 30);
  assert.equal(series.length, 30);
  assert.deepEqual(series.at(-1), { day: '2026-12-08', count: 3 });
  assert.equal(series[0].day, '2026-11-09');
  assert.equal(series.find((entry) => entry.day === '2026-11-30').count, 2);
  assert.equal(panel.sumLast(series, 7), 3);
  assert.equal(panel.sumLast(series, 30), 5);
});

test('Panel: el día es el de España, no el de Londres', () => {
  assert.equal(panel.dayKey('2026-12-08T23:30:00Z'), '2026-12-09');
  assert.equal(panel.dayKey('2026-07-01T21:59:00Z'), '2026-07-01');
  assert.deepEqual(
    [...panel.countByDay(['2026-12-08T10:00:00Z', '2026-12-08T23:30:00Z', '2026-12-08T11:00:00Z'])],
    [['2026-12-08', 2], ['2026-12-09', 1]],
  );
});

test('Panel: reparto con los más frecuentes primero y los vacíos juntos', () => {
  assert.deepEqual(panel.topValues(['B', 'A', null, 'B', ' ', 'A', 'B'], 2, 'Sin dato'), [
    ['B', 3],
    ['A', 2],
  ]);
});

test('Panel: la tabla de visitas no tiene nada personal y nadie la toca desde la web', () => {
  const table = sql.match(/create table if not exists public\.page_views \(([\s\S]+?)\n\);/)[1];
  assert.doesNotMatch(table, /user|email|ip|agent|session/i);
  assert.match(sql, /alter table public\.page_views enable row level security/);
  assert.match(sql, /revoke all on public\.page_views from public, anon, authenticated/);
  assert.doesNotMatch(sql, /grant[^;]*on public\.page_views to/);
  assert.match(sql, /grant execute on function public\.record_page_view\(text, text\) to anon, authenticated/);
});

test('Panel: los números de todos los usuarios solo los da a un administrador', () => {
  const overview = sql.slice(sql.indexOf('function public.admin_overview'));
  assert.match(overview, /if not opolab_security\.is_admin\(\) then\s+raise exception/);
  assert.ok(overview.indexOf('is_admin()') < overview.indexOf('auth.users'));
  assert.match(sql, /revoke all on function public\.admin_overview\(\) from public, anon, authenticated/);
  assert.match(sql, /grant execute on function public\.admin_overview\(\) to authenticated;/);
  assert.doesNotMatch(sql, /admin_overview\(\) to anon/);
});

test('Panel: la pantalla y su carga piden ser administrador', () => {
  assert.match(fs.readFileSync('app/admin/page.tsx', 'utf8'), /await requireAdmin\(\)/);
  assert.match(fs.readFileSync('app/admin/layout.tsx', 'utf8'), /await requireAdmin\(\)/);
});
