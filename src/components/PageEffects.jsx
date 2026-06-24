import { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export default function PageEffects() {
  const glowRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.25,
  })

  useEffect(() => {
    const glow = glowRef.current
    if (!glow || window.matchMedia('(pointer: coarse)').matches) return undefined

    let frame
    const moveGlow = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      })
    }

    window.addEventListener('pointermove', moveGlow, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', moveGlow)
    }
  }, [])

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <div ref={glowRef} className="pointer-glow" aria-hidden="true" />
      <div className="page-aurora" aria-hidden="true" />
      <div className="page-noise" aria-hidden="true" />
    </>
  )
}
