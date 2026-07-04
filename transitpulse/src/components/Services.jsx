import { useRef } from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiCreditCard, FiBell, FiBarChart2 } from 'react-icons/fi'

const SERVICES = [
  {
    code: 'RT-01',
    icon: FiMapPin,
    title: 'Live GPS tracking',
    desc: 'Every bus streams its position from the driver\u2019s phone — no extra hardware for operators to install or maintain.'
  },
  {
    code: 'RT-02',
    icon: FiCreditCard,
    title: 'Digital bus passes',
    desc: 'Commuters apply, pay, and renew passes in-app, with duplicate-pass checks built into the approval flow.'
  },
  {
    code: 'RT-03',
    icon: FiBell,
    title: 'Smart arrival alerts',
    desc: 'Stop-level notifications fire when a bus is genuinely close, tuned to cut down on false "arriving now" pings.'
  },
  {
    code: 'RT-04',
    icon: FiBarChart2,
    title: 'Route analytics',
    desc: 'Operators see delay patterns, ridership by stop, and route load — the data needed to fix a schedule, not just publish one.'
  }
]

function Card({ s, i }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(700px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg) translateY(-4px)`
  }
  const handleLeave = () => {
    const el = ref.current
    if (el) el.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)'
  }

  const Icon = s.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="panel"
      style={{
        padding: 28,
        transition: 'transform 0.25s ease, border-color 0.25s ease',
        transformStyle: 'preserve-3d',
        willChange: 'transform'
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-transit)')}
      onMouseOut={(e) => (e.currentTarget.style.borderColor = 'var(--line)')}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 22
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            background: 'var(--accent-transit-dim)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Icon size={20} color="var(--accent-transit)" />
        </div>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-faint)' }}>
          {s.code}
        </span>
      </div>
      <h3 style={{ fontSize: '1.15rem', marginBottom: 10 }}>{s.title}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{s.desc}</p>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ maxWidth: 600, marginBottom: 48 }}
      >
        <div className="eyebrow">SERVICE MAP</div>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)' }}>
          Four routes, one platform.
        </h2>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 22
        }}
      >
        {SERVICES.map((s, i) => (
          <Card key={s.code} s={s} i={i} />
        ))}
      </div>
    </section>
  )
}
