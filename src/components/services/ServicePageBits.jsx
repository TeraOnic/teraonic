import { Link } from "react-router-dom";
import { LuCheck, LuPlus, LuMinus } from "react-icons/lu";

export function TrustChips({ chips, align = "center" }) {
  return (
    <ul
      className={`flex flex-wrap gap-2 ${align === "left" ? "justify-start" : "justify-center"}`}
      aria-label="Good to know"
    >
      {chips.map((chip) => (
        <li
          key={chip}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1.5"
        >
          <LuCheck size={14} aria-hidden="true" />
          {chip}
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ faqs }) {
  return (
    <div className="max-w-3xl mx-auto space-y-2 lg:space-y-4">
      {faqs.map((faq) => (
        <details
          key={faq.question} id={faq.id}
          className="group open:bg-blue-50/50 open:border-blue-200 bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-secondary transition-colors"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-4 sm:px-6 py-3.5 sm:py-4 text-[15px] sm:text-base font-semibold text-primary [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <LuPlus
              size={20}
              aria-hidden="true"
              className="text-secondary shrink-0 group-open:hidden"
            />
            <LuMinus size={20} aria-hidden="true" className="text-secondary shrink-0 hidden group-open:block" />
          </summary>
          <p className="px-4 sm:px-6 pb-5 text-gray-500 text-sm leading-relaxed">{faq.answer}
            {faq.href && <Link to={faq.href} className="block mt-2 text-secondary font-semibold underline underline-offset-4">{faq.link}</Link>}
          </p>
        </details>
      ))}
    </div>
  );
}

export function Breadcrumb({ trail, align = "center" }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-gray-600 mb-5">
      <ol className={`flex flex-wrap items-center gap-2 max-[360px]:gap-1 ${align === "left" ? "justify-start" : "justify-center"}` }>
        {trail.map((item, i) => (
          <li key={item.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.path ? (
              <Link to={item.path} className="hover:text-secondary transition-colors">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-primary">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
