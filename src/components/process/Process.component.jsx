import { motion } from "framer-motion";
import {
  LuMessageSquare,
  LuPenTool,
  LuCode,
  LuSend,
  LuCheck,
} from "react-icons/lu";
import { fadeIn, staggerContainer } from "../../utils/motion";

const ProcessStep = ({ number, icon: Icon, title, description, approval, isLast }) => {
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

      <h3 className="text-xl font-bold font-nura text-primary mb-3">{title}</h3>
      <p className="text-gray-500 text-center text-sm leading-relaxed max-w-[280px] mb-3">
        {description}
      </p>
      <p className="flex items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1 text-center text-xs font-medium text-primary">
        <LuCheck size={14} className="text-secondary shrink-0" aria-hidden="true" />
        <span>You approve {approval}</span>
      </p>
    </div>
  );
};

export default function Process() {
  const steps = [
    {
      icon: LuMessageSquare,
      title: "Discovery",
      description: "We agree the goals, scope, price and timeline before starting.",
      approval: "scope and price",
    },
    {
      icon: LuPenTool,
      title: "Design",
      description: "Homepage and key screens, designed around your business.",
      approval: "the design",
    },
    {
      icon: LuCode,
      title: "Development",
      description: "We build and test the approved design.",
      approval: "the working version",
    },
    {
      icon: LuSend,
      title: "Launch",
      description: "Go live, with code and accounts handed over.",
      approval: "the final version",
    },
  ];

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-[1690px] mx-auto px-4 md:px-8 mb-32"
    >
      <motion.div variants={fadeIn("up")} className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-nura text-primary mb-4">How We Work</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Four steps. Your approval at each one.
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12 justify-between">
        {steps.map((step, index) => (
          <motion.div key={step.title} variants={fadeIn("up", index * 0.2)} className="w-full">
            <ProcessStep
              number={index + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
              approval={step.approval}
              isLast={index === steps.length - 1}
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
