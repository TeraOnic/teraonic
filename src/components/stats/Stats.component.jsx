import { LuUser, LuClipboardCheck, LuKeyRound, LuLifeBuoy } from "react-icons/lu";

const benefits = [
  { icon: LuUser, title: "Talk to the founder", detail: "Work with me directly" },
  { icon: LuClipboardCheck, title: "You approve each step", detail: "Review before launch" },
  { icon: LuKeyRound, title: "Full ownership", detail: "Your code and domain" },
  { icon: LuLifeBuoy, title: "Support included", detail: "Help after launch" },
];

export default function Stats() {
  return (
    <section aria-label="Working with TeraOnic" className="bg-secondary/5 border-y border-secondary/10 py-10 lg:py-14">
      <ul className="mx-auto max-w-[1280px] px-2 sm:px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-y-8 text-center">
        {benefits.map((benefit) => (
          <li
            key={benefit.title}
            className="grid row-span-3 grid-rows-subgrid gap-y-0 justify-items-center px-2 border-secondary/15 even:border-l lg:[&:not(:first-child)]:border-l"
          >
            <span className="grid place-items-center size-11 lg:size-12 rounded-full bg-white text-secondary shadow-sm ring-1 ring-secondary/10 mb-3">
              <benefit.icon size={23} aria-hidden="true" />
            </span>
            <p className="self-center text-balance text-[15px] sm:text-lg xl:text-xl font-bold leading-tight tracking-tight text-secondary">
              {benefit.title}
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
