import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import ServicesCard from "../services-card/ServicesCard.component";
import { staggerContainer, fadeIn } from "../../utils/motion";
import { services } from "../../servicesData";

export default function Services() {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="max-w-[1690px] mx-auto px-4 md:px-8 mt-24 md:mt-32 mb-32"
    >
      <motion.div variants={fadeIn("up")} className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-nura text-primary mb-4">Our Services</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Tell us what you need built. We will scope it in writing.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 justify-items-center items-stretch">
        {services.map((service, index) => (
          <motion.div key={service.slug} variants={fadeIn("up", index * 0.1)} className="w-full h-full flex justify-center">
            <ServicesCard
              title={service.title}
              icon={service.icon}
              description={service.description}
              ctaLabel={`Explore ${service.shortTitle}`}
              ctaHref={`/services/${service.slug}`}
            />
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 font-semibold text-secondary hover:underline underline-offset-4"
        >
          View all services
          <LuArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </motion.section>
  );
}
