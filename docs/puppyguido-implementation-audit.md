# PuppyGuido implementation audit (2026-12-20)

Source of this audit: the repository in this folder. The live n8n and Brevo setups were not inspected (n8n MCP was unreachable), so those parts are marked "to verify".

## Stack
- Static site generator, no framework: `build/build.js` (Node, no dependencies) writes `dist/`.
- Package manager: none needed (`package.json` has one script: `npm run build` = `node build/build.js`).
- Hosting: Vercel, deploys from GitHub `main`. Domain puppyguido.com. `build.js` regenerates `vercel.json` (redirects, headers).
- No lint, typecheck or test scripts exist. Checks used instead: successful build, curl status checks on live URLs, preview in the browser.

## Where things live
| Area | Location |
|---|---|
| Homepage | `site/index.html` (static HTML, copied to dist) |
| Global layout, nav, footer, JSON-LD | `layout()` in `build/build.js` |
| Articles | `content/posts/*.json` (published only if `"draft": false`), rendered by `renderPost()` |
| Category pages | `content/categories.json` + `renderCategory()` |
| Static pages (about, how-we-write, starter-kit, planner) | `pages` object in `build/build.js` |
| Shop products | `content/products/*`, `renderShop()` / `renderProduct()` |
| Styles | `site/styles.css` |
| Cookie consent + Meta Pixel + Google Ads gate | `site/consent.js` |
| Ads (AdSense) | `content/ads.json`, `enabled:false`; loads only after Accept |
| Author config | `AUTHOR` constant in `build/build.js` |

## Forms and email
- Free guide form (homepage `#pupyguido-form`, article `ctaBox`) POSTs multipart form data to an n8n webhook: `https://n8n.satinher.com/webhook/pupyguido-lead`. A hidden honeypot field `website` is checked in JS. On success the visitor goes to `/thank-you.html`.
- Email delivery runs in n8n through Brevo SMTP (per project notes). To verify: whether the workflow sends only the guide email today, and where subscribers are stored.
- No API keys are in the frontend.

## Analytics and consent
- Vercel Web Analytics script (`/_vercel/insights/script.js`) is on every page. It is cookieless.
- Meta Pixel `1092514180372785` loads only after the visitor presses Accept (`consent.js`). Events now: PageView, ViewContent, Lead (on `/thank-you`), InitiateCheckout (Whop checkout link click), Purchase (on `/thank-you-kit/` after a recent buy click).
- Google Ads tag and AdSense: coded, OFF, consent-gated.

## Shop and checkout
- Paid kits are sold through Whop checkout links (no checkout code on the site). Affiliate products link out to Amazon and are `noindex`.
- `/shop/puppy-first-30-days-planner/` is a "coming soon" page: no price, no checkout.

## Risky or unclear areas
- `content/printables.json` has uncommitted local edits that are not part of this work.
- n8n and Brevo were not inspected. Segmentation (brief section 4) needs a decision on where the tag or list lives.
- There is no real veterinarian reviewer, so pages must never claim veterinary review.
- Dashboard auto-articles are written without sources or FAQ and need a manual pass before `draft:false`.
