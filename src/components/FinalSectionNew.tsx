import { useInvitation } from '../context/InvitationContext';
import { useLanguage } from '../context/LanguageContext';
import { motion } from "motion/react";

export function FinalSectionNew() {
  const { wedding } = useInvitation();
  const { localize, t } = useLanguage();
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[var(--wedding-background)] via-[var(--wedding-background)] to-[var(--wedding-alternate)]">
      {/* Subtle background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: wedding.closing.photo ? `url(${wedding.closing.photo.src})` : undefined, backgroundPosition: wedding.closing.photo?.position }} role="img" aria-label={wedding.closing.photo ? localize(wedding.closing.photo.alt) : undefined}
      />

      {/* Content positioned at top */}
      <div className="relative z-10 pt-32 pb-24 px-6 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          {/* Small elegant heading */}
          <p className="font-['Inter'] text-[10px] tracking-[0.4em] text-[var(--wedding-text)] uppercase">
            {t.gratitude}
          </p>

          {/* Main message - smaller and elegant */}
          <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl text-[var(--wedding-text)] leading-relaxed">
            {localize(wedding.closing.message)}
          </p>

          {/* Names - refined size */}
          <div className="space-y-4 pt-4">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--wedding-text)]">
              {localize(wedding.groom.name)}
            </h2>
            <p className="font-['Cormorant_Garamond'] text-2xl text-[var(--wedding-text)]">
              &
            </p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--wedding-text)]">
              {localize(wedding.bride.name)}
            </h2>
          </div>

          {/* Date */}
          <div className="pt-6">
            <p className="font-['Inter'] text-sm tracking-[0.2em] text-[var(--wedding-text)] uppercase">
              {localize(wedding.dateLabel)}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}