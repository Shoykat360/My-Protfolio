import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal.jsx'
import { experience } from '../data/portfolioData.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <SectionReveal className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">&lt;scan:experience&gt;</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Where I&rsquo;ve worked
          </h2>
        </SectionReveal>

        <div className="relative pl-8 md:pl-10">
          <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-scan/60 via-white/10 to-transparent" />

          <div className="space-y-12">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative"
              >
                <span className="absolute -left-8 md:-left-10 top-1.5 w-3.5 h-3.5 rounded-full bg-bg border-2 border-cyan-scan" />
                <div className="card">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
                    <h3 className="font-display text-xl font-semibold">{job.company}</h3>
                    <span className="font-mono text-xs text-cyan-scan">{job.period}</span>
                  </div>
                  <p className="text-sm font-medium text-amber-pass mb-4">{job.role}</p>
                  <ul className="space-y-2">
                    {job.points.map((p) => (
                      <li key={p} className="text-sm text-ink-muted leading-relaxed flex gap-2.5">
                        <span className="text-cyan-scan mt-1.5 w-1 h-1 rounded-full bg-cyan-scan shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
