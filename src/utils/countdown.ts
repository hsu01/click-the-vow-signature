import type { SiteConfig, WeddingConfig } from '../types/wedding'
export function countdownValues(target: string, now: number) {
  const seconds = Math.max(0, Math.floor((Date.parse(target) - now) / 1000))
  return { expired: seconds === 0, days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 }
}
export function countdownTarget(wedding: WeddingConfig, site: SiteConfig) {
  const sample = site.demoMode && site.demoCountdown.enabled && Date.parse(site.demoCountdown.targetISO) !== Date.parse(wedding.startTime)
  return { target: sample ? site.demoCountdown.targetISO : wedding.startTime, sample }
}
