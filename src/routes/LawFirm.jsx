import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck, LuFileText } from "react-icons/lu";
import { Breadcrumb, FaqList } from "../components/services/ServicePageBits";
import { lawFirmCostFaqs } from "../lawFirmData";
import { MOCKUP_URL, BOOKING_URL } from "../siteConfig";

const wrap = "mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12";
const examples = [
  ["Cider · Website launch", "Up to five pages. Optional care with hosting and edits costs $49 per month.", "$499 at launch"],
  ["Web Designer Factory · Solo attorney", "Up to five pages, including a bio and contact page", "From $2,900"],
  ["Web Designer Factory · Small firm", "Six to ten pages covering attorneys and practice areas", "$3,900–$7,500"],
  ["Web Designer Factory · Redesign", "Redesign or move an existing site", "$2,900–$6,000"],
  ["PaperStreet · Essentials", "Template with hosting, support and platform fees for year one", "From about $3,000"],
  ["PaperStreet · Plus", "Custom homepage with preset layouts for other pages", "From $9,500"],
  ["LawTally · Solo", "Managed site with edits for one or two attorneys. Twelve monthly payments total $4,788.", "$399/month"],
];
const questions = [
  "Which pages will you write, design and build?",
  "Who will test the phone links and confirm that inquiries reach our inbox?",
  "If we’re replacing a site, which old URLs will you redirect?",
  "Who controls the domain, hosting account and website code?",
  "What will we pay next year, and what happens if we cancel support?",
];

