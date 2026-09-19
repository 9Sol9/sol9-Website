import { createContext, useContext, useEffect } from 'react';
import { applyMetadata, resolveMetadata, type Metadata, type SEOProps } from '@/lib/metadata';

// A per-render collector, supplied only by the build-time renderer.
export const SEOContext = createContext<{ metadata?: Metadata } | null>(null);

const SEO = (props: SEOProps) => {
  const collector = useContext(SEOContext);
  const metadata = resolveMetadata(props);
  if (collector) collector.metadata = metadata;

  useEffect(() => {
    applyMetadata(document, metadata);
  }, [metadata]);

  return null;
};

export default SEO;
