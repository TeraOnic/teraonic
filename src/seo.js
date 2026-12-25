import { services, serviceBySlug, servicesIndexFaqs } from "./servicesData.js";
import { lawFirmFaqs, lawFirmCostFaqs } from "./lawFirmData.js";

export const SITE_URL = "https://teraonic.com";

const STATIC_META = {
  "/": {
    title: "TeraOnic | Custom Software, Web & Mobile App Development",
    description:
      "Custom websites, mobile apps and software for businesses in the US and beyond. Free homepage mockup, fixed quote first, reply in one business day.",
  },
  "/services": {
    title: "Web, App & AI Development Services | TeraOnic",
    description:
      "Websites, mobile apps, AI tools and honest software advice from a small studio. Free consultation by message, fixed quote, reply in one business day.",
  },
  "/about": {
    title: "About Us | TeraOnic Software Solutions",
    description:
      "TeraOnic is a small software studio in Islamabad working with US and international clients. You talk directly to the founder building your product.",
  },
  "/contact": {
    title: "Contact Us | TeraOnic Software Solutions",
    description:
      "Leave a message about your website, app or software project. Free consultation, a fixed quote in writing, and a reply within one business day.",
  },
  "/law-firm-website-design": {
    title: "Law Firm Website Design for Solo & Small Firms | TeraOnic",
    description:
      "Law firm website design for solo and small US firms. Practice areas, intake forms and a Spanish option. Free homepage mockup, fixed quote first.",
    faqs: lawFirmFaqs,
    breadcrumb: "Law Firm Website Design",
  },
  "/law-firm-website-cost": {
    title: "How Much Does a Law Firm Website Cost? | TeraOnic",
    description:
      "How much does a law firm website cost in the US? Typical agency ranges, what drives the price, and what a small firm can skip. Free homepage mockup.",
    faqs: lawFirmCostFaqs,
    breadcrumb: "Law Firm Website Cost",
  },
};

const NOT_FOUND_META = {
  title: "Page Not Found | TeraOnic Software Solutions",
  description:
    "The page you are looking for does not exist or may have moved. Explore TeraOnic Software Solutions instead.",
};

export const PRERENDER_ROUTES = [
  "/",
  "/services",
  ...services.map((s) => `/services/${s.slug}`),
  "/law-firm-website-design",
  "/law-firm-website-cost",
  "/about",
  "/contact",
];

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
          provider: {
            "@type": "ProfessionalService",
            name: "TeraOnic Software Solutions",
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/teraonic-software-solutions-logo.png`,
            email: "info@teraonic.com",
          },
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
    if (pathname === "/services") {
      jsonLd.push(
        faqSchema(servicesIndexFaqs),
      );
    }
    if (meta.faqs) {
      jsonLd.push(
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: meta.breadcrumb,
          serviceType: "Law firm website design",
          description: meta.description,
          url: absoluteUrl(pathname),
          areaServed: ["US", "Worldwide"],
          provider: {
            "@type": "ProfessionalService",
            name: "TeraOnic Software Solutions",
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/teraonic-software-solutions-logo.png`,
            email: "info@teraonic.com",
          },
        },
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
