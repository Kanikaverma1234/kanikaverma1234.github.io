import { useContext } from 'react'
import MotionPreferenceContext from './motionPreferenceContext.js'

export function useMotionPreference() {
  const preference = useContext(MotionPreferenceContext)
  if (!preference) {
    throw new Error('useMotionPreference must be used within MotionPreferenceProvider')
  }
  return preference
}
