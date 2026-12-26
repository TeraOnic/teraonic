import { createElement } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuClipboardCheck, LuKey, LuLifeBuoy, LuMonitorCheck } from "react-icons/lu";
import { Breadcrumb } from "../components/services/ServicePageBits";
import Testimonials from "../components/testimonials/Testimonials.component";
import { BOOKING_URL, CONTACT_EMAIL, MOCKUP_URL, WHATSAPP_URL } from "../siteConfig";

const wrap = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12";
const heading = "section-title";
const label = "font-bold uppercase tracking-[0.16em] text-xs text-secondary mb-3";
const inline = "text-secondary font-semibold underline decoration-secondary/30 underline-offset-4 hover:decoration-current";
const agreements = [
  [LuClipboardCheck, "What will the project cost?", "We put the scope, payment stages and fixed price in writing. There are no extra charges for the agreed work. We list hosting and license fees separately so you know what you’ll pay after launch."],
  [LuMonitorCheck, "What can we review before launch?", "You can try the website on your phone, check the attorney profiles and submit a test inquiry. Your firm approves all legal wording. For custom software, we walk through a fictional case together."],
  [LuKey, "Who owns the website?", "Your firm owns the website code and controls the domain and hosting accounts. At launch, we hand over access and show you which services need renewing."],
  [LuLifeBuoy, "What if we need changes later?", "Tell us what you expect to update, such as adding an attorney or opening another office. Before you sign, we’ll agree on which changes support covers and when we’d need to quote separately."],
];

function Introduction() {
  return <header className={wrap + " pt-[5.25rem] lg:pt-28 pb-9 lg:pb-14"}>
    <Breadcrumb align="left" trail={[{name: "Home", path: "/"}, {name: "About us"}]} />
    <div className="grid min-[820px]:grid-cols-[1.4fr_1fr] items-center gap-7 lg:gap-16">
      <div>
        <h1 className="page-title">About TeraOnic Software Solutions</h1>
        <div className="space-y-3 text-gray-600 leading-relaxed mt-5 lg:text-lg text-pretty">
          <p>TeraOnic Software Solutions is a web design and software development company based in Islamabad, Pakistan. Founded in 2025, we now focus on solo attorneys and small law firms in the United States.</p>
          <p>We design law firm websites and help people find local practices on Google. We also build custom software for the work that follows an inquiry, from assigning a callback to tracking a client’s payment plan.</p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/services/" className="action">Explore services <LuArrowRight aria-hidden="true" /></Link>
          <Link to={BOOKING_URL} className={inline + " py-3"}>Free consultation</Link>
        </div>
      </div>
      <aside className="bg-primary text-white rounded-3xl p-6 lg:p-9">
        <h2 className="font-nura text-2xl mb-4">What we do</h2>
        <ul className="divide-y divide-white/20">
          {[
            ["Law firm website design", "/law-firm-website-design/"],
            ["Website redesign", "/services/law-firm-website-redesign/"],
            ["Local SEO for law firms", "/services/law-firm-seo/"],
            ["Custom practice management software", "/services/legal-practice-management/"],
          ].map(([name, url]) => <li key={url}>
            <Link to={url} className="flex items-center justify-between gap-3 py-4 hover:underline underline-offset-4">
              {name}<LuArrowRight className="shrink-0 text-sky-200" aria-hidden="true" />
            </Link>
          </li>)}
        </ul>
      </aside>
    </div>
  </header>;
}

