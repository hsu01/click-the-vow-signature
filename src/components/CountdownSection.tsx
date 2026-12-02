import { motion } from 'motion/react'
import { useInvitation } from '../context/InvitationContext'
import { useLanguage } from '../context/LanguageContext'
import { countdownTarget } from '../utils/countdown'
import { useCountdown } from '../hooks/useCountdown'
export function CountdownSection() {
  const { wedding, site } = useInvitation()
  const { t, language } = useLanguage()
  const { target, sample } = countdownTarget(wedding, site)
  const countdown = useCountdown(target)
  const formatter = new Intl.NumberFormat(language === 'my' ? 'my-MM' : 'en-US', { minimumIntegerDigits: 2 })
  return <section className="countdown-section relative bg-[var(--wedding-background)] px-6 py-20 text-center">
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8 }} className="mx-auto max-w-2xl space-y-8">
      {countdown.expired ? <><h2 className="font-['Bodoni_Moda'] text-4xl md:text-6xl">{t.married}</h2><p className="font-['Cormorant_Garamond'] text-2xl text-[var(--wedding-secondary-text)]">{t.marriedNote}</p></> : <>
        <div><h2 className="font-['Bodoni_Moda'] text-4xl md:text-6xl">{t.timeUntil}</h2><p className="font-['Cormorant_Garamond'] italic text-3xl mt-3 text-[var(--wedding-secondary-text)]">{t.wedding}</p></div>
        <div className="grid grid-cols-4 gap-2 pt-8">{(['days', 'hours', 'minutes', 'seconds'] as const).map(key => <div key={key}><p className={`countdown-number font-['Playfair_Display'] ${key === 'seconds' ? 'text-[var(--wedding-accent)]' : ''}`}>{formatter.format(countdown[key])}</p><p className="countdown-label mt-3 text-[var(--wedding-secondary-text)]">{t[key]}</p></div>)}</div>
      </>}
      {sample && <p className="text-xs leading-relaxed text-[var(--wedding-muted-text)]" data-demo-countdown>{t.demoCountdown}</p>}
    </motion.div>
  </section>
}
