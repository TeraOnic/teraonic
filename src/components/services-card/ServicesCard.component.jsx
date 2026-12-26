import { LuArrowRight, LuCheck } from "react-icons/lu";

export default function ServicesCard({ title, icon, benefits, ctaLabel, ctaHref }) {
  const Icon = icon;
  return (
    <article className="group flex flex-col rounded-3xl border border-gray-200 bg-white p-6 xl:p-8 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-4 mb-6">
        <span className="grid place-items-center size-12 shrink-0 rounded-2xl bg-secondary/10 text-secondary">
          <Icon size={25} aria-hidden="true" />
        </span>
        <h3 className="text-xl font-bold text-primary leading-tight tracking-tight text-balance">
          {title}
        </h3>
      </div>
      <ul className="space-y-4 text-gray-600 leading-relaxed mb-6">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex gap-3">
            <LuCheck size={18} className="mt-1 shrink-0 text-secondary" aria-hidden="true" />
            {benefit}
          </li>
        ))}
      </ul>
      <a
        href={ctaHref}
        className="mt-auto pt-5 border-t border-gray-100 inline-flex items-center justify-between gap-2 text-sm font-semibold text-secondary hover:underline underline-offset-4"
      >
        {ctaLabel}
        <LuArrowRight size={18} aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
      </a>
    </article>
  );
}