export default function LawFirmWebsiteCost() {
  return <main>
    <header className={wrap + " pt-[5.25rem] lg:pt-28 pb-8 lg:pb-14"}>
      <Breadcrumb align="left" trail={[{name: "Home", path: "/"}, {name: "Services", path: "/services/"}, {name: "Law firm website cost"}]} />
      <div className="grid lg:grid-cols-[1.3fr_1fr] items-center gap-7 lg:gap-16">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-secondary mb-3">Cost guide for small firms</p>
          <h1 className="page-title">How much does a law firm website cost?</h1>
          <p className="mt-4 text-gray-600 leading-relaxed lg:text-lg">Two providers list sites of up to five pages at very different prices. One charges $499 at launch, and the other starts at $2,900. Compare who writes the pages, what you can edit and what you’ll pay each year.</p>
          <div className="mt-6 flex flex-wrap gap-4 items-center">
            <Link className="action" to={MOCKUP_URL}>Free homepage mockup <LuArrowRight aria-hidden="true" /></Link>
            <Link to={BOOKING_URL} className="inline-link">Request a quote</Link>
          </div>
        </div>
        <aside className="rounded-3xl bg-primary text-white p-6 sm:p-9">
          <h2 className="flex items-center gap-3 font-nura text-xl"><LuFileText className="text-sky-200" aria-hidden="true" />First-year budget</h2>
          <p className="text-slate-300 text-sm mt-2">Illustrative budget only. TeraOnic quotes each project separately.</p>
          <dl className="mt-4 divide-y divide-white/20 tabular-nums">
            {[["Website build", "$3,000"], ["Hosting at $20 a month", "$240"], ["Annual domain fee", "$20"], ["First-year total", "$3,260"]].map(([label, amount]) =>
              <div key={label} className="flex justify-between gap-3 py-3 last:pb-0 last:text-lg last:font-bold last:text-sky-200"><dt>{label}</dt><dd>{amount}</dd></div>)}
          </dl>
        </aside>
      </div>
    </header>
    <section className="bg-[#eff6fc] py-9 lg:py-14">
      <div className={wrap}>
        <h2 className="section-title">Compare published website prices</h2>
        <p className="mt-3 mb-6 text-gray-600">These are other providers’ advertised prices in US dollars. Some include ongoing support. Check the terms before comparing totals.</p>
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <table className="w-full text-left max-sm:block">
            <caption className="sr-only">Law firm website pricing examples by provider in US dollars</caption>
            <thead className="max-sm:sr-only bg-primary text-white"><tr>{["Project", "Scope", "Price (USD)"].map(label => <th className="py-4 px-5" scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody className="max-sm:block divide-y divide-slate-200">
              {examples.map(([name, scope, price]) => <tr key={name} className="max-sm:grid max-sm:gap-2 max-sm:p-5">
                <th scope="row" className="sm:p-5">{name}</th>
                <td className="sm:p-5 text-gray-600">{scope}</td>
                <td className="sm:p-5 font-bold text-secondary sm:whitespace-nowrap">{price}</td>
              </tr>)}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-gray-600">
          We checked prices at <a href="https://ciderwebsites.com/law-firms" className="inline-link">Cider</a>,{" "}
          <a href="https://webdesignerfactory.com/law-firm-web-design/" className="inline-link">Web Designer Factory</a>,{" "}
          <a href="https://www.paperstreet.com/custom-design-pricing/" className="inline-link">PaperStreet</a> and{" "}
          <a href="https://lawtally.com/law-firm-websites/" className="inline-link">LawTally</a> on <time dateTime="2026-12-27">December 27, 2026</time>.
        </p>
      </div>
    </section>
    <div className={wrap + " py-10 lg:py-16 grid md:grid-cols-2 gap-9 lg:gap-16"}>
      <section className="space-y-4 leading-relaxed text-gray-600">
        <h2 className="section-title">What changes the quote?</h2>
        <p>A solo attorney who supplies a bio and practice descriptions needs less writing than a firm adding six attorney profiles and a Spanish version of every page.</p>
        <p>Start with a homepage that explains who you help and where, a page for each main practice area, attorney bios and a simple way to call or send an inquiry from a phone.</p>
        <p>When comparing a freelancer’s quote with an agency proposal, check who writes the pages and handles updates. For a subscription, add up the first 12 payments and any setup fee. Ask for separate prices for intake forms, scheduling and client portals. If you already have a site, <Link className="inline-link" to="/services/law-firm-website-redesign/">see what you can keep</Link>.</p>
        <h3 className="text-xl text-primary font-nura pt-2">What will you pay after launch?</h3>
        <p>In the sample budget above, the second year would cost $260 if hosting and domain fees stay the same and you need no other work.</p>
        <p>Ask which edits and software licenses the quote covers. Can you cancel maintenance or <Link className="inline-link" to="/services/law-firm-seo/">local SEO</Link> separately? Check whether you keep the site if you end the agreement.</p>
      </section>
      <section className="rounded-3xl border border-gray-200 p-6 lg:p-8 self-start">
        <h2 className="font-nura text-2xl">Before you accept a quote</h2>
        <ul className="mt-5 space-y-4">{questions.map(question => <li key={question} className="flex gap-3 leading-relaxed">
          <LuCheck className="text-secondary mt-1 shrink-0" aria-hidden="true" />{question}
        </li>)}</ul>
      </section>
    </div>
    <section className={wrap}>
      <div className="bg-primary text-white rounded-3xl grid md:grid-cols-[1fr_auto] items-center gap-6 p-6 lg:p-10">
        <div className="max-w-2xl"><h2 className="font-nura text-2xl">How TeraOnic prices your website</h2>
          <p className="mt-3 leading-relaxed text-slate-200">Tell us your practice areas and location. We’ll design a free homepage mockup. You can decline without paying. If you want to continue, we’ll put the scope and fixed price in writing. There are no extra charges for the agreed work.</p>
          <Link className="inline-block mt-4 underline underline-offset-4" to="/law-firm-website-design/">See what’s included in a new website</Link>
        </div>
        <Link to={MOCKUP_URL} className="action bg-white text-primary hover:bg-blue-50">Request my free mockup</Link>
      </div>
    </section>
    <section className="px-5 py-10 lg:py-16">
      <h2 className="section-title mb-6 text-center">Law firm website cost FAQs</h2>
      <FaqList faqs={lawFirmCostFaqs} />
    </section>
  </main>;
}
