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

// The answers are quoted by Google and by AI assistants: every figure in
// them has to be what the app itself computes or holds.
function loadWithDeps(file, deps) {
  const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', js)(mod, mod.exports, (name) => deps[name]);
  return mod.exports;
}

const faq = load('lib/faq.ts');
const draw = load('lib/exam/draw.ts');

test('SEO: las cifras del sorteo en las preguntas frecuentes son las que da la cuenta de la app', () => {
  const answer = faq.faqItems(false).find((item) => item.question.includes('sorteo')).answer;
  const percent = (chosen) => Math.round(draw.chanceOfOwnTopic(75, chosen, 4) * 100);
  assert.equal(percent(20), 72);
  assert.equal(percent(30), 88);
  assert.match(answer, /20 temas tienes un 72 %/);
  assert.match(answer, /30 temas, un 88 %/);
  assert.ok(draw.chanceOfOwnTopic(75, 33, 4) > 0.9 && draw.chanceOfOwnTopic(75, 32, 4) < 0.9);
  assert.match(answer, /a partir de 33 temas pasas del 90 %/);
});

test('SEO: las preguntas no llevan precios y solo hablan de enero mientras dura el "próximamente"', () => {
  for (const open of [true, false]) {
    const text = faq.faqItems(open).map((item) => item.question + ' ' + item.answer).join(' ');
    assert.doesNotMatch(text, /\d\s*€/);
    assert.equal(/enero de 2027/.test(text), !open);
    assert.match(text, /69 especialidades y 4\.755 temas/);
  }
  assert.match(faq.faqItems(true).map((item) => item.answer).join(' '), /El planificador es gratis/);
  assert.match(faq.faqItems(false).map((item) => item.answer).join(' '), /El planificador será gratis/);
});

test('SEO: los datos para buscadores llevan las mismas preguntas que la página y oferta a 0 €', () => {
  const site2 = load('lib/site.ts');
  const data = loadWithDeps('lib/structured-data.ts', { '@/lib/faq': faq, '@/lib/site': site2 }).homeStructuredData(false);
  const byType = Object.fromEntries(data['@graph'].map((node) => [node['@type'], node]));
  assert.deepEqual(byType.FAQPage.mainEntity.map((q) => q.name), faq.faqItems(false).map((item) => item.question));
  assert.equal(byType.WebApplication.offers.price, '0');
  assert.match(byType.WebApplication.offers.availability, /PreOrder/);
  assert.equal(byType.Organization.url, 'https://opolab.net');
  assert.ok(fs.existsSync('public/logo-opolab.png'));
  assert.ok(fs.existsSync('app/llms.txt/route.ts'));
});

// Public syllabus pages: /temario and /temario/<especialidad>.
const catalog = load('lib/specialties/catalog.ts');
const syllabusData = JSON.parse(fs.readFileSync('lib/specialties/temarios-data.json', 'utf8'));

test('Temarios públicos: los 69 con todos sus temas, los mismos que cuenta el catálogo', () => {
  const slugs = Object.keys(catalog.SPECIALTY_CATALOG);
  assert.equal(slugs.length, 69);
  assert.deepEqual(Object.keys(syllabusData).sort(), [...slugs].sort());
  let total = 0;
  for (const slug of slugs) {
    const topics = syllabusData[slug].topics;
    assert.equal(topics.length, catalog.SPECIALTY_CATALOG[slug].topics, slug);
    assert.ok(topics.every((title) => typeof title === 'string' && title.trim().length > 3), slug);
    total += topics.length;
  }
  assert.equal(total, 4755);
});

test('Temarios públicos: Biología es la versión revisada, no la del Excel con erratas', () => {
  const text = syllabusData['biologia-y-geologia'].topics.join(' ');
  assert.doesNotMatch(text, /Gemorfolog|platelmitos|los sistema morfoclim/);
  assert.match(text, /Geomorfolog/);
});

test('Temarios públicos: están en el sitemap, fuera de lo cerrado, y no chocan con la pantalla privada Temarios', () => {
  assert.ok(site.publicPages.includes('/temario'));
  assert.ok(!site.crawlerOffLimits.includes('/temario'));
  assert.ok(site.crawlerOffLimits.includes('/temarios'));
  assert.match(fs.readFileSync('app/sitemap.ts', 'utf8'), /\/temario\/\$\{slug\}/);
  const page = fs.readFileSync('app/temario/[slug]/page.tsx', 'utf8');
  assert.match(page, /generateStaticParams/);
  assert.match(page, /puede tener alguna errata/);
  assert.doesNotMatch(page, /\d\s*€/);
});

test('Calculadora pública: está en el sitemap, no choca con el Sorteo privado y usa la cuenta de la app', () => {
  assert.ok(site.publicPages.includes('/calculadora-de-bolas'));
  assert.ok(site.crawlerOffLimits.includes('/sorteo'));
  const page = fs.readFileSync('app/calculadora-de-bolas/page.tsx', 'utf8');
  assert.match(page, /chanceOfOwnTopic/);
  assert.doesNotMatch(page, /href="\/(ajustes|temas|sorteo)"/);
  const wrapper = fs.readFileSync('components/draw/public-draw.tsx', 'utf8');
  assert.match(wrapper, /ballsSource="public"/);
  const limits = load('lib/exam/public-draw.ts');
  assert.equal(limits.parsePublicTopics('49'), 49);
  assert.equal(limits.parsePublicTopics(['71', '3']), 71);
  for (const bad of [undefined, '', 'abc', '9', '101', '49.5']) assert.equal(limits.parsePublicTopics(bad), 75, String(bad));
  // The page runs on the server: it must not read numbers out of a client file.
  assert.doesNotMatch(page, /import \{[^}]*[A-Z_]{4,}[^}]*\} from "@\/components\/draw\/public-draw"/);
  // 75 temas y 4 bolas: las cifras que la página enseña son las de siempre.
  assert.equal(Math.round(draw.chanceOfOwnTopic(75, 25, 4) * 100), 81);
  assert.equal(draw.topicsForChance(75, 4, 0.9), 33);
});
