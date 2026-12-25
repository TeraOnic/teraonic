import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCheck,
  LuScale,
  LuFileText,
  LuLanguages,
  LuPhoneCall,
  LuMapPin,
  LuWallet,
} from "react-icons/lu";
import {
  TrustChips,
  CtaButton,
  SectionHeading,
  FaqList,
  ProcessJourney,
  Breadcrumb,
} from "../components/services/ServicePageBits";
import { lawFirmFaqs, lawFirmCostFaqs } from "../lawFirmData";
import webHeader from "../assets/web-development-header.webp";
import pricingIllustration from "../assets/pricing-illustration.webp";

// Law-firm landing page + cost guide. Same shell as the service detail
// pages: white full-height header, illustration blended in with no box
// edge, chips, one CTA, then short sections on the tinted background.

function PageShell({ breadcrumbName, eyebrow, heading, sub, chips, image, children }) {
  return (
    <main className="relative pb-20 md:pb-24 px-6 md:px-10 lg:px-12 overflow-hidden bg-primary/5">
      <div className="max-w-[1280px] mx-auto">
        <header className="relative left-1/2 -translate-x-1/2 w-screen px-6 md:px-10 lg:px-12 bg-white mb-20">
          <div className="max-w-[1280px] mx-auto flex flex-col justify-center min-h-[calc(100svh-5rem)] py-10">
            <Breadcrumb
              align="left"
              trail={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: breadcrumbName },
              ]}
            />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center">
              <div className="max-w-[560px] text-left">
                <p className="text-secondary text-xs font-bold tracking-[0.25em] uppercase">
                  {eyebrow}
                </p>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-primary mt-4">
                  {heading}
                </h1>
                <p className="text-lg text-gray-500 leading-relaxed mt-6 max-w-[46ch]">{sub}</p>
                <div className="mt-8">
                  <TrustChips align="left" chips={chips} />
                </div>
                <div className="mt-8">
                  <CtaButton align="left" />
                </div>
              </div>
              <div>
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="w-full h-auto max-h-[70svh] object-contain block mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </header>
        {children}
      </div>
    </main>
  );
}

function CheckCards({ items }) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 bg-white rounded-3xl border border-gray-200 shadow-sm p-6 font-medium text-primary"
        >
          <LuCheck size={20} className="text-secondary shrink-0" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function IncludedGrid({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => {
        const ItemIcon = item.icon;
        return (
          <article
            key={item.label}
            className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 text-center"
          >
            <span className="inline-flex bg-secondary/10 p-3 rounded-2xl">
              <ItemIcon size={24} className="text-secondary" aria-hidden="true" />
            </span>
            <h3 className="font-bold text-primary mt-4">{item.label}</h3>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.text}</p>
          </article>
        );
      })}
    </div>
  );
}

const lawFirmProcess = [
  { step: "Message", text: "Practice areas and towns you serve. Reply in one business day." },
  { step: "Free mockup", text: "A homepage concept, free. You judge it before committing." },
  { step: "Build", text: "Written scope, fixed quote, preview links as pages come together." },
  { step: "Launch", text: "Domain, hosting and code handed over in your name." },
];

