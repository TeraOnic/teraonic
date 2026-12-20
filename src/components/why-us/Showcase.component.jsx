import { Link } from "react-router-dom";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { BOOKING_URL } from "../../siteConfig";
import tailoredSolutions from "../../assets/tailored-solutions.webp";

// Tailored solutions — short copy, one clean illustration.
export default function Showcase() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12 mb-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-nura text-primary">
            Built for your business
          </h2>
          <p className="text-gray-500 text-lg mt-4 max-w-md">
            We design it around how your business works. We do not start from a template.
          </p>
          <ul className="mt-6 space-y-3 font-medium text-primary">
            {[
              "You approve the design first",
              "Fixed quote before you commit",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary/10 shrink-0">
                  <LuCheck size={14} className="text-secondary" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Link
            to={BOOKING_URL}
            className="inline-flex items-center gap-2 bg-secondary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity mt-8"
          >
            Free Consultation
            <LuArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <img
          src={tailoredSolutions}
          alt="Illustration of two people reviewing a growing website and mobile app"
          width="1320"
          height="880"
          loading="lazy"
          className="w-full h-auto"
        />
      </div>
    </section>
  );
}
