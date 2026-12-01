import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// Runs the real TS modules and follows "@/..." imports.
const cache = new Map();
function load(file) {
  const full = path.resolve(file);
  if (cache.has(full)) return cache.get(full);
  const js = ts.transpileModule(fs.readFileSync(full, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  cache.set(full, exports);
  vm.runInNewContext(js, { exports, Map, Object, Array, require(name) {
    if (!name.startsWith('@/')) throw new Error(`Unexpected dependency: ${name}`);
    return load(`${name.slice(2)}.ts`);
  }});
  return exports;
}

const { SPECIALTY_CATALOG, SPECIALTY_GROUPS } = load('lib/specialties/catalog.ts');
const { groupSpecialties, specialtyAvailableIn, catalogSpecialtyGroups } = load('lib/specialties/groups.ts');

const plain = (value) => JSON.parse(JSON.stringify(value));

const all = Object.entries(SPECIALTY_CATALOG).map(([slug, entry], index) => ({
  id: `id${index}`, slug, name: entry.name,
}));

test('el catálogo tiene las 69 especialidades y los 4.755 temas del Excel', () => {
  const entries = Object.values(SPECIALTY_CATALOG);
  assert.equal(entries.length, 69);
  assert.equal(entries.reduce((sum, entry) => sum + entry.topics, 0), 4755);
  const groupIds = new Set(SPECIALTY_GROUPS.map((group) => group.id));
  for (const entry of entries) assert.ok(groupIds.has(entry.group), entry.name);
});

test('las lenguas propias solo salen con su comunidad', () => {
  assert.equal(specialtyAvailableIn('lengua-gallega-y-literatura', 'galicia'), true);
  assert.equal(specialtyAvailableIn('lengua-gallega-y-literatura', 'castilla-la-mancha'), false);
  assert.equal(specialtyAvailableIn('lengua-gallega-y-literatura', null), false);
  assert.equal(specialtyAvailableIn('biologia-y-geologia', null), true);
  assert.equal(specialtyAvailableIn('slug-que-no-esta', 'galicia'), true);

  const names = (community) =>
    groupSpecialties(all, community).flatMap((group) => group.options.map((o) => o.slug));

  const clm = names('castilla-la-mancha');
  assert.equal(clm.length, 63);
  assert.ok(!clm.includes('llengua-catalana-i-literatura'));

  const navarra = names('navarra');
  assert.equal(navarra.length, 64);
  assert.ok(navarra.includes('lengua-y-literatura-vasca-navarra'));
  assert.ok(!navarra.includes('lengua-y-literatura-vasca-pais-vasco'));
});

test('los grupos salen en orden y, dentro, por orden alfabético', () => {
  const groups = groupSpecialties(all, 'castilla-la-mancha');
  assert.equal(groups[0].label, 'Asignaturas de ESO y Bachillerato');
  assert.deepEqual(
    plain(groups[0].options.map((o) => o.name)),
    ['Biología y Geología', 'Economía', 'Filosofía', 'Física y Química', 'Geografía e Historia',
      'Griego', 'Latín', 'Lengua Castellana y Literatura', 'Matemáticas', 'Tecnología'],
  );
  assert.ok(!groups.some((group) => group.id === 'lenguas-comunidad'));
  assert.ok(groups.find((g) => g.id === 'fp-sanidad').options.length === 4);
});

test('lo que no está en el catálogo va a "Otras especialidades"', () => {
  const groups = groupSpecialties([...all, { id: 'x', slug: 'nueva', name: 'Nueva' }], 'galicia');
  assert.equal(groups.at(-1).label, 'Otras especialidades');
  assert.deepEqual(plain(groups.at(-1).options.map((o) => o.name)), ['Nueva']);
});

test('la lista de espera enseña las 69, con la comunidad en las lenguas propias', () => {
  const options = catalogSpecialtyGroups().flatMap((group) => group.options);
  assert.equal(options.length, 69);
  assert.ok(options.includes('Lengua y Literatura Vasca (Navarra)'));
  assert.ok(options.includes('Lengua y Literatura Vasca (País Vasco)'));
  assert.ok(options.every((name) => name.length <= 80));
});
