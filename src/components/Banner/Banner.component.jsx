import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fadeIn, staggerContainer } from '../../utils/motion';
import { MOCKUP_URL } from '../../siteConfig';
import { LuMail, LuStar, LuCheck } from 'react-icons/lu';

const Banner = () => {
  const primaryCtaClassName =
    'bg-secondary text-white py-4 px-2 sm:px-6 rounded-xl w-full sm:w-auto text-sm font-poppins hover:bg-secondary/90 hover:shadow-lg hover:shadow-secondary/30 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 text-center font-semibold';

  return (
    <motion.section
      variants={staggerContainer(0.1, 0.1)}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.25 }}
      className='w-full max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-10 md:mt-32 mt-24 mb-16 lg:mb-24 overflow-visible'
    >
      <motion.div variants={fadeIn('right', 0.2)} className='w-full max-w-[38rem] flex-1 flex flex-col gap-6 relative z-10 items-center text-center lg:items-start lg:text-left'>
        <div>
          <p className='text-secondary font-semibold uppercase tracking-[0.2em] text-xs md:text-sm mb-4'>
            Website design &amp; redesign
          </p>
          <h1 className='font-nura text-4xl md:text-5xl lg:text-[3.4rem] text-primary leading-tight text-balance'>
            Law firm websites that make it easy to get in touch.
          </h1>
          <p className='text-gray-600 text-lg lg:text-xl leading-relaxed mt-6 max-w-lg mx-auto lg:mx-0'>
            We build websites for solo attorneys and small law firms. You work directly with our founder.
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto justify-center lg:justify-start'>
          <Link to={MOCKUP_URL} className={primaryCtaClassName}>
            <LuMail size={18} />
            Get My Free Mockup
          </Link>
        </div>
      </motion.div>

      <motion.div
        variants={fadeIn('left', 0.4)}
        className='relative w-full max-w-md lg:w-[25rem] shrink-0'
      >
        <div className='bg-primary text-white rounded-3xl p-5 sm:p-6 md:p-8 shadow-2xl shadow-primary/20'>
          <div className='flex items-center gap-1.5 text-amber-400' aria-label='Rated 5.0 on Google from 3 reviews'>
            <LuStar size={24} fill='currentColor' />
            <LuStar size={24} fill='currentColor' />
            <LuStar size={24} fill='currentColor' />
            <LuStar size={24} fill='currentColor' />
            <LuStar size={24} fill='currentColor' />
            <span className='text-white/90 text-sm font-medium ml-2'>5.0 · Google (3)</span>
          </div>

          <h2 className="font-nura text-2xl md:text-3xl leading-tight mt-5 text-balance">
            Free homepage mockup
          </h2>
          <ul className="mt-6 space-y-4 text-sm md:text-base">
            {["Free consultation", "No commitment", "Fixed price, no extra charges"].map(item => (
              <li key={item} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <LuCheck size={17} className="text-[#88caff]" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-white/20 pt-5 font-semibold leading-relaxed">
            Not a fit? You can say no and owe nothing.
          </p>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Banner;
