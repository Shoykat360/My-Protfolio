import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    const el = ref.current
    let raf = null
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      if (!raf) {
        raf = requestAnimationFrame(() => {
          if (el) el.style.transform = `translate(${x - 200}px, ${y - 200}px)`
          raf = null
        })
      }
    }

    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 w-[400px] h-[400px] rounded-full z-0 hidden md:block"
      style={{
        background: 'radial-gradient(circle, rgba(73,232,210,0.10) 0%, rgba(73,232,210,0) 70%)',
        willChange: 'transform'
      }}
    />
  )
}
