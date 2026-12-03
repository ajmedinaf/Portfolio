import fs from 'node:fs';
import path from 'node:path';
import { PUBLICATIONS } from '../src/data/papers.js';

const SITE = 'https://medinafdzz.is-a.dev';
const ROOT = path.resolve(import.meta.dirname, '..');
const TODAY = new Date().toISOString().slice(0, 10);

const entries = [
  { loc: `${SITE}/`, changefreq: 'weekly', priority: '1.0' },
  ...PUBLICATIONS.flatMap((pub) => [
    { loc: `${SITE}${pub.webHref}`, priority: '0.9' },
    { loc: `${SITE}${pub.pdfHref}`, priority: '0.8' },
  ]),
  { loc: `${SITE}/CV.pdf`, priority: '0.7' },
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${entry.loc}</loc>`,
      `    <lastmod>${TODAY}</lastmod>`,
    ];
    if (entry.changefreq) lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    lines.push(`    <priority>${entry.priority}</priority>`);
    lines.push('  </url>');
    return lines.join('\n');
  }),
  '</urlset>',
  '',
].join('\n');

const outPath = path.join(ROOT, 'public', 'sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated ${outPath} (${entries.length} URLs, lastmod=${TODAY})`);
