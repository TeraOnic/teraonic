import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuMonitor, LuRefreshCw, LuLanguages, LuSearch } from "react-icons/lu";
import { BILINGUAL_URL, REDESIGN_URL, SEO_URL } from "../siteConfig";
import { servicesIndexFaqs } from "../servicesData";
import servicesHeader from "../assets/tailored-solutions.webp";
import {
  TrustChips,
  CtaButton,
  SectionHeading,
  FaqList,
  ProcessJourney,
} from "../components/services/ServicePageBits";

const websiteServices = [
  {
    title: "Law firm website design",
    icon: LuMonitor,
    description: "Give prospective clients a clear introduction to your firm. We organize your website around the legal services you provide and the questions people ask before contacting you.",
    label: "What’s included",
    items: ["Custom homepage design", "Individual practice area pages", "Attorney profiles and credentials", "Mobile-friendly layouts", "Consultation request forms", "Search-friendly page structure"],
    href: "/law-firm-website-design/",
    action: "Explore Law Firm Website Design",
  },
  {
    title: "Law firm website redesign",
    icon: LuRefreshCw,
    description: "Your website may need a few improvements or a complete rebuild. We start by reviewing what’s already there. If an existing page brings relevant visitors or has useful links pointing to it, we take that into account before making changes.",
    label: "What we review",
    items: ["Existing pages and content", "Mobile navigation and readability", "Broken links and outdated information", "Domain and hosting access", "Page addresses and redirects", "Contact forms and consultation requests"],
    href: REDESIGN_URL,
    action: "Request a Free Redesign Mockup",
  },
  {
    title: "Law firm SEO",
    icon: LuSearch,
    description: "People may know they need a divorce lawyer in their city without knowing your firm’s name. We help them find the page that answers their questions.",
    label: "What we work on",
    items: ["Local keyword research for your practice areas", "Page titles and content that match those searches", "Google Business Profile details", "Technical issues that keep pages out of search results", "Search terms and clicks in Google Search Console"],
    href: SEO_URL,
    action: "Get a free SEO consultation",
  },
  {
    title: "Bilingual law firm websites",
    icon: LuLanguages,
    description: "If your practice serves English and Spanish-speaking clients, visitors should be able to understand your services and contact your office in their preferred language.",
    label: "Available features",
    items: ["Dedicated English and Spanish pages", "Language switching between matching pages", "Bilingual contact forms", "Confirmation messages in both languages", "Search engine language configuration"],
    note: "Your firm supplies or approves the translated content and decides who responds to inquiries in each language.",
    href: BILINGUAL_URL,
    action: "Request a Free Bilingual Homepage Mockup",
  },
];

const practiceFeatures = [
  ["Case tracking", "Keep each matter’s notes, upcoming deadlines and assigned tasks together. See what changed while you were away from your desk."],
  ["Digital case files", "Open the latest draft, signed agreement or correspondence from the case it belongs to, on your phone or computer."],
  ["Payment follow-ups", "Track installments and flag overdue balances. Record the last conversation, assign the next reminder and see who needs a follow-up today."],
  ["Client intake", "Collect initial inquiries through your website. Route each request to the right person and carry the details into a new matter once your firm accepts it."],
];

const howItWorks = [
  { step: "Message", text: "Tell us about your practice and what you’d like to improve." },
  { step: "Review", text: "We assess your requirements and recommend a suitable approach." },
  { step: "Development", text: "You approve the written scope and review the work as it progresses." },
  { step: "Handover", text: "We test the agreed features and hand over your code and accounts." },
];

