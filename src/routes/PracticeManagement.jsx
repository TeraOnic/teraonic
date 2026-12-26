import { createElement } from "react";
import { Link } from "react-router-dom";
import { LuArrowDown, LuArrowRight, LuCheck, LuClock, LuSmartphone, LuSettings2, LuLayers, LuClipboardCheck, LuShieldCheck } from "react-icons/lu";
import { Breadcrumb, FaqList } from "../components/services/ServicePageBits";
import { SOFTWARE_URL } from "../siteConfig";
import attorney from "../assets/attorney-payment-reminder.webp";
import folder from "../assets/digital-case-folder.webp";

const wrap = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12";
const block = wrap + " py-9 lg:py-14";
const split = block + " grid items-center md:grid-cols-2 gap-6 lg:gap-16";
const heading = "section-title";
const label = "text-secondary font-bold text-xs tracking-[0.14em] uppercase mb-3 text-balance";
const link = "inline-flex items-center min-h-11 gap-2 text-sm font-bold text-secondary hover:underline underline-offset-4";
const body = "text-gray-600 leading-relaxed text-pretty";
const benefits = [
  [LuSmartphone, "Phone and desktop", "Check records away from the office"],
  [LuSettings2, "Your case records", "Choose the features you need"],
  [LuLayers, "First version", "Begin with a single task"],
  [LuClipboardCheck, "Fixed price in writing", "No extra charges for agreed work"],
];

function Consultation({ children = "Discuss my software needs", topic = "", primary = false }) {
  return <Link to={SOFTWARE_URL} state={{ fromPracticePage: true, topic }} className={primary ? "action" : link}>
    {children} <LuArrowRight aria-hidden="true" />
  </Link>;
}

function List({ items }) {
  return <ul className="space-y-3 my-5">
    {items.map(item => <li className="flex gap-3 items-start" key={item}>
      <LuCheck className="mt-1 text-secondary shrink-0" aria-hidden="true" />{item}
    </li>)}
  </ul>;
}

function Hero({ service }) {
  return <>
    <header className={wrap + " pt-[5.25rem] lg:pt-32 pb-6 lg:pb-10 grid min-[800px]:grid-cols-2 items-center gap-4 lg:gap-10"}>
      <div>
        <div className="[&>nav]:mb-5 [&>nav]:text-xs [&>nav]:text-gray-600 max-[360px]:[&_li]:gap-1 max-[360px]:[&_ol]:gap-1">
          <Breadcrumb align="left" trail={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: "Practice management" }]} />
        </div>
        <p className={label}>For solo attorneys and small firms</p>
        <h1 className="page-title">{service.hero}</h1>
        <p className={body + " my-4 lg:text-lg"}>{service.heroSub}</p>
        <div className="flex flex-wrap gap-x-4 items-center">
          <Consultation primary />
          <Link to="/services/legal-practice-management/#payment-example" className={link}>See an example <LuArrowDown aria-hidden="true" /></Link>
        </div>
        <p className="text-sm text-gray-600 mt-2">No commitment. Start with one problem.</p>
      </div>
      <img src={attorney} alt="Attorney checking a payment reminder on his phone outside court." width="1200" height="800" fetchPriority="high"
        className="mx-auto w-full max-w-[18rem] min-[800px]:max-w-none motion-safe:animate-[practice-enter_500ms_ease-out]" />
    </header>
    <div className="bg-[#eff6fc]">
      <ul className={wrap + " py-6 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x divide-blue-200"}>
        {benefits.map(([Icon, title, text]) => <li key={title} className="sm:flex gap-3 lg:px-5 first:pl-0 last:pr-0">
          {createElement(Icon, { size: 22, className: "shrink-0 mb-2 text-secondary", "aria-hidden": true })}
          <div><strong className="text-sm sm:text-base">{title}</strong><p className="mt-1 text-sm text-gray-600">{text}</p></div>
        </li>)}
      </ul>
    </div>
  </>;
}

function Payments() {
  return <section className={split + " scroll-mt-20 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary"} id="payment-example" tabIndex={-1} aria-labelledby="payment-heading">
    <div>
      <p className={label}>Payment tracking and follow-ups</p>
      <h2 id="payment-heading" className={heading}>Track overdue installments and callbacks</h2>
      <p className={body + " mt-4"}>A client promises to pay on Friday. You spend the day in hearings. By Monday, nobody knows whether to call.</p>
      <List items={["See outstanding balances and partial payments.", "Record the date a client promised to pay.", "Check the last conversation and assign the next call."]} />
      <Consultation topic="Payments">Discuss payment tracking</Consultation>
    </div>
    <figure className="rounded-3xl border border-slate-200 overflow-hidden shadow-lg shadow-slate-200/50">
      <figcaption className="bg-primary px-5 sm:px-8 py-5 text-white">
        <span className="block text-xs font-bold uppercase tracking-widest text-sky-200 mb-2">Fictional payment example</span>
        <span className="flex flex-wrap items-center justify-between gap-3">
          <strong className="text-2xl sm:text-3xl">$400 outstanding</strong>
          <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 rounded-full py-1.5 px-3 text-xs font-bold">
            <LuClock aria-hidden="true" /> Follow-up due
          </span>
        </span>
      </figcaption>
      <dl className="px-5 sm:px-8 divide-y divide-slate-100 text-sm sm:text-base">
        {[["Agreed installment", "$600"], ["Payment recorded", "$200"], ["Promised date", "Friday"], ["Assigned to", "Office assistant"]].map(([key, value]) =>
          <div key={key} className="py-3 flex justify-between gap-3 max-[360px]:flex-col max-[360px]:gap-1"><dt className="text-gray-600">{key}</dt><dd className="font-bold min-[361px]:text-right">{value}</dd></div>)}
      </dl>
      <p className="bg-sky-50 text-sm leading-relaxed px-5 sm:px-8 py-4"><strong>Monday morning.</strong> The assistant checks for a new payment before calling, then logs the outcome and the next follow-up date.</p>
    </figure>
  </section>;
}

