import fs from 'node:fs';
import path from 'node:path';
import { PUBLICATIONS } from '../src/data/papers.js';

const SITE = 'https://medinafdzz.is-a.dev';
const ROOT = path.resolve(import.meta.dirname, '..');
const TODAY = new Date().toISOString().slice(0, 10);

// Home pages are published in English (/) and Spanish (/es/) and reference each other via hreflang.
const HOME_ALTERNATES = [
  { hreflang: 'en', href: `${SITE}/` },
  { hreflang: 'es', href: `${SITE}/es/` },
  { hreflang: 'x-default', href: `${SITE}/` },
];

const entries = [
  { loc: `${SITE}/`, changefreq: 'weekly', priority: '1.0', alternates: HOME_ALTERNATES },
  { loc: `${SITE}/es/`, changefreq: 'weekly', priority: '1.0', alternates: HOME_ALTERNATES },
  ...PUBLICATIONS.flatMap((pub) => [
    { loc: `${SITE}${pub.webHref}`, priority: '0.9' },
    { loc: `${SITE}${pub.pdfHref}`, priority: '0.8' },
  ]),
  { loc: `${SITE}/CV.pdf`, priority: '0.7' },
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entries.map((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${entry.loc}</loc>`,
      `    <lastmod>${TODAY}</lastmod>`,
    ];
    if (entry.changefreq) lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    lines.push(`    <priority>${entry.priority}</priority>`);
    for (const alt of entry.alternates ?? []) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`);
    }
    lines.push('  </url>');
    return lines.join('\n');
  }),
  '</urlset>',
  '',
].join('\n');

const outPath = path.join(ROOT, 'public', 'sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated ${outPath} (${entries.length} URLs, lastmod=${TODAY})`);
