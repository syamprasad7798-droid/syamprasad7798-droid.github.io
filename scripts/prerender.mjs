// After `vite build`, write each page's HTML into its file so the content is there without JavaScript.
import {readFileSync, writeFileSync} from 'node:fs';
import {render} from '../dist-ssr/entry-server.js';

const routes = JSON.parse(readFileSync(new URL('../src/routes.json', import.meta.url)));
const pages = [...Object.entries(routes).map(([path, name]) => [path, name, `dist${path}index.html`]), ['/404/', 'NotFound', 'dist/404.html']];
for (const [path, name, file] of pages) {
  const html = readFileSync(file, 'utf8');
  if (!html.includes('<div id="root"></div>')) throw new Error(`${file}: no empty root to fill`);
  writeFileSync(file, html.replace('<div id="root"></div>', `<div id="root" data-page="${name}">${render(name, path)}</div>`));
}
console.log(`Pre-rendered ${pages.length} pages.`);

// Search engines: a sitemap of every page and a robots.txt that points to it.
const SITE = 'https://teluguglobalbusinessforum.com';
const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(routes).sort((a, b) => a.length - b.length || a.localeCompare(b));
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync('dist/robots.txt', `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
console.log(`Wrote sitemap.xml with ${urls.length} pages and robots.txt.`);
