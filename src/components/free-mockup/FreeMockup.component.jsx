import { LuMousePointer2 } from "react-icons/lu";
import { MOCKUP_URL } from "../../siteConfig";
import freeMockup from "../../assets/free-mockup.webp";
import BenefitSection, { Illustration } from "../why-us/BenefitSection";

export default function FreeMockup() {
  return (
    <BenefitSection
      label="Law firm website design"
      title="Your clients speak highly of you. Does your website?"
      points={[
        "Already have a site? We’ll spot what your homepage leaves out, like relevant experience buried in your bio.",
        "No website yet? Show people who look you up how you handle cases like theirs and what to expect on the first call.",
        "See how we’d present your firm in a free homepage mockup. No commitment.",
      ]}
      href={MOCKUP_URL}
      action="Get my free homepage mockup"
    >
      <Illustration
        src={freeMockup}
        height={769}
        alt="Attorney reviewing a law firm homepage design on a laptop with the cursor over the contact button"
        position="left-[52%] top-[58%] w-[8%]"
        animation={{ x: ["120%", "0%", "0%", "0%"], y: ["90%", "0%", "0%", "0%"], scale: [1, 1, 0.76, 1] }}
      >
        <LuMousePointer2 className="size-full fill-primary text-white drop-shadow-md" strokeWidth={1.5} />
      </Illustration>
    </BenefitSection>
  );
}
