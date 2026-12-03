# Netlify-only newsletter collection

The current home-page form submits to Netlify Forms as `notify`. Supabase is not part of this path and has been removed from this local change set, including its dependency, generated client and unused functions/migrations. No remote Supabase project, data, secrets or account has been deleted.

## Prepared form improvements

- Email length validation and normalisation.
- Required explicit consent and a consent-version field.
- Actual honeypot value sent to Netlify, rather than forcing it empty.
- Duplicate-click protection while a request is running.
- Successful HTTP response required before displaying success.
- Retry feedback after an HTTP/network failure.
- No client-side logging of email addresses.

These client controls improve the form but are not a server-side schema validator, a custom rate limiter or proof of spam prevention. Netlify must detect the static `notify` form and consent fields in the build. Netlify sign-in is restored: form detection is enabled, notify is active and the form reports extra spam prevention enabled via honeypot. Netlify documents automatic Akismet filtering for all submissions. Optional CAPTCHA/rate controls and the new field detection still need preview review. No test submission has been made.

The consent checkbox and error text are small visible changes in the local draft. Review these in a preview before production deployment.

## Manual mailing-list process

1. Review legitimate Netlify submissions; never publish an exported list.
2. Only import sign-ups with `consent=yes` and the current consent version. Existing submissions without those fields must not be treated as newly verified consent.
3. Export email, consent version and submission timestamp when needed. Netlify is collection/storage, not an automated marketing sender.
4. Deduplicate against the approved mailing list and retain unsubscribe/suppression records. A repeated form submission must not silently reactivate a suppressed address.
5. Include an unsubscribe/contact method in every campaign and honour requests.
6. A SevenRooms list import requires a separate owner-approved action and its supported consent/suppression process. No integration or subscriber transfer has been made.

## Remaining checks

- [x] Confirm form detection, active notify form and honeypot protection without exposing submission records.
- [ ] Approve a preview and verify the new fields are detected.
- [ ] Decide whether additional CAPTCHA or platform rate controls are warranted/available. This change set does not claim custom rate limiting.
- [ ] Use a separately authorised controlled submission only when ready; none was performed during this work.

Platform reference: https://docs.netlify.com/manage/forms/spam-filters/ (read 18 October 2026). Managed filtering is not a guarantee that every bot is blocked.
