import { Link, useParams } from "react-router-dom";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { services, serviceBySlug } from "../servicesData";
import NotFound from "./NotFound";
import {
  TrustChips,
  CtaButton,
  SectionHeading,
  FaqList,
  ProcessJourney,
  PricingSection,
  Breadcrumb,
} from "../components/services/ServicePageBits";
import webHeader from "../assets/web-development-header.webp";
import appHeader from "../assets/app-development-header.webp";
import aiHeader from "../assets/ai-services-header.webp";
import consultationHeader from "../assets/consultation-header.webp";

const headerImages = {
  "web-development": {
    src: webHeader,
    width: 1320,
    height: 659,
    alt: "Illustration of an online storefront in a browser window with growing sales",
  },
  "app-development": {
    src: appHeader,
    width: 1320,
    height: 931,
    alt: "Illustration of a hand holding a phone with app screens and a growth chart",
  },
  "ai-services": {
    src: aiHeader,
    width: 1320,
    height: 674,
    alt: "Illustration of a business owner reviewing AI-handled customer messages at her desk",
  },
  consultation: {
    src: consultationHeader,
    width: 1320,
    height: 950,
    alt: "Illustration of a roadmap on a table with coffee, notebook and a goal flag",
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  if (!service) return <NotFound />;

  const others = services.filter((s) => s.slug !== service.slug);
  const image = headerImages[service.slug];

  return (
    <main className="relative pb-20 md:pb-24 px-6 md:px-10 lg:px-12 overflow-hidden bg-primary/5">
      <div className="max-w-[1280px] mx-auto">
        {/* Header — same pattern as /services index: full viewport height,
            white band so the illustration blends with no box edge, one
            left alignment edge, breadcrumb on detail pages only. */}
        <header className="relative left-1/2 -translate-x-1/2 w-screen px-6 md:px-10 lg:px-12 bg-white mb-20">
          <div className="max-w-[1280px] mx-auto flex flex-col justify-center min-h-[calc(100svh-5rem)] py-10">
            <Breadcrumb
              align="left"
              trail={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: service.title },
              ]}
            />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center">
              <div className="max-w-[560px] text-left">
                <p className="text-secondary text-xs font-bold tracking-[0.25em] uppercase">
                  {service.number} · {service.title}
                </p>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-primary mt-4">
                  {service.hero}
                </h1>
                <p className="text-lg text-gray-500 leading-relaxed mt-6 max-w-[46ch]">
                  {service.heroSub}
                </p>
                <div className="mt-8">
                  <TrustChips align="left" chips={service.chips} />
                </div>
                <div className="mt-8">
                  <CtaButton align="left" />
                </div>
              </div>
              <div>
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="w-full h-auto max-h-[70svh] object-contain block mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Who this is for — compact check cards */}
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {service.whoFor.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 bg-white rounded-3xl border border-gray-200 shadow-sm p-6 font-medium text-primary"
            >
              <LuCheck size={20} className="text-secondary shrink-0" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        {/* What's included */}
        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="Included">What you get</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.included.map((item) => {
              const ItemIcon = item.icon;
              return (
                <article key={item.label} className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 text-center">
                  <span className="inline-flex bg-secondary/10 p-3 rounded-2xl">
                    <ItemIcon size={24} className="text-secondary" aria-hidden="true" />
                  </span>
                  <h3 className="font-bold text-primary mt-4">{item.label}</h3>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* How it works — visual journey, arrows + line vertically centred */}
        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="Process" sub="Four steps, with your approval before anything is built.">
            How it works
          </SectionHeading>
          <ProcessJourney process={service.process} />
        </section>

        {/* Pricing — light split, illustration left, no card, no chips */}
        <PricingSection />

        {/* FAQ */}
        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="FAQ">Common questions</SectionHeading>
          <FaqList faqs={service.faqs} />
        </section>

        {/* Other services */}
        <section className="mt-24">
          <SectionHeading variant="index" eyebrow="More">Other services</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((other) => {
              const OtherIcon = other.icon;
              return (
                <Link
                  key={other.slug}
                  to={`/services/${other.slug}`}
                  className="group bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-secondary/30 transition-all p-6 text-center"
                >
                  <span className="inline-flex bg-secondary/10 p-3 rounded-2xl">
                    <OtherIcon size={24} className="text-secondary" aria-hidden="true" />
                  </span>
                  <h3 className="font-bold text-primary mt-4 group-hover:text-secondary transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{other.description}</p>
                  <span className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-secondary">
                    Explore
                    <LuArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
