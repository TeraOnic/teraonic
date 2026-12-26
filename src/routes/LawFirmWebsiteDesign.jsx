import { Link } from "react-router-dom";
import {
  LuArrowDown, LuArrowRight, LuCheck, LuCircleCheck, LuLayoutTemplate,
  LuMail, LuScale, LuSearch, LuSmartphone, LuUserRound,
} from "react-icons/lu";
import { MOCKUP_URL, BILINGUAL_URL, REVIEW_URL, BOOKING_URL } from "../siteConfig";
import { lawFirmFaqs } from "../lawFirmData";
import { Breadcrumb, FaqList, TrustChips } from "../components/services/ServicePageBits";
import Testimonials from "../components/testimonials/Testimonials.component";
import preview from "../assets/law-firm-website-design-preview.webp";

const wrap = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12";
const heading = "section-title";
const link = "inline-flex items-center min-h-11 gap-2 text-sm font-semibold text-secondary hover:underline underline-offset-4";
const label = "text-secondary font-bold text-xs tracking-[0.18em] uppercase mb-3";

const features = [
  [LuLayoutTemplate, "Custom homepage", "Introduce your firm and show visitors how to reach you."],
  [LuUserRound, "Attorney profiles", "Give referrals a place to check your experience and credentials."],
  [LuScale, "Practice area pages", "Explain which cases you take and where you practice."],
  [LuSmartphone, "Mobile design", "Make pages easy to read and your number easy to tap."],
  [LuMail, "Consultation requests", "Send inquiries to your inbox through a short, tested form."],
  [LuSearch, "Search basics", "Give each page a clear title, useful headings and links to related pages."],
];

const steps = [
  ["Tell us about your firm", "Share your practice areas and the locations you serve."],
  ["Review your mockup", "Tell us what you like and what you’d change."],
  ["Approve the work", "Agree on the pages, features and fixed price before we build."],
  ["Launch your website", "We test the site and forms, publish with your approval and hand over access."],
];

function MockupLink() {
  return <Link className="action" to={MOCKUP_URL}>Free homepage mockup <LuArrowRight aria-hidden="true" /></Link>;
}

function Hero() {
  return (
    <header className={wrap + " pt-[5.25rem] lg:pt-32 pb-6 lg:pb-12 grid min-[800px]:grid-cols-2 items-center gap-4 lg:gap-10"}>
      <div>
        <div className="[&>nav]:mb-5 [&>nav]:text-xs sm:[&>nav]:text-sm">
          <Breadcrumb align="left" trail={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: "Website design" }]} />
        </div>
        <p className={label}>Legal website design</p>
        <h1 className="page-title">
          See your law firm’s new homepage before you pay.
        </h1>
        <p className="my-4 lg:my-5 text-gray-600 text-pretty leading-relaxed lg:text-lg">
          We design websites for solo attorneys and small law firms. Start with a free homepage mockup based on the cases you take and the places you serve.
        </p>
        <TrustChips align="left" chips={["No commitment", "Fixed price"]} />
        <div className="mt-5 flex flex-wrap items-center gap-x-4">
          <MockupLink />
          <Link className={link} to="/law-firm-website-design/#included">What’s included <LuArrowDown aria-hidden="true" /></Link>
        </div>
      </div>
      <img src={preview} alt="An attorney and a designer reviewing her proposed website on a monitor and phone."
        width="1320" height="880" fetchPriority="high" className="mx-auto w-full max-w-[16rem] min-[800px]:max-w-none" />
    </header>
  );
}

