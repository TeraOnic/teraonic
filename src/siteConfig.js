export const BOOKING_URL = '/contact/';
export const WHATSAPP_URL = 'https://wa.me/923219747270';
export const CONTACT_EMAIL = 'info@teraonic.com';
export const CONTACT_PHONE_DISPLAY = '+92 321 9747270';
export const CONTACT_PHONE_HREF = 'tel:+923219747270';

export const MOCKUP_URL = '/contact/?mockup=homepage';
export const REDESIGN_URL = '/contact/?mockup=redesign';
export const BILINGUAL_URL = '/contact/?mockup=bilingual';
export const SOFTWARE_URL = '/contact/?project=software';
export const REVIEW_URL = '/contact/?project=review';
export const SEO_URL = '/contact/?project=seo';

export const serviceLinks = [
  ["Law firm website design", "/law-firm-website-design/"],
  ["Law firm website redesign", "/services/law-firm-website-redesign/"],
  ["Local SEO for law firms", "/services/law-firm-seo/"],
  ["Practice management software", "/services/legal-practice-management/"],
];

export const PRERENDER_ROUTES = [
  "/",
  "/services",
  ...serviceLinks.filter(([, url]) => url.startsWith("/services/")).map(([, url]) => url.replace(/\/$/, "")),
  "/law-firm-website-design",
  "/law-firm-website-cost",
  "/about",
  "/contact",
];