function Founder() {
  return <section className="bg-[#eff6fc]" id="founder" aria-labelledby="founder-name">
    <div className={wrap + " grid min-[820px]:grid-cols-[1.4fr_1fr] gap-6 lg:gap-14 items-center py-9 lg:py-14"}>
      <div>
        <p className={label}>Meet our founder</p>
        <h2 id="founder-name" className={heading}>Muhammad Taqi</h2>
        <p className="mt-2 font-semibold text-gray-700">Founder &amp; software engineer</p>
        <div className="mt-5 space-y-4 leading-relaxed text-gray-700 lg:text-lg">
          <p>Muhammad grew up sketching and painting. Studying software engineering changed how he judged a design. Even a beautiful website can leave someone wondering whether the firm handles their case or how to reach an attorney.</p>
          <p>He began freelancing in 2024 and founded TeraOnic in 2025 while still a student. He wanted to run his own business and build software that made everyday work easier for the people using it.</p>
          <p>Muhammad is your direct point of contact. He learns how your office works, makes the technical decisions and oversees development. You review the work with him to check that it solves the problem you started with.</p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link className="action" to={BOOKING_URL}>Talk to Muhammad <LuArrowRight aria-hidden="true" /></Link>
          <a className={inline} href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
        </div>
      </div>
      <figure className="w-full max-w-[19rem] min-[820px]:max-w-[24rem] mx-auto">
        <div className="relative overflow-hidden aspect-[4/5] rounded-3xl bg-slate-800 shadow-md">
          <img src="/muhammad-taqi-768.webp" width="768" height="1024"
            srcSet="/muhammad-taqi-360.webp 360w, /muhammad-taqi-768.webp 768w, /muhammad-taqi-1200.webp 1200w"
            sizes="(min-width: 820px) 546px, 432px" alt="Muhammad Taqi, founder and software engineer at TeraOnic"
            className="absolute max-w-none w-[142%] left-1/2 -translate-x-1/2 top-[-23%]" />
        </div>
      </figure>
    </div>
  </section>;
}

function PracticeFocus() {
  return <section className={wrap + " py-9 lg:py-14"}>
    <h2 className={heading}>Why we work with small law firms</h2>
    <div className="mt-5 grid min-[820px]:grid-cols-2 gap-6 lg:gap-14 text-gray-700 leading-relaxed">
      <div className="space-y-3">
        <p>Muhammad worked as an assistant to a US attorney. He saw how much of the attorney’s day went into running the office alongside client work. That experience led us to specialize in law firms in December 2026.</p>
        <p>We start website projects by asking which questions your office answers over and over. If callers often ask whether you handle custody cases in their county, that answer belongs on your family law page.</p>
        <Link className={inline} to="/law-firm-website-design/">See what goes into a law firm website</Link>
      </div>
      <div className="space-y-3">
        <p>For software projects, we ask you to walk us through a routine task using a fictional case. For instance, how does the person who takes a call let the attorney know a client needs a reply?</p>
        <p>Sometimes a shared task list in a tool you already use is enough. We check that first, before recommending a custom build.</p>
        <Link className={inline} to="/services/legal-practice-management/#payment-example">See a payment tracking example</Link>
      </div>
    </div>
  </section>;
}

export default function About() {
  return <main className="text-primary">
    <Introduction />
    <Founder />
    <PracticeFocus />
    <section className={wrap + " pb-9 lg:pb-14"}>
      <h2 className={heading + " text-center mb-7"}>What you can expect from us</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {agreements.map(([icon, title, text]) => <article key={title} className="rounded-2xl p-5 lg:p-7 border border-gray-200 flex items-start gap-4">
          <span className="shrink-0 rounded-xl bg-secondary/10 text-secondary p-2.5">{createElement(icon, {size: 22, "aria-hidden": true})}</span>
          <div><h3 className="font-bold text-lg">{title}</h3>
            <p className="mt-2 leading-relaxed text-gray-600 text-[15px] lg:text-base">{text}</p>
          </div>
        </article>)}
      </div>
      <Link to="/law-firm-website-cost/" className={inline + " mt-5 inline-block"}>How we price website projects</Link>
      <div className="mt-7 grid md:grid-cols-[1fr_auto] items-center gap-5 bg-primary text-white rounded-3xl p-6 lg:p-9">
        <div className="max-w-2xl">
          <h3 className="font-nura text-2xl">What to bring to a free consultation</h3>
          <p className="mt-3 leading-relaxed text-slate-200">For a website, tell us where you practice and which cases you handle. If you already have a site, send the link. We can prepare a free homepage mockup with no commitment.</p>
          <p className="mt-3 leading-relaxed text-slate-200">For software, describe one task you’d like to simplify using a fictional example. Leave out client names and case records.</p>
          <p className="mt-4">No commitment. You can also <a className="underline underline-offset-4" href={WHATSAPP_URL}>message us on WhatsApp</a>.</p>
        </div>
        <Link className="justify-self-start inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-primary rounded-xl px-4 py-3 text-sm font-bold" to={MOCKUP_URL}>Free homepage mockup <LuArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
    <Testimonials compact heading="What clients say about working with us" />
  </main>;
}
