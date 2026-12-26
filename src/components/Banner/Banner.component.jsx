import { Link } from 'react-router-dom';
import { MOCKUP_URL, REVIEW_URL } from '../../siteConfig';
import { rating, reviews } from '../testimonials/reviews';
import ReviewStars from '../testimonials/ReviewStars';
import { LuMail, LuCheck, LuArrowRight } from 'react-icons/lu';

const Banner = () => {

  return (
    <section
      className='hero-entrance w-full max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-4 sm:gap-6 lg:gap-12 mt-[5.6rem] sm:mt-28 lg:mt-32 mb-8 lg:mb-16 overflow-visible'
    >
      <div className='w-full max-w-[38rem] flex-1 flex flex-col gap-4 lg:gap-6 relative z-10 items-center text-center lg:items-start lg:text-left'>
        <div>
          <p className='text-secondary font-semibold uppercase tracking-[0.2em] text-xs md:text-sm mb-4'>
            Law firm website design &amp; SEO
          </p>
          <h1 className='page-title'>
            Your clients speak highly of you. Does your website?
          </h1>
          <p className='text-gray-600 text-base lg:text-xl leading-relaxed mt-4 lg:mt-6 max-w-xl mx-auto lg:mx-0 text-pretty'>
            We build and redesign websites for solo attorneys and small law firms. Give the people referred to you a reason to call.
          </p>
        </div>

        <div className='flex flex-col items-center lg:items-start gap-4 w-full'>
          <Link to={MOCKUP_URL} className="action w-full sm:w-auto">
            <LuMail size={18} />
            Free homepage mockup
          </Link>
          <Link className="text-secondary text-xs min-[360px]:text-sm font-semibold hover:underline underline-offset-4" to={REVIEW_URL}>Already have a website? Get a free review →</Link>
        </div>
      </div>

      <div
        className='relative w-full max-w-md lg:w-[26rem] xl:w-[27.5rem] shrink-0'
      >
        <div className='bg-primary text-white rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl shadow-primary/20'>
          <a href="#reviews" className="mb-3 sm:mb-5 inline-flex items-center gap-1.5 min-[360px]:gap-3 text-[11px] min-[360px]:text-sm text-white/90 hover:underline underline-offset-4">
            <span className="flex text-xs min-[380px]:text-base lg:text-lg"><ReviewStars /></span>
            {rating} on Google · {reviews.length} reviews
          </a>
          <h2 className="font-nura text-2xl md:text-[1.8rem] leading-tight text-white">
            Free homepage mockup
          </h2>
          <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3 lg:mt-6 lg:space-y-4 text-sm md:text-base">
            {["Designed for your law firm", "No payment or commitment", "Free consultation included"].map(item => (
              <li key={item} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <LuCheck size={17} className="text-[#88caff]" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3 sm:mt-5 border-t border-white/20 pt-3 sm:pt-4 text-sm leading-relaxed text-white/90">
            Fixed price. No extras for the agreed work.
          </p>
          <Link to={MOCKUP_URL} className="mt-3 sm:mt-5 flex items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-bold text-primary hover:bg-blue-50 transition-colors">
            Request my mockup <LuArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;
