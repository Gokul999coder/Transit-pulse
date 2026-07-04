import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return // skip on touch devices
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const el = glowRef.current
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let curX = x
    let curY = y
    let rafId

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
    }
    window.addEventListener('mousemove', onMove, { passive: true })

    const tick = () => {
      curX += (x - curX) * 0.12
      curY += (y - curY) * 0.12
      if (el) el.style.transform = `translate3d(${curX}px, ${curY}px, 0)`
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 420,
        height: 420,
        marginLeft: -210,
        marginTop: -210,
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(255,185,46,0.06) 0%, rgba(51,214,192,0.04) 45%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
        willChange: 'transform'
      }}
    />
  )
}