function ServiceCard({ service, number }) {
  const Icon = service.icon;
  return (
    <article className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-secondary/30 transition-all p-6 xl:p-8 flex flex-col">
      <div className="flex items-start justify-between">
        <span className="bg-secondary/10 p-4 rounded-2xl">
          <Icon size={32} className="text-secondary" aria-hidden="true" />
        </span>
        {number && <span className="text-sm text-gray-400 font-bold">0{number}</span>}
      </div>
      <h3 className="text-xl font-bold text-primary mt-5">{service.title}</h3>
      <p className="text-gray-500 mt-2 leading-relaxed">{service.description}</p>
      {service.label && <h4 className="font-semibold text-primary mt-5">{service.label}</h4>}
      <ul className="mt-4 space-y-2 text-sm text-gray-600">
        {service.items.map(item => (
          <li key={item} className="flex items-start gap-2">
            <LuCheck size={16} className="text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      {service.note && <p className="text-sm leading-relaxed text-gray-500 mt-5">{service.note}</p>}
      <Link to={service.href} className="mt-auto pt-6 text-balance inline-flex items-center gap-2 font-semibold text-secondary hover:underline underline-offset-4">
        {service.action}
        <LuArrowRight size={18} className="shrink-0" aria-hidden="true" />
      </Link>
    </article>
  );
}

export default function Services() {
  return (
    <main className="relative pb-20 md:pb-24 px-6 md:px-10 lg:px-12 overflow-hidden bg-primary/5">
      <div className="max-w-[1280px] mx-auto">
        {/* Header — full viewport height, white band so the illustration blends
            with no visible box edge. One left alignment edge for all copy. */}
        <header className="relative left-1/2 -translate-x-1/2 w-screen px-6 md:px-10 lg:px-12 bg-white mb-20">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center content-center min-h-[calc(100svh-5rem)] pt-28 pb-16 lg:pt-32">
            <div className="max-w-[560px] text-left">
              <p className="text-secondary text-xs font-bold tracking-[0.25em] uppercase">Our services</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-balance text-primary mt-4">
                Website design, SEO and software for law firms.
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mt-6 max-w-[46ch]">
                Launch or redesign your website, reach local clients through search or organize case files and payment follow-ups in one place.
              </p>
              <p className="text-lg text-gray-500 leading-relaxed mt-4 max-w-[46ch]">
                Choose the features that fit your practice.
              </p>
              <div className="mt-8">
                <TrustChips
                  align="left"
                  chips={["Direct founder access", "Written scope", "Full ownership"]}
                />
              </div>
              <div className="mt-8">
                <CtaButton align="left" />
              </div>
            </div>
            <div>
              <img
                src={servicesHeader}
                alt="Two people reviewing a website and dashboard on desktop and phone"
                width="1320"
                height="880"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </header>

        <section>
          <SectionHeading variant="index" eyebrow="Website design & SEO">
            Help local clients find your firm.
          </SectionHeading>
          <div className="grid md:grid-cols-2 gap-6">
            {websiteServices.map((service, index) => (
              <ServiceCard key={service.title} service={service} number={index + 1} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/services/web-development/" className="font-semibold text-secondary hover:underline">Explore website development</Link>
          </div>
        </section>

        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="Custom legal practice management software" sub="Tell us how a case moves through your office. We’ll tailor the screens, reminders and access for each role so your team can keep up from a phone or computer.">
            Your cases, files and payments in one place.
          </SectionHeading>
          <div className="grid sm:grid-cols-2 gap-6">
            {practiceFeatures.map(([title, text]) => (
              <article key={title} className="bg-white rounded-3xl border border-gray-200 p-7 shadow-sm">
                <h3 className="text-xl font-bold text-primary">{title}</h3>
                <p className="text-gray-500 mt-2 leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/services/legal-practice-management/" className="inline-flex items-center gap-2 font-semibold text-secondary hover:underline">
              Explore Practice Management <LuArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="mt-24 max-w-3xl mx-auto text-center">
          <SectionHeading variant="index" eyebrow="Free consultation" sub="Send us your website or describe a task that takes too much time, such as tracking overdue payments. We’ll recommend a practical starting point. Please leave out client names and case details.">
            What would make your workday easier?
          </SectionHeading>
          <Link to="/contact/" className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-6 py-4 rounded-xl hover:opacity-90">
            Request a Free Consultation <LuArrowRight aria-hidden="true" />
          </Link>
          <p className="mt-3 text-sm text-gray-500">
            Start by message. No booking required.{" "}
            <Link to="/services/consultation/" className="font-semibold text-secondary hover:underline">How it works</Link>
          </p>
        </section>

        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="How we work">You approve each step.</SectionHeading>
          <ProcessJourney process={howItWorks} />
        </section>

        {/* FAQ */}
        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="FAQ">Frequently asked questions</SectionHeading>
          <FaqList faqs={servicesIndexFaqs} />
        </section>
      </div>
    </main>
  );
}
