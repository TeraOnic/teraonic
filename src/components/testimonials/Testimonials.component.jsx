import { FcGoogle } from "react-icons/fc";
import { LuArrowUpRight } from "react-icons/lu";
import ReviewStars from "./ReviewStars";
import { rating, reviews } from "./reviews";

export default function Testimonials({ compact = false, heading }) {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className={compact ? "bg-[#eff6fc] py-7 lg:py-10" : "scroll-mt-24 bg-[#eff6fc] py-10 lg:py-16"}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 mb-6 lg:mb-9">
          <div className="text-center md:text-left">
            <h2 id="reviews-heading" className={compact ? "text-2xl lg:text-3xl font-nura" : "text-3xl sm:text-4xl lg:text-5xl font-nura"}>{heading ?? (compact ? "TeraOnic client reviews" : "Client reviews on Google")}</h2>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mt-4">
              <span className="font-nura text-3xl">{rating}<span className="sr-only"> out of 5</span></span>
              <span className="flex text-lg"><ReviewStars /></span>
              <span className="text-gray-600 text-sm">Based on {reviews.length} reviews</span>
            </div>
          </div>
          <a href="https://maps.app.goo.gl/kvqxefQBXW6YpsGx9" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-secondary/30 bg-white px-5 py-3 text-sm font-semibold text-secondary hover:border-secondary">
            <FcGoogle size={20} aria-hidden="true" /> View on Google Maps <LuArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className={compact ? "grid sm:grid-cols-2 gap-4" : "grid md:grid-cols-3 gap-4 xl:gap-6"}>
          {(compact ? reviews.slice(0, 2) : reviews).map(({ name, quote, photo, url }) => (
            <figure key={name} className="bg-white rounded-2xl lg:rounded-3xl p-4 sm:p-5 xl:p-8 border border-blue-100 shadow-[0_8px_28px_-15px_rgba(20,58,104,0.24)]">
              <figcaption>
                <a className="flex gap-3 items-center font-bold hover:underline underline-offset-4" href={url}
                  target="_blank" rel="noreferrer">
                  <span className="relative grid place-items-center size-12 shrink-0 rounded-full bg-blue-100 text-secondary" aria-hidden="true">
                    {name[0]}
                    <img src={photo} width="48" height="48" alt="" loading="lazy" referrerPolicy="no-referrer"
                      onError={event => { event.currentTarget.hidden = true; }}
                      className="absolute inset-0 size-full rounded-full object-cover" />
                    <FcGoogle className="absolute -right-1 -bottom-1 size-5 rounded-full bg-white p-0.5" />
                  </span>
                  <span>{name}<span className="sr-only">’s review</span></span>
                  <span className="ml-auto text-secondary inline-flex items-center gap-1 text-xs"><span className="hidden sm:inline md:hidden xl:inline">Google</span><LuArrowUpRight size={17} aria-hidden="true" /></span>
                </a>
                <span className="flex mt-3"><span className="sr-only">5 out of 5 stars</span><ReviewStars /></span>
              </figcaption>
              <blockquote className="mt-3 text-gray-700 text-[15px] lg:text-base leading-normal lg:leading-relaxed">{quote.split(/(Two separate projects were completed right on time and exactly as requested\.)/).map((part, i) => i === 1 ? <strong key={i}>{part}</strong> : part)}</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
