import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CONTENT, LINKS } from '../src/data/content.js';
import { PUBLICATIONS } from '../src/data/papers.js';

const ROOT = path.resolve(import.meta.dirname, '..');

test('bilingual content parity between EN and ES', () => {
  assert.deepEqual(Object.keys(CONTENT.en), Object.keys(CONTENT.es));
  assert.equal(CONTENT.en.achievements.items.length, 3);
  assert.equal(CONTENT.es.achievements.items.length, 3);
  assert.equal(CONTENT.en.overview.cards.length, 3);
  assert.equal(CONTENT.es.overview.cards.length, 3);
  for (const locale of ['en', 'es']) {
    const card = CONTENT[locale].overview.cards.find((item) => item.id === 'pulse');
    assert.equal(card.jumpHref, '#pulse');
    assert.equal(card.repoHref, LINKS.pulse);
    assert.ok(CONTENT[locale].pulse.evidence);
  }
  assert.equal(CONTENT.en.codeguardian.stages.length, 4);
  assert.equal(CONTENT.es.codeguardian.stages.length, 4);
  assert.equal(CONTENT.en.capabilities.tiers.length, 4);
  assert.equal(CONTENT.es.capabilities.tiers.length, 4);
  assert.ok(PUBLICATIONS.length >= 3);
  for (const pub of PUBLICATIONS) {
    assert.ok(pub.en.title && pub.es.title, `Missing localized title for ${pub.id}`);
    assert.ok(
      fs.existsSync(path.join(ROOT, 'public', pub.pdfHref.replace(/^\//, ''))),
      `Missing PDF for ${pub.id}: ${pub.pdfHref}`
    );
    assert.ok(
      fs.existsSync(path.join(ROOT, 'public', pub.webHref.replace(/^\//, ''))),
      `Missing HTML for ${pub.id}: ${pub.webHref}`
    );
    assert.ok(
      fs.existsSync(path.join(ROOT, 'public', pub.thumbSrc.replace(/^\//, ''))),
      `Missing thumbnail for ${pub.id}: ${pub.thumbSrc}`
    );
  }
});

test('hero stays independent and restrained (max 3 focus areas, no employer/awards/metrics)', () => {
  for (const lang of ['en', 'es']) {
    assert.ok(CONTENT[lang].hero.focusAreas.length <= 3, `Too many focus areas in ${lang}`);
    const heroBlob = JSON.stringify(CONTENT[lang].hero);
    assert.doesNotMatch(heroBlob, /Indra|ATM|Oviedo|UAX|9[.,]82|4[.,]132|Cátedra|we can trust/i);
  }
});

test('dark mode is default in index.html', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.match(html, /<html[^>]+class="dark"/);
});

test('all referenced local public assets exist', () => {
  const required = [
    'public/CV.pdf',
    'public/icon.svg',
    'public/robots.txt',
    'public/sitemap.xml',
    'public/.well-known/security.txt',
    'public/fonts/Satoshi-Variable.woff2',
    'public/images/portrait.jpg',
    'public/images/codeguardian-architecture.png',
    'public/notes/why-compilation-is-insufficient.html',
  ];
  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing asset: ${rel}`);
  }
});

test('vercel.json enforces strict CSP and transport security headers', () => {
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const headers = Object.fromEntries(config.headers[0].headers.map((h) => [h.key, h.value]));
  assert.match(headers['Content-Security-Policy'], /default-src 'self'/);
  assert.doesNotMatch(headers['Content-Security-Policy'], /unsafe-eval/);
  assert.match(headers['Content-Security-Policy'], /frame-ancestors 'none'/);
  assert.equal(headers['X-Frame-Options'], 'DENY');
  assert.equal(headers['X-Content-Type-Options'], 'nosniff');
  assert.ok(headers['Strict-Transport-Security'].includes('max-age='));
});

test('official links are valid HTTPS or local paths', () => {
  for (const [key, url] of Object.entries(LINKS)) {
    if (key === 'emailRaw') continue;
    assert.ok(
      url.startsWith('https://') || url.startsWith('mailto:') || url.startsWith('/'),
      `Invalid link for ${key}: ${url}`
    );
  }
});
