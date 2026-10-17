# Project conventions

- Generate the production sitemap in `scripts/prerender.mjs` from the shared public page definitions used for prerendering, so discovery and page metadata stay synchronized.
- Keep public URL regression coverage in the SEO tests and preserve Netlify's directory URL normalization rather than adding competing slash redirects.