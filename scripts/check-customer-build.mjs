import { mkdtemp, cp, symlink, writeFile, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { build } from 'esbuild'
import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
const root = process.cwd()
const result = await build({stdin:{contents:"export { fictionalCustomer } from './tests/customer-fixture'",resolveDir:root,loader:'ts'},bundle:true,format:'cjs',platform:'node',write:false})
const module={exports:{}};new Function('require','module','exports',result.outputFiles[0].text)(createRequire(import.meta.url),module,module.exports)
const config=module.exports.fictionalCustomer
const dir=await mkdtemp(join(tmpdir(),'ctv-signature-customer-proof-'))
try {
  for(const path of ['src','public','templates','scripts','vite.config.ts','tsconfig.json','index.html','package.json'])await cp(resolve(path),join(dir,path),{recursive:true})
  await symlink(join(root,'node_modules'),join(dir,'node_modules'),'dir')
  await rm(join(dir,'public/images'),{recursive:true})
  await rm(join(dir,'public/og-image.jpg'))
  for(const name of ['wedding','theme','site'])await writeFile(join(dir,`src/config/${name}.config.ts`),`export const ${name}Config = ${JSON.stringify(config[name],null,2)}\n`)
  // Check invalid customer placeholders fail before a production build.
  const bad=spawnSync(process.execPath,['scripts/prepare-customer.mjs'],{cwd:dir,encoding:'utf8'})
  assert.equal(bad.status,0,bad.stderr)
  const rejected=spawnSync(process.execPath,['scripts/validate.mjs'],{cwd:dir,encoding:'utf8'})
  assert.notEqual(rejected.status,0,'Unfilled customer examples must not validate')
  for(const [name,type] of [['wedding','WeddingConfig'],['site','SiteConfig'],['theme','ThemeConfig']])await writeFile(join(dir,`src/config/${name}.config.ts`),`import type { ${type} } from '../types/wedding'\nexport const ${name}Config: ${type} = ${JSON.stringify(config[name],null,2)}\n`)
  const built=spawnSync('npm',['run','build'],{cwd:dir,encoding:'utf8'})
  assert.equal(built.status,0,built.stdout+'\n'+built.stderr)
  const html=await readFile(join(dir,'dist/index.html'),'utf8')
  assert.ok(html.includes('Emma &amp; James Wedding'))
  assert.ok(html.includes('noindex, nofollow'))
  assert.ok(!html.includes('Thinzar'))
  console.log('Fictional customer production build passed. Customer preparation, placeholder rejection, customer metadata and noindex checked. Original sample configuration was not modified.')
} finally { await rm(dir,{recursive:true,force:true}) }
