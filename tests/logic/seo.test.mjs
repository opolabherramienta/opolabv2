import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

// What Google and link previews see: robots, sitemap and share picture.
function load(file) {
  const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function('module', 'exports', js)(mod, mod.exports);
  return mod.exports;
}

const site = load('lib/site.ts');
const proxy = fs.readFileSync('proxy.ts', 'utf8');

test('SEO: robots cierra todo lo que el proxy protege con el login', () => {
  const list = proxy.match(/const privatePaths = \[([^\]]+)\]/)[1];
  const privatePaths = [...list.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
  assert.ok(privatePaths.length >= 16);
  for (const path of privatePaths) assert.ok(site.crawlerOffLimits.includes(path), path);
  assert.ok(site.crawlerOffLimits.includes('/dev-preview'));
});

test('SEO: lo público no está cerrado y el sitemap solo lista páginas que existen', () => {
  for (const path of site.publicPages) {
    assert.ok(!site.crawlerOffLimits.some((closed) => path === closed || path.startsWith(`${closed}/`)), path);
    const file = path === '/' ? 'app/page.tsx' : `app${path}/page.tsx`;
    assert.ok(fs.existsSync(file), file);
  }
});

test('SEO: robots no cierra por prefijo (un "/pro" suelto taparía "/proximamente")', () => {
  const robots = fs.readFileSync('app/robots.ts', 'utf8');
  assert.match(robots, /\$\{path\}\$/);
  assert.match(robots, /\$\{path\}\//);
  assert.match(robots, /sitemap\.xml/);
});

test('SEO: una sola dirección, sin www, y la imagen para compartir no lleva fechas ni precios', () => {
  assert.equal(site.siteUrl, 'https://opolab.net');
  assert.match(fs.readFileSync('app/layout.tsx', 'utf8'), /metadataBase: new URL\(siteUrl\)/);
  const image = fs.readFileSync('app/opengraph-image.tsx', 'utf8');
  assert.doesNotMatch(image, /202\d|€|enero|gratis/i);
});
