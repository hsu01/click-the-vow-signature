import { useInvitation } from '../context/InvitationContext'
import { useLanguage } from '../context/LanguageContext'
export function DemoBar() {
  const { site } = useInvitation()
  const { t } = useLanguage()
  if (!site.demoMode) return null
  return <aside className="demo-bar" aria-label={t.sample}><div><a href={site.businessUrl}>Click the Vow</a><span>{t.collection}</span><span className="sample-pill">{t.sample}</span></div><div><a href={site.pricingUrl}>{t.back}</a><a href={site.contactUrl}>{t.choose} ↗</a></div></aside>
}
