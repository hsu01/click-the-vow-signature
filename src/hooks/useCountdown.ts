import { useEffect, useState } from 'react'
import { countdownValues } from '../utils/countdown'
export function useCountdown(target: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { setNow(Date.now()); const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer) }, [target])
  return countdownValues(target, now)
}
