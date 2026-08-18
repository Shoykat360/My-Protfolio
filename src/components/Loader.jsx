import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center gap-4"
        >
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 64 64" className="w-16 h-16">
              <g stroke="#49E8D2" strokeWidth="3" fill="none" strokeLinecap="round">
                <path d="M8 20V12a4 4 0 0 1 4-4h8" />
                <path d="M56 20V12a4 4 0 0 0-4-4h-8" />
                <path d="M8 44v8a4 4 0 0 0 4 4h8" />
                <path d="M56 44v8a4 4 0 0 1-4 4h-8" />
              </g>
            </svg>
            <motion.div
              className="absolute inset-x-2 h-[2px] bg-cyan-scan/80"
              animate={{ top: ['15%', '85%', '15%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink-muted">
            Initializing Portfolio
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
