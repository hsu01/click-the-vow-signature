import type { GiftMethod } from '../types/wedding'
/** Demo mode never renders a configured account, external registry/payment URL, or active QR image. */
export function safeGiftMethods(methods: GiftMethod[], demo: boolean): GiftMethod[] {
  if (!demo) return methods.filter(m => m.account || m.url || m.qr)
  return methods.map(m => ({ id: m.id, type: m.type, title: m.title, qr: { src: '/images/gifts/sample-qr.svg', alt: { en: 'Non-payment sample QR code linking to this invitation', my: 'ငွေပေးချေရန် မဟုတ်သော ဖိတ်စာ နမူနာ QR ကုဒ်' }, width: 330, height: 330, position: 'center' } }))
}
