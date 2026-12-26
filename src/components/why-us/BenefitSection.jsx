import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { motion, useReducedMotion } from "framer-motion";

export function Illustration({ src, alt, width = 1320, height, children, position, animation }) {
  const reducedMotion = useReducedMotion();
  return (
    <div className="relative">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="w-full h-auto" />
      <motion.span
        aria-hidden="true"
        className={`absolute ${position}`}
        whileInView={reducedMotion ? undefined : animation}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 2.4, ease: "easeInOut" }}
      >
        {children}
      </motion.span>
    </div>
  );
}

export default function BenefitSection({ label, title, points, href, action, imageRight, children }) {
  return (
    <section className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12 mb-20 lg:mb-32 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
      <div className={imageRight ? "" : "lg:order-last"}>
        <p className="text-secondary text-xs font-bold tracking-[0.2em] uppercase mb-3">{label}</p>
        <h2 className="text-3xl sm:text-4xl xl:text-5xl font-nura text-primary text-balance">{title}</h2>
        <ul className="mt-6 space-y-4 text-gray-600 sm:text-lg leading-relaxed">
          {points.map(point => (
            <li key={point} className="flex gap-3">
              <LuCheck className="text-secondary mt-1 shrink-0" size={21} aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <Link to={href} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-secondary px-4 sm:px-5 py-4 text-sm sm:text-base font-semibold text-white hover:bg-primary transition-colors">
          {action} <LuArrowRight className="shrink-0" aria-hidden="true" />
        </Link>
      </div>
      <div className="w-full max-w-xl mx-auto">{children}</div>
    </section>
  );
}
