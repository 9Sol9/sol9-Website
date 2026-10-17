import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import html from '../../index.html?raw';
const origins = [
  'http://localhost:8080', 'http://127.0.0.1:8080',
  'https://sol9.netlify.app', 'https://deploy-preview-12--sol9.netlify.app',
  'https://id-preview--example.lovable.app', 'https://example.lovableproject.com',
  'https://solgroup.co.th.example.com', 'https://www.solgroup.co.th',
  'http://solgroup.co.th', 'https://solgroup.co.th:444',
];

function executeLoader(origin: string) {
  const dom = new JSDOM(html, { url: origin, runScripts: 'outside-only' });
  for (const script of dom.window.document.querySelectorAll('script:not([src])')) {
    if (!script.type || script.type === 'text/javascript') dom.window.eval(script.textContent || '');
  }
  return dom;
}

describe('production-only analytics loader', () => {
  it.each(origins)('does not load or initialise GA on %s', origin => {
    const dom = executeLoader(origin);
    expect(dom.window.document.querySelector('script[src*="googletagmanager"]')).toBeNull();
    expect(dom.window.gtag).toBeUndefined();
    expect(dom.window.dataLayer).toBeUndefined();
    dom.window.close();
  });
  it('loads exactly one tag and initialises once on the verified production origin', () => {
    const dom = executeLoader('https://solgroup.co.th/dinner/');
    expect(dom.window.document.querySelectorAll('script[src*="googletagmanager"]')).toHaveLength(1);
    expect(Array.from(dom.window.dataLayer[1])).toEqual(['config', 'G-PZ082CKN70']);
    expect(dom.window.dataLayer).toHaveLength(2);
    dom.window.close();
  });
});
