import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal.jsx'
import { services } from '../data/portfolioData.js'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="section-inner">
        <SectionReveal className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">&lt;scan:services&gt;</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            What I can build for you
          </h2>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="card"
            >
              <h3 className="font-display text-base font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
