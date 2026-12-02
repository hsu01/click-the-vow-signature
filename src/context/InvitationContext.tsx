import { createContext, useContext } from 'react'
import type { InvitationConfig } from '../types/wedding'
export const InvitationContext = createContext<InvitationConfig | null>(null)
export function useInvitation() {
  const value = useContext(InvitationContext)
  if (!value) throw new Error('Invitation provider is missing')
  return value
}
