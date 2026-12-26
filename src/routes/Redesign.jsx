import { createElement } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuArrowDown, LuPhoneMissed, LuMonitor, LuUsers, LuCheck, LuWrench, LuLayoutTemplate } from "react-icons/lu";
import { REVIEW_URL, REDESIGN_URL } from "../siteConfig";
import { Breadcrumb, FaqList, TrustChips } from "../components/services/ServicePageBits";
import Testimonials from "../components/testimonials/Testimonials.component";
import comparison from "../assets/website-redesign.webp";
import transition from "../assets/website-transition.webp";

const wrap = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12";
const block = wrap + " py-6 sm:py-8 lg:py-14";
const heading = "section-title";
const label = "text-secondary font-bold text-xs tracking-[0.16em] uppercase mb-3";
const link = "inline-flex items-center min-h-11 gap-2 text-sm font-semibold text-secondary hover:underline underline-offset-4";
const signs = [
  [LuPhoneMissed, "Visitors rarely call", "Your site gets traffic, but few people request a consultation."],
  [LuMonitor, "You hesitate to share your link", "Your firm has grown. Your website still shows the practice you started with."],
  [LuUsers, "Referrals land on an old bio", "Someone searches for an attorney by name and finds an outdated office number."],
];
const choices = [
  [LuWrench, "A few fixes may be enough", [
    "Your number is hard to find.",
    "Your contact form is too long.",
    "A few attorney bios are outdated.",
    "Key pages are buried in the menu.",
  ]],
  [LuLayoutTemplate, "A redesign may make sense", [
    "Most pages are hard to use on a phone.",
    "The site attracts cases you no longer take.",
    "Clients can’t find the right attorney.",
    "Even small updates require a developer.",
  ]],
];
const safeguards = [
  ["Domain", "Keep your website address if you control the domain."],
  ["Search traffic", "We check valuable pages and plan redirects for links that change."],
  ["Content", "Keep the practice pages, articles and bios that still serve your firm."],
  ["Email", "We check your email settings before changing domain records."],
  ["Current site", "Where possible, we build separately while your site stays online."],
];

function ReviewButton() {
  return <Link className="action" to={REVIEW_URL}>Free website review <LuArrowRight aria-hidden="true" /></Link>;
}

function Hero({ service }) {
  return (
    <header className={wrap + " pt-[5.25rem] lg:pt-32 pb-6 lg:pb-12 grid min-[800px]:grid-cols-2 items-center gap-4 lg:gap-10"}>
      <div>
        <div className="[&>nav]:mb-5 [&>nav]:text-xs sm:[&>nav]:text-sm">
          <Breadcrumb align="left" trail={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: "Website redesign" }]} />
        </div>
        <p className={label}>{service.title}</p>
        <h1 className="page-title">{service.hero}</h1>
        <p className="my-4 text-gray-600 text-pretty leading-relaxed lg:text-lg">{service.heroSub}</p>
        <div className="max-[360px]:[&_li]:px-1.5"><TrustChips align="left" chips={service.chips} /></div>
        <div className="mt-5 flex flex-wrap items-center gap-x-4">
          <ReviewButton />
          <Link className={link} to="/services/law-firm-website-redesign/#included">What’s included <LuArrowDown aria-hidden="true" /></Link>
        </div>
      </div>
      <img src={comparison} width="1320" height="880" fetchPriority="high" className="mx-auto w-full max-w-[16rem] min-[800px]:max-w-none"
        alt="An attorney comparing a crowded law firm homepage with a simpler redesign." />
    </header>
  );
}

