# Handoff

## Run it
Open index.html in a browser, or open dineloop-prototype.html (everything in one file). No build step, no server.
State is kept in localStorage. Reset: Settings > Privacy and consent > Reset demo data.

## Screens (hash routes)
| Route | Screen |
|---|---|
| #/onboarding | Restaurant setup, 4 steps |
| #/dashboard | Owner home |
| #/customers | CRM and customer drawer |
| #/loyalty | Reward ladder and redemption |
| #/campaigns | Composer and results |
| #/qr | Table codes |
| #/referrals | Referral rules |
| #/analytics | Lift, repeat visits, funnel |
| #/settings | Integrations, team, privacy |
| #/guest/welcome, join, joined, review, rewards, refer | Guest phone flow |

## Files
css/tokens.css (design tokens), css/app.css (components and responsive rules), css/fonts.css (embedded fonts)
js/data.js (seed data), js/ui.js (components), js/owner.js, js/guest.js (screens), js/app.js (router, state, actions)

## Component conventions
- A component or screen is a function returning an HTML string (UI.head, stat, seg, chip, bars, empty).
- Clicks: data-act="name" data-v="value", handled in the A object in app.js.
- Inputs: data-bind="group.field" writes to state.
- Classes: .btn with .primary / .line / .dark / .brand; .card (+ .ink); .grid with .c3 to .c12; table.cards collapses on phones.
- Overlays: UI.open(html) for a modal, UI.open(html, true) for a drawer. Escape closes; focus is trapped and returned.
- Escape all user text with UI.esc.

## Simulated, needs a real backend or integration
- Accounts, login, roles and permissions, multi-restaurant tenancy
- Database for guests, visits, points ledger, rewards, campaigns (use an append-only ledger for points)
- Public QR/short links on a real domain, scan tracking (dineloop.example is a placeholder)
- Guest sign-in by one-time code; redemption codes that staff can verify and that expire (the 15 minutes is only text here)
- POS integration for bill totals and automatic points
- SMS, email and WhatsApp delivery, opt-out handling (STOP), quiet hours enforced on the server, delivery webhooks
- Google Business Profile connection, rating sync, real review link
- Referral attribution and fraud limits; birthday automation
- Segmentation jobs and analytics. Revenue lift needs a proper comparison group before it is shown as fact
- Consent records (time, wording version, source), data access and deletion requests, legal review under Uganda's Data Protection and Privacy Act, 2019

## Not real in the demo
All figures are sample data and the summary numbers are not calculated from the 10 sample guests.
Only guest join, feedback, redemption, campaigns and settings change the demo state.
The custom colour applies to guest screens and table cards.

## Licences
Fraunces and Manrope (SIL OFL 1.1), qrcode-generator by Kazuhiko Arase (MIT).
