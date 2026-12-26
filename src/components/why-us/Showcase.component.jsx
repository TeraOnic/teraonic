import { LuMapPin } from "react-icons/lu";
import { SEO_URL, SOFTWARE_URL } from "../../siteConfig";
import FreeMockup from "../free-mockup/FreeMockup.component";
import PracticePreview from "../services/PracticePreview";
import searchTraffic from "../../assets/tailored-solutions.webp";
import BenefitSection, { Illustration } from "./BenefitSection";

function Payments() {
  return (
    <BenefitSection
      label="Custom practice software"
      title="See which payments need a follow-up"
      points={[
        "Check the balance on each payment plan.",
        "See when someone last spoke to the client.",
        "Assign the next reminder to a member of your staff.",
      ]}
      href={SOFTWARE_URL}
      action="Discuss payment tracking"
    >
      <PracticePreview />
    </BenefitSection>
  );
}

function LocalSearch() {
  return (
    <BenefitSection
      imageRight
      label="Local search results"
      title="See how your practice appears in local searches"
      points={[
        "Compare your listing with your website’s office details.",
        "Check results for a search like “divorce lawyer near me.”",
        "Get three changes you can make yourself.",
      ]}
      href={SEO_URL}
      action="Get a free SEO check"
    >
      <Illustration
        src={searchTraffic}
        height={880}
        alt="Two people reviewing a traffic chart beside a map pin."
        position="right-[18%] bottom-[12%] w-[13%] rounded-full bg-secondary p-[2.5%] text-white shadow-lg"
        animation="pin-motion"
      >
        <LuMapPin className="size-full" />
      </Illustration>
    </BenefitSection>
  );
}

export default function Showcase() {
  return (
    <>
      <div className="border-t border-gray-100 py-7 lg:py-16">
        <FreeMockup />
      </div>
      <div className="bg-secondary/5 py-7 lg:py-16">
        <LocalSearch />
      </div>
      <div className="py-7 lg:py-16">
        <Payments />
      </div>
    </>
  );
}