function Decision() {
  return (
    <>
      <section className="bg-[#eff6fc]">
        <div className={wrap + " py-6 lg:py-10"}>
          <h2 className={heading + " text-center"}>Signs your website needs attention</h2>
          <div className="grid md:grid-cols-3 gap-5 lg:gap-10 mt-6">
            {signs.map(([Icon, title, text]) => (
              <article key={title} className="flex gap-3">
                <span className="rounded-full bg-white p-3 h-fit text-secondary">{createElement(Icon, { size: 20, "aria-hidden": true })}</span>
                <div><h3 className="font-bold">{title}</h3><p className="text-sm text-gray-600 mt-1 leading-relaxed">{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={"mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 py-6 sm:py-8 lg:py-14"}>
        <h2 className={heading + " text-center"}>Small fixes or a full redesign?</h2>
        <div className="grid md:grid-cols-2 mt-6 rounded-3xl overflow-hidden border border-gray-200 shadow-sm">
          {choices.map(([Icon, title, items]) => (
            <article key={title} className="px-5 py-4 lg:p-8 last:bg-primary last:text-white">
              <h3 className="font-bold lg:text-xl flex gap-3 items-center">{createElement(Icon, { className: "shrink-0 text-sky-500", "aria-hidden": true })}{title}</h3>
              <ul className="mt-4 text-sm lg:text-base divide-y divide-current/10">
                {items.map(item => <li key={item} className="py-1.5 md:py-2">{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-4 text-center">
          Unsure which fits your firm?{" "}
          <Link to={REVIEW_URL} className={link}>Review my website <LuArrowRight aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}

function Review({ included }) {
  return (
    <section className="bg-[#eff6fc]" id="included" tabIndex={-1}>
      <div className={block}>
        <h2 className={heading + " text-center"}>What’s included in your free website review?</h2>
        <div className="mt-5 grid gap-2 sm:gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {included.map(({ icon: Icon, label, text }) => (
            <article key={label} className="bg-white rounded-2xl px-4 py-3 lg:p-6 shadow-sm">
              <h3 className="flex gap-3 items-center font-bold">{createElement(Icon, { size: 20, className: "text-secondary", "aria-hidden": true })}{label}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
        <div className="text-center mt-6">
          <p className="mb-4">A public link is enough for the review. We’ll ask before testing a live form.</p>
          <ReviewButton />
        </div>
      </div>
    </section>
  );
}

function Transition() {
  return (
    <section className={block + " grid md:grid-cols-2 gap-6 lg:gap-16 items-center"}>
      <img loading="lazy" src={transition} width="1320" height="880" className="w-full max-w-[13rem] md:max-w-none mx-auto"
        alt="A law firm website with icons for its domain, business email and existing files." />
      <div>
        <p className={label}>Website redesign services</p>
        <h2 className={heading}>What happens to your existing website?</h2>
        <ul className="mt-4 space-y-2 lg:space-y-3 text-[15px] lg:text-base">
          {safeguards.map(([name, text]) => (
            <li key={name} className="flex gap-3">
              <LuCheck className="shrink-0 mt-1 text-secondary" aria-hidden="true" />
              <div><strong className="inline font-bold">{name}. </strong><span className="inline text-gray-600">{text}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process({ steps }) {
  return (
    <div className={wrap}>
      <section className="rounded-3xl bg-primary text-white p-6 lg:p-10 grid md:grid-cols-2 gap-5 lg:gap-12 items-center">
        <div>
          <p className={label + " text-sky-200"}>Homepage mockup</p>
          <h2 className={heading}>Compare your homepage with a new design</h2>
          <p className="mt-3 text-gray-200">Imagine a visitor who has to open the menu to find your phone number. A new homepage could put a call button beside the cases you handle and the counties you serve. Ask for a mockup to see how that would look for your firm.</p>
        </div>
        <div>
          <ul className="mb-5 space-y-2 text-[15px]">
            {["Open both designs on your phone.", "Tell us what you’d like to change.", "You can decline without paying."].map(text =>
              <li className="flex gap-2" key={text}><LuCheck className="text-sky-300 shrink-0 mt-1" aria-hidden="true" />{text}</li>)}
          </ul>
          <Link className="inline-flex items-center justify-center gap-2 bg-white text-primary rounded-xl px-4 py-3 font-bold text-sm hover:bg-sky-100" to={REDESIGN_URL}>Free homepage mockup <LuArrowRight aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="py-6 sm:py-9 lg:py-14">
        <h2 className={heading + " text-center"}>From your current website to launch</h2>
        <ol className="mt-7 grid md:grid-cols-4">
          {steps.map(({ step, text }, i) => (
            <li key={step} className="relative flex gap-4 pb-4 last:pb-0 md:pb-0 md:flex-col md:items-center md:text-center md:px-3 before:absolute before:bg-gray-200 before:w-px before:left-5 before:top-5 before:h-full last:before:hidden md:before:w-full md:before:h-px md:before:left-1/2">
              <span className="relative bg-secondary text-white rounded-full size-10 shrink-0 grid place-items-center font-bold">{i+1}</span>
              <div><h3 className="font-bold">{step}</h3><p className="text-sm text-gray-600 leading-relaxed mt-1">{text}</p></div>
            </li>
          ))}
        </ol>
        <ul className="border-t border-gray-200 mt-5 pt-4 grid sm:flex sm:flex-wrap sm:justify-center gap-x-6 gap-y-2 text-sm font-semibold">
          {["Talk to the founder", "Approve the design first", "No extra charges for the agreed work", "Own your website and code"].map(t =>
            <li key={t} className="flex gap-2 items-center"><LuCheck className="text-secondary shrink-0" aria-hidden="true" />{t}</li>)}
        </ul>
      </section>
    </div>
  );
}

export default function Redesign({ service }) {
  return (
    <main className="text-primary">
      <Hero service={service} />
      <Decision />
      <Review included={service.included} />
      <Transition />
      <Process steps={service.process} />
      <Testimonials compact heading="What clients say about working with us" />
      <section className={block}>
        <h2 className={heading + " text-center mb-5"}>Law firm website redesign FAQs</h2>
        <div className="max-sm:[&_summary]:py-3 max-sm:[&_summary]:text-sm"><FaqList faqs={service.faqs} /></div>
        <nav aria-label="Related services" className="flex flex-wrap justify-center gap-x-8 mt-6">
          <Link className={link} to="/law-firm-website-design/">New law firm website design <LuArrowRight aria-hidden="true" /></Link>
          <Link className={link} to="/services/law-firm-seo/">Local SEO for law firms <LuArrowRight aria-hidden="true" /></Link>
        </nav>
      </section>
    </main>
  );
}
