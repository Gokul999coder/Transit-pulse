import { motion } from 'framer-motion'

const QUOTES = [
  {
    quote: 'I used to leave 20 minutes early "just in case." Now I leave when the app tells me to.',
    name: 'Priya R.',
    role: 'Daily commuter, Madurai'
  },
  {
    quote: 'Pass renewals used to mean a queue outside the depot office. Now it takes one tap.',
    name: 'Arjun S.',
    role: 'College student, Trichy'
  },
  {
    quote: 'The route dashboard showed us a bunching problem on Route 7 within the first week.',
    name: 'Depot Manager',
    role: 'Regional transport operator'
  }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ maxWidth: 600, marginBottom: 48 }}
      >
        <div className="eyebrow">FROM THE PLATFORM</div>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)' }}>What riders and operators say.</h2>
        <p style={{ color: 'var(--text-faint)', fontSize: '0.85rem', marginTop: 10 }}>
          Illustrative quotes based on typical feedback during early pilots.
        </p>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 22
        }}
      >
        {QUOTES.map((q, i) => (
          <motion.div
            key={q.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="panel"
            style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            <span style={{ fontSize: '2rem', color: 'var(--accent-signal)', lineHeight: 1, fontFamily: 'var(--font-display)' }}>
              "
            </span>
            <p style={{ color: 'var(--text-primary)', fontSize: '1rem', flex: 1 }}>{q.quote}</p>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{q.name}</div>
              <div style={{ color: 'var(--text-faint)', fontSize: '0.8rem' }}>{q.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
