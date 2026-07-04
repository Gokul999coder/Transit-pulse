import { useEffect, useRef } from 'react'

/**
 * Tracks document scroll progress (0-1) in a ref without triggering
 * React re-renders, so consumers (like a three.js loop) can read
 * scrollRef.current on every animation frame at zero extra cost.
 */
export function useScrollProgress() {
  const scrollRef = useRef(0)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      scrollRef.current = max > 0 ? doc.scrollTop / max : 0
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return scrollRef
}

export function usePrefersReducedMotion() {
  const ref = useRef(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    ref.current = mq.matches
  }, [])
  return ref.current
}
