import { useEffect, useLayoutEffect, useState } from 'react'
import MotionPreferenceContext from './motionPreferenceContext.js'

const MOTION_STORAGE_KEY = 'kanika-portfolio-motion'

function getStoredPreference() {
  const savedPreference = window.localStorage.getItem(MOTION_STORAGE_KEY)
  if (savedPreference === 'full') return false
  if (savedPreference === 'reduced') return true
  return null
}

export function MotionPreferenceProvider({ children }) {
  const [systemPrefersReducedMotion, setSystemPrefersReducedMotion] = useState(() => (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ))
  const [userPrefersReducedMotion, setUserPrefersReducedMotion] = useState(getStoredPreference)
  const reduceMotion = userPrefersReducedMotion ?? systemPrefersReducedMotion

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event) => setSystemPrefersReducedMotion(event.matches)
    preference.addEventListener('change', handleChange)
    return () => preference.removeEventListener('change', handleChange)
  }, [])

  useLayoutEffect(() => {
    const root = document.documentElement
    const originalScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = reduceMotion ? 'auto' : 'smooth'
    return () => {
      root.style.scrollBehavior = originalScrollBehavior
    }
  }, [reduceMotion])

  const toggleMotion = () => {
    const nextPreference = !reduceMotion
    window.localStorage.setItem(MOTION_STORAGE_KEY, nextPreference ? 'reduced' : 'full')
    setUserPrefersReducedMotion(nextPreference)
  }

  return (
    <MotionPreferenceContext.Provider value={{ reduceMotion, toggleMotion }}>
      {children}
    </MotionPreferenceContext.Provider>
  )
}
