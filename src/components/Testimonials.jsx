import { motion } from 'framer-motion'
import { FiUser } from 'react-icons/fi'
import SectionReveal from './SectionReveal.jsx'
import { testimonials } from '../data/portfolioData.js'

export default function Testimonials() {
  return (
    <section className="section bg-surface/30">
      <div className="section-inner">
        <SectionReveal className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">&lt;scan:testimonials&gt;</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            What colleagues say
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1 }}
              className="card flex flex-col"
            >
              <p className="text-sm text-ink-muted leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/[0.06]">
                <div className="w-9 h-9 rounded-full bg-cyan-scan/10 border border-cyan-scan/30 flex items-center justify-center text-cyan-scan">
                  <FiUser size={14} />
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
