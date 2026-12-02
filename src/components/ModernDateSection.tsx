import { useInvitation } from '../context/InvitationContext';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function ModernDateSection() {
  const { wedding } = useInvitation();
  const { localize, t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-20 sm:py-32 px-6 bg-gradient-to-b from-[var(--wedding-background)] to-[var(--wedding-alternate)]">
      <div className="max-w-7xl mx-auto">
        <div className={`grid ${wedding.couplePhoto ? "md:grid-cols-2" : ""} gap-12 md:gap-20 items-center`}>
          {/* Image */}
          {wedding.couplePhoto && <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="relative order-2 md:order-1" data-photo="couple"
          >
            <div className="relative overflow-hidden rounded-sm">
              <img
                src={wedding.couplePhoto?.src}
                alt={wedding.couplePhoto ? localize(wedding.couplePhoto.alt) : ""} loading="lazy" width={wedding.couplePhoto?.width} height={wedding.couplePhoto?.height} style={{ objectPosition: wedding.couplePhoto?.position }}
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>}

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8 order-1 md:order-2"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <p className="font-['Bodoni_Moda'] text-8xl sm:text-9xl md:text-[140px] leading-none text-[var(--wedding-text)]">
                  {new Intl.NumberFormat(language === "my" ? "my-MM" : "en-US").format(Number(wedding.date.slice(-2)))}
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="font-['Inter'] text-xs tracking-[0.3em] uppercase text-[var(--wedding-secondary-text)]"
              >
                {new Date(wedding.date + "T12:00:00Z").toLocaleDateString(language === "my" ? "my-MM" : "en-US", { month: "long", year: "numeric", timeZone: "UTC" })}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="space-y-3"
            >
              <p className="font-['Bodoni_Moda'] text-2xl sm:text-3xl text-[var(--wedding-text)]">
                {localize(wedding.venue.name)}
              </p>
              <p className="font-['Inter'] text-sm text-[var(--wedding-secondary-text)] leading-relaxed">
                {localize(wedding.venue.address)}
              </p>
            </motion.div>

            <p className="text-sm">{localize(wedding.timeLabel)}<br/>{t.timezone}: {wedding.timezone}</p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="h-px w-24 bg-[var(--wedding-border)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}