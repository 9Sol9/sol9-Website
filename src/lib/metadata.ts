import { restaurantSchema } from './seoData';

export interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  keywords?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

// Shared by the static build and client navigation, so crawlers and visitors
// receive the same metadata and business details.
export function resolveMetadata(props: SEOProps) {
  const canonical = props.canonical ?? 'https://solgroup.co.th/';
  const image = new URL(props.ogImage ?? '/og-image.png', 'https://solgroup.co.th/').href;
  const extra = props.jsonLd ? (Array.isArray(props.jsonLd) ? props.jsonLd : [props.jsonLd]) : [];
  const schemas = props.noindex ? [] : [
    restaurantSchema,
    {
      '@context': 'https://schema.org', '@type': 'WebSite',
      '@id': 'https://solgroup.co.th/#website',
      name: 'SOL9 Thonglor Social House', url: 'https://solgroup.co.th/',
      publisher: { '@id': restaurantSchema['@id'] },
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage',
      '@id': `${canonical}#webpage`, url: canonical,
      name: props.title, description: props.description, inLanguage: 'en',
      isPartOf: { '@id': 'https://solgroup.co.th/#website' },
      about: { '@id': restaurantSchema['@id'] },
    },
    ...extra,
  ];
  return { ...props, canonical, image, schemas };
}

export type Metadata = ReturnType<typeof resolveMetadata>;

export function applyMetadata(document: Document, metadata: Metadata) {
  document.title = metadata.title;
  document.documentElement.lang = 'en';
  const setMeta = (name: string, content: string, property = false) => {
    const attr = property ? 'property' : 'name';
    const matches = Array.from(document.head.querySelectorAll<HTMLMetaElement>(`meta[${attr}="${name}"]`));
    const element = matches.shift() ?? document.createElement('meta');
    matches.forEach(node => node.remove());
    element.setAttribute(attr, name);
    element.content = content;
    if (!element.parentNode) document.head.appendChild(element);
  };
  document.head.querySelectorAll('meta[name="keywords"], link[hreflang]').forEach(node => node.remove());
  setMeta('description', metadata.description);
  setMeta('robots', metadata.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  setMeta('og:title', metadata.title, true);
  setMeta('og:description', metadata.description, true);
  setMeta('og:type', metadata.ogType ?? 'website', true);
  setMeta('og:url', metadata.canonical, true);
  setMeta('og:image', metadata.image, true);
  setMeta('og:site_name', 'SOL9 Thonglor Social House', true);
  setMeta('og:locale', 'en_GB', true);
  setMeta('twitter:card', 'summary_large_image');
  setMeta('twitter:title', metadata.title);
  setMeta('twitter:description', metadata.description);
  setMeta('twitter:image', metadata.image);
  const links = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'));
  const canonical = links.shift() ?? document.createElement('link');
  links.forEach(node => node.remove());
  canonical.rel = 'canonical';
  canonical.href = metadata.canonical;
  if (!canonical.parentNode) document.head.appendChild(canonical);
  document.head.querySelectorAll('script[data-seo-jsonld]').forEach(node => node.remove());
  metadata.schemas.forEach((schema, index) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-jsonld', `schema-${index}`);
    script.textContent = JSON.stringify(schema).replace(/</g, '\\u003c');
    document.head.appendChild(script);
  });
}
