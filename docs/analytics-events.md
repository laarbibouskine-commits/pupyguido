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

## Requested events and how to map them
| Requested event | Status | Plan |
|---|---|---|
| guide_form_view | not implemented | fire when the signup form scrolls into view (IntersectionObserver) |
| guide_form_submit | partly: Lead fires on `/thank-you` | add on successful fetch in `pgSend` and the homepage form, before redirect |
| guide_delivery_click | not implemented | needs a link click on the thank-you page or in the email. Email clicks must be tracked in Brevo, not on site |
| planner_cta_click | not implemented | click on links to `/shop/puppy-first-30-days-planner/` |
| shop_view | not implemented | page view of `/shop/` and product pages |
| checkout_start | exists as InitiateCheckout | keep as is; planner has no checkout yet |
| purchase | exists as Purchase | only on the confirmed success route `/thank-you-kit/` |
| article_cta_click | not implemented | click inside `.cta-box` on `/blog/*` pages, with the article slug |

## Proposed implementation (not done yet)
Add one small helper in `consent.js`: `pgTrack(name, params)` that (1) sends a custom event with `va.track` to Vercel Analytics if available and (2) calls `fbq('trackCustom', name, params)` only if the pixel is loaded. Parameters allowed: slug, page path, placement. Never the email.

## Verification checklist
- Decline cookies, then check that no `fbevents.js` request is made and no `pg_consent=accepted` is stored.
- Accept, then check the events in Meta Events Manager test mode and Vercel Analytics.
- Submit the form with an invalid email: no `guide_form_submit`.
