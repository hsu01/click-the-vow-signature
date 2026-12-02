import { motion } from 'motion/react'
import { useState } from 'react'
import { ChevronDown, Copy, ArrowUpRight } from 'lucide-react'
import { useInvitation } from '../context/InvitationContext'
import { useLanguage } from '../context/LanguageContext'
import { safeGiftMethods } from '../utils/gifts'

export function RegistrySection() {
  const { wedding, site } = useInvitation()
  const { localize, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('')
  const methods = safeGiftMethods(wedding.gifts.methods, site.demoMode)
  const copy = async (value: string) => {
    try { await navigator.clipboard.writeText(value); setStatus(t.copied) }
    catch { setStatus(t.copyFailed) }
  }
  return <section className="registry-section bg-[var(--wedding-alternate)] px-6 py-16 sm:py-20">
    <div className="mx-auto max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8 }} className="overflow-hidden rounded-3xl border border-[var(--wedding-border)] bg-[var(--wedding-background)] shadow-[0_22px_50px_-35px_rgba(26,18,13,0.45)]">
        {wedding.gifts.photo && <img src={wedding.gifts.photo.src} alt={localize(wedding.gifts.photo.alt)} width={wedding.gifts.photo.width} height={wedding.gifts.photo.height} loading="lazy" style={{ objectPosition: wedding.gifts.photo.position }} className="h-[220px] w-full object-cover md:h-[280px]"/>}
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4"><h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--wedding-primary)]">{t.registry}</h2><button type="button" aria-controls="gift-options" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="action-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"><span>{isOpen ? t.hide : t.open}</span><ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true"/></button></div>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-[var(--wedding-secondary-text)]">{localize(wedding.gifts.message)}</p>
          {site.demoMode && <p className="demo-gift-notice mt-5 border-l-2 border-[var(--wedding-secondary)] pl-4 text-sm leading-relaxed">{t.giftDemo}</p>}
          <div id="gift-options" hidden={!isOpen}>
            <div className="mt-6 space-y-8 border-t border-[var(--wedding-border)] pt-7">
              {wedding.gifts.inPerson?.en && <div><h3 className="gift-eyebrow">{t.inPerson}</h3><p>{localize(wedding.gifts.inPerson)}</p></div>}
              {methods.map(method => <article key={method.id} className="gift-method">
                <h3 className="mb-3 text-2xl font-semibold">{localize(method.title)}</h3>
                {site.demoMode ? <p className="text-sm">{t.sampleGift}</p> : <>
                  {method.description?.en && <p>{localize(method.description)}</p>}
                  {method.account && <div className="flex flex-wrap items-center gap-3"><p className="gift-account break-all">{method.account}</p><button type="button" className="copy-button" onClick={() => copy(method.account!)} aria-label={`${t.copy}: ${localize(method.title)}`}><Copy size={14} aria-hidden="true"/>{t.copy}</button></div>}
                  {method.url && <a className="text-link" href={method.url} target="_blank" rel="noopener noreferrer">{t.visitRegistry}<ArrowUpRight size={16} aria-hidden="true"/></a>}
                </>}
                {method.qr && <img src={method.qr.src} alt={localize(method.qr.alt)} width={method.qr.width} height={method.qr.height} loading="lazy" className="mt-5 w-full max-w-[220px] rounded-2xl border border-[var(--wedding-border)] bg-white p-2"/>}
              </article>)}
              <div><h3 className="gift-eyebrow">{t.thanks}</h3><p>{localize(wedding.gifts.thankYou)}</p></div>
            </div>
          </div>
          <p role="status" className="mt-3 text-sm">{status}</p>
        </div>
      </motion.div>
    </div>
  </section>
}
