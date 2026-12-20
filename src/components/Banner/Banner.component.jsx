import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fadeIn, staggerContainer } from '../../utils/motion';
import { BOOKING_URL } from '../../siteConfig';
import { LuMail, LuStar, LuCheck } from 'react-icons/lu';

const Banner = () => {
  const primaryCtaClassName =
    'bg-secondary text-white p-4 px-6 rounded-xl w-full sm:w-auto text-sm font-poppins hover:bg-secondary/90 hover:shadow-lg hover:shadow-secondary/30 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 text-center whitespace-nowrap';

  return (
    <motion.section
      variants={staggerContainer(0.1, 0.1)}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.25 }}
      className='w-full max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-10 md:mt-32 mt-24 mb-24 overflow-visible'
    >
      <motion.div variants={fadeIn('right', 0.2)} className='w-full max-w-[38rem] flex-1 flex flex-col gap-6 relative z-10 items-center text-center lg:items-start lg:text-left'>
        <div>
          <p className='text-secondary font-semibold uppercase tracking-[0.2em] text-xs md:text-sm mb-4'>
            Custom software · Websites · Mobile apps
          </p>
          <h1 className='font-nura text-4xl md:text-5xl lg:text-[3.4rem] text-primary leading-tight'>
            We build websites and software that help you get more customers.
          </h1>
          <p className='text-gray-600 text-lg lg:text-xl leading-relaxed mt-6 max-w-lg mx-auto lg:mx-0'>
            Small studio working with businesses in different countries. You talk directly to the engineer building your product.
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto justify-center lg:justify-start'>
          <Link to={BOOKING_URL} className={primaryCtaClassName}>
            <LuMail size={18} />
            Free Consultation
          </Link>
          <Link
            to='/services'
            className='bg-transparent border border-gray-200 text-black rounded-xl text-sm font-poppins hover:bg-white hover:border-secondary hover:text-secondary hover:shadow-md transition-all duration-300 cursor-pointer px-8 py-4 w-full sm:w-auto flex items-center justify-center text-center whitespace-nowrap'
          >
            Explore Services
          </Link>
        </div>
      </motion.div>

      <motion.div
        variants={fadeIn('left', 0.4)}
        className='relative w-full max-w-md lg:w-[24rem] shrink-0'
      >
        <div className='bg-primary text-white rounded-3xl p-6 md:p-8 shadow-2xl shadow-primary/20'>
          <div className='flex items-center gap-1.5 text-amber-400' aria-label='Rated 5.0 on Google from 3 reviews'>
            <LuStar size={24} fill='currentColor' />
            <LuStar size={24} fill='currentColor' />
            <LuStar size={24} fill='currentColor' />
            <LuStar size={24} fill='currentColor' />
            <LuStar size={24} fill='currentColor' />
            <span className='text-white/90 text-sm font-medium ml-2'>5.0 · Google (3)</span>
          </div>

          <p className='font-nura text-2xl md:text-3xl leading-snug mt-5'>
            Free homepage mockup
          </p>

          <ul className='mt-6 space-y-4 text-sm md:text-base'>
            <li className='flex items-center gap-3'><span className='w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0'><LuCheck size={18} className='text-secondary' /></span> Fixed quote first</li>
            <li className='flex items-center gap-3'><span className='w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0'><LuCheck size={18} className='text-secondary' /></span> Reply in 1 business day</li>
            <li className='flex items-center gap-3'><span className='w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0'><LuCheck size={18} className='text-secondary' /></span> No commitment</li>
          </ul>

          <Link
            to={BOOKING_URL}
            className='mt-7 w-full bg-white text-primary font-medium text-sm font-poppins rounded-xl px-6 py-4 flex items-center justify-center gap-2 hover:bg-white/90 transition-all duration-300 whitespace-nowrap'
          >
            <LuMail size={18} />
            Free Consultation
          </Link>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Banner;
