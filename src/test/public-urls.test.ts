import { describe, expect, it } from 'vitest';
import { restaurantSchema, seoConfig } from '../lib/seoData';
import { resolveMetadata } from '../lib/metadata';

describe('final public URLs', () => {
  it.each([
    ['dinner', 'https://solgroup.co.th/dinner/'],
    ['christmasSol', 'https://solgroup.co.th/christmas-sol/'],
    ['drinks', 'https://solgroup.co.th/drinks/'],
    ['contact', 'https://solgroup.co.th/contact/'],
  ] as const)('%s canonical and WebPage identity use the final URL', (page, url) => {
    expect(seoConfig[page].canonical).toBe(url);
    const metadata = resolveMetadata(seoConfig[page]);
    expect(metadata.canonical).toBe(url);
    expect(metadata.schemas).toContainEqual(expect.objectContaining({ '@type': 'WebPage', url, '@id': `${url}#webpage` }));
  });

  it('restaurant identity uses the final homepage URL', () => {
    expect(restaurantSchema.url).toBe('https://solgroup.co.th/');
  });

  it('structured menu references use the final dinner URL', () => {
    expect(restaurantSchema.menu).toBe('https://solgroup.co.th/dinner/');
    expect(restaurantSchema.hasMenu.url).toBe('https://solgroup.co.th/dinner/');
  });
});