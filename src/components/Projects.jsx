import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiExternalLink, FiFilter, FiGithub, FiImage, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import SectionReveal from './SectionReveal.jsx'
import { projects } from '../data/portfolioData.js'
import { createPortal } from 'react-dom'

function ProjectCard({ project, index, featured = false }) {
  const [inGalleryMode, setInGalleryMode] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showPreview, setShowPreview] = useState(false)
  const allScreenshots = project.screenshots?.filter(Boolean) ?? []
  const hasMultipleImages = allScreenshots.length > 1
  const displayedImage = allScreenshots[currentImageIndex] || allScreenshots[0]

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allScreenshots.length)
  }

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allScreenshots.length) % allScreenshots.length)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset] transition-all duration-300 hover:border-cyan-scan/40 hover:bg-cyan-scan/[0.05] ${featured ? 'lg:col-span-2 lg:row-span-2' : ''}`}
    >
      <div className={`relative overflow-hidden bg-surface-2 ${featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
        {displayedImage ? (
          <>
            <img
              src={displayedImage}
              alt={`${project.name} screenshot ${currentImageIndex + 1}`}
              loading="lazy"
              onClick={() => setShowPreview(true)}
              className="h-full w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {inGalleryMode && hasMultipleImages && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 rounded-full border border-white/20 bg-black/40 p-2 text-white transition-colors hover:bg-black/60 hover:border-white/40"
                  aria-label="Previous image"
                >
                  <FiChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 rounded-full border border-white/20 bg-black/40 p-2 text-white transition-colors hover:bg-black/60 hover:border-white/40"
                  aria-label="Next image"
                >
                  <FiChevronRight size={18} />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] text-white backdrop-blur-sm">
                  {currentImageIndex + 1} / {allScreenshots.length}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-grid text-ink-muted">
            <FiImage size={22} />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
              Add screenshot
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent" />
        <div className="absolute left-4 top-4 rounded-full border border-cyan-scan/25 bg-cyan-scan/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-cyan-scan">
          {project.badge}
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.25em] text-ink-muted backdrop-blur-sm">
            {project.categories?.[0] || 'Mobile'}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-muted">
            {project.period}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-scan/70">
              {project.role}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">
              {project.name}
            </h3>
            <p className="mt-2 text-sm text-ink-muted">{project.subtitle}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-ink-muted">
          {project.description}
        </p>

        {project.impact && (
          <div className="mt-4 rounded-2xl border border-white/10 bg-black/15 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-scan/70">
              Impact
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-muted">{project.impact}</p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.highlights?.map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-ink-muted">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack?.slice(0, featured ? 8 : 6).map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-5">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-cyan-scan">
              <FiGithub size={14} /> Code
            </a>
          )}
          {(project.demo || project.store) && (
            <a href={project.demo || project.store} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-scan/50 bg-cyan-scan/15 px-3 py-1.5 text-sm font-medium text-cyan-scan transition-all hover:bg-cyan-scan/25 hover:border-cyan-scan hover:shadow-[0_0_12px_rgba(0,255,255,0.25)]">
              <FiExternalLink size={14} /> {project.store ? 'Play Store' : 'Live'}
            </a>
          )}
          {project.appStore && (
            <a href={project.appStore} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-amber-scan/50 bg-amber-scan/15 px-3 py-1.5 text-sm font-medium text-amber-scan transition-all hover:bg-amber-scan/25 hover:border-amber-scan hover:shadow-[0_0_12px_rgba(255,193,7,0.25)]">
              <FiExternalLink size={14} /> App Store
            </a>
          )}
          {project.downloads && (
            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-ink-muted">
              📥 {project.downloads}
            </span>
          )}
          {hasMultipleImages && (
            <button
              type="button"
              onClick={() => {
                setInGalleryMode((prev) => !prev)
                setCurrentImageIndex(0)
              }}
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-cyan-scan transition-colors hover:text-cyan-scan/80"
            >
              {inGalleryMode ? 'Close gallery' : 'Featured work'} <FiArrowRight size={14} />
            </button>
          )}
        </div>
      </div>

      {showPreview && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setShowPreview(false)}
        >
          <img
            src={displayedImage}
            alt={project.name}
            className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-5 right-5 text-4xl text-white hover:text-cyan-400"
            onClick={() => setShowPreview(false)}
          >
            ✕
          </button>
        </div>,
        document.body
      )}
    </motion.article>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects
    return projects.filter((project) => project.categories?.includes(activeFilter))
  }, [activeFilter])

  const featuredProject = filteredProjects.find((project) => project.featured) || filteredProjects[0]
  const secondaryProjects = filteredProjects.filter((project) => project.name !== featuredProject?.name)

  const filters = [
    { value: 'all', label: 'All work' },
    { value: 'android', label: 'Android' },
    { value: 'flutter', label: 'Flutter' },
    { value: 'enterprise', label: 'Enterprise' },
    { value: 'ai', label: 'AI / OCR' },
    { value: 'maps', label: 'Maps / GPS' }
  ]

  return (
    <section id="projects" className="section bg-surface/30">
      <div className="section-inner">
        <SectionReveal className="mb-10 max-w-3xl">
          <p className="eyebrow mb-4">&lt;scan:projects&gt;</p>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="chip">Enterprise Mobile</span>
            <span className="chip">AI + Vision</span>
            <span className="chip">Play Store</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Selected product work
          </h2>
          <p className="mt-4 text-lg leading-8 text-ink-muted">
            A curated set of Android and Flutter products spanning enterprise operations, OCR-driven workflows, mobile security, and field-based systems.
          </p>
        </SectionReveal>

        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2 text-sm text-ink-muted">
            <FiFilter size={14} />
            <span>Filter</span>
          </div>
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors duration-300 ${activeFilter === filter.value ? 'border-cyan-scan/40 bg-cyan-scan/10 text-cyan-scan' : 'border-white/10 bg-transparent text-ink-muted hover:border-cyan-scan/20 hover:text-cyan-scan'}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {featuredProject && <ProjectCard project={featuredProject} index={0} featured />}
          {secondaryProjects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
