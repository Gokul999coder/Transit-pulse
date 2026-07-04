import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

const STATS = [
  { value: 42, suffix: '', label: 'Cities mapped' },
  { value: 96, suffix: '%', label: 'Arrival prediction accuracy' },
  { value: 180, suffix: 'k+', label: 'Daily commuters reached' }
]

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { damping: 22, stiffness: 60 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (inView) motionVal.set(value)
  }, [inView, value, motionVal])

  useEffect(() => {
    const unsub = spring.on('change', (v) => setDisplay(Math.round(v)))
    return unsub
  }, [spring])

  return (
    <span ref={ref} className="mono" style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', color: 'var(--text-primary)', fontWeight: 600 }}>
      {display}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
          gap: 64,
          alignItems: 'center'
        }}
        className="about-grid"
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="eyebrow">RT-00 · OUR MISSION</div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)', marginBottom: 20 }}>
            Built for the cities where "which bus, when"
            is still a guessing game.
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: 18 }}>
            Metro apps assume dense networks and fixed schedules. Most tier-2
            and tier-3 cities run on neither — drivers adjust routes on the
            fly, and paper timetables go stale within a season.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            TransitPulse reads live GPS straight from the driver's phone,
            turns it into a prediction commuters can trust, and wraps it in
            tools operators already understand — passes, alerts, and route
            analytics, without new hardware.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="panel"
          style={{ padding: 'clamp(24px, 4vw, 40px)', display: 'flex', flexDirection: 'column', gap: 28 }}
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                paddingBottom: i < STATS.length - 1 ? 20 : 0,
                borderBottom: i < STATS.length - 1 ? '1px solid var(--line)' : 'none'
              }}
            >
              <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: 180 }}>{s.label}</span>
              <Counter value={s.value} suffix={s.suffix} />
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
