import { motion } from 'framer-motion'
import SectionReveal from './SectionReveal.jsx'
import { skills } from '../data/portfolioData.js'

export default function Skills() {
  return (
    <section id="skills" className="section bg-surface/30">
      <div className="section-inner">
        <SectionReveal className="mb-12 max-w-3xl">
          <p className="eyebrow mb-4">&lt;scan:skills&gt;</p>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="chip">Android + Flutter</span>
            <span className="chip">Enterprise Apps</span>
            <span className="chip">Offline-First Systems</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Technical Stack
          </h2>
          <p className="mt-4 text-lg leading-8 text-ink-muted max-w-2xl">
            Focused on building scalable Android and Flutter products for enterprise, camera-driven, and location-aware experiences.
          </p>
        </SectionReveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group, i) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset] transition-all duration-300 hover:border-cyan-scan/40 hover:bg-cyan-scan/[0.05]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-scan/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-scan/20 bg-cyan-scan/10 text-cyan-scan">
                      {group.icon && <group.icon className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-scan/70">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {group.group}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    Core
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-ink-muted">
                  {group.description}
                </p>

                {group.focus && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.focus.map((item) => (
                      <span key={item} className="rounded-full border border-cyan-scan/20 bg-cyan-scan/10 px-2.5 py-1 text-[11px] font-medium text-cyan-scan">
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="chip group-hover:border-cyan-scan/40 transition-colors duration-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
