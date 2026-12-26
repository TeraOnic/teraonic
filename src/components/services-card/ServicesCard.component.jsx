import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck } from "react-icons/lu";

export default function ServicesCard({ title, label, icon, benefits, detailsHref, ctaLabel, ctaHref }) {
  const Icon = icon;
  return (
    <article className="group relative flex flex-col rounded-2xl lg:rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 xl:p-7 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-3 mb-3">
        <span className="grid place-items-center size-10 lg:size-12 shrink-0 rounded-2xl bg-secondary/10 text-secondary">
          <Icon size={25} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-secondary tracking-wide uppercase mb-1">{label}</p>
          <h3 className="text-lg lg:text-xl font-bold text-primary leading-tight tracking-tight text-balance">
            {detailsHref ? (
              <Link to={detailsHref} className="inline-flex min-h-11 items-center hover:underline underline-offset-4 focus-visible:underline">
                {title}
              </Link>
            ) : title}
          </h3>
        </div>
      </div>
      <ul className="space-y-1.5 text-gray-600 text-[15px] lg:text-base leading-normal lg:leading-relaxed mb-3 lg:mb-4">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex gap-3">
            <LuCheck size={18} className="mt-1 shrink-0 text-secondary" aria-hidden="true" />
            {benefit}
          </li>
        ))}
      </ul>
      <Link
        to={ctaHref}
        className="min-h-11 mt-auto pt-3 lg:pt-4 border-t border-gray-100 inline-flex items-center justify-between gap-2 text-sm font-semibold text-secondary hover:underline underline-offset-4"
      >
        {ctaLabel}
        <LuArrowRight size={18} aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
