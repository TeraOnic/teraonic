import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../../utils/motion";
import { FaqList } from "../services/ServicePageBits";

const faqs = [
  {
    question: "Do you design websites for solo attorneys?",
    answer: "Yes. We can build a website around your individual practice, with a personal introduction, dedicated practice area pages and a straightforward way to request a consultation.",
  },
  {
    question: "Most of my clients come from referrals. Do I still need a website?",
    answer: "A referral gives someone your name. Your website gives them a place to check your experience, find your contact information and decide whether to get in touch.",
  },
  {
    question: "Can you redesign my website without changing my domain?",
    answer: "Yes, provided you retain access to your domain. We check your existing pages and plan redirects wherever a page address needs to change.",
  },
  {
    question: "What if my old website has stopped working?",
    answer: "We can review your domain and hosting situation, identify what’s recoverable and recommend the next steps.",
  },
  {
    question: "Can my website be in English and Spanish?",
    answer: "Yes. We can build separate pages and contact forms in both languages. Your firm reviews and approves the wording before publication.",
  },
  {
    question: "Will I own my website?",
    answer: "Yes. We hand over your website code and relevant accounts at launch. Any third-party services and licensing requirements are explained in advance.",
  },
  {
    question: "Is the homepage mockup really free?",
    answer: "Yes. You’ll receive a homepage design concept for your practice without making a payment. You’re free to decide whether you want to continue.",
  },
];

export default function Faq() {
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

      <motion.div variants={fadeIn("up")}>
        <FaqList faqs={faqs} />
      </motion.div>
    </motion.section>
  );
}
