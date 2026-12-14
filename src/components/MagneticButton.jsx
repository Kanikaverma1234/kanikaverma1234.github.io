import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { motion } from 'motion/react'
import { useMotionPreference } from '../hooks/useMotionPreference.js'

function MagneticButton({ href, className, children, ...linkProps }) {
  const wrapperRef = useRef(null)
  const { reduceMotion } = useMotionPreference()

  useEffect(() => {
    const wrapper = wrapperRef.current
    const hasTouchInput = navigator.maxTouchPoints > 0
      || window.matchMedia('(any-pointer: coarse)').matches
    if (
      !wrapper
      || reduceMotion
      || hasTouchInput
      || !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined
    }

    const handlePointerMove = (event) => {
      const bounds = wrapper.getBoundingClientRect()
      const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.12
      const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.12
      gsap.to(wrapper, { x: offsetX, y: offsetY, duration: 0.3, ease: 'power3.out', overwrite: true })
    }
    const resetPosition = () => {
      gsap.to(wrapper, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.55)', overwrite: true })
    }

    wrapper.addEventListener('pointermove', handlePointerMove)
    wrapper.addEventListener('pointerleave', resetPosition)

    return () => {
      wrapper.removeEventListener('pointermove', handlePointerMove)
      wrapper.removeEventListener('pointerleave', resetPosition)
      gsap.killTweensOf(wrapper)
      gsap.set(wrapper, { clearProps: 'transform' })
    }
  }, [reduceMotion])

  return (
    <span className="magnetic-wrap" ref={wrapperRef}>
      <motion.a
        className={className}
        href={href}
        whileHover={reduceMotion ? undefined : { y: -3 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        {...linkProps}
      >
        {children}
      </motion.a>
    </span>
  )
}

export default MagneticButton
