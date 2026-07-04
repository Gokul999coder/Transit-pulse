import { FiActivity, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--line)',
        padding: '32px clamp(20px, 6vw, 96px)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: 20,
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        zIndex: 2
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <FiActivity color="var(--accent-signal)" size={17} />
        Transit<span style={{ color: 'var(--accent-transit)' }}>Pulse</span>
      </div>

      <p style={{ color: 'var(--text-faint)', fontSize: '0.82rem' }}>
        © {new Date().getFullYear()} TransitPulse. A concept project built for exploring AI-assisted web design.
      </p>

      <div style={{ display: 'flex', gap: 16 }}>
        {[FiGithub, FiLinkedin, FiTwitter].map((Icon, i) => (
          <a
            key={i}
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-transit)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    </footer>
  )
}
