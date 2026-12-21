import { services, serviceBySlug, servicesIndexFaqs } from "./servicesData.js";

export const SITE_URL = "https://teraonic.com";

const STATIC_META = {
  "/": {
    title: "TeraOnic | Custom Software, Web & Mobile App Development",
    description:
      "TeraOnic Software Solutions builds custom software, websites, mobile apps and UI/UX design for businesses. Based in Islamabad, Pakistan.",
  },
  "/services": {
    title: "Web, App & AI Development Services | TeraOnic",
    description:
      "TeraOnic builds websites, mobile apps and AI features from Islamabad. Message us for a free consultation. Reply within one business day.",
  },
  "/about": {
    title: "About Us | TeraOnic Software Solutions",
    description:
      "TeraOnic Software Solutions is a software studio in Islamabad. We build custom software, websites, mobile apps and UI/UX design.",
  },
  "/contact": {
    title: "Contact Us | TeraOnic Software Solutions",
    description:
      "Get in touch with TeraOnic Software Solutions in Islamabad to discuss your custom software, website or mobile app project.",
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
  "/about",
  "/contact",
];

function normalize(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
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
      item: `${SITE_URL}${item.path}`,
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
      canonical: `${SITE_URL}${pathname}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          serviceType: service.serviceType,
          description: service.seoDescription,
          url: `${SITE_URL}${pathname}`,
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
    return {
      pathname,
      title: meta.title,
      description: meta.description,
      robots: "index, follow",
      canonical: `${SITE_URL}${pathname === "/" ? "/" : pathname}`,
      jsonLd,
    };
  }

  return {
    pathname,
    title: NOT_FOUND_META.title,
    description: NOT_FOUND_META.description,
    robots: "noindex, follow",
    canonical: `${SITE_URL}/404`,
    jsonLd: [],
  };
}
