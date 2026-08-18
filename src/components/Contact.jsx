import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi'
import SectionReveal from './SectionReveal.jsx'
import { profile } from '../data/portfolioData.js'

// Create a free account at https://www.emailjs.com, then set these three
// values via a .env file (see .env.example) — never commit real keys.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || ''
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ''
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''

const contactInfo = [
  { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: FiMapPin, label: 'Location', value: profile.location, href: null },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'shoykat-saha', href: profile.linkedin },
  { icon: FiGithub, label: 'GitHub', value: 'Shoykat361', href: profile.github }
]

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setStatus('success')
      formRef.current.reset()
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section bg-surface/30">
      <div className="section-inner">
        <SectionReveal className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">&lt;scan:contact&gt;</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Let&rsquo;s build something reliable
          </h2>
          <p className="mt-4 text-sm text-ink-muted leading-relaxed">
            Open to full-time roles, contract work, and interesting mobile
            problems — OCR, scanning, or otherwise.
          </p>
        </SectionReveal>

        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-6">
          <SectionReveal delay={0.05} className="card space-y-5">
            {contactInfo.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-scan/10 border border-cyan-scan/30 flex items-center justify-center text-cyan-scan shrink-0">
                    <Icon size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-widest uppercase text-ink-muted">{label}</p>
                    <p className="text-sm text-ink truncate">{value}</p>
                  </div>
                </div>
              )
              return href ? (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block hover:opacity-80 transition-opacity">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              )
            })}
          </SectionReveal>

          <SectionReveal delay={0.1} className="card">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="user_name" className="font-mono text-[10px] tracking-widest uppercase text-ink-muted">Name</label>
                  <input id="user_name" name="user_name" type="text" required
                    className="mt-2 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan-scan/60 outline-none transition-colors"
                    placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="user_email" className="font-mono text-[10px] tracking-widest uppercase text-ink-muted">Email</label>
                  <input id="user_email" name="user_email" type="email" required
                    className="mt-2 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan-scan/60 outline-none transition-colors"
                    placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="font-mono text-[10px] tracking-widest uppercase text-ink-muted">Subject</label>
                <input id="subject" name="subject" type="text" required
                  className="mt-2 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan-scan/60 outline-none transition-colors"
                  placeholder="Project inquiry" />
              </div>
              <div>
                <label htmlFor="message" className="font-mono text-[10px] tracking-widest uppercase text-ink-muted">Message</label>
                <textarea id="message" name="message" rows={5} required
                  className="mt-2 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan-scan/60 outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..." />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full sm:w-auto justify-center disabled:opacity-60"
              >
                <FiSend size={15} />
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </motion.button>

              {status === 'success' && (
                <p className="text-sm text-cyan-scan">Message sent — thank you! I&rsquo;ll reply soon.</p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-fail">
                  Couldn&rsquo;t send right now — email keys aren&rsquo;t configured yet, or the request failed. Reach me directly at{' '}
                  <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>.
                </p>
              )}
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
