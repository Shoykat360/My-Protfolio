import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { achievements } from '../data/portfolioData.js'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v))
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className="font-display text-4xl md:text-5xl font-semibold text-cyan-scan">
      {display}
      {suffix}
    </span>
  )
}

export default function Achievements() {
  return (
    <section className="section py-16 md:py-20">
      <div className="section-inner">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center md:text-left"
            >
              <Counter value={a.value} suffix={a.suffix} />
              <p className="mt-2 font-mono text-[11px] tracking-widest uppercase text-ink-muted">
                {a.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
