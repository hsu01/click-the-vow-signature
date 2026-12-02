import { useInvitation } from '../context/InvitationContext'
import { useLanguage } from '../context/LanguageContext'
export function Footer() { const { site } = useInvitation(); const { t } = useLanguage(); return site.showAttribution ? <footer className="attribution"><a href={site.businessUrl}>{t.attribution}</a></footer> : null }
