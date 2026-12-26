import { Link } from "react-router-dom";
import { FaqList } from "../services/ServicePageBits";

const faqs = [
  {
    question: "Most of my clients come from referrals. Do I still need a website?",
    answer: "Even with a recommendation, people may compare a few law firm websites before calling. Yours can show them which cases you handle, where you practice and how to reach you.",
  },
  {
    question: "What do I get with the free homepage mockup?",
    answer: "We’ll design a sample homepage based on your practice areas and location. You can review it for free. Building the site is a separate decision.",
  },
  {
    question: "Do I need a redesign or local SEO?",
    answer: "If people struggle to find you by practice area and city, start with local SEO. If visitors rarely get in touch, check the phone link and contact form before paying for a redesign.",
  },
  {
    id: "price",
    question: "How do you decide what my website will cost?",
    answer: (
      <>
        We base your quote on the pages, content and features you need. You get a fixed price in writing with no extra charges for the agreed work. We list separate costs like hosting and domain renewals upfront.{" "}
        <Link className="text-secondary underline underline-offset-2" to="/law-firm-website-cost/">See what affects law firm website costs.</Link>
      </>
    ),
  },
  {
    id: "ownership",
    question: "Will I own my website, domain and accounts?",
    answer: "Your domain belongs to your firm. At launch we hand over the website code and account access. We’ll identify any third-party licenses before you approve the work.",
  },
  {
    question: "What if I need changes after launch?",
    answer: "Tell us which updates you expect to make. We’ll agree on what support the quote covers and what would require a separate quote before work starts.",
  },
  {
    question: "What happens after the free SEO check?",
    answer: "We’ll send you three suggestions for your website or Google Maps listing. You can use them yourself or ask us to quote the work. There’s no commitment.",
  },
  {
    question: "Can you build software around how my firm works?",
    answer: "Yes. Describe one task using a fictional case. Leave out client names, documents and payment records. We’ll discuss access and data handling before using real files.",
  },
];

export default function Faq() {
  return (
    <section className="px-4 my-10 lg:my-16">
      <h2 className="text-3xl md:text-4xl text-center font-nura mb-8">Frequently asked questions</h2>
      <FaqList faqs={faqs} />
    </section>
  );
}
