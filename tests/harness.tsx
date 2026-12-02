import { createRoot } from 'react-dom/client'
import App from '../src/App'
import '../src/styles/globals.css'
import { weddingConfig } from '../src/config/wedding.config'
import { siteConfig } from '../src/config/site.config'
import { themeConfig } from '../src/config/theme.config'
import { fictionalCustomer } from './customer-fixture'
const mode = new URLSearchParams(location.search).get('mode')
const config = structuredClone(mode === 'customer' || mode === 'minimal' ? fictionalCustomer : { wedding: weddingConfig, site: siteConfig, theme: themeConfig })
if (mode === 'minimal') config.wedding.sections = { countdown:false,dressCode:false,timeline:false,entourage:false,gifts:false,closing:false }
if (mode === 'countdown') { config.site.demoCountdown.enabled = true; config.site.demoCountdown.targetISO = new Date(Date.now()+86400000*10).toISOString() }
if (mode === 'unsafe-gifts') config.wedding.gifts.methods = [{ id:'test',type:'venmo',title:{en:'Venmo',my:'Venmo'},account:'DO_NOT_RENDER_ACCOUNT',url:'https://venmo.com/DO_NOT_VISIT',qr:{src:'/DO_NOT_LOAD_QR.png',alt:{en:'Secret',my:'Secret'},position:'center',width:100,height:100} }]
createRoot(document.getElementById('root')!).render(<App config={config}/>)
