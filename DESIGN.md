# DineLoop design system, v0.1

## Rationale
- The product is a loop, so the loop is the signature: scan, join, feedback, reward, return. It is drawn on the dashboard and measured as a funnel in analytics.
- Two audiences, two voices. Owners get an ink frame with ivory work surfaces and violet for actions. Guests see the restaurant's own colour; DineLoop steps back to a footer credit.
- Violet means "you can act on this" or "this is live data". Saffron is kept for rewards, green for good news, red for risk.
- Fraunces for headings and big numbers (hospitality, editorial). Manrope for UI text (legible at small sizes).

## Information architecture
Owner
  Onboarding (identity, brand, Google profile, rewards)
  Dashboard
  Customers > customer drawer
  Loyalty > redeem, add reward, birthday reward
  Campaigns > composer, preview, results
  Table codes
  Referrals
  Analytics
  Settings (Google reviews, POS, Messaging, Team, Privacy and consent)
Guest (from a table scan)
  Welcome > Join > Points earned > Feedback and review > Rewards > Refer
  "Just leave feedback" skips joining.

## Tokens
See css/tokens.css. Ink #17141F, ivory #F7F3EA, paper #FFFDF8, violet #6A35FF, saffron #E9A23B.
Radii 8 / 14 / 22. Breakpoints 1100 (grid), 860 (bottom tab bar), 640 (tables become cards).

## Review flow decision
Every guest is offered the Google review link, whatever they rate. Unhappy guests get private feedback as the main action.
Google's policy bans selectively asking happy customers and offering incentives for reviews, so no points are tied to reviewing.
Policy: https://support.google.com/contributionpolicy/answer/7400114
Google's policy also says not to require or pressure reviews while guests are on the premises. Keep the table prompt optional, and consider sending the review link after the visit.
