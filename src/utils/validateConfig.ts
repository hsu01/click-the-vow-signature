import type { InvitationConfig, Localized, Photo } from '../types/wedding'
export function isHttps(value: string) { try { return new URL(value).protocol === 'https:' } catch { return false } }
export function validateConfig(config: InvitationConfig): { errors: string[]; warnings: string[] } {
  const { wedding: w, site: s, theme } = config
  const errors: string[] = [], warnings: string[] = []
  const required = (value: string, label: string) => { if (!value?.trim()) errors.push(`${label} is required`) }
  const bilingual = (value: Localized | undefined, label: string, properName = false) => {
    if (!value) { errors.push(`${label} is required`); return }
    required(value.en, `${label}.en`)
    if (!value.my.trim() && !properName) (s.demoMode ? warnings : errors).push(`${label}.my requires reviewed Burmese wording`)
  }
  bilingual(w.bride.name, 'bride.name', true); bilingual(w.groom.name, 'groom.name', true)
  bilingual(w.bride.displayName, 'bride.displayName', true); bilingual(w.groom.displayName, 'groom.displayName', true)
  bilingual(w.displayNames, 'displayNames', true); bilingual(w.invitation, 'invitation'); bilingual(w.dateLabel, 'dateLabel'); bilingual(w.timeLabel, 'timeLabel')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(w.date) || !Number.isFinite(Date.parse(`${w.date}T12:00:00Z`)) || new Date(`${w.date}T12:00:00Z`).toISOString().slice(0,10) !== w.date) errors.push('date must be a valid YYYY-MM-DD date')
  const iso = (value: string, label: string) => { if (!/([+-]\d{2}:\d{2}|Z)$/.test(value) || !Number.isFinite(Date.parse(value))) errors.push(`${label} must be a valid ISO timestamp with a time-zone offset`) }
  iso(w.startTime, 'startTime'); if (w.endTime) { iso(w.endTime, 'endTime'); if (Date.parse(w.endTime) <= Date.parse(w.startTime)) errors.push('endTime must be after startTime') }
  try {
    const dateInZone = new Intl.DateTimeFormat('en-CA', { timeZone: w.timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(w.startTime))
    if (dateInZone !== w.date) errors.push('startTime must fall on date in the configured timezone')
  } catch { errors.push('timezone must be a valid IANA time zone and startTime must be valid') }
  bilingual(w.venue.name, 'venue.name', true); bilingual(w.venue.address, 'venue.address', true); bilingual(w.venue.introduction, 'venue.introduction')
  if (!isHttps(w.venue.mapsUrl)) errors.push('venue.mapsUrl must be HTTPS')
  const photo = (p: Photo | undefined, label: string, requiredPhoto = false) => { if (!p) { if (requiredPhoto) errors.push(`${label} is required`); return }; if (!p.src.startsWith('/') || p.src.includes('..')) errors.push(`${label}.src must be a safe local public path`); bilingual(p.alt, `${label}.alt`); if (p.width <= 0 || p.height <= 0) errors.push(`${label} needs positive dimensions`) }
  photo(w.hero, 'hero', true); photo(w.couplePhoto, 'couplePhoto'); photo(w.venue.photo, 'venue.photo'); photo(w.gifts.photo, 'gifts.photo'); photo(w.closing.photo, 'closing.photo')
  if (w.sections.dressCode) { for (const key of ['title','description','forHer','forHim','note'] as const) bilingual(w.dressCode[key], `dressCode.${key}`); w.dressCode.swatches.forEach((swatch, i) => { if (!/^#[\da-fA-F]{6}$/.test(swatch.hex)) errors.push(`swatch ${i} needs a six-digit hex color`); bilingual(swatch.name, `swatch.${i}.name`) }) }
  if (w.sections.timeline) w.timeline.forEach((event,i) => { bilingual(event.time,`timeline.${i}.time`); bilingual(event.title,`timeline.${i}.title`); bilingual(event.description,`timeline.${i}.description`); if (!theme.timelineTones[event.tone]) errors.push(`timeline.${i}.tone is not in theme.timelineTones`) })
  if (w.sections.entourage) w.entourage.forEach((group,i) => { bilingual(group.role,`entourage.${i}.role`); group.members.forEach((member,j) => { bilingual(member.name,`entourage.${i}.${j}.name`, true); if (member.role) bilingual(member.role,`entourage.${i}.${j}.role`); photo(member.photo,`entourage.${i}.${j}.photo`) }) })
  if (w.sections.gifts) {
    bilingual(w.gifts.message,'gifts.message'); bilingual(w.gifts.thankYou,'gifts.thankYou'); if (w.gifts.inPerson?.en) bilingual(w.gifts.inPerson,'gifts.inPerson')
    const seen = new Set<string>()
    w.gifts.methods.forEach((m,i) => { if (seen.has(m.id)) errors.push(`Duplicate gift id: ${m.id}`); seen.add(m.id); bilingual(m.title,`gifts.${i}.title`,true); if (m.description?.en) bilingual(m.description,`gifts.${i}.description`); if (m.url && !isHttps(m.url)) errors.push(`Gift URL ${i} must be HTTPS`); photo(m.qr,`gifts.${i}.qr`); if (!s.demoMode && m.qr?.src.includes('sample-qr')) errors.push('Replace or remove sample QR codes before customer deployment') })
  }
  if (w.sections.closing) bilingual(w.closing.message,'closing.message')
  for (const [key,value] of Object.entries(theme)) { if (key === 'timelineTones') continue; if (typeof value !== 'string' || !/^#[\da-fA-F]{6}$/.test(value)) errors.push(`theme.${key} must be a six-digit hex color`) }
  for (const [key,pair] of Object.entries(theme.timelineTones)) if (pair.length !== 2 || pair.some(c => !/^#[\da-fA-F]{6}$/.test(c))) errors.push(`timeline color ${key} must contain two hex colors`)
  const contrast = (a: string, b: string) => {
    const luminance = (hex: string) => {
      const channels = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255).map(c => c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4)
      return channels[0]*.2126 + channels[1]*.7152 + channels[2]*.0722
    }
    const x=luminance(a), y=luminance(b)
    return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
  }
  for (const [label, foreground, background] of [['main text',theme.text,theme.background],['secondary text',theme.secondaryText,theme.background],['muted text',theme.mutedText,theme.background],['button',theme.buttonText,theme.button]] as const) {
    if (contrast(foreground,background) < 4.5) errors.push(`Insufficient ${label} contrast; use a ratio of at least 4.5:1`)
  }
  const meta = s.metadata[s.demoMode ? 'demo' : 'customer']
  required(meta.title,'metadata.title'); required(meta.description,'metadata.description')
  for (const [key,url] of Object.entries({ businessUrl:s.businessUrl, pricingUrl:s.pricingUrl, contactUrl:s.contactUrl, canonicalUrl:meta.canonicalUrl })) if (!isHttps(url)) errors.push(`${key} must be HTTPS`)
  if (!meta.ogImage.startsWith('/') || !meta.favicon.startsWith('/')) errors.push('Metadata images must be local public paths')
  if (s.demoMode && s.demoCountdown.enabled) iso(s.demoCountdown.targetISO,'demoCountdown.targetISO')
  if (!s.demoMode) {
    if (w.sampleId) errors.push('Remove sampleId after replacing sample wedding content')
    if (/\b(?:BRIDE_|GROOM_|CUSTOMER_|YOUR_|PERSON_|COUPLE_|REPLACE_|PLACEHOLDER|SAMPLE ONLY)|example\.com/i.test(JSON.stringify({w,meta}))) errors.push('Unfilled placeholder values remain in customer configuration')
  }
  return { errors, warnings }
}
export function photoPaths(w: InvitationConfig['wedding']): string[] {
  const paths: string[] = []
  const walk = (value: unknown) => { if (value && typeof value === 'object') { if ('src' in value && typeof value.src === 'string') paths.push(value.src); for (const child of Object.values(value)) walk(child) } }
  walk(w); return [...new Set(paths)]
}
