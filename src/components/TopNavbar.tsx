import { useEffect, useState } from 'react'
import { useInvitation } from '../context/InvitationContext'
import { useLanguage } from '../context/LanguageContext'
import { LanguageToggle } from './LanguageToggle'
import { visibleSections } from '../utils/sections'
export function TopNavbar() {
  const { wedding } = useInvitation()
  const { t } = useLanguage()
  const visible = visibleSections(wedding)
  const [active, setActive] = useState('home')
  const links = [{ id: 'home', label: t.home }, { id: 'details', label: t.navDetails }, ...(visible.timeline ? [{ id: 'timeline', label: t.timeline }] : []), ...(visible.entourage ? [{ id: 'entourage', label: t.navEntourage }] : []), ...(visible.gifts ? [{ id: 'gifts', label: t.gifts }] : [])]
  const ids = links.map(l => l.id).join(',')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const entry = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (entry) setActive(entry.target.id)
    }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, .15, .4] })
    ids.split(',').forEach(id => { const element = document.getElementById(id); if (element) observer.observe(element) })
    return () => observer.disconnect()
  }, [ids])
  return <nav className="top-navbar" aria-label={t.navLabel}><div className="nav-links">{links.map(link => <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'location' : undefined} onClick={() => setActive(link.id)}>{link.label}</a>)}</div><LanguageToggle/></nav>
}
