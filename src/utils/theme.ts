import type { CSSProperties } from 'react'
import type { ThemeConfig } from '../types/wedding'
export function themeVariables(theme: ThemeConfig): CSSProperties {
  return Object.fromEntries(Object.entries(theme).filter(([key]) => key !== 'timelineTones').map(([key, value]) => [`--wedding-${key.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}`, value])) as CSSProperties
}