function GettingStarted() {
  return (
    <section className="bg-[#eff6fc]">
      <div className={wrap + " py-7 lg:py-10 grid gap-6 lg:gap-16 min-[800px]:grid-cols-2 items-center"}>
        <div>
          <h2 className={heading}>What you need to get started</h2>
          <ul className="mt-5 space-y-3 text-[15px] lg:text-base">
            {[
              ["No domain yet?", "We’ll help you choose a name and set it up in your account."],
              ["No website copy?", "Start with a few notes. We’ll help organize them into pages."],
              ["No technical experience?", "We handle setup, testing and launch."],
            ].map(([question, answer]) => (
              <li key={question} className="flex gap-2">
                <LuCircleCheck className="text-secondary shrink-0 mt-1" aria-hidden="true" />
                <div><strong className="inline font-bold">{question}</strong>{" "}<span className="inline text-gray-600">{answer}</span></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-primary p-5 lg:p-8 text-white">
          <p className="text-xs font-bold tracking-[0.15em] uppercase text-blue-200">Sample homepage</p>
          <h2 className="font-nura mt-3 text-2xl lg:text-3xl text-balance">How your homepage could guide a new client</h2>
          <p className="text-sm lg:text-base leading-relaxed text-white/90 my-4">For example, a parent looking for help with custody could find your family law services, check which counties you cover and request a consultation from their phone.</p>
          <Link to={MOCKUP_URL} className="action bg-white text-primary hover:bg-blue-50">Request my mockup <LuArrowRight aria-hidden="true" /></Link>
          <p className="mt-3 text-sm text-white/90">The free mockup covers the homepage only. You decide whether to have us build the site.</p>
        </div>
      </div>
    </section>
  );
}

function Included() {
  return (
    <section className={wrap + " py-8 lg:py-11"} id="included" tabIndex={-1}>
      <h2 className={heading + " text-center"}>What your website includes</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 mt-5 lg:mt-8 sm:gap-4 divide-y sm:divide-y-0 divide-gray-100">
        {features.map(([icon, title, text]) => {
          const Icon = icon;
          return (
            <article key={title} className="flex gap-3 py-3 sm:p-5 sm:border sm:border-gray-200 sm:rounded-2xl">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-600 mt-1">{text}</p>
              </div>
            </article>
          );
        })}
      </div>
      <p className="text-sm text-gray-600 mt-4 sm:text-center">Need English and Spanish pages or forms? Your firm supplies or approves the translations.{" "}
        <Link className="text-secondary font-semibold underline underline-offset-4" to={BILINGUAL_URL}>Free bilingual homepage mockup</Link>
      </p>
      <aside className="bg-[#eff6fc] rounded-2xl mt-6 p-5 lg:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-nura text-xl">Already have a website?</h2>
          <p className="mt-1 text-gray-600 text-sm">Send your link. We’ll check whether a few fixes could save you a rebuild.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 shrink-0">
          <Link className="action" to={REVIEW_URL}>Free website review</Link>
          <Link className={link} to="/services/law-firm-website-redesign/">Website redesign services <LuArrowRight aria-hidden="true" /></Link>
        </div>
      </aside>
    </section>
  );
}

function WorkingTogether() {
  return (
    <>
      <section className="bg-[#f5f7fa]">
        <div className={wrap + " py-8 lg:py-12 grid gap-6 min-[800px]:grid-cols-[0.8fr_1.2fr] items-center lg:gap-16"}>
          <div>
            <p className={label}>Working together</p>
            <h2 className={heading}>What we need from your firm</h2>
            <p className="mt-3 text-gray-600 leading-relaxed">Our founder, Muhammad Taqi, is your direct point of contact while we design and build your website.</p>
            <Link to="/about/" className={link}>About TeraOnic <LuArrowRight aria-hidden="true" /></Link>
          </div>
          <table className="bg-white text-sm lg:text-base w-full table-fixed text-left rounded-2xl overflow-hidden shadow-sm">
            <caption className="sr-only">Responsibilities for your law firm website</caption>
            <thead className="bg-secondary text-white">
              <tr><th scope="col" className="p-3 lg:px-5">You provide</th><th scope="col" className="p-3 lg:px-5">We handle</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Practice areas and locations", "Site structure and navigation"],
                ["Credentials and experience", "Attorney profile layout"],
                ["Phone and email", "Contact forms and call buttons"],
                ["Approval of legal wording", "Website setup and testing"],
              ].map(([input, work]) => (
                <tr key={input}><td className="p-3 lg:px-5">{input}</td><td className="p-3 lg:px-5 text-gray-600">{work}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className={wrap + " py-8 lg:py-11"}>
        <h2 className={heading + " text-center"}>How we design and launch your website</h2>
        <ol className="grid gap-5 my-6 lg:my-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="relative flex gap-3 lg:block lg:text-center">
              {i < 3 && <span aria-hidden="true" className="hidden lg:block absolute top-5 left-1/2 w-[calc(100%+1.25rem)] border-t border-blue-200" />}
              <span className="grid relative shrink-0 size-10 lg:mx-auto place-items-center bg-secondary text-white rounded-full font-bold">{i+1}</span>
              <div>
                <h3 className="font-bold lg:mt-4">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="text-center"><MockupLink /></div>
        <div className="mt-8 lg:mt-12 border border-blue-100 rounded-3xl p-5 lg:p-8 flex flex-col min-[800px]:flex-row min-[800px]:items-center justify-between gap-4">
          <div>
            <h2 className="font-nura text-2xl lg:text-3xl text-balance">What your quote covers</h2>
            <p className="text-gray-600 max-w-2xl mt-2 leading-relaxed">Your pages, features and language options determine the quote. We explain hosting and domain renewals upfront.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-sm font-semibold">
              {["Fixed price in writing", "No extras for agreed work", "You own your website"].map(item =>
                <li className="flex gap-2 items-center" key={item}><LuCheck className="text-secondary" aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
          <div className="shrink-0 flex flex-col items-center">
            <Link to={BOOKING_URL} className="action">Free consultation <LuArrowRight aria-hidden="true" /></Link>
            <Link className={link} to="/law-firm-website-cost/">Law firm website design costs</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function LawFirmWebsiteDesign() {
  return (
    <main className="text-primary">
      <Hero />
      <GettingStarted />
      <Included />
      <WorkingTogether />
      <Testimonials compact />
      <section className="px-5 py-8 lg:py-11">
        <h2 className={heading + " text-center mb-6"}>Website design FAQs</h2>
        <FaqList faqs={lawFirmFaqs} />
        <p className="text-center text-gray-600 text-sm mt-5">Want to reach more local clients?{" "}
          <Link className="font-semibold underline underline-offset-4 text-secondary" to="/services/law-firm-seo/">Explore local SEO for law firms</Link>
        </p>
      </section>
    </main>
  );
}
