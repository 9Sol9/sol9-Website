import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from './components/ui/tooltip';
import { SEOContext } from './components/SEO';
import { SiteRoutes } from './App';
import { seoConfig } from './lib/seoData';
import type { Metadata } from './lib/metadata';
export { applyMetadata } from './lib/metadata';

export const publicRoutes = [seoConfig.home, seoConfig.dinner, seoConfig.christmasSol, seoConfig.drinks, seoConfig.contact].map(page => new URL(page.canonical).pathname);

export function render(url: string) {
  const collector: { metadata?: Metadata } = {};
  const queryClient = new QueryClient();
  try {
    const html = renderToString(
      <SEOContext.Provider value={collector}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <StaticRouter location={url}>
              <SiteRoutes />
            </StaticRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </SEOContext.Provider>,
    );
    if (!collector.metadata) throw new Error(`No metadata for ${url}`);
    return { html, metadata: collector.metadata };
  } finally {
    queryClient.clear();
  }
}
