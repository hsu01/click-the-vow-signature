export type Language = 'en' | 'my'
export interface Localized { en: string; my: string }
export interface Photo { src: string; alt: Localized; position: string; width: number; height: number }
export interface Person { name: Localized; displayName: Localized; role?: Localized; photo?: Photo }
export type EventIcon = 'GlassWater' | 'Heart' | 'Wine' | 'Sparkles' | 'Mic' | 'Music2' | 'Cake'
export interface TimelineEvent { time: Localized; title: Localized; description: Localized; icon?: EventIcon; tone: string }
export interface GiftMethod { id: string; type: 'venmo' | 'zelle' | 'registry'; title: Localized; description?: Localized; account?: string; url?: string; qr?: Photo }
export interface WeddingConfig {
  sampleId?: string
  bride: Person
  groom: Person
  displayNames: Localized
  initials: string
  date: string
  timezone: string
  startTime: string
  endTime?: string
  dateLabel: Localized
  timeLabel: Localized
  invitation: Localized
  hero: Photo
  couplePhoto?: Photo
  venue: { name: Localized; shortName: Localized; subtitle: Localized; address: Localized; mapsUrl: string; introduction: Localized; photo?: Photo; instructions: { title: Localized; text: Localized }[] }
  dressCode: { title: Localized; description: Localized; forHer: Localized; forHim: Localized; note: Localized; swatches: { name: Localized; hex: string }[] }
  timeline: TimelineEvent[]
  entourage: { role: Localized; members: Person[] }[]
  gifts: { message: Localized; inPerson?: Localized; thankYou: Localized; photo?: Photo; methods: GiftMethod[] }
  closing: { message: Localized; photo?: Photo }
  sections: { countdown: boolean; dressCode: boolean; timeline: boolean; entourage: boolean; gifts: boolean; closing: boolean }
}
export interface ThemeConfig {
  primary: string; secondary: string; accent: string; background: string; alternate: string
  text: string; secondaryText: string; mutedText: string; border: string; button: string; buttonText: string; decorative: string
  timelineTones: Record<string, [string, string]>
}
export interface Metadata { title: string; description: string; canonicalUrl: string; ogImage: string; favicon: string; noindex: boolean }
export interface SiteConfig {
  demoMode: boolean; packageName: 'Signature'; defaultLanguage: Language
  businessUrl: string; pricingUrl: string; contactUrl: string; showAttribution: boolean
  metadata: { demo: Metadata; customer: Metadata }
  demoCountdown: { enabled: boolean; targetISO: string }
}
export interface InvitationConfig { wedding: WeddingConfig; theme: ThemeConfig; site: SiteConfig }
