// Arma el sitio en dist/ sin dependencias: solo Node.
import { mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { page, notFound } from './src/template.mjs';
import { site } from './src/content.mjs';

const out = new URL('./dist/', import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(new URL('en/', out), { recursive: true });

const tidy = (h) => h.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
await writeFile(new URL('index.html', out), tidy(page('es')));
await writeFile(new URL('en/index.html', out), tidy(page('en')));
await writeFile(new URL('404.html', out), tidy(notFound()));
await cp(new URL('./src/assets/', import.meta.url), new URL('assets/', out), { recursive: true });
await writeFile(new URL('.nojekyll', out), '');
await writeFile(new URL('robots.txt', out), `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);

const day = new Date().toISOString().slice(0, 10);
const alt = `<xhtml:link rel="alternate" hreflang="es" href="${site.url}"/><xhtml:link rel="alternate" hreflang="en" href="${site.url}en/"/>`;
await writeFile(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url><loc>${site.url}</loc><lastmod>${day}</lastmod>${alt}</url>
<url><loc>${site.url}en/</loc><lastmod>${day}</lastmod>${alt}</url>
</urlset>
`);
console.log('dist/ listo');
