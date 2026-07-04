import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiActivity } from 'react-icons/fi'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'features', label: 'Features' },
  { id: 'testimonials', label: 'Riders' },
  { id: 'contact', label: 'Contact' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: scrolled ? '14px clamp(20px, 6vw, 96px)' : '24px clamp(20px, 6vw, 96px)',
          background: scrolled ? 'rgba(11, 15, 20, 0.72)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
          transition: 'all 0.35s ease'
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('home')
            }}
            style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}
          >
            <FiActivity color="var(--accent-signal)" size={20} />
            Transit<span style={{ color: 'var(--accent-transit)' }}>Pulse</span>
          </a>

          <nav
            style={{
              display: 'flex',
              gap: 32,
              alignItems: 'center'
            }}
            className="nav-desktop"
          >
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                style={{
                  fontSize: '0.92rem',
                  color: 'var(--text-muted)',
                  fontWeight: 500,
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                {l.label}
              </button>
            ))}
            <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
              Get early access
            </button>
          </nav>

          <button
            className="nav-mobile-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{ display: 'none' }}
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 49,
              background: 'rgba(11, 15, 20, 0.97)',
              backdropFilter: 'blur(16px)',
              paddingTop: 90,
              paddingBottom: 40,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22
            }}
            className="nav-mobile-panel"
          >
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 500 }}
              >
                {l.label}
              </button>
            ))}
            <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
              Get early access
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 860px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
        }
        @media (min-width: 861px) {
          .nav-mobile-panel { display: none !important; }
        }
      `}</style>
    </>
  )
}
