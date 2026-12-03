# SOL9 campaign tracking standard

Prepared 18 October 2026. No live campaign URLs or budgets have been changed.

## New links

Use lower-case values and a stable campaign slug. Never put customer details in URLs.

| Parameter | Rule | Example |
| --- | --- | --- |
| utm_source | Actual platform, consistently named | facebook, instagram, threads, google, line, newsletter |
| utm_medium | Consistent channel | paid_social, organic_social, organic, email, referral, cpc |
| utm_campaign | Stable purpose/date slug | 2026-10-dinner-reservations |
| utm_id | Platform campaign ID, where applicable | 120252191948970525 |
| utm_content | Creative or placement identifier | dinner-video-a |

Example Facebook link (template; do not overwrite existing ads without reviewing placement):

https://solgroup.co.th/dinner/?utm_source=facebook&utm_medium=paid_social&utm_campaign=2026-10-dinner-reservations&utm_id=120252191948970525&utm_content=dinner-video-a

For mixed-platform campaigns, check the platform's dynamic URL parameter support and confirm the generated URLs for each placement before publishing. Do not label Instagram or Threads traffic as Facebook just to force consistent naming. Do not add UTMs to internal site links. Keep production canonicals free of UTMs.

## Findings to action

GA4 production hostname, 19 September-16 October 2026:

| Source/medium | Manual campaign | Sessions | Engaged sessions | Action |
| --- | --- | ---: | ---: | --- |
| fb / paid | 120252191948970525 | 404 | 47 | Locate campaign and validate Facebook placement/URL |
| ig / paid | 120252191948970525 | 16 | 0 | Validate Instagram placement/URL |
| th / paid | 120252191948970525 | 54 | 4 | Identify actual platform; do not assume `th` means Thailand |
| Facebook / paidsocial | not set | 202 | 15 | Locate untagged campaign links and add a campaign name |

Paid social produced 622 sessions and one session with reservation_start. This is booking intent, not confirmed reservations. GA4 does not provide the ad objective, placement, audience, cost or revenue here. Only GA4 is connected through Windsor; campaign changes cannot be completed without ad account access.

- [x] Standard prepared and current campaign ID identified.
- [ ] Campaign owner maps ID to campaign name, objective, targeting and creative.
- [ ] Resolve `th` placement and missing campaign names.
- [ ] Preview generated ad URLs, then apply the standard to future links.
- [ ] Compare intent by campaign/device after an adequate period; do not increase/decrease spend based on clicks alone.

Keep historical GA4 labels unchanged; use a reporting lookup to compare legacy labels with new ones. Do not invent spend or booking ROI.
