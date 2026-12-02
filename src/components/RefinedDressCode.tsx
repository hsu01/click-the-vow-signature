import { useInvitation } from '../context/InvitationContext';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function RefinedDressCode() {
  const { wedding } = useInvitation();
  const { localize, t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-20 sm:py-32 px-6 bg-gradient-to-b from-[var(--wedding-background)] to-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h2 className="font-['Bodoni_Moda'] text-5xl sm:text-6xl text-[var(--wedding-text)]">
              {t.dressCode}
            </h2>
            <p className="font-['Inter'] text-xs tracking-[0.3em] uppercase text-[var(--wedding-muted-text)]">
              {localize(wedding.dressCode.title)}
            </p>
          </div>

          {/* Color Palette */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="text-center">
              <p className="font-['Inter'] text-sm text-[var(--wedding-secondary-text)] mb-8">
                {localize(wedding.dressCode.description)}
              </p>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
              {wedding.dressCode.swatches.map((color, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                  whileHover={{ scale: 1.15, y: -4 }}
                  className="group relative "
                >
                  <div
                    className="aspect-square rounded-sm shadow-md border border-[var(--wedding-border)] group-hover:shadow-xl transition-all duration-300"
                    style={{ backgroundColor: color.hex }}
                  />

                  {/* Tooltip */}
                  <div className="mt-3 min-h-8">
                    <p className="font-['Inter'] text-[10px] text-[var(--wedding-secondary-text)] text-center">
                      {localize(color.name)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="w-full h-px bg-[var(--wedding-border)] my-12" />

          {/* Guidelines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid sm:grid-cols-2 gap-8"
          >
            <div className="text-center sm:text-left space-y-3">
              <h3 className="font-['Bodoni_Moda'] text-2xl text-[var(--wedding-text)]">
                {t.forHer}
              </h3>
              <p className="font-['Inter'] text-sm text-[var(--wedding-secondary-text)] leading-relaxed">
                {localize(wedding.dressCode.forHer)}
              </p>
            </div>

            <div className="text-center sm:text-left space-y-3">
              <h3 className="font-['Bodoni_Moda'] text-2xl text-[var(--wedding-text)]">
                {t.forHim}
              </h3>
              <p className="font-['Inter'] text-sm text-[var(--wedding-secondary-text)] leading-relaxed">
                {localize(wedding.dressCode.forHim)}
              </p>
            </div>
          </motion.div>

          {/* Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-center pt-6"
          >
            <div className="inline-block bg-[var(--wedding-background)] border border-[var(--wedding-border)] rounded-sm px-8 py-4 shadow-sm">
              <p className="font-['Inter'] text-sm text-[var(--wedding-secondary-text)] italic">
              {localize(wedding.dressCode.note)}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
