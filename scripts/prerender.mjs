import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';
import { JSDOM } from 'jsdom';

// Render the real React pages, not a separate crawler-only copy. Netlify serves
// these HTML files first, while the existing SPA handles browser interaction.
const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
});
try {
  const { render, publicRoutes, applyMetadata } = await server.ssrLoadModule('/src/entry-server.tsx');
  const template = await readFile('dist/index.html', 'utf8');
  for (const route of [...publicRoutes, '/404']) {
    const { html, metadata } = render(route);
    if (route === '/404') {
      for (const hidden of ['/menu', '/about', '/events', '/spaces', '/team', '/style-guide', '/christmas-sol']) {
        const result = render(hidden);
        if (!result.metadata.noindex || result.metadata.title !== metadata.title) {
          throw new Error(`Disabled route still renders a public page: ${hidden}`);
        }
      }
    }
    if (publicRoutes.includes(route) && metadata.noindex) throw new Error(`Public route is noindex: ${route}`);
    const dom = new JSDOM(template);
    try {
      const document = dom.window.document;
      document.getElementById('root').innerHTML = html;
      applyMetadata(document, metadata);
      const target = route === '/404' ? 'dist/404.html' : path.join('dist', route === '/' ? '' : route.slice(1), 'index.html');
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, dom.serialize());
    } finally {
      dom.window.close();
    }
  }
  // Generate from the same page definitions to keep discovery in sync.
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    publicRoutes.map(route => `  <url><loc>https://solgroup.co.th${route.replace(/\/$/, '')}/</loc></url>`).join('\n') +
    '\n</urlset>\n';
  await writeFile('dist/sitemap.xml', sitemap);
  console.log(`Prerendered ${publicRoutes.length} public pages and a noindex 404 page.`);
} finally {
  await server.close();
}
