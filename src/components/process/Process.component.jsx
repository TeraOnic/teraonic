import { Link } from "react-router-dom";
import { MOCKUP_URL } from "../../siteConfig";
import {
  LuArrowRight,
  LuMessageSquare,
  LuPenTool,
  LuCode,
  LuSend,
} from "react-icons/lu";

export default function Process() {
  const steps = [
    {
      icon: LuMessageSquare,
      title: "Tell us about your practice",
      description: "Share your practice areas, location and current site if you have one.",
    },
    {
      icon: LuPenTool,
      title: "Review your homepage design",
      description: "Check what a visitor sees first and tell us what you’d change.",
    },
    {
      icon: LuCode,
      title: "Confirm the price",
      description: "We put the scope and fixed price in writing for your approval.",
    },
    {
      icon: LuSend,
      title: "Launch and handover",
      description: "We test the site and forms, then hand over your code and accounts.",
    },
  ];

  return (
    <section id="process" tabIndex={-1} className="mx-auto max-w-[1280px] px-6 py-9 lg:py-20 outline-none">
      <div className="text-center mb-8 lg:mb-12">
        <p className="text-secondary text-xs font-bold tracking-[0.15em] uppercase mb-3">Our website design process</p>
        <h2 className="text-3xl sm:text-4xl xl:text-5xl font-nura text-balance max-w-3xl mx-auto">From your first message to your new website.</h2>
      </div>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 max-w-md sm:max-w-none mx-auto">
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex lg:flex-col lg:items-center gap-4 lg:text-center">
            {index < 3 && <span aria-hidden="true" className="absolute left-5 top-10 h-full w-px bg-blue-100 sm:hidden lg:block lg:left-1/2 lg:top-7 lg:h-px lg:w-[110%]" />}
            <span className="relative shrink-0 grid place-items-center size-10 lg:size-14 rounded-full bg-white border-2 border-secondary text-secondary">
              <step.icon className="size-5 lg:size-6" aria-hidden="true" />
              <span aria-hidden="true" className="absolute -top-2 -right-2 grid place-items-center size-5 rounded-full text-xs bg-secondary text-white">{index + 1}</span>
            </span>
            <div>
              <h3 className="font-nura text-lg lg:text-xl">{step.title}</h3>
              <p className="mt-1 text-gray-600 text-sm leading-relaxed max-w-xs">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 text-center">
        <Link to={MOCKUP_URL} className="action">Free homepage mockup <LuArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
