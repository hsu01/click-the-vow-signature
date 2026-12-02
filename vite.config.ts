import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import QRCode from 'qrcode'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { siteConfig } from './src/config/site.config'
import { themeConfig } from './src/config/theme.config'
import { metadataHtml } from './src/utils/metadata'

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'invitation-metadata',
    async buildStart() {
      if (siteConfig.demoMode) {
        const svg = await QRCode.toString(siteConfig.metadata.demo.canonicalUrl, { type: 'svg', width: 330, margin: 4, errorCorrectionLevel: 'M' })
        writeFileSync(resolve('public/images/gifts/sample-qr.svg'), svg)
      }
    },
    transformIndexHtml(html) { return html.replace('<!-- invitation-metadata -->', metadataHtml(siteConfig, themeConfig)).replace('<html lang="en">', `<html lang="${siteConfig.defaultLanguage}">`) },
  }],
})
