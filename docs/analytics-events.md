# Analytics event map

Rules: no email address or other personal data in any event. Anything that uses cookies or sends data to a third party (Meta Pixel, Google Ads) runs only after the visitor presses Accept (`site/consent.js`). Vercel Web Analytics is cookieless and always on.

## Already implemented (Meta Pixel, after Accept)
| Event | When | Where in code |
|---|---|---|
| PageView | every page | `consent.js` `loadPixel` |
| ViewContent | breed guide pages, `/starter-kit/` | `consent.js` |
| Lead | `/thank-you` (free guide form success) | `consent.js` |
| InitiateCheckout | click on a Whop checkout link | `consent.js` |
| Purchase | `/thank-you-kit/`, only after a buy click in the last 24h | `consent.js` |

## Requested events and status
| Requested event | Status | How it fires |
|---|---|---|
| guide_form_view | done | the signup form is at least half visible (once per page) |
| guide_form_submit | done | the webhook answered OK, right before the redirect to the thank-you page. Invalid email or failed request: no event |
| guide_delivery_click | not on site | track the link click inside the delivery email in Brevo |
| planner_cta_click | done | click on any link to `/shop/puppy-first-30-days-planner/` |
| shop_view | done | page load of `/shop/` and shop product pages |
| checkout_start | exists as InitiateCheckout (Meta) | planner has no checkout yet |
| purchase | exists as Purchase (Meta) | only on `/thank-you-kit/` after a recent buy click |
| article_cta_click | done | click inside the signup box on `/blog/*`, with the article slug only |

## How it works
`window.pgTrack(name, params)` in `site/consent.js`. It sends a custom event to Vercel Analytics (cookieless) and, only if the Meta Pixel was loaded after Accept, a Meta custom event. Params are only a slug, a path or a placement. Never an email.

## Verification checklist
- Decline cookies, then check that no `fbevents.js` request is made and no `pg_consent=accepted` is stored.
- Accept, then check the events in Meta Events Manager test mode and Vercel Analytics.
- Submit the form with an invalid email: no `guide_form_submit`.
