# Deployment review gate

Production source: `9Sol9/sol9-Website`, `main`, reviewed upstream SHA `f7b45d67e6c2dbc27078a9d0faed4bc86330400f`.
Review branch: `audit/sol9-measurement-hardening`. Branch push, pull request and Netlify Deploy Preview are authorised for review. Production merge and deployment require separate approval.

## Prepared changes

`quality-checks.yml` replaces the GitHub build-hook workflow. It runs npm ci, tests and the production/SEO build, and fails when any command fails. It uses read-only repository permissions, a 15-minute timeout and concurrency cancellation. It never calls Netlify or reports a deploy as successful.

Netlify's linked Git integration is the intended deployment owner. The authenticated UI confirms linked Git continuous deployment is active, production is main and PR previews are enabled. Before merging, verify an approved preview through that path. The old GitHub hook secret can remain unused until the native deploy path has been verified; remove/revoke it separately if appropriate. A historical hook URL must not be copied into issues or documents.

Both Bun lockfiles are removed in favour of the npm lockfile; `.nvmrc` uses Node 24. The repo build command already uses npm. Verify the effective Netlify build configuration after sign-in; the old UI displayed `bun run build`, while `netlify.toml` specifies `npm run build`.

## Main protection to apply after account/plan verification

- Require a pull request before merge into main.
- Require one approval and dismiss stale approvals after changes.
- Require `Tests and production build` to pass and the branch to be current.
- Block force pushes and deletion; apply to administrators where supported.
- Keep an owner-reviewed recovery path; do not give agents broad bypass access.

Current branch API reports protected=false. Detailed protection read is denied to the connector. Rulesets API reports a private-repository plan restriction. No protection rule has been applied and no plan/purchase change is authorised by this draft.

Netlify branch/preview policy means pushing a PR can automatically create a preview. Branch push and PR preview are authorised for this review. The preview must receive no production analytics and must not submit real newsletter records. Only approve production after route, metadata, reservation-modal and newsletter UI review.

## Dependency limitation

React Router was upgraded to 7.18.4 using the supported `react-router` exports, including StaticRouter. The old `react-router-dom` wrapper was removed. Vite is 6.4.4 and Vitest is 4.1.12. The unused Lovable tagger was removed. The current advisory report has zero critical entries; eight remaining entries (five high, three moderate) are in the Tailwind build-tool chain. Do not claim an entirely clean dependency audit. A Tailwind major migration requires a separate visual regression review.
