import { createElement } from "react";
import { Link } from "react-router-dom";
import { LuArrowDown, LuArrowRight, LuCheck, LuMapPin, LuPhoneMissed, LuFileText, LuSearch } from "react-icons/lu";
import { SEO_URL, REVIEW_URL } from "../siteConfig";
import { Breadcrumb, FaqList, TrustChips } from "../components/services/ServicePageBits";
import Testimonials from "../components/testimonials/Testimonials.component";
import map from "../assets/local-seo-for-law-firms.webp";
import report from "../assets/seo-inquiries.webp";

const wrap = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12";
const block = wrap + " py-6 lg:py-12";
const split = block + " grid gap-6 lg:gap-14 md:grid-cols-2 items-center";
const heading = "section-title";
const label = "text-secondary font-bold text-xs tracking-[0.16em] uppercase mb-3";
const link = "inline-flex items-center min-h-11 gap-2 text-sm font-semibold text-secondary hover:underline underline-offset-4";
const body = "text-gray-600 text-[15px] lg:text-base leading-relaxed";
const concerns = [
  [LuMapPin, "Your office moved", "Google Maps still sends clients to your old address."],
  [LuPhoneMissed, "Calls come from outside your area", "Your practice pages leave out the counties you serve."],
  [LuFileText, "Reports only show clicks", "You can see traffic totals but can’t tell which pages led to inquiries."],
];
const searches = ["family lawyer near me", "divorce attorney in Austin", "lawyer for a car accident", "estate planning attorney near me"];
const factors = [
  ["Relevance", "How closely your profile and website match the service someone needs."],
  ["Distance", "How close your office is to the person searching or the location they specify."],
  ["Prominence", "How well known your firm is, including reviews and links from other sites."],
];
const sample = [
  ["Your office hours don’t match.", "Maps says you close at 5. Your site says 6. Correct the hours so callers know when to reach you."],
  ["Do you handle custody cases?", "Your family law page leaves parents guessing. If you take these cases, explain how you help."],
  ["Your divorce page has no phone number.", "Save visitors a trip back to the homepage. Add a tap-to-call link here."],
];

function CheckLink({ children = "Free SEO check", className = "action" }) {
  return <Link className={className} to={SEO_URL} state={{ fromSeoPage: true }}>{children} <LuArrowRight aria-hidden="true" /></Link>;
}

function Checklist({ items }) {
  return (
    <ul className="space-y-2 my-4 text-[15px] lg:text-base">
      {items.map(text => <li key={text} className="flex items-start gap-3">
        <LuCheck className="shrink-0 mt-1 text-secondary" aria-hidden="true" />{text}
      </li>)}
    </ul>
  );
}

function Hero({ service }) {
  return (
    <header className={wrap + " pt-[5.25rem] lg:pt-32 pb-6 lg:pb-12 grid min-[800px]:grid-cols-2 items-center gap-4 lg:gap-10"}>
      <div>
        <div className="[&>nav]:mb-5 [&>nav]:text-xs sm:[&>nav]:text-sm">
          <Breadcrumb align="left" trail={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: "Local SEO" }]} />
        </div>
        <p className={label}>{service.title}</p>
        <h1 className="page-title">{service.hero}</h1>
        <p className="my-4 text-gray-600 text-pretty leading-relaxed lg:text-lg">{service.heroSub}</p>
        <div className="max-[360px]:[&_li]:px-1.5"><TrustChips align="left" chips={service.chips} /></div>
        <div className="mt-5 flex flex-wrap items-center gap-x-4">
          <CheckLink />
          <Link className={link} to="/services/law-firm-seo/#included">What’s included <LuArrowDown aria-hidden="true" /></Link>
        </div>
      </div>
      <img src={map} width="1320" height="880" fetchPriority="high" className="mx-auto w-full max-w-[16rem] min-[800px]:max-w-none"
        alt="A courthouse marker on a city map beneath a local search bar." />
    </header>
  );
}

