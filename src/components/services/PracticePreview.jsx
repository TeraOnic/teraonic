import { LuBellRing } from "react-icons/lu";
import { Illustration } from "../why-us/BenefitSection";
import files from "../../assets/case-payment.svg";

export default function PracticePreview() {
  return (
    <Illustration src={files} width={560} height={360}
      alt="A digital case folder and a Friday payment reminder beside a phone"
      position="top-[17%] left-[72%] w-[13%] bg-secondary text-white p-[3%] rounded-full shadow-lg"
      animation="bell-motion">
      <LuBellRing className="size-full" />
    </Illustration>
  );
}
