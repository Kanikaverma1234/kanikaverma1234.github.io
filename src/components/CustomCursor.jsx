import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useMotionPreference } from '../hooks/useMotionPreference.js'

function CustomCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const { reduceMotion } = useMotionPreference()

  useEffect(() => {
    const cursor = cursorRef.current
    const dot = dotRef.current
    const ring = ringRef.current
    const hasTouchInput = navigator.maxTouchPoints > 0
      || window.matchMedia('(any-pointer: coarse)').matches
    const enabled = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      && !hasTouchInput
      && !reduceMotion

    if (!cursor || !dot || !ring || !enabled) return undefined

    gsap.set([dot, ring], { x: -100, y: -100, xPercent: -50, yPercent: -50 })

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' })
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' })
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' })
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' })
    let hasPointerMoved = false

    const handlePointerMove = (event) => {
      if (!hasPointerMoved) {
        gsap.set([dot, ring], { x: event.clientX, y: event.clientY })
        document.body.classList.add('has-custom-cursor')
        hasPointerMoved = true
      }
      moveDotX(event.clientX)
      moveDotY(event.clientY)
      moveRingX(event.clientX)
      moveRingY(event.clientY)
    }
    const handlePointerOver = (event) => {
      if (!(event.target instanceof Element)) return
      const interactive = event.target.closest('a, button, [data-cursor], .project-card')
      cursor.classList.toggle('is-hovering', Boolean(interactive))
      cursor.classList.toggle('is-project', Boolean(event.target.closest('.project-card')))
    }
    const handlePointerLeave = () => {
      cursor.classList.remove('is-hovering', 'is-project')
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerover', handlePointerOver)
    document.addEventListener('pointerout', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerover', handlePointerOver)
      document.removeEventListener('pointerout', handlePointerLeave)
      document.body.classList.remove('has-custom-cursor')
      gsap.killTweensOf([dot, ring])
    }
  }, [reduceMotion])

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <span className="cursor-dot" ref={dotRef} />
      <span className="cursor-ring" ref={ringRef} />
    </div>
  )
}

export default CustomCursor
