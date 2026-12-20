import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";

export default function ServicesCard({ title, icon: Icon, description, ctaLabel, ctaHref }) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="font-poppins w-full max-w-[22rem] h-full bg-white rounded-3xl p-8 flex flex-col items-start gap-4 shadow-sm hover:shadow-lg hover:shadow-secondary/10 hover:border-secondary/30 transition-all duration-300 border border-gray-200 group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-secondary/20"></div>

      <div className="bg-secondary/10 p-4 rounded-2xl group-hover:bg-secondary/15 transition-colors duration-300 relative z-10">
        <Icon size={32} className="text-secondary transition-colors duration-300" />
      </div>

      <h3 className="text-xl font-bold text-gray-900 mt-2 group-hover:text-secondary transition-colors duration-300 relative z-10">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed relative z-10">
        {description}
      </p>


      {ctaLabel && ctaHref && (
        <a
          href={ctaHref}
          className="mt-auto pt-2 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary hover:underline underline-offset-4 transition-colors duration-300 relative z-10"
        >
          {ctaLabel}
          <LuArrowRight size={16} aria-hidden="true" />
        </a>
      )}
    </motion.div>
  );
}
