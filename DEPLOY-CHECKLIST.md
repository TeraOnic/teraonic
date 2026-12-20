# Deploy checklist — one push, then verify (do not skip)

## Before deploy
1. Owner reviews localhost, runs `npm run build`, commits and pushes branch `taqi`.
2. In Netlify project `teronic`, enable form detection BEFORE deploying:
   Site configuration -> Forms -> Form detection -> Enable.
3. Merge `taqi` -> `main` -> `production` on GitHub. Netlify deploys from `production`.

## Form verification (lead path)
The browser cannot verify Netlify stored a submission.
4. Confirm exactly one `contact` form is registered in Netlify Forms, with all fields
   (First Name, Last Name, Email, projectType, budget, Message).
   If absent, form detection was off during deploy: enable it and redeploy.
5. Add email notification: Forms -> Form notifications -> Add notification ->
   Email notification, form `contact`, recipient info@teraonic.com.
   Confirm the address if Netlify asks.
6. Submit one live test from https://teraonic.com/contact with dropdowns selected.
7. Verify the test in BOTH Netlify Forms -> contact AND the info@ inbox/spam.
8. Only then treat the lead path as proven.

## Live site checks
9. Open all 8 routes plus a made-up URL: /, /services, /services/web-development,
   /services/app-development, /services/ai-services, /services/consultation,
   /about, /contact, and a 404. Check title, layout, buttons, one-line Free Consultation.
10. Check https://teraonic.com/robots.txt and https://teraonic.com/sitemap.xml
    (8 URLs, no /projects). /projects should return the 404 page.
11. Confirm trailing-slash behaviour: canonicals have no trailing slash
    (except home). Note any redirect Netlify adds.

## Google
12. Search Console (sc-domain:teraonic.com): resubmit sitemap.xml, confirm Success
    and 8 discovered pages.
13. Request indexing for the new pages: /services and the four service detail pages.
    Re-request / if the homepage copy changed a lot. /projects will drop out on recrawl.
14. GA4 (TeraOnic 571105725): open Realtime, visit the live site, confirm the visit
    and page title appear. GTM container GTM-5ZP2P8BN loads deferred; give it a few seconds.
15. Google Business Profile: check pending edits (https website, Islamabad service area)
    and confirm opening hours Mon-Fri 8am-4pm are intended. Do not change addresses.
16. Elfsight: turn OFF the Schema.org toggle in the widget settings so it stops
    injecting Product/Review markup. Keep the visible reviews as they are.
