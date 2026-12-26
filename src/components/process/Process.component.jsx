import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MOCKUP_URL } from "../../siteConfig";
import {
  LuArrowRight,
  LuMessageSquare,
  LuPenTool,
  LuCode,
  LuSend,
} from "react-icons/lu";
import { fadeIn, staggerContainer } from "../../utils/motion";

const ProcessStep = ({ number, icon, title, description, isLast }) => {
  const Icon = icon;
  return (
    <div className="relative flex flex-col items-center flex-1 px-2">
      <motion.div
        whileHover={{ scale: 1.1, backgroundColor: "#007ddc", color: "#fff" }}
        className="relative w-16 h-16 rounded-full bg-white border-2 border-secondary text-secondary flex items-center justify-center mb-6 z-10 transition-colors duration-300 shadow-lg"
      >
        <Icon size={26} aria-hidden="true" />
        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center">
          {number}
        </span>
      </motion.div>

      {!isLast && (
        <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 -z-0"></div>
      )}

      <h3 className="text-center text-xl font-bold font-nura text-primary mb-3">{title}</h3>
      <p className="text-gray-500 text-center text-sm leading-relaxed max-w-[280px] mb-3">
        {description}
      </p>
    </div>
  );
};

export default function Process() {
  const steps = [
    {
      icon: LuMessageSquare,
      title: "Tell us about your practice",
      description: "Share your practice areas, the locations you serve and your existing website, if you have one.",
    },
    {
      icon: LuPenTool,
      title: "Review your free mockup",
      description: "See a homepage concept designed around your firm. Tell us what feels right and what you’d like to change.",
    },
    {
      icon: LuCode,
      title: "Approve and build",
      description: "We agree on the scope in writing, build your website and share previews for your feedback.",
    },
    {
      icon: LuSend,
      title: "Launch and handover",
      description: "We test your pages and contact forms before launch, then hand over your website code and accounts.",
    },
  ];

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-[1280px] mx-auto px-4 md:px-8 mb-32"
    >
      <motion.div variants={fadeIn("up")} className="text-center mb-16">
        <p className="text-secondary text-xs font-bold tracking-[0.25em] uppercase mb-3">How we work</p>
        <h2 className="text-4xl md:text-5xl font-nura text-primary text-balance max-w-3xl mx-auto">From your first message to your new website.</h2>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12 md:gap-0 justify-between">
        {steps.map((step, index) => (
          <motion.div key={step.title} variants={fadeIn("up", index * 0.2)} className="w-full">
            <ProcessStep
              number={index + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
              isLast={index === steps.length - 1}
            />
          </motion.div>
        ))}
      </div>
      <div className="mt-7 text-center">
        <Link
          to={MOCKUP_URL}
          className="inline-flex items-center gap-2 bg-secondary text-white text-sm sm:text-base font-semibold px-3 sm:px-5 py-4 rounded-xl hover:bg-primary transition-colors"
        >
          Request My Free Homepage Mockup
          <LuArrowRight aria-hidden="true" />
        </Link>
      </div>
    </motion.section>
  );
}
