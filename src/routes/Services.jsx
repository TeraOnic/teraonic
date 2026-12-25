import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { services, servicesIndexFaqs } from "../servicesData";
import servicesHeader from "../assets/services-header.webp";
import {
  TrustChips,
  CtaButton,
  SectionHeading,
  FaqList,
  ProcessJourney,
  PricingSection,
} from "../components/services/ServicePageBits";

const howItWorks = [
  { step: "Message", text: "Tell us the goal." },
  { step: "Free consultation", text: "Next steps within 1 business day." },
  { step: "Build", text: "Written scope. Agreed quote." },
  { step: "Launch", text: "Code and accounts handed over." },
];

export default function Services() {
  return (
    <main className="relative pb-20 md:pb-24 px-6 md:px-10 lg:px-12 overflow-hidden bg-primary/5">
      <div className="max-w-[1280px] mx-auto">
        {/* Header — full viewport height, white band so the illustration blends
            with no visible box edge. One left alignment edge for all copy. */}
        <header className="relative left-1/2 -translate-x-1/2 w-screen px-6 md:px-10 lg:px-12 bg-white mb-20">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center content-center min-h-[calc(100svh-5rem)] py-16">
            <div className="max-w-[560px] text-left">
              <p className="text-secondary text-xs font-bold tracking-[0.25em] uppercase">Services</p>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-primary mt-4">
                We build websites, apps and AI tools.
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mt-6 max-w-[46ch]">
                We work with businesses in different countries. You get the scope in writing, a quote before work starts, and full ownership.
              </p>
              <div className="mt-8">
                <TrustChips
                  align="left"
                  chips={["Reply in 1 business day", "You own the code", "Fixed quote first"]}
                />
              </div>
              <div className="mt-8">
                <CtaButton align="left" />
              </div>
            </div>
            <div>
              <img
                src={servicesHeader}
                alt="Illustration of a business owner choosing between a website, mobile app, AI assistant and consultation"
                width="1320"
                height="807"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </header>

        {/* Service cards */}
        <section aria-label="All services">
          <SectionHeading variant="index" eyebrow="What we build">Choose a service</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.slug}
                  className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-secondary/30 transition-all overflow-hidden flex flex-col"
                >
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-start justify-between">
                      <span className="bg-secondary/10 p-4 rounded-2xl">
                        <Icon size={32} className="text-secondary" aria-hidden="true" />
                      </span>
                      <span className="text-sm text-gray-400 font-bold">{service.number}</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary mt-5">{service.title}</h3>
                    <p className="text-gray-500 mt-2 leading-relaxed">{service.description}</p>
                    <ul className="mt-5 space-y-2 text-sm text-gray-600">
                      {service.included.slice(0, 3).map((item) => (
                        <li key={item.label} className="flex items-center gap-2">
                          <LuCheck size={16} className="text-secondary shrink-0" aria-hidden="true" />
                          {item.label}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/services/${service.slug}`}
                      className="mt-auto pt-6 inline-flex items-center gap-2 font-semibold text-secondary hover:underline underline-offset-4"
                      aria-label={`Explore ${service.title}`}
                    >
                      Explore {service.shortTitle}
                      <LuArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="text-center text-gray-500 mt-10">
            Not sure which fits?{" "}
            <Link to="/services/consultation" className="font-semibold text-secondary hover:underline underline-offset-4">
              Start with a free consultation
            </Link>
          </p>
          <p className="text-center text-gray-500 mt-4">
            Running a law firm?{" "}
            <Link to="/law-firm-website-design" className="font-semibold text-secondary hover:underline underline-offset-4">
              Law firm website design
            </Link>{" "}
            with a free homepage mockup.
          </p>
        </section>

        {/* How it works — visual journey */}
        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="Process" sub="Four steps, with your approval before anything is built.">
            How it works
          </SectionHeading>
          <ProcessJourney process={howItWorks} />
        </section>

        <PricingSection />

        {/* FAQ */}
        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="FAQ">Common questions</SectionHeading>
          <FaqList faqs={servicesIndexFaqs} />
        </section>
      </div>
    </main>
  );
}