function Discovery() {
  return (
    <>
      <section className="bg-[#eff6fc]">
        <div className={wrap + " py-6 lg:py-9"}>
          <h2 className={heading + " text-center"}>Local search problems we check for</h2>
          <div className="grid md:grid-cols-3 gap-5 lg:gap-9 mt-6">
            {concerns.map(([icon, title, text]) => (
              <article key={title} className="flex gap-3">
                <span className="rounded-full bg-white p-3 h-fit text-secondary">{createElement(icon, { size: 20, "aria-hidden": true })}</span>
                <div><h3 className="font-bold">{title}</h3><p className="text-sm text-gray-600 mt-1 leading-relaxed">{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={split}>
        <div>
          <p className={label}>Example searches</p>
          <h2 className={heading}>What might a new client search for?</h2>
          <ul className="mt-5 grid gap-2 max-w-md">
            {searches.map(text => <li key={text} className="flex items-center gap-3 rounded-full border border-gray-200 px-4 py-2 shadow-sm text-sm">
              <LuSearch className="text-secondary shrink-0" aria-hidden="true" />{text}
            </li>)}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Why does Google show one law firm before another?</h2>
          <dl className={body + " mt-4 space-y-3"}>
            {factors.map(([term, text]) => <div key={term}>
              <dt className="inline font-bold text-primary">{term}. </dt><dd className="inline">{text}</dd>
            </div>)}
          </dl>
          <CheckLink className={link + " mt-2"}>How does my firm appear?</CheckLink>
        </div>
      </section>
    </>
  );
}

function FreeCheck() {
  return (
    <section id="included" tabIndex={-1} className="bg-[#eff6fc]">
      <div className={split}>
        <div>
          <p className={label}>Your free local SEO check</p>
          <h2 className={heading}>Three changes you can make yourself</h2>
          <p className={body + " mt-4"}>We use public information for the free check. You can keep the findings and decide whether you want help making changes.</p>
          <Checklist items={[
            "Local results for your practice area and city",
            "Your Google Maps listing, if you have one",
            "How your website explains the cases you take",
            "What nearby firms make easier to find",
          ]} />
          <CheckLink />
        </div>
        <article className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-primary text-white px-5 py-4 lg:px-7">
            <p className="text-xs font-bold tracking-widest text-sky-200 uppercase">Sample report · Fictional practice</p>
            <h3 className="font-nura text-xl mt-1">Family law SEO check</h3>
          </div>
          <ol className="px-5 lg:px-7 divide-y divide-gray-200">
            {sample.map(([finding, action], i) => (
              <li key={finding} className="flex items-start gap-3 py-3 sm:py-4">
                <span aria-hidden="true" className="rounded-full bg-sky-50 text-secondary font-bold text-sm grid place-items-center size-7 shrink-0">{i+1}</span>
                <div><h4 className="font-bold text-[15px]">{finding}</h4><p className="mt-1 text-sm leading-relaxed text-gray-600">{action}</p></div>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}

function PaidWork({ included }) {
  return (
    <>
      <section className={block}>
        <p className={label + " text-center"}>If you hire us</p>
        <h2 className={heading + " text-center"}>Local SEO services for law firms</h2>
        <p className={body + " text-center mt-3"}>Choose which changes you want us to make. Your written quote lists the work, the fixed price and the access we need.</p>
        <div className="mt-6 grid md:grid-cols-2 gap-x-12">
          {included.map(({ icon, label, text }) => (
            <article key={label} className="flex items-start gap-3 sm:gap-4 border-t border-gray-200 py-3 sm:py-4">
              <span className="rounded-xl bg-[#eff6fc] text-secondary p-3">{createElement(icon, { size: 21, "aria-hidden": true })}</span>
              <div><h3 className="font-bold">{label}</h3><p className="mt-1 text-gray-600 text-sm leading-relaxed">{text}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className={split + " pt-0!"}>
        <img src={report} width="1200" height="800" loading="lazy" className="mx-auto w-full max-w-[16rem] md:max-w-none"
          alt="An attorney and a specialist reviewing a local search report and ways clients contact the firm." />
        <div>
          <p className={label}>Reporting</p>
          <h2 className={heading}>Which searches lead to inquiries?</h2>
          <p className={body + " mt-4"}>With access to your reports, we can compare activity before and after the changes.</p>
          <Checklist items={[
            "Which searches led to website visits",
            "Which practice pages people visited",
            "Call button clicks and submitted consultation requests, where tracked",
          ]} />
          <p className={body}>Someone can tap the call button and hang up. Compare those clicks with the inquiries your office received, using totals without client names.</p>
        </div>
      </section>
    </>
  );
}

function Process({ steps }) {
  return (
    <section className={wrap + " pb-8 lg:pb-12"}>
      <div className="rounded-3xl bg-primary text-white p-5 lg:p-10">
        <h2 className={heading + " text-center"}>From the first check to a follow-up</h2>
        <ol className="mt-5 grid md:grid-cols-4 gap-4 lg:gap-9">
          {steps.map(({ step, text }, i) => (
            <li key={step} className="flex gap-3 md:flex-col">
              <span className="rounded-full bg-white text-secondary font-bold size-8 shrink-0 grid place-items-center">{i+1}</span>
              <div><h3 className="font-bold">{step}</h3><p className="mt-1 text-sm text-gray-200 leading-relaxed">{text}</p></div>
            </li>
          ))}
        </ol>
        <div className="text-center mt-6"><CheckLink className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-primary font-bold text-sm hover:bg-sky-100" /></div>
      </div>
      <ul className="mt-6 grid sm:flex sm:flex-wrap sm:justify-center gap-x-6 gap-y-2 text-sm font-semibold">
        {["You own your Google accounts", "You approve the work first", "Fixed price in writing", "No extra charges for the agreed work"].map(text =>
          <li key={text} className="flex gap-2 items-center"><LuCheck className="text-secondary shrink-0" aria-hidden="true" />{text}</li>)}
      </ul>
    </section>
  );
}

export default function LocalSeo({ service }) {
  return (
    <main className="text-primary">
      <Hero service={service} />
      <Discovery />
      <FreeCheck />
      <PaidWork included={service.included} />
      <Process steps={service.process} />
      <Testimonials compact heading="What clients say about working with us" />
      <section className={block}>
        <h2 className={heading + " text-center mb-5"}>Frequently asked questions</h2>
        <div className="max-sm:[&_summary]:py-3 max-sm:[&_summary]:text-sm"><FaqList faqs={service.faqs} /></div>
        <nav aria-label="Related services" className="flex flex-wrap justify-center gap-x-8 mt-5">
          <Link className={link} to="/law-firm-website-design/">New law firm website design <LuArrowRight aria-hidden="true" /></Link>
          <Link className={link} to={REVIEW_URL}>Free website review <LuArrowRight aria-hidden="true" /></Link>
        </nav>
      </section>
    </main>
  );
}
