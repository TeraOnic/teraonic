import { createElement } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowDown, LuArrowRight, LuCheck, LuLanguages, LuMessageSquare,
  LuClipboardCheck, LuFileCheck, LuListChecks,
} from "react-icons/lu";
import { BILINGUAL_URL, BOOKING_URL, SOFTWARE_URL } from "../siteConfig";
import { serviceDirectory, servicesIndexFaqs } from "../servicesData";
import servicesHeader from "../assets/law-firm-websites-and-software.webp";
import { Breadcrumb, FaqList, TrustChips } from "../components/services/ServicePageBits";
import PracticePreview from "../components/services/PracticePreview";

const container = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12";
const heading = "section-title";
const textLink = "inline-flex min-h-11 items-center justify-center gap-2 text-secondary text-sm font-semibold hover:underline underline-offset-4";
const process = [
  [LuMessageSquare, "Tell us what you need", "Share your website or describe a task that takes too much time."],
  [LuClipboardCheck, "Compare your options", "Use the mockup, review or software proposal to decide what’s worth doing."],
  [LuFileCheck, "Approve the scope", "Decide what to include and agree on a fixed price in writing."],
  [LuListChecks, "Review the work", "Check the changes and ask questions before we hand over the finished work."],
];
const features = [
  ["Assign the callback", "Choose who follows up on the request."],
  ["Open the case", "Reuse contact details once you accept the client."],
  ["Track the next step", "Assign a due date or a payment reminder."],
];

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article id={service.id} tabIndex={-1} aria-labelledby={service.id + "-name"}
      className="flex flex-col rounded-3xl bg-white border border-gray-200 shadow-sm px-5 pt-5 pb-3 sm:p-6 xl:p-8">
      <h3 id={service.id + "-name"} className="flex gap-3 items-center font-bold text-secondary text-sm sm:text-base">
        <span className="grid place-items-center size-10 rounded-xl bg-secondary/10 shrink-0">{createElement(Icon, { size: 22, "aria-hidden": true })}</span>
        {service.name}
      </h3>
      <p className="font-nura text-xl lg:text-2xl mt-4 text-balance">{service.title}</p>
      <ul className="my-4 space-y-2 text-[15px] lg:text-base text-gray-600">
        {service.benefits.map(item => (
          <li key={item} className="flex gap-2"><LuCheck className="text-secondary shrink-0 mt-1" aria-hidden="true" />{item}</li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col xl:flex-row items-center justify-between xl:gap-3 border-t border-gray-100 pt-4">
        <Link to={service.contact} className="action w-full xl:w-auto">{service.offer}</Link>
        <Link to={service.url} className={textLink}>{service.details} <LuArrowRight aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <main className="text-primary">
      <header className={container + " pt-[5.25rem] lg:pt-32 pb-5 lg:pb-12 grid min-[800px]:grid-cols-[1.1fr_1fr] gap-5 lg:gap-12 items-center"}>
        <div>
          <div className="[&>nav]:mb-4"><Breadcrumb align="left" trail={[{ name: "Home", path: "/" }, { name: "Services" }]} /></div>
          <h1 className="page-title">
            Website design, SEO and software for law firms
          </h1>
          <p className="my-4 lg:my-5 text-gray-600 leading-relaxed lg:text-lg text-pretty">
            If your site gets visits but few calls, start with a website review. If people struggle to find you on Google, request a local SEO check. For help managing cases, explore custom software.
          </p>
          <TrustChips align="left" chips={["No commitment", "Fixed prices"]} />
          <div className="mt-5 lg:mt-6 flex flex-wrap items-center gap-x-3 lg:gap-x-5">
            <Link to={BOOKING_URL} className="action max-[360px]:px-3">Free consultation</Link>
            <Link to="/services/#options" className={textLink}>View services <LuArrowDown aria-hidden="true" /></Link>
          </div>
          <p className="mt-3 text-sm text-gray-600">Planning a website? <Link to="/law-firm-website-cost/" className="text-secondary font-semibold underline underline-offset-4">Compare website costs</Link></p>
        </div>
        <img src={servicesHeader} alt="An attorney reviewing a case file beside a law firm website and a phone calendar."
          width="1320" height="880" fetchPriority="high" className="mx-auto w-full max-w-[18rem] min-[800px]:max-w-none" />
      </header>

      <div className="bg-[#f4f7fb] py-7 lg:py-14">
        <section className={container} id="options" tabIndex={-1}>
          <h2 className={heading + " text-center max-sm:text-[1.375rem]"}>Which service do you need?</h2>
          <nav aria-label="Jump to a service" className="grid grid-cols-2 gap-2 mt-5 min-[800px]:hidden">
            {serviceDirectory.map(({ id, short, icon: Icon }) => (
              <Link key={id} to={"/services/#" + id} className="flex min-w-0 items-center justify-center gap-1.5 px-1 text-center [&>svg]:shrink-0 rounded-xl border border-blue-100 bg-white min-h-11 text-[13px] text-secondary font-semibold hover:border-secondary">
                {createElement(Icon, { "aria-hidden": true })}{short}
              </Link>
            ))}
          </nav>
          <div className="grid min-[800px]:grid-cols-2 gap-4 lg:gap-6 mt-5 lg:mt-8">
            {serviceDirectory.map(service => <ServiceCard key={service.id} service={service} />)}
          </div>
          <aside className="mt-5 flex flex-col min-[800px]:flex-row gap-3 lg:gap-5 min-[800px]:items-center rounded-2xl bg-white border border-blue-100 p-5 lg:p-7">
            <LuLanguages size={30} className="text-secondary shrink-0" aria-hidden="true" />
            <div className="grow">
              <h3 className="font-nura text-xl">Bilingual law firm websites</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">Visitors can switch between English and Spanish pages and contact forms. Your firm supplies or approves the translations.</p>
            </div>
            <Link className={textLink + " shrink-0"} to={BILINGUAL_URL}>Free bilingual mockup <LuArrowRight aria-hidden="true" /></Link>
          </aside>
        </section>
      </div>

      <section className="bg-[#e9f4ff] py-9 lg:py-16">
        <div className={container + " grid min-[800px]:grid-cols-[0.9fr_1.1fr] items-center gap-6 lg:gap-14"}>
          <div className="max-w-xs mx-auto min-[800px]:max-w-none"><PracticePreview /></div>
          <div>
            <p className="text-secondary font-bold text-xs uppercase tracking-[0.15em] mb-3">Case management</p>
            <h2 className={heading}>From the first inquiry to an open case</h2>
            <p className="my-4 text-gray-600">A consultation form can give your staff a head start on a new matter.</p>
            <dl className="space-y-3">
              {features.map(([title, detail]) => (
                <div key={title} className="text-[15px] lg:text-base leading-relaxed">
                  <dt className="inline font-bold">{title}.</dt>{" "}
                  <dd className="inline text-gray-600">{detail}</dd>
                </div>
              ))}
            </dl>
            <Link className="action mt-6" to={SOFTWARE_URL}>Discuss my software needs <LuArrowRight aria-hidden="true" /></Link>
            <p className="text-sm text-gray-600 mt-3">Please leave out client names and confidential case details.</p>
          </div>
        </div>
      </section>

      <div className={container + " py-7 lg:py-14"}>
        <aside className="flex flex-col min-[800px]:flex-row gap-5 justify-between items-start min-[800px]:items-center rounded-3xl border border-blue-100 p-6 lg:p-8">
          <div>
            <h2 className="font-nura text-2xl">Choosing between two services?</h2>
            <p className="text-gray-600 mt-2">Send us your website or describe a problem at the office. We’ll suggest a place to start.</p>
          </div>
          <div className="shrink-0 text-center">
            <Link className="action" to={BOOKING_URL}>Free consultation <LuArrowRight aria-hidden="true" /></Link>
            <p className="text-sm text-gray-600 mt-2">No booking or commitment required.</p>
          </div>
        </aside>
        <section className="mt-12 lg:mt-16">
          <h2 className={heading + " text-center"}>From your first inquiry to handover</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 mt-7 lg:mt-10 gap-6">
            {process.map(([Icon, title, text], index) => (
              <li key={title} className="flex gap-4 lg:block lg:text-center">
                <span className="relative grid place-items-center size-11 lg:size-14 lg:mx-auto shrink-0 rounded-full border-2 border-secondary text-secondary">
                  {createElement(Icon, { size: 22, "aria-hidden": true })}
                  <span className="absolute -top-2 -right-1 bg-secondary rounded-full text-xs font-bold text-white size-5 grid place-items-center">{index + 1}</span>
                </span>
                <div>
                  <h3 className="font-nura text-lg lg:mt-4">{title}</h3>
                  <p className="text-gray-600 mt-1 text-sm leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="text-center mt-7">
            <Link to={BOOKING_URL} className="action">Free consultation <LuArrowRight aria-hidden="true" /></Link>
            <p className="mt-3 text-sm text-gray-600">No extra charges for the agreed work.</p>
          </div>
        </section>
      </div>
      <section className="bg-[#f4f7fb] px-5 py-10 lg:py-16">
        <h2 className={heading + " mb-7 text-center"}>Frequently asked questions</h2>
        <FaqList faqs={servicesIndexFaqs} />
      </section>
    </main>
  );
}