export function LawFirmWebsiteDesign() {
  return (
    <PageShell
      breadcrumbName="Law Firm Website Design"
      eyebrow="For solo and small firms"
      heading="Law firm website design that brings in enquiries."
      sub="No website, a dead domain, or a site that looks its age? We build a clear site for your practice, and you see a free homepage mockup before you commit."
      chips={["Free homepage mockup", "Fixed quote first", "Reply in 1 business day"]}
      image={{
        src: webHeader,
        width: 1320,
        height: 659,
        alt: "Illustration of a business website in a browser window with growing enquiries",
      }}
    >
      <CheckCards
        items={[
          "Solo attorneys with no website",
          "Small firms with an outdated site",
          "A domain that stopped working",
        ]}
      />

      <section className="mt-24">
        <SectionHeading
          variant="index"
          eyebrow="Included"
          sub="The pages a prospective client actually checks before calling."
        >
          What your firm's site gets
        </SectionHeading>
        <IncludedGrid
          items={[
            {
              icon: LuScale,
              label: "Practice area pages",
              text: "One clear page per service, in plain language clients understand.",
            },
            {
              icon: LuFileText,
              label: "Intake and contact forms",
              text: "Short forms that ask the right first questions and land in your inbox.",
            },
            {
              icon: LuPhoneCall,
              label: "Click-to-call",
              text: "Your number visible and tappable on every page, especially on phones.",
            },
            {
              icon: LuMapPin,
              label: "Local details",
              text: "Office address, areas served and a link to your Google profile.",
            },
            {
              icon: LuLanguages,
              label: "Spanish option",
              text: "Key pages in English and Spanish, with forms in both languages.",
            },
            {
              icon: LuWallet,
              label: "Fixed quote",
              text: "Written scope and price agreed before building starts. No hourly meter.",
            },
          ]}
        />
      </section>

      <section className="mt-24 max-w-3xl mx-auto">
        <SectionHeading variant="index" eyebrow="Redesigns">
          Already have a site?
        </SectionHeading>
        <div className="space-y-4 text-gray-500 leading-relaxed">
          <p>
            Plenty of firms we speak to have a site that was built years ago, a domain that no
            longer loads, or a Google listing pointing at a page that is gone. A client who finds
            that usually calls the next firm on the list.
          </p>
          <p>
            We check what you still own, keep what works, and rebuild the rest. Your existing
            pages keep their addresses where that helps, so old links and search listings land in
            the right place.
          </p>
          <p>
            If many of your clients speak Spanish at home, say so in your first message. A
            bilingual homepage is easier to plan from the start than to bolt on later.
          </p>
        </div>
      </section>

      <section className="mt-24">
        <SectionHeading
          variant="index"
          eyebrow="Process"
          sub="Four steps, with your approval before anything is built."
        >
          How it works
        </SectionHeading>
        <ProcessJourney process={lawFirmProcess} />
      </section>

      <section className="mt-24 text-center">
        <SectionHeading
          variant="index"
          eyebrow="Cost"
          sub="What US agencies typically charge, what drives the price, and what a small firm can skip."
        >
          Wondering what it costs?
        </SectionHeading>
        <Link
          to="/law-firm-website-cost"
          className="inline-flex items-center gap-2 whitespace-nowrap bg-secondary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity"
        >
          Read the cost guide
          <LuArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <section className="mt-24">
        <SectionHeading variant="index" eyebrow="FAQ">
          Common questions
        </SectionHeading>
        <FaqList faqs={lawFirmFaqs} />
        <p className="text-center text-gray-500 mt-10">
          Building something other than a firm website?{" "}
          <Link
            to="/services/web-development"
            className="font-semibold text-secondary hover:underline underline-offset-4"
          >
            See web development
          </Link>
        </p>
      </section>
    </PageShell>
  );
}

const costRows = [
  {
    route: "DIY website builder",
    range: "$15 to $50 a month",
    get: "Templates, hosting and a domain bundled together.",
    watch: "Your time, and a site that looks like every other template.",
  },
  {
    route: "Freelancer or small studio",
    range: "$1,500 to $7,500 one-off",
    get: "A custom site, your practice areas, contact and intake forms.",
    watch: "Check who owns the domain and code when the job ends.",
  },
  {
    route: "US law-firm marketing agency",
    range: "$5,000 to $25,000 or more",
    get: "Design, copywriting and search marketing, usually bundled.",
    watch: "Monthly contracts, and sites you may not own if you leave.",
  },
];

