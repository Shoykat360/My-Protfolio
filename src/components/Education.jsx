import { motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'
import SectionReveal from './SectionReveal.jsx'
import { education } from '../data/portfolioData.js'

export default function Education() {
  return (
    <section id="education" className="section bg-surface/30">
      <div className="section-inner">
        <SectionReveal className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">&lt;scan:education&gt;</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Education</h2>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-5">
          {education.map((e, i) => (
            <motion.div
              key={e.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="card"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-scan/10 border border-cyan-scan/30 flex items-center justify-center text-cyan-scan mb-4">
                <FiBookOpen size={16} />
              </div>
              <h3 className="font-display text-base font-semibold leading-snug">{e.degree}</h3>
              <p className="text-sm text-ink-muted mt-2">{e.school}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.06]">
                <span className="text-xs text-amber-pass font-medium">{e.detail}</span>
                <span className="font-mono text-[11px] text-ink-muted">{e.period}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
