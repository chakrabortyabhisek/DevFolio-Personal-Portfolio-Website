import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { metrics } from '../data/resumeData'

function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value])

  return <span ref={ref}>{display}</span>
}

export default function Metrics() {
  return (
    <section className="metrics">
      <div className="container">
        <motion.div
          className="metrics-grid"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {metrics.map((m) => (
            <div className="metric-cell" key={m.label}>
              <div className="metric-value">
                <Counter value={m.value} />
                <span className="suffix">{m.suffix}</span>
              </div>
              <p className="metric-label">{m.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
