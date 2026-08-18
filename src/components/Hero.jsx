import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight, FiX } from 'react-icons/fi'
import { profile } from '../data/portfolioData.js'

function useTypewriter(words, { typeSpeed = 55, deleteSpeed = 30, pause = 1400 } = {}) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        )
      }, deleting ? deleteSpeed : typeSpeed)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setShowModal(false)
    }
    if (showModal) {
      window.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [showModal])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 px-4 sm:px-6 md:px-10">
      {/* background */}
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" aria-hidden="true" />
      <div className="absolute -top-32 -left-20 w-[420px] h-[420px] bg-cyan-scan/20 rounded-full blur-[110px] animate-blob" aria-hidden="true" />
      <div className="absolute top-40 -right-20 w-[380px] h-[380px] bg-amber-pass/10 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '-4s' }} aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto w-full grid grid-cols-1 gap-10 items-center lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="max-w-full">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="eyebrow mb-5"
          >
            &lt;scan:hello&gt;
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-3xl sm:text-4xl lg:text-6xl font-semibold leading-[1.05] text-balance"
          >
            Hi, I&rsquo;m{' '}
            <span className="text-cyan-scan">{profile.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-6 h-8 font-mono text-lg md:text-xl text-ink-muted"
          >
            <span className="text-ink">{typed}</span>
            <span className="inline-block w-[2px] h-5 bg-cyan-scan ml-1 align-middle animate-pulse" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-6 max-w-xl text-ink-muted leading-relaxed"
          >
            Mobile Application Developer with 3+ years of experience building Android and Flutter applications. Specialized in Kotlin, Jetpack Compose, Flutter, MVVM, Clean Architecture, REST APIs, Firebase, Google Maps, GPS tracking, OCR, Face Verification, Barcode Scanning, and enterprise mobile solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <a href={profile.resumeFile} download className="btn-primary w-full justify-center sm:w-auto">
              <FiDownload size={16} /> Download CV
            </a>
            <a href="#projects" className="btn-ghost w-full justify-center sm:w-auto">
              View Projects <FiArrowRight size={15} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex items-center gap-5"
          >
            {[
              { href: profile.github, icon: FiGithub, label: 'GitHub' },
              { href: profile.linkedin, icon: FiLinkedin, label: 'LinkedIn' },
              { href: `mailto:${profile.email}`, icon: FiMail, label: 'Email' }
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ink-muted hover:text-cyan-scan hover:border-cyan-scan/50 hover:-translate-y-1 transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md min-h-[440px] sm:min-h-[500px] lg:min-h-[560px]"
        >
          <div className="absolute inset-0 rounded-[32px] border border-cyan-scan/20 bg-slate-900/95 shadow-[0_0_140px_rgba(73,232,210,0.2)] backdrop-blur-[32px] overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-35" />
            <motion.div
              className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-cyan-scan/20 to-transparent"
              animate={{ y: ['-10%', '110%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              <div className="flex justify-center">
                <button
                  onClick={() => setShowModal(true)}
                  className="cursor-pointer group transition-transform hover:scale-105 duration-300"
                  aria-label="View full profile picture"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full border-4 border-cyan-scan/40 shadow-[0_20px_80px_rgba(73,232,210,0.14)] overflow-hidden bg-slate-950 group-hover:border-cyan-scan/60 group-hover:shadow-[0_20px_80px_rgba(73,232,210,0.25)] transition-all">
                    {profile.avatar ? (
                      <img
                        src={profile.avatar}
                        alt={`${profile.name} photo`}
                        loading="eager"
                        className="w-full h-full object-cover"
                        onError={(event) => {
                          event.currentTarget.onerror = null
                          event.currentTarget.src = '/images/profile.jpg'
                        }}
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full text-cyan-scan text-3xl font-bold">
                        {profile.name.slice(0, 2)}
                      </div>
                    )}
                  </div>
                </button>
              </div>

              <div className="text-center mt-4">
                <p className="text-xs font-mono uppercase tracking-[0.28em] text-cyan-scan/90">
                  {profile.title}
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  {profile.name}
                </h3>
                <p className="mt-1 text-sm text-ink-muted/90">{profile.location}</p>
              </div>

              <div className="space-y-3">
                <div className="rounded-3xl border border-white/10 bg-black/20 px-5 py-4 backdrop-blur-sm">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-cyan-scan/80">Core strengths</p>
                  <p className="mt-3 text-sm text-ink-muted/80">Kotlin, Jetpack Compose, Flutter, MVVM, Clean Architecture, Firebase, REST APIs, Google Maps, OCR, Face Verification, Barcode Scanning</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm text-ink-muted/80">
                  <div className="rounded-3xl border border-white/10 bg-black/15 px-4 py-3">
                    <p className="font-semibold text-white">3+</p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-scan/80">Years</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-black/15 px-4 py-3">
                    <p className="font-semibold text-white">Kotlin /Flutter </p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-scan/80">Expert</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[90vh]"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute -top-12 right-0 p-2 text-white hover:text-cyan-scan transition-colors z-10"
                aria-label="Close modal"
              >
                <FiX size={24} />
              </button>

              <div className="rounded-[32px] border border-cyan-scan/40 bg-slate-900/95 shadow-[0_0_140px_rgba(73,232,210,0.3)] backdrop-blur-[32px] overflow-hidden">
                <div className="relative w-full h-full max-h-[80vh] flex items-center justify-center bg-slate-950">
                  {profile.avatar && (
                    <img
                      src={profile.avatar}
                      alt={`${profile.name} full photo`}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
