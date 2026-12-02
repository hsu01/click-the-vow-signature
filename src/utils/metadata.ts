import type { SiteConfig, ThemeConfig } from '../types/wedding'
const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]!))
export function metadataHtml(site: SiteConfig, theme: ThemeConfig) {
  const meta = site.metadata[site.demoMode ? 'demo' : 'customer']
  const image = new URL(meta.ogImage, meta.canonicalUrl).href
  return `<title>${escape(meta.title)}</title>
<meta name="description" content="${escape(meta.description)}"/>
<link rel="canonical" href="${escape(meta.canonicalUrl)}"/>
<link rel="icon" href="${escape(meta.favicon)}" type="image/svg+xml"/>
<meta name="theme-color" content="${escape(theme.primary)}"/>
<meta name="robots" content="${meta.noindex ? 'noindex, nofollow' : 'index, follow'}"/>
<meta property="og:type" content="website"/>
<meta property="og:title" content="${escape(meta.title)}"/>
<meta property="og:description" content="${escape(meta.description)}"/>
<meta property="og:url" content="${escape(meta.canonicalUrl)}"/>
<meta property="og:image" content="${escape(image)}"/>
<meta property="og:image:alt" content="${escape(meta.title)}"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${escape(meta.title)}"/>
<meta name="twitter:description" content="${escape(meta.description)}"/>
<meta name="twitter:image" content="${escape(image)}"/>`
}
