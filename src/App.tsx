import { useEffect, useRef } from 'react'
import { MotionConfig } from 'motion/react'
import { InvitationContext, useInvitation } from './context/InvitationContext'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { weddingConfig } from './config/wedding.config'
import { themeConfig } from './config/theme.config'
import { siteConfig } from './config/site.config'
import type { InvitationConfig, Language } from './types/wedding'
import { themeVariables } from './utils/theme'
import { visibleSections } from './utils/sections'
import { DemoBar } from './components/DemoBar'
import { TopNavbar } from './components/TopNavbar'
import { ModernHero } from './components/ModernHero'
import { ModernDateSection } from './components/ModernDateSection'
import { CountdownSection } from './components/CountdownSection'
import { UniqueVenueSection } from './components/UniqueVenueSection'
import { EventDetailsSection } from './components/EventDetailsSection'
import { RefinedDressCode } from './components/RefinedDressCode'
import { EntourageSection } from './components/EntourageSection'
import { RegistrySection } from './components/RegistrySection'
import { FinalSectionNew } from './components/FinalSectionNew'
import { Footer } from './components/Footer'
function Invitation() {
  const { wedding, theme, site } = useInvitation()
  const { language, t } = useLanguage()
  const sections = visibleSections(wedding)
  const header = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = header.current
    if (!element) return
    const observer = new ResizeObserver(() => document.documentElement.style.setProperty('--header-height', `${element.getBoundingClientRect().height}px`))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <MotionConfig reducedMotion="user"><div className="invitation" lang={language} style={themeVariables(theme)} data-demo={site.demoMode}>
    <a className="skip-link" href="#invitation-main">{t.skip}</a>
    <div className="site-header" ref={header}><DemoBar/><TopNavbar/></div>
    <main id="invitation-main"><div id="home"><ModernHero/></div><div id="details"><ModernDateSection/></div>
      {sections.countdown && <div id="countdown"><CountdownSection/></div>}
      <div id="venue"><UniqueVenueSection/></div>
      {sections.timeline && <div id="timeline"><EventDetailsSection/></div>}
      {sections.dressCode && <div id="dress-code"><RefinedDressCode/></div>}
      {sections.entourage && <div id="entourage"><EntourageSection/></div>}
      {sections.gifts && <div id="gifts"><RegistrySection/></div>}
      {sections.closing && <div id="closing"><FinalSectionNew/></div>}
    </main><Footer/>
  </div></MotionConfig>
}
export default function App({ config = { wedding: weddingConfig, theme: themeConfig, site: siteConfig }, initialLanguage }: { config?: InvitationConfig; initialLanguage?: Language }) {
  return <InvitationContext.Provider value={config}><LanguageProvider initialLanguage={initialLanguage}><Invitation/></LanguageProvider></InvitationContext.Provider>
}
