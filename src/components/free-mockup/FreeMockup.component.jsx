import { motion } from "framer-motion";
import { LuCheck, LuArrowRight } from "react-icons/lu";
import { fadeIn, staggerContainer } from "../../utils/motion";
import { BOOKING_URL } from "../../siteConfig";
import freeMockup from "../../assets/free-mockup.webp";

// Free mockup — illustration left, short copy right (alternates with tailored solutions).
export default function FreeMockup() {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12 mb-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <motion.img
          variants={fadeIn("right")}
          src={freeMockup}
          alt="Illustration of a business owner seeing her new homepage design on a laptop"
          width="1320"
          height="769"
          loading="lazy"
          className="w-full h-auto order-2 lg:order-1"
        />
        <motion.div variants={fadeIn("left")} className="order-1 lg:order-2">
          <h2 className="text-4xl md:text-5xl font-nura text-primary">
            See your homepage first
          </h2>
          <p className="text-gray-500 text-lg mt-4 max-w-md">
            A free homepage concept for your business. You can judge the
            design before you commit.
          </p>
          <ul className="mt-6 space-y-3 font-medium text-primary">
            {["Homepage concept, free", "No commitment"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary/10 shrink-0">
                  <LuCheck size={14} className="text-secondary" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={BOOKING_URL}
            className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity mt-8 whitespace-nowrap"
          >
            Free Mockup
            <LuArrowRight size={18} aria-hidden="true" />
          </a>
          <p className="text-sm text-gray-500 mt-4">
            Reply within one business day
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
