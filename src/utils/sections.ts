import type { WeddingConfig } from '../types/wedding'
export function visibleSections(w: WeddingConfig) {
  return { ...w.sections, timeline: w.sections.timeline && w.timeline.length > 0, entourage: w.sections.entourage && w.entourage.some(g => g.members.length > 0), gifts: w.sections.gifts && Boolean(w.gifts.message.en || w.gifts.methods.length), dressCode: w.sections.dressCode && Boolean(w.dressCode.title.en) }
}
