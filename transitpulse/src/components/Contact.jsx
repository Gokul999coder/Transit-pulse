import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMail, FiMapPin, FiPhone, FiCheck } from 'react-icons/fi'

const INFO = [
  { icon: FiMail, label: 'Email', value: 'hello@transitpulse.app' },
  { icon: FiPhone, label: 'Phone', value: '+91 98765 43210' },
  { icon: FiMapPin, label: 'HQ', value: 'Chennai, Tamil Nadu, India' }
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    // Simulated submit — wire this up to your own backend/email service
    // (e.g. Nodemailer or EmailJS) when you deploy this template.
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 1200)
  }

  return (
    <section id="contact" className="section">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: 48
        }}
        className="contact-grid"
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">FINAL STOP</div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)', marginBottom: 18 }}>
            Bring TransitPulse to your city.
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>
            Whether you run a fleet or just want your city added to the map,
            tell us a bit about it and we'll follow up.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {INFO.map((c) => (
              <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'var(--accent-signal-dim)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <c.icon size={17} color="var(--accent-signal)" />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-faint)' }}>{c.label}</div>
                  <div style={{ fontSize: '0.95rem' }}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="panel"
          style={{ padding: 'clamp(24px, 4vw, 36px)', display: 'flex', flexDirection: 'column', gap: 18 }}
        >
          <Field label="Name">
            <input name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
          </Field>
          <Field label="Email">
            <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
          </Field>
          <Field label="Message">
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              rows={4}
              placeholder="Tell us about your city or fleet..."
              required
            />
          </Field>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={status !== 'idle'}
            style={{ justifyContent: 'center', opacity: status === 'sending' ? 0.7 : 1 }}
          >
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.span
                  key="sent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                >
                  <FiCheck /> Message sent
                </motion.span>
              ) : (
                <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.form>
      </div>

      <style>{`
        .contact-grid input, .contact-grid textarea {
          width: 100%;
          background: var(--bg-panel-raised);
          border: 1px solid var(--line);
          border-radius: 8px;
          padding: 12px 14px;
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.92rem;
          transition: border-color 0.2s ease;
          resize: vertical;
        }
        .contact-grid input:focus, .contact-grid textarea:focus {
          outline: none;
          border-color: var(--accent-transit);
        }
        @media (max-width: 820px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function Field({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
      {label}
      {children}
    </label>
  )
}
