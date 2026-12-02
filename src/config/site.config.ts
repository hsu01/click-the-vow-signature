import type { SiteConfig } from '../types/wedding'

export const siteConfig: SiteConfig = {
  "demoMode": true,
  "packageName": "Signature",
  "defaultLanguage": "en",
  "businessUrl": "https://click-the-vow.vercel.app/",
  "pricingUrl": "https://click-the-vow.vercel.app/#pricing",
  "contactUrl": "https://click-the-vow.vercel.app/#contact",
  "showAttribution": true,
  "metadata": {
    "demo": {
      "title": "Thinzar & Hein | Signature Wedding Invitation by Click the Vow",
      "description": "Explore the Signature wedding invitation by Click the Vow, featuring personalized wedding colors, bilingual wedding details, entourage, and gift information.",
      "canonicalUrl": "https://click-the-vow-signature.vercel.app/",
      "ogImage": "/og-image.jpg",
      "favicon": "/favicon.svg",
      "noindex": false
    },
    "customer": {
      "title": "CUSTOMER_WEDDING_TITLE",
      "description": "CUSTOMER_WEDDING_DESCRIPTION",
      "canonicalUrl": "https://customer.example.com/",
      "ogImage": "/og-image.jpg",
      "favicon": "/favicon.svg",
      "noindex": true
    }
  },
  "demoCountdown": {
    "enabled": false,
    "targetISO": "2027-10-31T16:00:00-07:00"
  }
}
