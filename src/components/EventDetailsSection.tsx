import { useInvitation } from '../context/InvitationContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Music2, Sparkles, Cake, GlassWater, Heart, Wine, Mic } from 'lucide-react';

export function EventDetailsSection() {
  const { wedding, theme } = useInvitation();
  const { localize, t } = useLanguage();
  const events = wedding.timeline;
  const icons = { Music2, Sparkles, Cake, GlassWater, Heart, Wine, Mic };
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
  });

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[var(--wedding-background)] via-[var(--wedding-alternate)] to-[var(--wedding-alternate)] px-0 pb-10 pt-20 md:pb-14 md:pt-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[var(--wedding-decorative)]/10 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <p className="font-['Inter'] uppercase tracking-[0.35em] text-[11px] text-[var(--wedding-muted-text)] mb-5">
            {t.celebration}
          </p>

          <h2 className="font-['Playfair_Display'] text-5xl md:text-7xl text-[var(--wedding-primary)] leading-none mb-6">
            {t.timeline}
          </h2>

          <div className="w-24 h-[1px] bg-[var(--wedding-secondary)] mx-auto mb-6" />

          <p className="font-['Cormorant_Garamond'] italic text-2xl md:text-3xl text-[var(--wedding-secondary-text)]">
            {localize(wedding.dateLabel)}
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[23px] lg:left-1/2 top-3 bottom-3 w-[1px] bg-[var(--wedding-border)]" />

          <div className="space-y-5 md:space-y-6">
            {events.map((event, index) => {
              const Icon = icons[event.icon || 'Heart'];
              const colors = theme.timelineTones[event.tone] || [theme.primary, theme.secondary];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25, margin: '0px 0px -12% 0px' }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(index * 0.04, 0.18),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative flex pl-12 lg:pl-0 ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'}`}
                >
                  <div className="absolute left-0 lg:left-1/2 top-7 lg:top-1/2 lg:-translate-y-1/2 lg:-translate-x-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/70 bg-[var(--wedding-background)]/60 shadow-lg backdrop-blur-sm">
                    <Icon className="h-5 w-5 text-[var(--wedding-primary)]" />
                  </div>

                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="group relative w-full lg:w-[46%]"
                  >
                    <div className="absolute inset-0 rounded-[28px] opacity-95" style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }} />
                    <div className="absolute inset-0 rounded-[28px] bg-black/45" />

                    <div className="absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[var(--wedding-background)]/12 blur-2xl" />

                    <div className="relative z-10 p-6 md:p-7">
                      <div className="timeline-event-heading mb-3 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
                        <h3 className="min-w-0 font-['Playfair_Display'] text-[23px] md:text-[30px] leading-tight text-white">
                          {localize(event.title)}
                        </h3>

                        <p className="whitespace-nowrap font-['Cormorant_Garamond'] text-[28px] md:text-[32px] leading-none text-white/95">
                          {localize(event.time)}
                        </p>
                      </div>

                      <p className="font-['Inter'] text-sm md:text-[15px] leading-relaxed text-white">
                        {localize(event.description)}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
