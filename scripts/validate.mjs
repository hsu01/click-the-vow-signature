import { readFile, readdir, stat } from 'node:fs/promises'
import { resolve, relative, join } from 'node:path'
import { createHash } from 'node:crypto'
import { loadProject } from './load-config.mjs'
const project = await loadProject()
const { wedding, site, theme } = project
const { errors, warnings } = project.validateConfig({ wedding, site, theme })
const meta = site.metadata[site.demoMode ? 'demo' : 'customer']
const root = resolve('public')
for (const path of [...project.photoPaths(wedding), meta.ogImage, meta.favicon]) {
  const resolved = resolve(root, '.' + path)
  if (relative(root, resolved).startsWith('..')) { errors.push(`Asset escapes public/: ${path}`); continue }
  // The demo QR file is generated from the configured canonical URL by Vite.
  if (site.demoMode && path === '/images/gifts/sample-qr.svg') continue
  try { if (!(await stat(resolved)).isFile()) errors.push(`Asset is not a file: ${path}`) }
  catch { errors.push(`Missing asset: ${path}`) }
}
if (!site.demoMode) {
  const manifest = JSON.parse(await readFile('templates/SAMPLE_ASSETS.json','utf8'))
  const sampleHashes = new Set(manifest.map(asset => asset.sha256))
  const walk = async dir => { for (const entry of await readdir(dir,{withFileTypes:true})) { const path = join(dir,entry.name); if (entry.isDirectory()) await walk(path); else { const hash = createHash('sha256').update(await readFile(path)).digest('hex'); if (sampleHashes.has(hash)) errors.push(`Original sample photograph remains: ${relative(process.cwd(),path)}`); if (entry.name === 'sample-qr.svg') errors.push('Remove public/images/gifts/sample-qr.svg for customer deployment') } } }
  await walk(root)
}
for (const warning of warnings) console.warn('Review: ' + warning)
if (errors.length) { for (const error of errors) console.error('ERROR: ' + error); process.exit(1) }
console.log(`Configuration validated (${site.demoMode ? 'demo' : 'customer'} mode). Images, links, dates and required content checked.`)
