import { LuBriefcase, LuMonitor, LuRefreshCw, LuSearch } from "react-icons/lu";
import ServicesCard from "../services-card/ServicesCard.component";
import { MOCKUP_URL, REDESIGN_URL, SEO_URL, SOFTWARE_URL } from "../../siteConfig";

export default function Services() {
  return (
    <section aria-labelledby="home-services" className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 my-20 md:my-24">
      <p className="text-center text-secondary text-xs font-bold tracking-[0.25em] uppercase mb-3">What we do</p>
      <h2 id="home-services" className="text-4xl md:text-5xl font-nura text-primary text-center mb-10 text-balance">
        Websites, SEO and software for law firms
      </h2>
      <div className="grid gap-6 md:grid-cols-2 max-w-xl md:max-w-none mx-auto">
        <ServicesCard
          icon={LuMonitor}
          title="Website development"
          benefits={[
            "Help visitors find your practice areas and locations",
            "Show potential clients your experience with cases like theirs",
            "Make it easy to request a consultation from a phone",
          ]}
          ctaHref={MOCKUP_URL}
          ctaLabel="Get a free homepage mockup"
        />
        <ServicesCard
          icon={LuRefreshCw}
          title="Website redesign"
          benefits={[
            "Keep the pages that already bring in clients",
            "Make hard-to-read pages easier to scan on a phone",
            "Put a tap-to-call button on every practice area page",
          ]}
          ctaHref={REDESIGN_URL}
          ctaLabel="Get a free redesign mockup"
        />
        <ServicesCard
          icon={LuSearch}
          title="Law firm SEO"
          benefits={[
            "Help nearby clients find your office on Google Maps",
            "Match practice area pages to local searches",
            "See which searches bring visitors to your website",
          ]}
          ctaHref={SEO_URL}
          ctaLabel="Get a free SEO consultation"
        />
        <ServicesCard
          icon={LuBriefcase}
          title="Legal practice management software"
          benefits={[
            "See overdue payments and who’s following up",
            "Open case files and check deadlines from your phone",
            "Get software built around how your firm handles cases",
          ]}
          ctaHref={SOFTWARE_URL}
          ctaLabel="Discuss my software needs"
        />
      </div>
    </section>
  );
}
