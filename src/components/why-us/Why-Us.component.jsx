import { createElement } from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../../utils/motion";
import {
  LuUser,
  LuClipboardCheck,
  LuEye,
  LuKeyRound,
  LuMessageSquare,
  LuLifeBuoy,
} from "react-icons/lu";

const WhyUsCard = ({ icon: Icon, title, description, delay }) => {
  return (
    <motion.div
      variants={fadeIn("up", delay)}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full hover:shadow-xl hover:shadow-secondary/10 hover:border-secondary transition-all duration-300 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-secondary/20"></div>

      <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-5 text-primary group-hover:bg-secondary group-hover:text-white transition-colors duration-300 relative z-10">
        {createElement(Icon, { size: 28, "aria-hidden": true })}
      </div>
      <h3 className="text-xl font-bold font-nura text-primary mb-3 group-hover:text-secondary transition-colors duration-300 relative z-10">
        {title}
      </h3>
      <p className="text-gray-500 leading-relaxed text-sm relative z-10">
        {description}
      </p>
    </motion.div>
  );
};

export default function WhyUs() {
  const features = [
    {
      icon: LuUser,
      title: "Talk to the founder",
      description:
        "Our founder is your direct point of contact.",
    },
    {
      icon: LuClipboardCheck,
      title: "Fixed quote before you commit",
      description:
        "Scope and price agreed up front. No hourly surprises.",
    },
    {
      icon: LuEye,
      title: "You approve the design first",
      description:
        "Building starts only after you approve the design.",
    },
    {
      icon: LuKeyRound,
      title: "You own everything",
      description:
        "Code, domain and accounts are handed over at launch.",
    },
    {
      icon: LuMessageSquare,
      title: "Clear updates as we go",
      description:
        "You will know what is done and what comes next.",
    },
    {
      icon: LuLifeBuoy,
      title: "Support after launch",
      description:
        "Help after launch, agreed up front.",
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
        <h2 className="text-4xl md:text-5xl font-nura text-primary mb-4">Why work with us</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Written scope, a fixed price, and direct contact.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <WhyUsCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            delay={index * 0.1}
          />
        ))}
      </div>
    </motion.section>
  );
}
