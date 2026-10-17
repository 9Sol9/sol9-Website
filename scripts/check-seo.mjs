import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const origin = 'https://solgroup.co.th';
const sitemap = new JSDOM(await readFile('dist/sitemap.xml', 'utf8'), { contentType: 'text/xml' });
const urls = [...sitemap.window.document.querySelectorAll('loc')].map(node => node.textContent);
for (const route of ['/dinner/', '/drinks/', '/contact/']) assert(urls.includes(origin + route), `${route} missing from sitemap`);
assert.deepEqual([...urls].sort(), ['/', '/dinner/', '/drinks/', '/contact/'].map(route => origin + route).sort());
const disabled = ['/menu', '/about', '/events', '/spaces', '/team', '/style-guide'];
const titles = new Set();
const descriptions = new Set();
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const html = await readFile(`dist${pathname === '/' ? '' : pathname.replace(/\/$/, '')}/index.html`, 'utf8');
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  assert(doc.querySelector('#root').textContent.trim().length > 200, `${url}: missing rendered content`);
  assert(doc.querySelector('h1')?.textContent.trim(), `${url}: missing primary heading`);
  assert.equal(doc.querySelectorAll('title').length, 1);
  assert.equal(doc.querySelectorAll('meta[name="description"]').length, 1);
  assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
  assert.equal(doc.querySelector('link[rel="canonical"]').href, url);
  assert(!doc.querySelector('meta[name="robots"]').content.includes('noindex'));
  assert.equal(doc.querySelector('meta[property="og:url"]').content, url);
  assert.match(doc.querySelector('meta[property="og:image"]').content, /^https:\/\//);
  assert(!titles.has(doc.title), `${url}: duplicated title`);
  titles.add(doc.title);
  const description = doc.querySelector('meta[name="description"]').content;
  assert(!descriptions.has(description), `${url}: duplicated description`);
  descriptions.add(description);
  const schemas = [...doc.querySelectorAll('script[type="application/ld+json"]')].map(node => JSON.parse(node.textContent));
  const restaurants = schemas.filter(schema => schema['@type'] === 'Restaurant');
  assert.equal(restaurants.length, 1);
  assert.equal(restaurants[0].openingHoursSpecification[0].opens, '16:30');
  assert.equal(restaurants[0].openingHoursSpecification[1].opens, '13:30');
  for (const route of ['/dinner/', '/drinks/', '/contact/']) {
    assert(doc.querySelector(`a[href="${route}"]`), `${url}: missing crawlable link to ${route}`);
  }
  assert.equal(doc.querySelectorAll('link[hreflang]').length, 0, 'Do not advertise nonexistent translations');
  for (const link of doc.querySelectorAll('a[href]')) {
    const target = new URL(link.getAttribute('href'), url);
    assert(!(target.origin === origin && ['/dinner', '/drinks', '/contact'].includes(target.pathname)), `Link requires slash redirect: ${target.href}`);
    assert(!(target.origin === origin && disabled.includes(target.pathname.replace(/\/$/, ''))), `Link to disabled page: ${target.href}`);
  }
  dom.window.close();
}
sitemap.window.close();
const internal = new JSDOM(await readFile('dist/404.html', 'utf8'));
assert(internal.window.document.querySelector('meta[name="robots"]').content.includes('noindex'));
internal.window.close();
const robots = await readFile('dist/robots.txt', 'utf8');
assert(!/^Disallow:\s*\/(?:$|dinner|drinks|contact|menu|about|events|spaces|team)/m.test(robots), 'Public content is blocked');
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
const llms = await readFile('dist/llms.txt', 'utf8');
for (const route of ['/dinner/', '/drinks/', '/contact/']) assert(llms.includes(origin + route));
console.log(`SEO checks passed for ${urls.length} public pages, discovery files and disabled pages.`);

const redirects = await readFile('dist/_redirects', 'utf8');
for (const route of disabled) {
  await assert.rejects(access(`dist${route}/index.html`), `${route} must not be prerendered`);
  assert(redirects.includes(`${route}    /404.html    404`));
  assert(redirects.includes(`${route}/*    /404.html    404`));
  assert(!llms.includes(`${origin}${route})`));
}
