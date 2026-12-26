import { LuSearch } from "react-icons/lu";
import { SEO_URL, SOFTWARE_URL } from "../../siteConfig";
import PracticePreview from "../services/PracticePreview";
import searchTraffic from "../../assets/tailored-solutions.webp";
import BenefitSection, { Illustration } from "./BenefitSection";

export default function Showcase() {
  return (
    <>
      <BenefitSection
        imageRight
        label="Custom legal practice management software"
        title="Who promised to pay on Friday?"
        points={[
          "See who’s overdue, how much they owe and when they promised to pay.",
          "Assign the follow-up to a team member and set a reminder for Friday.",
          "Pull up the case on your phone and read the notes from the last call.",
        ]}
        href={SOFTWARE_URL}
        action="Discuss my firm’s software needs"
      >
        <PracticePreview />
      </BenefitSection>
      <BenefitSection
        label="Local SEO for law firms"
        title="Can clients find you on Google without knowing your name?"
        points={[
          "We’ll check whether your firm shows up for searches like “divorce lawyer near me.”",
          "We’ll update your Google Maps listing so people can call the right office.",
          "See which searches bring people to your site and which pages they visit.",
        ]}
        href={SEO_URL}
        action="Get a free SEO consultation"
      >
        <Illustration
          src={searchTraffic}
          height={880}
          alt="Two people reviewing a law firm’s search traffic on a chart"
          position="right-[18%] bottom-[12%] w-[13%] rounded-full bg-secondary p-[2.5%] text-white shadow-lg"
          animation={{ x: ["-90%", "-45%", "0%"], y: ["0%", "-40%", "0%"] }}
        >
          <LuSearch className="size-full" />
        </Illustration>
      </BenefitSection>
    </>
  );
}
