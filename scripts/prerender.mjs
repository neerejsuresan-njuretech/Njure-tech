// Runs after the build. Writes each page to its own file, plus sitemap.xml. GitHub Pages then answers every address with a real page.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { page, paths } from '../node_modules/.pages/pages.js';
const site = 'https://tech.njuregroup.in', template = readFileSync('dist/index.html', 'utf8'), today = new Date().toISOString().slice(0, 10);
const put = (file, text) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text); };
for (const path of paths) {
  const html = page(template, path);
  if (html.length < template.length + 3000) throw new Error('This page came out empty: ' + path);
  if (path === '/') put('dist/index.html', html); else { put(`dist${path}.html`, html); put(`dist${path}/index.html`, html); }
}
put('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(paths.length + ' pages written');
