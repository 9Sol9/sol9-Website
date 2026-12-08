# Project conventions

- Generate the production sitemap in `scripts/prerender.mjs` from the shared public page definitions used for prerendering, so discovery and page metadata stay synchronized.
- Keep public URL regression coverage in the SEO tests and preserve Netlify's directory URL normalization rather than adding competing slash redirects.
- Use stable public `/menus/SOL9_*.pdf` paths in development and production; asset-pointer URLs can return the site shell instead of a PDF.
- For user-uploaded images on Netlify, keep the asset pointer and add a public fallback when the host returns the site shell instead of image bytes.
- Keep seasonal offer dates, prices, booking URLs and menu details in typed page data shared with focused tests, so the page and tests use the same facts.
- Define new brand surface colors as semantic CSS variables with Tailwind mappings, so page styles stay on the shared theme instead of hardcoded values.