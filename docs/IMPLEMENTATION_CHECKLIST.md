# SOL9 improvement checklist

Updated 18 October 2026. Source: `9Sol9/sol9-Website`, upstream revision `f7b45d67e6c2dbc27078a9d0faed4bc86330400f`.
Local branch: `audit/sol9-measurement-hardening`. A checked code item means implemented locally and verified as stated, not deployed.

Production files/configuration, production deployment, reservations and newsletter submissions remain unchanged. Branch push, PR and preview are now authorised for review. Search Console indexing requests and one sitemap resubmission were authorised and completed. SevenRooms and AI reservation work remain excluded.

## 1. Google sitemap and indexing - submitted; processing pending

- [x] Validate live sitemap XML with four canonical URLs, HTTP 200 and XML content type.
- [x] Inspect Google sitemap details: `Sitemap could not be read`; no specific underlying fetch error supplied.
- [x] Dinner live test: available to Google and can be indexed.
- [x] Request indexing for `https://solgroup.co.th/dinner/`; Google confirmed priority crawl queue.
- [x] Contact live test: available to Google and can be indexed.
- [x] Request indexing for `https://solgroup.co.th/contact/`; Google confirmed priority crawl queue.
- [x] Resubmit validated canonical sitemap once; Google confirmed successful submission.
- [ ] Verify later that Google reads the sitemap and indexes both pages. Submission is not indexing, and the exact historical fetch-error cause remains unproven.

Evidence: `sol9-dinner-indexing-requested.jpg`, `sol9-contact-indexing-requested.jpg`, `sol9-sitemap-resubmitted.jpg` in the review bundle.

## 2. Google Analytics tracking - prepared locally

- [x] Put GA script loading and initialisation behind the verified origin `https://solgroup.co.th`.
- [x] Apply the same production-origin guard to reservation intent events.
- [x] Test localhost, IP, Lovable, Netlify previews, alternate ports, HTTP, unverified www and lookalike domains; no GA loader/initialisation.
- [x] Test one loader/configuration on the verified production origin.
- [ ] Preview review and production rollout after approval. Existing live tracking remains unchanged until then.

## 3. Marketing campaign tracking - standard prepared; ad changes blocked on access

- [x] Prepare naming standard and future-link example in `CAMPAIGN_TRACKING.md`.
- [x] Trace fb/ig/th paid traffic to campaign ID `120252191948970525`.
- [x] Identify 202 Facebook / paidsocial sessions without a campaign name.
- [ ] Ad owner verifies campaign objective, placement, audience and landing URLs; determines what `th` represents.
- [ ] Apply standard to approved campaign links; no ad account is connected here.
- [ ] Assess performance using cost and verified outcomes before changing spend. Current reservation_start measures intent only.

## 4. Security dependency updates - core updates prepared; residual build-tool risk open

- [x] Update React Router to 7.18.4 and migrate the three DOM-wrapper imports plus StaticRouter to supported `react-router` exports.
- [x] Update Vite to 6.4.4 and Vitest to 4.1.12; remove unused Lovable tagger.
- [x] Remove Supabase dependency and unused website integration code.
- [x] Make npm lockfile authoritative; prepare removal of both old Bun lockfiles.
- [x] Run 22 tests, production build and existing four-page SEO checks locally.
- [x] Pass application TypeScript checking and patch whitespace checks.
- [ ] Resolve remaining Tailwind/toolchain advisory entries through an isolated styling migration/visual review. Latest completed audit snapshot: zero critical; five high and three moderate package entries. Do not claim zero vulnerabilities.
- [ ] Approve preview and deploy only after route, modal, consent form and visual checks.

## 5. GitHub and Netlify deployment protection - workflow prepared; account controls pending

- [x] Replace duplicate GitHub build-hook trigger with a checks-only workflow; Netlify linked Git is the intended deployment owner.
- [x] Add least-privilege workflow permissions, timeout, concurrency and failing test/build commands.
- [x] Record proposed main protection requirements in `DEPLOYMENT_REVIEW.md`.
- [x] Restore Netlify sign-in; verify active linked Git continuous deployment, main and PR previews.
- [ ] Verify the resulting native deploy in an approved preview before merging the workflow change.
- [ ] Protect main. Current API reports unprotected; detail access is denied and rulesets reports a private-repository plan restriction. Owner action/account capability needed.
- [ ] Require `Tests and production build` before merges; block force pushes/deletion where supported.
- [ ] Verify effective npm/Node settings, then retire the unused hook after the native path is confirmed.

## 6. Newsletter - Netlify only; local improvements prepared

- [x] Confirm current form already submits to Netlify Forms (`notify`), not Supabase.
- [x] Remove unused Supabase code, functions/migrations and dependency from the local change set. No remote data was deleted.
- [x] Add email validation, explicit consent/version fields, honeypot preservation, duplicate-click prevention and honest HTTP/network failure handling.
- [x] Prepare manual mailing-list/export and suppression guidance in `NETLIFY_NEWSLETTER.md`. No subscriber records were read or transferred.
- [ ] Review the small consent/error UI change in a preview.
- [x] Confirm Netlify Forms detection is enabled, notify is active and the form reports extra spam prevention enabled via honeypot, without reading subscriber records.
- [ ] Review optional CAPTCHA/rate controls and validate the new fields after an approved preview. No custom server rate limiter is claimed.
- [ ] Owner may export consented contacts for manual mailing or a separately approved SevenRooms import; no automatic import is set up.

## Review and release gate

- [x] Keep changes isolated locally and prepare a review patch against the pinned upstream revision.
- [x] Approve branch push/PR/preview; a PR can automatically trigger a Netlify preview.
- [ ] Inspect preview visually, confirm analytics isolation and form detection without real submissions.
- [ ] Approve production release separately. No release is authorised or performed by this checklist.
