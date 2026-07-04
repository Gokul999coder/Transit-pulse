import { motion } from 'framer-motion'
import { FiArrowRight, FiChevronDown } from 'react-icons/fi'

const ARRIVALS = [
  { route: 'RT-04', dest: 'Anna Nagar', eta: '2 min', status: 'ON TIME' },
  { route: 'RT-11', dest: 'Perungudi', eta: '6 min', status: 'ON TIME' },
  { route: 'RT-07', dest: 'Tambaram', eta: '9 min', status: 'DELAYED' }
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
}

export default function Hero() {
  return (
    <section
      id="home"
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 120
      }}
    >
      <motion.div variants={container} initial="hidden" animate="show" style={{ maxWidth: 760 }}>
        <motion.div variants={item} className="eyebrow">
          NOW BOARDING · TIER-2 &amp; TIER-3 CITIES
        </motion.div>

        <motion.h1
          variants={item}
          style={{ fontSize: 'clamp(2.4rem, 6vw, 4.4rem)', lineHeight: 1.06, marginBottom: 22 }}
        >
          Know exactly when your <span className="gradient-text">bus arrives</span>,
          down to the minute.
        </motion.h1>

        <motion.p
          variants={item}
          style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: 560, marginBottom: 36 }}
        >
          TransitPulse turns driver GPS into live arrival predictions, digital
          passes, and stop-level alerts — built for cities the big transit
          apps left behind.
        </motion.p>

        <motion.div variants={item} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 56 }}>
          <button
            className="btn btn-primary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get early access <FiArrowRight />
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See how it works
          </button>
        </motion.div>

        <motion.div
          variants={item}
          className="panel"
          style={{ maxWidth: 480, overflow: 'hidden' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 18px',
              borderBottom: '1px solid var(--line)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              color: 'var(--text-faint)'
            }}
          >
            <span>LIVE ARRIVALS · MADURAI CENTRAL</span>
            <span style={{ color: 'var(--accent-transit)' }}>● STREAMING</span>
          </div>
          {ARRIVALS.map((a, i) => (
            <motion.div
              key={a.route}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.15, duration: 0.5 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 18px',
                borderBottom: i < ARRIVALS.length - 1 ? '1px solid var(--line)' : 'none',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem'
              }}
            >
              <span style={{ color: 'var(--accent-signal)', fontWeight: 600 }}>{a.route}</span>
              <span style={{ color: 'var(--text-muted)', flex: 1, marginLeft: 16 }}>{a.dest}</span>
              <span style={{ marginRight: 16 }}>{a.eta}</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  color: a.status === 'ON TIME' ? 'var(--accent-transit)' : '#ff8a5c',
                  border: `1px solid ${a.status === 'ON TIME' ? 'var(--accent-transit)' : '#ff8a5c'}`,
                  borderRadius: 4,
                  padding: '2px 6px'
                }}
              >
                {a.status}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--text-faint)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
          fontSize: '0.72rem',
          fontFamily: 'var(--font-mono)'
        }}
      >
        SCROLL
        <FiChevronDown />
      </motion.div>
    </section>
  )
}
