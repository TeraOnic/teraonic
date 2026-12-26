import { serviceBySlug, serviceDirectory, servicesIndexFaqs } from "./servicesData.js";
import { lawFirmFaqs, lawFirmCostFaqs } from "./lawFirmData.js";

export const SITE_URL = "https://teraonic.com";

const STATIC_META = {
  "/": {
    title: "Law Firm Websites for Solo Attorneys & Small Firms | TeraOnic",
    description:
      "TeraOnic builds and redesigns websites for solo attorneys and small law firms. Get a free homepage mockup for your practice. No commitment.",
  },
  "/services": {
    title: "Compare Web, SEO & Software Services for Law Firms | TeraOnic",
    description:
      "Decide whether your firm needs a new website, a few fixes or help with local search. Explore custom software for work your current tools can’t handle.",
  },
  "/about": {
    title: "About TeraOnic Software Solutions | Our Story & Founder",
    description:
      "Learn why TeraOnic Software Solutions focuses on small law firms and how founder Muhammad Taqi works with you on website and software projects.",
  },
  "/contact": {
    title: "Contact TeraOnic | Free Consultation for Law Firms",
    description:
      "Talk with Muhammad Taqi about your law firm’s website, local SEO or practice management software. Request a free consultation with no commitment.",
  },
  "/law-firm-website-design": {
    title: "Law Firm Website Design for Small Practices | TeraOnic",
    description:
      "Preview a free homepage mockup for your practice. See which pages a solo attorney needs and how we price your website before you commit.",
    faqs: lawFirmFaqs,
    breadcrumb: "Law Firm Website Design",
  },
  "/law-firm-website-cost": {
    title: "How Much Does a Law Firm Website Cost? | TeraOnic",
    description:
      "Compare law firm website design prices, monthly plans and first-year costs. See what to ask about hosting, edits and ownership before signing.",
    faqs: lawFirmCostFaqs,
    breadcrumb: "Law Firm Website Cost",
  },
};

const NOT_FOUND_META = {
  title: "Page Not Found | TeraOnic Software Solutions",
  description:
    "The page you are looking for does not exist or may have moved. Explore TeraOnic Software Solutions instead.",
};

export { PRERENDER_ROUTES } from "./siteConfig.js";

