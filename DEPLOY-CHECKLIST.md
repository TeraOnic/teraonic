# Deploy checklist — one push, then verify (do not skip)

## Before deploy
1. Owner reviews localhost, runs `npm run build`, commits and pushes branch `taqi`.
2. In Netlify project `teronic`, enable form detection BEFORE deploying:
   Site configuration -> Forms -> Form detection -> Enable.
3. Merge `taqi` -> `main` -> `production` on GitHub. Netlify deploys from `production`.

## Local checks

- Run `npm run lint` and `npm run build`. Confirm the nine pages below have complete HTML before JavaScript runs.
- Check the menu, keyboard focus, 200% zoom, long labels and inquiry forms at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. Include a real phone with the keyboard open.
- Run mobile and desktop Lighthouse checks on the production build. Check the first page load and navigation between services.

## After an authorized deployment

### Routes and search

- Check `/`, `/services/`, `/law-firm-website-design/`, `/services/law-firm-website-redesign/`, `/services/law-firm-seo/`, `/services/legal-practice-management/`, `/law-firm-website-cost/`, `/about/` and `/contact/`.
- Verify HTTP 301 responses for web development to website design and consultation to contact. Check the paused app and AI service redirects separately. Unknown URLs should return HTTP 404.
- Check robots.txt and sitemap.xml. The nine canonical page URLs end in slashes. All offer variants use the contact canonical URL.
- Check the sitemap and URL inspection reports in Search Console for teraonic.com. Verify the selected canonicals and actual indexing status separately.

### Lead delivery — remind Muhammad after deployment

- Plain Vite dev and preview servers do not process Netlify Forms. A local failure does not test inbox delivery. Never treat a simulated submission as a real lead.
- On the deployed site, test both the standalone **Email me** box and a **Contact** form. Look for separate records under **email-follow-up** and **contact** in Netlify, then confirm both notification emails reached info@teraonic.com. Check spam and notification filters if records arrive without email. These forms request a human follow-up and do not send an automatic reply to visitors.

- Confirm Netlify detects both `contact` and `email-follow-up`. Compare field names against the hidden forms in index.html. Check that both notifications go to info@teraonic.com.
- With authorization, test general, homepage, bilingual, redesign, website review, SEO and software inquiries and an email request. Use fictional information and a controlled email address. Confirm each record in Netlify Forms and the inbox or spam folder.
- Verify the selected service, practice areas, location, website, software topic in Message and originating page when applicable. A browser confirmation cannot establish delivery.
- Check that a different service still accepts a request after the first confirmation. Verify failure recovery without sending duplicate leads.

### Measurement and external links

- Check GTM-5ZP2P8BN and GA4 property 571105725. Confirm the events in src/inquiryEvents.js and both form components reach the intended tags once. Count a successful submission once even when a service event also fires.
- Exclude inquiry text, email addresses and prefilled email links from analytics. Confirm click tracking for phone, WhatsApp and email.
- Check the Google Maps, review, WhatsApp and LinkedIn destinations. Confirm the review snapshot still matches the public listing.
