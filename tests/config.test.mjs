import test from 'node:test'
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { createRequire } from 'node:module'
import { loadProject } from '../scripts/load-config.mjs'
import { readFile, readdir } from 'node:fs/promises'
import { resolve, join } from 'node:path'
const p = await loadProject()
const base = { wedding:p.wedding,site:p.site,theme:p.theme }
const clone = () => structuredClone(base)

test('original wedding information, timeline, names and palette are retained',()=>{
  assert.equal(p.wedding.date,'2026-10-31');assert.equal(p.wedding.timezone,'America/Los_Angeles');assert.equal(p.wedding.startTime,'2026-10-31T16:00:00-07:00')
  assert.equal(p.wedding.bride.name.en,'Thinzar Swe Htet');assert.equal(p.wedding.groom.name.en,'Hein Soe');assert.equal(p.wedding.timeline.length,10)
  assert.equal(p.wedding.entourage.flatMap(g=>g.members).length,13)
  assert.equal(p.validateConfig(base).errors.length,0)
})
test('countdown clamps expired values and uses only explicitly enabled demo dates',()=>{
  const expired=p.countdownValues(p.wedding.startTime, Date.parse('2026-12-01T12:00:00Z'))
  assert.deepEqual(expired,{expired:true,days:0,hours:0,minutes:0,seconds:0})
  const s={...p.site,demoCountdown:{enabled:true,targetISO:'2030-01-01T00:00:00Z'}}
  assert.equal(p.countdownTarget(p.wedding,s).sample,true)
  assert.equal(p.countdownTarget(p.wedding,{...s,demoMode:false}).target,p.wedding.startTime)
  assert.deepEqual(p.countdownValues('2030-01-02T01:02:03Z',Date.parse('2030-01-01T00:00:00Z')),{expired:false,days:1,hours:1,minutes:2,seconds:3})
})
test('demo gift sanitizer strips payment actions, accounts and active QR paths',()=>{
  const methods=p.safeGiftMethods([{id:'x',type:'venmo',title:{en:'Venmo',my:'Venmo'},account:'SECRET',url:'https://venmo.com/SECRET',qr:{src:'/SECRET.png'}}],true)
  assert.ok(!JSON.stringify(methods).includes('SECRET'));assert.equal(methods[0].qr.src,'/images/gifts/sample-qr.svg')
})
test('required names, timestamps, timezone, links, placeholders and translations fail validation',()=>{
  for (const mutate of [c=>c.wedding.bride.name.en='',c=>c.wedding.date='invalid',c=>c.wedding.date='2026-02-30',c=>c.wedding.timezone='not-a-timezone',c=>c.wedding.startTime='2026-10-31T16:00:00',c=>c.wedding.venue.mapsUrl='javascript:alert(1)',c=>c.theme.text=c.theme.background]) {
    const c=clone();mutate(c);assert.ok(p.validateConfig(c).errors.length)
  }
  const c=clone();c.site.demoMode=false;delete c.wedding.sampleId;c.site.metadata.customer={...p.site.metadata.demo,title:'YOUR_WEDDING',canonicalUrl:'https://a.test/'}
  assert.ok(p.validateConfig(c).errors.some(e=>e.includes('placeholder')))
})
test('metadata is escaped, mode-specific, crawler-readable and supports noindex',()=>{
  const c=clone();c.site.demoMode=false;c.site.metadata.customer={...c.site.metadata.demo,title:'Emma & James <Wedding>',canonicalUrl:'https://a.test/',noindex:true}
  const html=p.metadataHtml(c.site,c.theme)
  assert.ok(html.includes('Emma &amp; James &lt;Wedding&gt;'));assert.ok(html.includes('noindex, nofollow'));assert.ok(html.includes('https://a.test/og-image.jpg'))
})
test('fictional customer works by configuration alone and empty optional sections disappear', async()=>{
  const result=await build({stdin:{contents:"export { fictionalCustomer } from './tests/customer-fixture'; export { default as App } from './src/App'",resolveDir:process.cwd(),loader:'ts'},bundle:true,format:'cjs',platform:'node',packages:'external',write:false})
  const m={exports:{}};new Function('require','module','exports',result.outputFiles[0].text)(createRequire(import.meta.url),m,m.exports)
  const c=m.exports.fictionalCustomer
  assert.deepEqual(p.validateConfig(c).errors,[])
  const {renderToStaticMarkup}=await import('react-dom/server');const React=await import('react')
  const html=renderToStaticMarkup(React.createElement(m.exports.App,{config:c,initialLanguage:'en'}))
  for(const word of ['Emma','James','Test Garden','Fictional ceremony','Alex','#234567'])assert.ok(html.includes(word),word)
  assert.ok(!html.includes('Thinzar'));assert.ok(!html.includes('Sample Invitation'))
  c.wedding.timeline=[];c.wedding.entourage=[];c.wedding.gifts={...c.wedding.gifts,message:{en:'',my:''},methods:[]}
  const sections=p.visibleSections(c.wedding);assert.equal(sections.timeline,false);assert.equal(sections.entourage,false);assert.equal(sections.gifts,false)
})
test('source and public assets contain no excluded implementations or original financial identifiers',async()=>{
  const paths=[];const walk=async dir=>{for(const e of await readdir(dir,{withFileTypes:true})){const path=join(dir,e.name);if(e.isDirectory())await walk(path);else paths.push(path)}};await walk(resolve('src'));await walk(resolve('public'))
  for(const path of paths){const text=await readFile(path);assert.ok(!/AKfycb|script\.google\.com|RSVPSection|song\.mp3/.test(text.toString()),path)}
  assert.ok(!paths.some(path=>/RSVP|MusicPlayer|SnowEffect|GallerySection/.test(path)))
})
