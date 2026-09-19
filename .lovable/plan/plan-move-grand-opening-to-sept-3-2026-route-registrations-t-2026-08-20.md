# Plan: Move Grand Opening to Sept 3, 2026 + Route registrations to marketing@solgroup.co.th

## 1. Update the Grand Opening date to September 3, 2026

All four "August 29" references live in `src/pages/Home.tsx`. Sept 3, 2026 falls on a **Thursday**.

- **Line 702** — countdown target:
  `const OPENING = new Date("2026-08-29T18:00:00+07:00");` → `"2026-09-03T18:00:00+07:00"`
- **Line 249** — hero eyebrow text:
  `Opening August 29, 2026` → `Opening September 3, 2026`
- **Line 769** — Grand Opening Night calendar entry:
  `date: "August 29"` → `date: "September 3"`
  `day: "Saturday"` → `day: "Thursday"`
  (the existing schedule times 18:00–21:00 etc. stay unchanged)
- **Line 1091** — reservations section copy:
  `Opening reservations are now available for August 29 and beyond` → `September 3 and beyond`

No other files reference the August 29 date.

## 2. Deliver "Notify Me" registrations to marketing@solgroup.co.th

You chose the **Netlify notification** route, so no code change is needed — the form already posts to Netlify Forms. The delivery is a one-time Netlify dashboard step:

1. Open your SOL9 site in the Netlify dashboard.
2. Go to **Site → Integrations → Forms** (or **Forms** in the left nav).
3. Open the **notify** form → **Settings**.
4. Under **Form notifications**, click **Add notification → Email**.
5. Set the recipient to **marketing@solgroup.co.th** and save.

Every new "Notify Me" submission will then arrive in that inbox automatically.

## Verification

- After editing, confirm the hero eyebrow reads "Opening September 3, 2026" and the countdown shows the correct remaining time (5 days if checked on Aug 29, etc.).
- Confirm the calendar entry shows "September 3 · Thursday".
- Submit a test email via the Notify Me form and confirm a submission notification lands at marketing@solgroup.co.th (after the Netlify notification is configured).
