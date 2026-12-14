import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { motion } from 'motion/react'

function MagneticButton({ href, className, children, ...linkProps }) {
  const wrapperRef = useRef(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (
      !wrapper
      || !window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches
    ) {
      return undefined
    }

    const handlePointerMove = (event) => {
      if (event.pointerType !== 'mouse') return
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
  }, [])

  return (
    <span className="magnetic-wrap" ref={wrapperRef}>
      <motion.a
        className={className}
        href={href}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.97 }}
        {...linkProps}
      >
        {children}
      </motion.a>
    </span>
  )
}

export default MagneticButton
