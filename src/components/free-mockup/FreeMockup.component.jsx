import { LuMousePointer2 } from "react-icons/lu";
import { REVIEW_URL } from "../../siteConfig";
import freeMockup from "../../assets/free-mockup.webp";
import BenefitSection, { Illustration } from "../why-us/BenefitSection";

export default function FreeMockup() {
  return (
    <BenefitSection
      label="Free website review"
      title="A closer look at your contact page"
      points={[
        "We check how easily visitors can find your number.",
        "We look for fields that are hard to fill in on a phone.",
        "With your permission, we can test whether an inquiry reaches your inbox.",
      ]}
      href={REVIEW_URL}
      action="Review my website"
    >
      <Illustration
        src={freeMockup}
        height={769}
        alt="A woman reviewing a homepage design on a laptop."
        position="left-[52%] top-[58%] w-[8%]"
        animation="pointer-motion"
      >
        <LuMousePointer2 className="size-full fill-primary text-white drop-shadow-md" strokeWidth={1.5} />
      </Illustration>
    </BenefitSection>
  );
}
