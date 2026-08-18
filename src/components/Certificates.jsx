import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import SectionReveal from './SectionReveal.jsx'
import { certificates } from '../data/portfolioData.js'

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="section-inner">
        <SectionReveal className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">&lt;scan:certificates&gt;</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Certificates &amp; training
          </h2>
        </SectionReveal>

        <div className="space-y-4">
          {certificates.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-pass/10 border border-amber-pass/30 flex items-center justify-center text-amber-pass shrink-0">
                <FiAward size={16} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold">{c.title}</h3>
                  <span className="font-mono text-xs text-cyan-scan shrink-0">{c.period}</span>
                </div>
                <p className="text-sm text-ink-muted mt-1">{c.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
