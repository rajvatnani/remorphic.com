# remorphic.com

Instructions for Claude when working on the Remorphic website. This repo is public and its files may be served on the live site, so never put passwords, keys, client details or private notes in it, including in this file.

## What this is
Site for Remorphic, which gives free technology help to Indian small business owners. The tone is helping, not selling. Its main goal is to get owners to tell us their problem on WhatsApp. Do not call Remorphic a charity or NGO, and do not add the owner's name, an introduction or a city.

Plain HTML, CSS and a little JavaScript. There is no build step, framework or package manager. Do not add one unless asked.

## Files
- `index.html`, `services.html` ("How We Help" in the menu), `who-we-help.html` (by business type), `business-review.html`, `custozo.html`, `guides.html`, `about.html`, `contact.html`: the eight pages
- `css/style.css`: all styles, with colours and fonts as variables at the top
- `js/main.js`: mobile menu, footer year, leak calculator, contact form
- `assets/`: logo and favicon

## Easy to miss
- `custozo.html` is kept, but no other page mentions or links to it, on purpose. Do not add it back unless asked. Its buttons open WhatsApp directly.
- The header, footer and floating WhatsApp button are copied into all eight pages. Change one, change all eight. Only `aria-current="page"` differs per page.
- The WhatsApp number is in `WHATSAPP_NUMBER` in `js/main.js` and also written directly into links and text on every page. Search for both `919993905565` and `99939 05565`.
- The contact page has only name, mobile number and message. It has no server and opens WhatsApp with the details filled in. Do not add fields or mention any other form to fill.
- Other buttons open WhatsApp directly with a message already typed.
- The lost sales calculator is on `guides.html`. Its starting result is written there and recalculated in `js/main.js`. Keep both in step.
- Each page's title and description appear twice: in `<title>` / `meta description` and in the `og:` tags. Keep them the same.
- Browsers keep `style.css` and `main.js` for 7 days. When you change either, update the `?v=` date on its link in all eight pages, or returning visitors see new pages with old styles.
- Offer details (a short phone call, free, not to sell anything, free check-up, detailed report, 5 to 7 days) repeat across pages. Search all pages when one changes.

## Design
- Use the existing variables: `--navy` #0A3075, `--orange` #F7701A, `--orange-text` for small orange text on light backgrounds, `--cream`, `--bg`.
- Headings use Zalando Sans Expanded, body text uses DM Sans.
- Reuse existing classes (`btn`, `card`, `grid`, `section`, `section-head`, `eyebrow`, `cta-band`) before writing new CSS.
- Content is up to 1360px wide on big screens, but paragraphs and headings keep a narrower width so they stay easy to read.
- Many visitors are on phones. The mobile layout starts at 860px; the menu button starts at 1080px because the full menu needs the room.

## Writing
- Simple, direct English for busy shop, salon and clinic owners. Short sentences, no jargon.
- The free offer is called "Business Check-up" on the site. The page file is still `business-review.html` so old links keep working.
- Do not use: revenue leak, customer journey, readiness, maturity score, roadmap, CRM, dashboard, SMB, intake, discovery call, walkthrough.
- Talk about the owner's problem first, technology second. Show money in rupees.
- Never invent client results, testimonials or numbers. Mark sample figures clearly as examples.
- The call, advice, Business Check-up and guides are free. Do not add "limited time" or other pressure lines. Be open that paid tools or building work may have a cost, told to the owner first. Do not show a starting price.

## Checking a change
1. Run `python3 -m http.server` in the repo and open the changed pages.
2. Check phone width (about 390px) and desktop width (about 1280px).
3. If the menu, links or form changed, test them, including the WhatsApp message.

## Going live
- The live site is https://remorphic.com, hosted on Hostinger (not Vercel).
- The live files matched `main` when checked in December 2026, and appear to update when `main` is pushed. After a push to `main`, load the live page and confirm the change is there.

## Still to do
- Replace `assets/logo.png` (375 x 72) with the original high-resolution logo, same file name.
- Check the Business Check-up sections match what the report really contains.
- Add real client results to the home page once available.
