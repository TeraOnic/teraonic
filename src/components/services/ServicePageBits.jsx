import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCheck,
  LuPlus,
  LuMessageSquare,
  LuClipboardCheck,
  LuHammer,
  LuRocket,
  LuBadgeCheck,
} from "react-icons/lu";
import { BOOKING_URL } from "../../siteConfig";
import pricingIllustration from "../../assets/pricing-illustration.webp";

export function TrustChips({ chips, align = "center" }) {
  return (
    <ul
      className={`flex flex-wrap gap-2 ${align === "left" ? "justify-start" : "justify-center"}`}
      aria-label="Good to know"
    >
      {chips.map((chip) => (
        <li
          key={chip}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1.5"
        >
          <LuCheck size={14} aria-hidden="true" />
          {chip}
        </li>
      ))}
    </ul>
  );
}

export function CtaButton({ align = "center" }) {
  return (
    <div className={align === "left" ? "text-left" : "text-center"}>
      <Link
        to={BOOKING_URL}
        className="inline-flex items-center gap-2 whitespace-nowrap bg-secondary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity"
      >
        Free Consultation
        <LuArrowRight size={18} aria-hidden="true" />
      </Link>
      <p className="text-sm text-gray-500 mt-3">
        Send a message. We reply within one business day. No booking needed.
      </p>
    </div>
  );
}

// Default keeps detail pages unchanged; variant="index" gives the
// /services index its tighter hierarchy (H2 clearly below the H1).
export function SectionHeading({ children, sub, eyebrow, variant }) {
  if (variant !== "index") {
    return (
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-nura text-primary">{children}</h2>
        {sub && <p className="text-gray-500 mt-3 max-w-2xl mx-auto">{sub}</p>}
      </div>
    );
  }
  return (
    <div className="text-center mb-10">
      {eyebrow && (
        <p className="text-secondary text-xs font-bold tracking-[0.25em] uppercase mb-3">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">{children}</h2>
      {sub && <p className="text-base text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">{sub}</p>}
    </div>
  );
}

export function FaqList({ faqs }) {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-secondary transition-colors"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-semibold text-primary [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <LuPlus
              size={20}
              aria-hidden="true"
              className="text-secondary shrink-0 transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="px-6 pb-6 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

const processIcons = [LuMessageSquare, LuClipboardCheck, LuHammer, LuRocket];

// Original process cards — detail pages unchanged.
export function ProcessSteps({ process }) {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {process.map((item, i) => (
        <li key={item.step} className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary text-white text-sm font-bold">
            {i + 1}
          </span>
          <h3 className="font-bold text-primary mt-4">{item.step}</h3>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

// /services index only — visual journey: connected path, numbered nodes,
// arrows, approval checkpoint.
export function ProcessJourney({ process }) {
  return (
    <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
      {/* connecting path (desktop) */}
      <span
        aria-hidden="true"
        className="hidden lg:block absolute top-[calc(50%+1.25rem)] -translate-y-1/2 left-[12%] right-[12%] h-1 rounded-full bg-gradient-to-r from-secondary/20 via-secondary to-secondary/20"
      />
      {process.map((item, i) => {
        const StepIcon = processIcons[i] || LuCheck;
        const isLast = i === process.length - 1;
        return (
          <li key={item.step} className="relative">
            <div className="relative bg-white rounded-3xl border border-gray-200 shadow-sm p-6 pt-0 mt-10 h-[calc(100%-2.5rem)] text-center hover:shadow-md hover:border-secondary/30 transition-all">
              <span className="relative -top-10 mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-white border-4 border-secondary/15 shadow-sm">
                <span className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary text-white">
                  <StepIcon size={26} aria-hidden="true" />
                </span>
                <span className="absolute -top-1 -right-1 flex items-center justify-center w-7 h-7 rounded-full bg-primary text-white text-xs font-bold ring-4 ring-white">
                  {i + 1}
                </span>
              </span>
              <div className="-mt-6">
                <h3 className="text-lg font-bold text-primary">{item.step}</h3>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{item.text}</p>
                {i === 1 && (
                  <span className="inline-flex items-center gap-1.5 mt-4 rounded-full bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1.5">
                    <LuBadgeCheck size={14} aria-hidden="true" /> You approve first
                  </span>
                )}
                {isLast && (
                  <span className="inline-flex items-center gap-1.5 mt-4 rounded-full bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1.5">
                    <LuCheck size={14} aria-hidden="true" /> Yours to own
                  </span>
                )}
              </div>
            </div>
            {!isLast && (
              <span
                aria-hidden="true"
                className="hidden lg:flex absolute top-[calc(50%+1.25rem)] -right-4 z-10 items-center justify-center w-8 h-8 -translate-y-1/2 rounded-full bg-white border border-gray-200 text-secondary shadow-sm"
              >
                <LuArrowRight size={16} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

// Pricing — /services index only. Plain split like the homepage tailored
// solutions section: illustration + short copy on the normal page
// background, no card, no chips. mix-blend-multiply drops the
// illustration's white background into the page tint, so no box edge.
export function PricingSection() {
  return (
    <section className="mt-32 md:mt-40 mb-16 md:mb-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <img
          src={pricingIllustration}
          alt="Illustration of a small coin growing into a thriving online storefront with customers"
          width="1320"
          height="708"
          loading="lazy"
          className="w-full h-auto mix-blend-multiply"
        />
        <div className="text-left">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">
            How pricing works
          </h2>
          <p className="text-gray-500 text-lg mt-4 max-w-md">
            You approve a written quote before work starts, so the price does not creep up.
          </p>
          <ul className="mt-6 space-y-3 font-medium text-primary">
            {["Fixed quote first", "No surprise bills"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary/10 shrink-0">
                  <LuCheck size={14} className="text-secondary" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Link
            to={BOOKING_URL}
            className="inline-flex items-center gap-2 whitespace-nowrap bg-secondary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity mt-8"
          >
            Free Consultation
            <LuArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Visible breadcrumb — only where a hierarchy exists (services section).
// Matches the BreadcrumbList JSON-LD in seo.js exactly.
export function Breadcrumb({ trail, align = "center" }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-10">
      <ol className={`flex flex-wrap items-center gap-2 ${align === "left" ? "justify-start" : "justify-center"}` }>
        {trail.map((item, i) => (
          <li key={item.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.path ? (
              <Link to={item.path} className="hover:text-secondary transition-colors">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-primary">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