function normalize(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

// Netlify serves every prerendered route as a directory index and 301s the
// non-trailing-slash form to the trailing-slash form; the sitemap lists
// trailing-slash URLs. Canonical/og:url/JSON-LD URLs must match that form
// or they point at a redirect. Homepage stays https://teraonic.com/ .
function absoluteUrl(pathname) {
  const clean = normalize(pathname);
  return clean === "/" ? `${SITE_URL}/` : `${SITE_URL}${clean}/`;
}

function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

// One SEO source for the SPA (App.jsx updates head on navigation) and for
// build-time prerendering (scripts/prerender.mjs bakes it into static HTML).
export function getSeo(rawPathname) {
  const pathname = normalize(rawPathname || "/");
  const serviceMatch = pathname.match(/^\/services\/([^/]+)$/);
  const service = serviceMatch ? serviceBySlug(serviceMatch[1]) : null;

  if (service) {
    return {
      pathname,
      title: service.seoTitle,
      description: service.seoDescription,
      robots: "index, follow",
      canonical: absoluteUrl(pathname),
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          serviceType: service.serviceType,
          description: service.seoDescription,
          url: absoluteUrl(pathname),
          areaServed: ["US", "Worldwide"],
          provider: { "@id": SITE_URL + "/#organization" },
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: pathname },
        ]),
        faqSchema(service.faqs),
      ],
    };
  }

  const meta = STATIC_META[pathname];
  if (meta) {
    const jsonLd = [];
    if (pathname === "/contact") {
      const url = absoluteUrl(pathname);
      jsonLd.push({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "@id": url + "#page",
        url,
        name: "Contact TeraOnic",
        description: meta.description,
        inLanguage: "en-US",
        mainEntity: { "@id": SITE_URL + "/#organization" },
        isPartOf: { "@id": SITE_URL + "/#website" },
      }, breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact us", path: pathname }]));
    }
    if (pathname === "/about") {
      const url = absoluteUrl(pathname);
      const company = { "@id": SITE_URL + "/#organization" };
      jsonLd.push(
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": url + "#page",
          url,
          name: meta.title,
          description: meta.description,
          mainEntity: company,
          about: [company, {
            "@type": "Person",
            "@id": url + "#founder",
            name: "Muhammad Taqi",
            jobTitle: "Founder and Software Engineer",
            worksFor: company,
            image: SITE_URL + "/muhammad-taqi-1200.webp",
            url,
          }],
        },
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About us", path: pathname }]),
      );
    }
    if (pathname === "/") {
      jsonLd.push({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": SITE_URL + "/#website",
        url: SITE_URL + "/",
        name: "TeraOnic",
        alternateName: "TeraOnic Software Solutions",
        publisher: { "@id": SITE_URL + "/#organization" },
      });
    }
    if (pathname === "/services") {
      jsonLd.push(
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: meta.title,
          description: meta.description,
          url: absoluteUrl(pathname),
          publisher: { "@id": SITE_URL + "/#organization" },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: serviceDirectory.map(({ name, url }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              url: absoluteUrl(url),
            })),
          },
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: pathname },
        ]),
        faqSchema(servicesIndexFaqs),
      );
    }
    if (pathname === "/law-firm-website-design") {
      jsonLd.push(
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: meta.breadcrumb,
          serviceType: "Law firm website design",
          description: meta.description,
          url: absoluteUrl(pathname),
          areaServed: ["US", "Worldwide"],
          provider: { "@id": SITE_URL + "/#organization" },
        },
      );
    }
    if (pathname === "/law-firm-website-cost") {
      jsonLd.push({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "How much does a law firm website cost?",
        mainEntityOfPage: absoluteUrl(pathname),
        image: SITE_URL + "/law-firm-website-cost.png",
        author: { "@id": SITE_URL + "/#organization" },
        publisher: { "@id": SITE_URL + "/#organization" },
        dateModified: "2026-12-27",
      });
    }
    if (meta.faqs) {
      jsonLd.push(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: meta.breadcrumb, path: pathname },
        ]),
        faqSchema(meta.faqs),
      );
    }
    return {
      pathname,
      title: meta.title,
      description: meta.description,
      robots: "index, follow",
      canonical: absoluteUrl(pathname),
      jsonLd,
    };
  }

  return {
    pathname,
    title: NOT_FOUND_META.title,
    description: NOT_FOUND_META.description,
    robots: "noindex, follow",
    canonical: absoluteUrl("/404"),
    jsonLd: [],
  };
}

// Shared by static HTML and client-side navigation.
export function socialImageTags(pathname) {
  const previews = {
    "/law-firm-website-cost": ["law-firm-website-cost.png", "Law firm website costs. Compare project quotes and recurring fees."],
    "/contact": ["contact-teraonic.png", "Muhammad Taqi of TeraOnic. Get a free consultation for your law firm."],
    "/about": ["about-teraonic.png", "About TeraOnic Software Solutions. Websites, local SEO and custom software for law firms."],
    "/services/law-firm-website-redesign": ["law-firm-website-redesign.png", "Law firm website redesign. Free website review with no commitment."],
    "/law-firm-website-design": ["law-firm-website-design.png", "Law firm website design for solo attorneys and small firms. Free homepage mockup with no commitment."],
    "/": ["law-firm-websites.png", "TeraOnic websites for solo attorneys and small law firms. Free homepage mockup, no commitment."],
    "/services": ["law-firm-services.png", "TeraOnic website design, SEO and custom software for law firms."],
    "/services/legal-practice-management": ["legal-practice-management.png", "Custom legal practice management software from TeraOnic. Free consultation."],
    "/services/law-firm-seo": ["law-firm-seo.png", "Local SEO for law firms. Get a free check of your website and Google Maps listing."],
  };
  const preview = previews[pathname];
  const [file, alt] = preview || ["teraonic-software-solutions-logo.png", "TeraOnic Software Solutions logo"];
  const url = SITE_URL + "/" + file;
  return {
    "og:image": url,
    "og:image:width": preview ? "1200" : "2048",
    "og:image:height": preview ? "630" : "723",
    "og:image:alt": alt,
    "twitter:image": url,
    "twitter:image:alt": alt,
  };
}
