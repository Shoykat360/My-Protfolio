import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal.jsx'
import { profile, aboutHighlights } from '../data/portfolioData.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
        <SectionReveal>
          <p className="eyebrow mb-4">&lt;scan:about&gt;</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-balance">
            Building scalable mobile
            applications that solve
            real-world business
            problems.
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <p className="text-ink-muted leading-relaxed text-[15px] md:text-base">
            {profile.summary}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {aboutHighlights.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-2.5 text-sm text-ink"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-scan shrink-0" />
                {item}
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
