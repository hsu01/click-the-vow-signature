import { useInvitation } from '../context/InvitationContext';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, Home, MapPin } from 'lucide-react';

export function UniqueVenueSection() {
  const { wedding } = useInvitation();
  const { localize, t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const calendarUrl = (() => {
    const compact = (value: string) => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const query = new URLSearchParams({ action: 'TEMPLATE', text: localize(wedding.displayNames), dates: compact(wedding.startTime) + '/' + compact(wedding.endTime || wedding.startTime), details: localize(wedding.invitation), location: localize(wedding.venue.address), ctz: wedding.timezone });
    return 'https://calendar.google.com/calendar/render?' + query;
  })();

  return (
    <section className="relative py-20 sm:py-32 bg-[var(--wedding-background)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12"
        >
          {/* Left: Image */}
          {wedding.venue.photo && <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-3 relative"
          >
            <div className="relative overflow-hidden">
              {/* Image with overlay gradient */}
              <img
                src={wedding.venue.photo?.src}
                alt={wedding.venue.photo ? localize(wedding.venue.photo.alt) : ""} loading="lazy" width={wedding.venue.photo?.width} height={wedding.venue.photo?.height} style={{ objectPosition: wedding.venue.photo?.position }}
                className="w-full h-auto rounded-sm shadow-2xl"
              />

              {/* Floating Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-6 left-6 right-6 bg-[var(--wedding-background)]/95 backdrop-blur-sm rounded-sm p-6 shadow-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="font-['Inter'] text-[10px] tracking-[0.3em] uppercase text-[var(--wedding-muted-text)] mb-2">
                      {t.location}
                    </p>
                    <h3 className="font-['Bodoni_Moda'] text-2xl text-[var(--wedding-text)] mb-1">
                      {localize(wedding.venue.shortName)}
                    </h3>
                    <p className="font-['Inter'] text-sm text-[var(--wedding-secondary-text)]">
                      {localize(wedding.venue.subtitle)}
                    </p>
                  </div>

                  <motion.a
                    href={wedding.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.directions}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--wedding-button)] flex items-center justify-center hover:opacity-90 transition-colors"
                  >
                    <MapPin className="w-5 h-5 text-white" />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </motion.div>}

          {/* Right: Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className={`${wedding.venue.photo ? "lg:col-span-2" : "lg:col-span-5"} space-y-8`}
          >
            <div className="space-y-4">
              <p className="font-['Inter'] text-[10px] tracking-[0.3em] uppercase text-[var(--wedding-muted-text)]">
                {t.venue}
              </p>

              <h2 className="font-['Bodoni_Moda'] text-4xl sm:text-5xl text-[var(--wedding-text)] leading-tight">
                {t.venueHeading}
              </h2>

              <div className="w-12 h-px bg-[var(--wedding-border)]" />

              <p className="font-['Inter'] text-base text-[var(--wedding-secondary-text)] leading-relaxed">
              {localize(wedding.venue.introduction)}
              </p>
            </div>

            <div className="border-t border-[var(--wedding-border)] pt-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-['Inter'] text-[10px] uppercase tracking-[0.22em] text-[var(--wedding-muted-text)]">
                    {t.address}
                  </p>
                  <p className="mt-2 font-['Inter'] text-sm leading-relaxed text-[var(--wedding-secondary-text)]">
                    {localize(wedding.venue.address)}
                  </p>
                </div>

              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <motion.a
                href={wedding.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="flex-1 py-3 px-4 bg-[var(--wedding-button)] text-[var(--wedding-button-text)] text-center rounded-sm hover:opacity-90 transition-colors font-['Inter'] text-sm"
              >
                {t.directions}
              </motion.a>

              <motion.a
                href={calendarUrl} target="_blank" rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="flex-1 py-3 px-4 border border-[var(--wedding-border)] text-[var(--wedding-text)] text-center rounded-sm hover:bg-[var(--wedding-alternate)] transition-colors font-['Inter'] text-sm flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                {t.saveDate}
              </motion.a>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:col-span-5">
            {wedding.venue.instructions.map((detail, index) => {
              const Icon = Home;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.55 + index * 0.08 }}
                  className="rounded-2xl border border-[var(--wedding-border)] bg-[var(--wedding-alternate)] p-4 shadow-[0_14px_34px_rgba(45,31,27,0.06)] sm:aspect-square lg:aspect-auto lg:min-h-[170px]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--wedding-primary)] text-white">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-['Inter'] text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--wedding-primary)]">
                      {localize(detail.title)}
                    </h3>
                    <p className="mt-2 font-['Inter'] text-[12px] leading-relaxed text-[var(--wedding-secondary-text)]">
                      {localize(detail.text)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
