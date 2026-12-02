import { build } from 'esbuild'
import { createRequire } from 'node:module'
export async function loadProject() {
  const result = await build({ stdin: { contents: `export { weddingConfig as wedding } from './src/config/wedding.config'; export { siteConfig as site } from './src/config/site.config'; export { themeConfig as theme } from './src/config/theme.config'; export { validateConfig, photoPaths } from './src/utils/validateConfig'; export { countdownValues, countdownTarget } from './src/utils/countdown'; export { safeGiftMethods } from './src/utils/gifts'; export { metadataHtml } from './src/utils/metadata'; export { visibleSections } from './src/utils/sections'`, loader: 'ts', resolveDir: process.cwd() }, platform: 'node', bundle: true, format: 'cjs', write: false, packages: 'external' })
  const module = { exports: {} }
  new Function('require','module','exports',result.outputFiles[0].text)(createRequire(import.meta.url),module,module.exports)
  return module.exports
}
