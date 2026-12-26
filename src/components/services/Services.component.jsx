import { LuBriefcase, LuMonitor, LuRefreshCw, LuSearch } from "react-icons/lu";
import ServicesCard from "../services-card/ServicesCard.component";
import { MOCKUP_URL, REVIEW_URL, SEO_URL } from "../../siteConfig";

export default function Services() {
  return (
    <section aria-labelledby="home-services" className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 my-10 md:my-16">
      <p className="text-center text-secondary text-xs font-bold tracking-[0.25em] uppercase mb-3">What we do</p>
      <h2 id="home-services" className="text-3xl sm:text-4xl xl:text-5xl font-nura text-primary text-center mb-7 lg:mb-10 text-balance">
        Websites, SEO and software for law firms
      </h2>
      <div className="grid gap-4 lg:gap-6 min-[720px]:grid-cols-2 max-w-xl min-[720px]:max-w-none mx-auto">
        <ServicesCard
          icon={LuMonitor}
          label="Law firm website design"
          title="Launch your firm’s first website"
          detailsHref="/law-firm-website-design/"
          benefits={[
            "Give referrals a place to check your experience",
            "Let them request a consultation from their phone",
          ]}
          ctaHref={MOCKUP_URL}
          ctaLabel="Free homepage mockup"
        />
        <ServicesCard
          icon={LuRefreshCw}
          label="Website redesign"
          title="Make it easier for clients to reach you"
          detailsHref="/services/law-firm-website-redesign/"
          benefits={[
            "Spot obstacles in your contact form",
            "See what to keep and whether smaller fixes could help",
          ]}
          ctaHref={REVIEW_URL}
          ctaLabel="Get a free website review"
        />
        <ServicesCard
          icon={LuSearch}
          label="Law firm SEO"
          title="Reach people searching nearby"
          detailsHref="/services/law-firm-seo/"
          benefits={[
            "Check how your firm appears on Google Maps",
            "Find local searches your current pages overlook",
          ]}
          ctaHref={SEO_URL}
          ctaLabel="Get a free SEO check"
        />
        <ServicesCard
          icon={LuBriefcase}
          label="Custom legal practice management software"
          title="Keep track of open matters"
          benefits={[
            "Track overdue installments and promised payments",
            "Check case files and deadlines on your phone",
          ]}
          ctaHref="/services/legal-practice-management/"
          ctaLabel="Explore case and payment tracking"
        />
      </div>
    </section>
  );
}
