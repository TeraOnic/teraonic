import { LuFolderOpen } from "react-icons/lu";
import mobileFiles from "../../assets/app-development-header.webp";
import { Illustration } from "../why-us/BenefitSection";

export default function PracticePreview() {
  return (
    <Illustration
      src={mobileFiles}
      height={931}
      alt="Digital case folder alongside a phone illustrating mobile access to law firm files"
      position="left-[8%] top-[15%] w-[15%] bg-white text-secondary rounded-2xl p-[2.5%] shadow-lg"
      animation={{ y: ["-35%", "0%", "-12%", "0%"], rotate: [-12, 4, -3, 0] }}
    >
      <LuFolderOpen className="size-full" />
    </Illustration>
  );
}
