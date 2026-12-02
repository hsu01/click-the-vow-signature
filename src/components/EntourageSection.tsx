import { useInvitation } from '../context/InvitationContext';
import { useLanguage } from '../context/LanguageContext';
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

export function EntourageSection() {
  const { wedding } = useInvitation();
  const { localize, t } = useLanguage();
  const entourage = wedding.entourage.filter(group => group.members.length > 0);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  return (
    <section className="relative py-20 px-6 bg-[var(--wedding-alternate)]">
      <div className="max-w-2xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Bodoni_Moda'] text-5xl md:text-6xl text-[var(--wedding-text)]">
            {t.entourage}
          </h2>
        </motion.div>

        <div className="space-y-12">
          {entourage.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.1,
              }}
              className="text-center space-y-4"
            >
              <h3 className="font-['Playfair_Display'] text-xl text-[var(--wedding-text)]">
                {localize(group.role)}
              </h3>
              <div className="space-y-2">
                {group.members.map((member, nameIndex) => (
                  <div
                    key={nameIndex}
                    className="font-['Cormorant_Garamond'] text-2xl text-[var(--wedding-secondary-text)]"
                  >
                    {member.photo && <img src={member.photo.src} alt={localize(member.photo.alt)} width={member.photo.width} height={member.photo.height} loading="lazy" className="mx-auto mb-4 h-28 w-28 rounded-full object-cover" style={{ objectPosition: member.photo.position }} />}
                    <p>{localize(member.name)}</p>
                    {member.role?.en && <p className="text-sm">{localize(member.role)}</p>}
                  </div>
                ))}
              </div>

              {index < entourage.length - 1 && (
                <div className="w-px h-12 bg-gradient-to-b from-transparent via-[var(--wedding-border)] to-transparent mx-auto mt-8" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}