import { useContactSearch } from "../useContactSearch";
import { Link } from "react-router-dom";
import ContactUs from "../components/contact-us/Contact-us.component";
import { Breadcrumb } from "../components/services/ServicePageBits";
import { MOCKUP_URL } from "../siteConfig";

const firstSteps = {
  homepage: ["Preview your homepage", "See how your practice areas, location and contact options could fit on one page."],
  bilingual: ["Review both languages", "See how someone could switch between English and Spanish on your homepage."],
  redesign: ["Compare the designs", "Review the homepage mockup alongside your current site and tell us what you’d keep."],
  review: ["Review our findings", "We’ll explain what works on your site and which problems may only need a small fix."],
  seo: ["Get three suggestions", "We’ll show you what we found in local searches and what you can change yourself."],
  software: ["Discuss a sample case", "We’ll look at how you handle the task today and whether your current tools could help."],
};

export default function Contact() {
  const params = new URLSearchParams(useContactSearch());
  const selection = params.get("mockup") || params.get("project");
  const findings = selection === "review" || selection === "seo";
  const steps = [
    Object.hasOwn(firstSteps, selection) ? firstSteps[selection] : ["Discuss your project", "Muhammad will ask about your practice and what you’d like to improve."],
    findings
      ? ["Use the recommendations", "Make the changes yourself or pass the findings to your current provider. There’s no commitment."]
      : ["Request a quote", "If you’re interested, we’ll put the scope and fixed price in writing. There are no extra charges for the agreed work."],
    findings
      ? ["Ask for help if you need it", "Tell us which changes you’d like us to make. We’ll quote a fixed price in writing with no extra charges for the agreed work."]
      : ["Decide whether to proceed", "The consultation is free. You can stop here or approve the proposal to start the project."],
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12 pt-[5.25rem] lg:pt-28 pb-14">
      <div className="[&>nav]:mb-5 [&>nav]:text-xs [&>nav]:text-gray-600">
        <Breadcrumb align="left" trail={[{name: "Home", path: "/"}, {name: "Contact us"}]} />
      </div>
      <ContactUs />
      <section className="mt-12 lg:mt-16">
        <h2 className="font-nura text-[1.65rem] sm:text-3xl">What happens next?</h2>
        <ol className="grid sm:grid-cols-3 gap-6 mt-6">
          {steps.map(([title, text], i) => <li key={title} className="border-t border-gray-200 pt-4">
            <span aria-hidden="true" className="font-bold text-sm text-secondary">0{i + 1}</span>
            <h3 className="font-nura text-lg mt-2">{title}</h3>
            <p className="mt-2 text-gray-600 leading-relaxed">{text}</p>
          </li>)}
        </ol>
        {!selection && <p className="mt-7">
          Want to see a design first?{" "}
          <Link className="font-semibold text-secondary underline underline-offset-4" to={MOCKUP_URL}>Request a free homepage mockup</Link>
        </p>}
      </section>
    </main>
  );
}
