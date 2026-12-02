import { useInvitation } from '../context/InvitationContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export function ModernHero() {
  const { wedding } = useInvitation();
  const { localize, t } = useLanguage();
  const heroImage = wedding.hero.src;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.3]);

  return (
    <section ref={ref} className="hero-section relative w-full overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center blur-xl scale-105"
        />
        <img
          src={heroImage}
          alt={localize(wedding.hero.alt)}
          {...{ fetchpriority: "high" }}
          width={wedding.hero.width}
          height={wedding.hero.height}
          style={{ objectPosition: wedding.hero.position }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-black/55" />
      </motion.div>

      {/* Luxury Content Overlay */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col justify-center items-center px-6 sm:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-8 max-w-4xl"
        >
          {/* Elegant Date Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="inline-block"
          >
            <div className="px-6 py-2 border border-white/30 backdrop-blur-sm bg-[var(--wedding-background)]/10 rounded-full">
              <p className="font-['Inter'] text-[12px] sm:text-[15px] tracking-[0.22em] text-white uppercase">
                {localize(wedding.dateLabel)}
              </p>
            </div>
          </motion.div>

          {/* Names */}
          <h1 className="hero-names space-y-3">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-['Bodoni_Moda'] text-[3.5rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[7rem] block text-white leading-none tracking-tight"
              style={{ fontWeight: 400 }}
            >
              {localize(wedding.bride.displayName)}
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-['Bodoni_Moda'] text-[2.75rem] sm:text-[3.75rem] md:text-[4.75rem] lg:text-[6rem] block text-white leading-none tracking-tight"
              style={{ fontWeight: 400 }}
            >
              &amp;
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-['Bodoni_Moda'] text-[3.5rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[7rem] block text-white leading-none tracking-tight"
              style={{ fontWeight: 400 }}
            >
              {localize(wedding.groom.displayName)}
            </motion.span>
          </h1>

          {/* Elegant Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="font-['Inter'] text-sm sm:text-base tracking-[0.18em] text-white uppercase pt-6"
          >
            {localize(wedding.invitation)}
          </motion.p>

        </motion.div>

        {/* Minimal Scroll Indicator */}
        <motion.div
          className="absolute bottom-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 12, 0] }}
          transition={{
            opacity: { delay: 2.5, duration: 1 },
            y: { repeat: Infinity, duration: 2.5, delay: 2.5 },
          }}
        >
          <div className="flex flex-col items-center gap-2">
            <p className="font-['Inter'] text-[9px] tracking-[0.3em] uppercase text-white/60">
              {t.scroll}
            </p>
            <ChevronDown className="w-5 h-5 text-white/60" strokeWidth={1.5} />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