function Matters() {
  return <section className={split + " border-t border-gray-100"}>
    <div className="md:order-last">
      <p className={label}>Matter management software</p>
      <h2 className={heading}>Find the signed copy before a hearing</h2>
      <p className={body + " mt-4"}>Search by case number on your phone to open the signed agreement and check the latest hearing notes.</p>
      <p className={body + " mt-3"}>Once you accept a client, their intake details can carry over to the new case file.</p>
      <List items={["Keep drafts separate from signed copies.", "Assign each filing deadline to a staff member.", "Run a report of overdue tasks by attorney.", "Choose who can open each file."]} />
      <Consultation topic="Case files">Discuss case management</Consultation>
    </div>
    <img src={folder} width="1200" height="800" loading="lazy" className="w-full mx-auto max-w-xs md:max-w-none motion-safe:transition-transform motion-safe:hover:-translate-y-1" alt="Signed agreement in a digital case folder linked to a phone calendar." />
  </section>;
}

function Comparison() {
  return <section className="bg-[#eff6fc]">
    <div className={block}>
      <h2 className={heading + " text-center"}>Should you buy or build your own software?</h2>
      <div className="mt-7 grid md:grid-cols-2 gap-4">
        <article className="bg-white rounded-2xl p-5 lg:px-8 border border-slate-200">
          <h3 className="font-bold text-lg">When to buy an existing product</h3>
          <List items={["You need something ready to use.", "The standard features cover your daily work.", "The subscription fits your budget."]} />
        </article>
        <article className="bg-white rounded-2xl p-5 lg:px-8 border border-secondary/40">
          <h3 className="font-bold text-lg text-secondary">When to consider a custom build</h3>
          <List items={["Staff enter the same details in several systems.", "You still track payment promises in a spreadsheet.", "Your tools can’t handle the steps your firm follows."]} />
        </article>
      </div>
      <div className="text-center mt-5">
        <p className={body}>Already using software you like? We’ll check whether you can fix the gap without replacing it.</p>
        <Consultation>Get a free consultation</Consultation>
      </div>
    </div>
  </section>;
}

function Process({ steps }) {
  return <section className={block}>
    <p className={label + " text-center"}>How it works</p>
    <h2 className={heading + " text-center"}>Planning and testing your software</h2>
    <ol className="grid md:grid-cols-4 mt-8">
      {steps.map(({ step, text }, i) => <li key={step} className="relative flex md:block gap-4 md:text-center pb-5 md:pb-0 md:px-3">
        {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-5 top-5 h-full w-px md:h-px md:w-full md:left-1/2 bg-blue-200" />}
        <span className="relative grid place-items-center shrink-0 rounded-full size-10 bg-secondary text-white font-bold mx-auto">{i+1}</span>
        <div className="flex-1"><h3 className="font-bold md:mt-4 mb-2">{step}</h3><p className="text-sm leading-relaxed text-gray-600">{text}</p></div>
      </li>)}
    </ol>
    <div className="text-center md:mt-6"><Consultation primary /></div>
  </section>;
}

function Access() {
  return <section className={wrap}>
    <div className="bg-primary text-white [&_a]:text-sky-200 p-6 lg:p-10 rounded-3xl grid md:grid-cols-2 gap-6 items-center">
      <div>
        <LuShieldCheck size={34} aria-hidden="true" className="text-sky-200 mb-4" />
        <h2 className={heading}>Who can see your clients’ files?</h2>
        <p className="mt-4 text-slate-200">Your firm decides who needs access. Before using real records, we agree in writing on permissions, backups and who handles recovery. Use a fictional example during planning.</p>
        <Consultation>Discuss your requirements</Consultation>
      </div>
      <div className="text-slate-100 [&_svg]:text-sky-300">
        <List items={["Which staff members can open each record?", "Where will the data and backups live?", "How will we recover lost files?", "Can you export records if you switch providers?", "Who has access during maintenance?"]} />
      </div>
    </div>
  </section>;
}

export default function PracticeManagement({ service }) {
  return <main className="text-primary">
    <Hero service={service} />
    <Payments />
    <Matters />
    <Comparison />
    <Process steps={service.process} />
    <Access />
    <section className={block}>
      <h2 className={heading + " text-center mb-6"}>Common questions about custom legal software</h2>
      <FaqList faqs={service.faqs} />
      <nav aria-label="Related services" className="mt-5 flex flex-wrap justify-center gap-x-6">
        <Link className={link} to="/law-firm-website-design/">Law firm website design <LuArrowRight aria-hidden="true" /></Link>
        <Link className={link} to="/services/">Explore all services <LuArrowRight aria-hidden="true" /></Link>
      </nav>
    </section>
  </main>;
}
