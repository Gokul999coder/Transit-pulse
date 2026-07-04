import { motion } from 'framer-motion'

const FEATURES = [
  {
    tag: 'FOR COMMUTERS',
    title: 'Watch your bus approach in real time',
    desc: 'A live map view shows the exact bus you\u2019re waiting for moving stop by stop, so "is it coming?" stops being a guess.'
  },
  {
    tag: 'FOR COMMUTERS',
    title: 'Skip the queue for passes',
    desc: 'Apply for a monthly or term pass from your phone. Renewals are one tap, and the system blocks duplicate applications automatically.'
  },
  {
    tag: 'FOR OPERATORS',
    title: 'See delays before commuters complain',
    desc: 'Route-level dashboards flag bunching and gaps as they form, so depots can react mid-shift instead of after the fact.'
  }
]

export default function Features() {
  return (
    <section id="features" className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ maxWidth: 600, marginBottom: 56 }}
      >
        <div className="eyebrow">HOW IT FEELS DAY TO DAY</div>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)' }}>
          Designed around the wait, not just the ride.
        </h2>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 40,
              alignItems: 'center',
              direction: i % 2 === 0 ? 'ltr' : 'rtl'
            }}
            className="feature-row"
          >
            <div style={{ direction: 'ltr' }}>
              <span
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--accent-signal)',
                  letterSpacing: '0.1em'
                }}
              >
                {f.tag}
              </span>
              <h3 style={{ fontSize: '1.5rem', margin: '10px 0 14px' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
            </div>
            <div
              style={{
                direction: 'ltr',
                aspectRatio: '16 / 10',
                borderRadius: 'var(--radius-md)',
                background:
                  'linear-gradient(135deg, var(--bg-panel-raised), var(--bg-panel))',
                border: '1px solid var(--line)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 30% 30%, var(--accent-transit-dim), transparent 60%)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 18,
                  left: 18,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-faint)'
                }}
              >
                {f.tag === 'FOR OPERATORS' ? 'OPS-DASH' : 'RIDER-VIEW'}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 760px) {
          .feature-row {
            grid-template-columns: 1fr !important;
            direction: ltr !important;
          }
        }
      `}</style>
    </section>
  )
}