export function LawFirmWebsiteCost() {
  return (
    <PageShell
      breadcrumbName="Law Firm Website Cost"
      eyebrow="Cost guide"
      heading="How much does a law firm website cost?"
      sub="Short answer: most small firms in the US are quoted somewhere between $1,500 and $25,000. The gap is not random. Here is what sits behind it."
      chips={["Free homepage mockup", "Fixed quote first", "No monthly contract"]}
      image={{
        src: pricingIllustration,
        width: 1320,
        height: 708,
        alt: "Illustration of a small coin growing into a thriving storefront with customers",
      }}
    >
      <section aria-label="Typical US price ranges">
        <SectionHeading
          variant="index"
          eyebrow="Typical ranges"
          sub="Market ranges for US firms, not a TeraOnic price list. Your quote depends on your pages and features."
        >
          What firms are usually quoted
        </SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {costRows.map((row) => (
            <article
              key={row.route}
              className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6"
            >
              <h3 className="font-bold text-primary">{row.route}</h3>
              <p className="text-2xl font-bold text-secondary mt-3">{row.range}</p>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">{row.get}</p>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                <span className="font-semibold text-primary">Watch out:</span> {row.watch}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-24 max-w-3xl mx-auto">
        <SectionHeading variant="index" eyebrow="Price drivers">
          What actually moves the price
        </SectionHeading>
        <div className="space-y-4 text-gray-500 leading-relaxed">
          <p>
            <span className="font-semibold text-primary">Pages and practice areas.</span> Five
            pages cost less than twenty. Each practice area page needs its own wording, and
            someone has to write it.
          </p>
          <p>
            <span className="font-semibold text-primary">Copywriting and photos.</span> If the
            agency writes every page and shoots your office, that time is in the quote. Supplying
            your own text and photos brings the price down.
          </p>
          <p>
            <span className="font-semibold text-primary">Features.</span> A contact form is
            standard. Online intake with conflict checks, payment links, a client portal or a full
            Spanish version each add real work.
          </p>
          <p>
            <span className="font-semibold text-primary">Marketing bundles.</span> Search
            marketing, review tools and monthly blog posts are ongoing services. They can be
            worth it, but they are not the website, and they should be priced separately so you
            can say no.
          </p>
        </div>
      </section>

      <section className="mt-24">
        <SectionHeading
          variant="index"
          eyebrow="Day one"
          sub="A small firm needs less than most quotes suggest."
        >
          Need now, skip for now
        </SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <article className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">
            <h3 className="font-bold text-primary">Worth paying for</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {[
                "Homepage that says who you help and where",
                "A page for each main practice area",
                "Attorney profile with credentials",
                "Click-to-call and a short intake form",
                "Fast loading on phones",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <LuCheck size={16} className="text-secondary shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">
            <h3 className="font-bold text-primary">Safe to skip at first</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {[
                "Chat widgets that pop up on every page",
                "A client portal before clients ask for one",
                "Large monthly blog packages",
                "Stock photo libraries and video shoots",
                "Custom illustrations on every page",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <LuCheck size={16} className="text-secondary shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <p className="text-gray-500 leading-relaxed max-w-3xl mx-auto mt-10">
          After launch, budget for the small recurring costs: your domain name each year, hosting,
          and occasional updates when your practice areas or team change. Ask any provider to put
          those figures in writing before you sign, including what happens to your site if you
          stop paying them.
        </p>
      </section>

      <section className="mt-24 max-w-3xl mx-auto text-center">
        <SectionHeading
          variant="index"
          eyebrow="Our quote"
          sub="We are a small studio, not a US marketing agency, and we do not tie your website to a monthly contract."
        >
          How we price a firm website
        </SectionHeading>
        <p className="text-gray-500 leading-relaxed">
          Send a message with your practice areas and the towns you serve. We reply within one
          business day, design a homepage mockup free of charge, and only then agree a written
          scope and a fixed quote. The domain, hosting and code end up in your name.
        </p>
        <div className="mt-8">
          <CtaButton />
        </div>
        <p className="text-gray-500 mt-10">
          Want the full picture first?{" "}
          <Link
            to="/law-firm-website-design"
            className="font-semibold text-secondary hover:underline underline-offset-4"
          >
            See law firm website design
          </Link>
        </p>
      </section>

      <section className="mt-24">
        <SectionHeading variant="index" eyebrow="FAQ">
          Common questions
        </SectionHeading>
        <FaqList faqs={lawFirmCostFaqs} />
      </section>
    </PageShell>
  );
}
