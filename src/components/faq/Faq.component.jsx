import { motion } from "framer-motion";
import { LuPlus, LuArrowRight } from "react-icons/lu";
import { fadeIn, staggerContainer } from "../../utils/motion";
import { BOOKING_URL } from "../../siteConfig";

export default function Faq() {
  const faqs = [
    {
      question: "How much does a website or app cost?",
      answer:
        "The price depends on the pages, features and integrations you need. Tell us the goal and we will send a written fixed quote before you commit. There is no hourly billing. If the quote is too high, we reduce the scope and keep the quality.",
    },
    {
      question: "How long will my project take?",
      answer:
        "We agree the timeline in writing before work starts and send preview links at each step. The main variable is feedback speed. Fast approvals keep the date. Slow approvals move it. We will tell you early either way.",
    },
    {
      question: "Do you work with clients in different time zones?",
      answer:
        "Yes. We send written updates and arrange calls at agreed times.",
    },
    {
      question: "How do we communicate during the project?",
      answer:
        "Directly with the engineer building it, by email, WhatsApp and video.",
    },
    {
      question: "Who owns the code and domain?",
      answer: "You do. We hand over the code, domain and accounts at launch.",
    },
    {
      question: "What if I don't like the design?",
      answer:
        "We revise the design until you approve it. Building starts after approval.",
    },
    {
      question: "Do you offer support after launch?",
      answer: "Yes. Support is agreed up front.",
    },
    {
      question: "What do you need from me to get started?",
      answer: "Just your idea and goals. Leave a message to get started.",
    },
  ];

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="max-w-[1690px] mx-auto px-4 md:px-8 mb-32"
    >
      <motion.div variants={fadeIn("up")} className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-nura text-primary mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Answers to common questions before you start.
        </p>
      </motion.div>

      <motion.div variants={fadeIn("up")} className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-secondary transition-colors duration-300"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-semibold text-primary [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <LuPlus
                size={20}
                aria-hidden="true"
                className="text-secondary shrink-0 transition-transform duration-300 group-open:rotate-45"
              />
            </summary>
            <p className="px-6 pb-6 text-gray-500 text-sm leading-relaxed">
              {faq.answer}
            </p>
          </details>
        ))}
      </motion.div>

      <motion.div variants={fadeIn("up")} className="text-center mt-12">
        <a
          href={BOOKING_URL}
          className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity duration-300"
        >
          Free Consultation
          <LuArrowRight size={18} aria-hidden="true" />
        </a>
        <p className="text-sm text-gray-500 mt-4">
          No commitment · Reply within one business day
        </p>
      </motion.div>
    </motion.section>
  );
}
