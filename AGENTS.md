# Project conventions

- Generate the production sitemap in `scripts/prerender.mjs` from the shared public page definitions used for prerendering, so discovery and page metadata stay synchronized.
- Keep public URL regression coverage in the SEO tests and preserve Netlify's directory URL normalization rather than adding competing slash redirects.
- Use the public menu URL in Vite development and the asset pointer in production because local preview does not serve CDN asset paths.