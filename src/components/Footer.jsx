import { profile } from '../data/portfolioData.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8 px-6 md:px-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-ink-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-[11px] text-ink-muted/70 tracking-wide">
          Built with React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
