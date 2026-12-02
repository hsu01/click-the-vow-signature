import type { InvitationConfig } from '../src/types/wedding'
import { weddingConfig } from '../src/config/wedding.config'
import { themeConfig } from '../src/config/theme.config'
import { siteConfig } from '../src/config/site.config'
export const fictionalCustomer: InvitationConfig = structuredClone({ wedding: weddingConfig, theme: themeConfig, site: siteConfig })
const w = fictionalCustomer.wedding
const localized = (en: string, my: string) => ({ en, my })
delete w.sampleId
w.bride.name = w.bride.displayName = localized('Emma','')
w.groom.name = w.groom.displayName = localized('James','')
w.displayNames = localized('Emma & James','')
w.initials = 'E&J'
w.date = '2030-06-15'; w.startTime = '2030-06-15T16:00:00-07:00'; w.endTime = '2030-06-15T22:00:00-07:00'
w.dateLabel = localized('June 15, 2030','၂၀၃၀ ခုနှစ်၊ ဇွန်လ ၁၅ ရက်')
w.venue.name = w.venue.shortName = localized('Test Garden','စမ်းသပ် ပန်းခြံ')
w.venue.address = localized('1 Test Lane','စမ်းသပ် လိပ်စာ')
w.venue.subtitle = localized('','')
w.venue.introduction = localized('Join us in the garden for a fictional celebration.','စမ်းသပ် ပွဲတော်သို့ ဖိတ်ခေါ်ပါသည်။')
w.venue.mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Test+Garden'
w.timeline = [{time: localized('4:00 PM','ညနေ ၄ နာရီ'), title: localized('Fictional ceremony','စမ်းသပ် အခမ်းအနား'), description: localized('A configuration-driven ceremony','စမ်းသပ် ပွဲအစီအစဉ်'), tone:'event1', icon:'Heart'}]
w.entourage = [{role:localized('Best Man','သတို့သား အရံ'),members:[{name:localized('Alex',''),displayName:localized('Alex','')}]}]
const photo = { src:'/favicon.svg',alt:localized('Fictional customer test image','စမ်းသပ် ဓာတ်ပုံ'),position:'center',width:80,height:80 }
w.hero = photo; delete w.couplePhoto; delete w.venue.photo; delete w.gifts.photo; delete w.closing.photo
w.gifts.methods = [{id:'registry',type:'registry',title:localized('Wedding Registry','လက်ဆောင်စာရင်း'),url:'https://registry.emma-and-james.test/list'}, {id:'zelle',type:'zelle',title:localized('Zelle','Zelle'),account:'fictional-gift-account'}]
fictionalCustomer.site.demoMode = false
fictionalCustomer.site.metadata.customer = {title:'Emma & James Wedding',description:'A fictional configuration test.',canonicalUrl:'https://emma-and-james.test/',ogImage:'/favicon.svg',favicon:'/favicon.svg',noindex:true}
fictionalCustomer.theme.primary = '#234567'
fictionalCustomer.theme.accent = '#456789'
fictionalCustomer.theme.alternate = '#e6eef4'
