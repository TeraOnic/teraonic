import { Link } from "react-router-dom";
import { LuUser, LuClipboardCheck, LuKeyRound, LuFileCheck } from "react-icons/lu";

const benefits = [
  { icon: LuUser, title: "Talk to the founder", detail: "Direct contact", href: "/contact/" },
  { icon: LuClipboardCheck, title: "You approve each step", detail: "Review before launch", href: "#process" },
  { icon: LuKeyRound, title: "Full ownership", detail: "Your code and domain", href: "#ownership" },
  { icon: LuFileCheck, title: "Fixed price", detail: "Agreed in writing", href: "#price" },
];

export default function Stats() {
  return (
    <section aria-label="Working with TeraOnic" className="bg-secondary/5 border-y border-secondary/10 py-5 lg:py-8">
      <ul className="mx-auto max-w-[1280px] px-2 sm:px-6 lg:px-12 grid grid-cols-2 sm:grid-cols-4 gap-y-5 text-center">
        {benefits.map((benefit) => (
          <li
            key={benefit.title}
            className="relative group grid row-span-3 grid-rows-subgrid gap-y-0 justify-items-center px-2 border-secondary/15 even:border-l sm:[&:not(:first-child)]:border-l"
          >
            <span className="grid place-items-center size-8 lg:size-10 text-secondary mb-1">
              <benefit.icon size={23} aria-hidden="true" />
            </span>
            <p className="self-center text-balance text-[15px] lg:text-lg xl:text-xl font-bold leading-tight tracking-tight text-secondary">
              <Link to={benefit.href} className="after:absolute after:inset-0 group-hover:underline underline-offset-4">{benefit.title}</Link>
            </p>
            <p className="mt-1.5 text-balance text-[13px] sm:text-sm xl:text-base text-gray-600">
              {benefit.detail}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
