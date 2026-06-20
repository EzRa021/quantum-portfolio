import { useState } from 'react'
import { PROFILE } from '../data/content'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => { })
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const socials = [
    { label: 'GitHub', icon: '⌥', href: PROFILE.github },
    { label: 'LinkedIn', icon: '◈', href: PROFILE.linkedin },
    { label: 'X', icon: '◉', href: PROFILE.twitter },
  ]

  return (
    <section id="contact" className="grid-bg" style={{ padding: '120px 48px' }}>
      <div className="container">
        <div className="contact-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 60,
          alignItems: 'center',
        }}>
          {/* Left — copy */}
          <div>
            <span className="section-label">// OPEN_CHANNEL</span>
            <h2 style={{
              fontSize: 'clamp(30px, 4vw, 52px)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
              marginTop: 12,
              color: 'var(--text)',
            }}>
              Let's build<br />
              <span style={{
                background: 'linear-gradient(90deg, var(--cyan), var(--indigo))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                something real.
              </span>
            </h2>

            <p style={{
              marginTop: 20, fontSize: 15, color: 'var(--text-dim)',
              lineHeight: 1.7, maxWidth: 400,
            }}>
              Available for senior engineering roles, fractional CTO engagements,
              and selective consulting partnerships. If you're building a system
              that needs to survive production — we should talk.
            </p>

            <div style={{ marginTop: 34, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <span>✦</span> Send a Message
              </a>
              <button className="btn btn-ghost" onClick={copyEmail}>
                <span className="mono" style={{ fontSize: 11 }}>@</span>
                {copied ? '✓ Copied!' : 'Copy Email'}
              </button>
            </div>

            <div style={{ marginTop: 34, display: 'flex', gap: 22 }}>
              {socials.map(({ label, icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    color: 'var(--muted)', fontSize: 13,
                    textDecoration: 'none',
                    transition: 'color 0.18s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
                >
                  <span className="mono">{icon}</span> {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — availability card */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: '30px 28px',
          }}>
            <div className="mono" style={{
              fontSize: 10, color: 'var(--cyan)',
              marginBottom: 20, letterSpacing: '0.12em',
            }}>
              AVAILABILITY_STATUS.JSON
            </div>

            <pre className="mono" style={{
              fontSize: 12.5, lineHeight: 1.9, color: 'var(--text-dim)',
              background: 'transparent', overflow: 'visible',
            }}>
              <span style={{ color: 'var(--muted)' }}>{'{'}</span>{'\n'}
              {'  '}<span style={{ color: '#6366F1' }}>"status"</span>{': '}
              <span style={{ color: '#22C55E' }}>"open_to_work"</span>{','}{'\n'}
              {'  '}<span style={{ color: '#6366F1' }}>"location"</span>{': '}
              <span style={{ color: 'var(--cyan)' }}>"Lagos, NG"</span>{','}{'\n'}
              {'  '}<span style={{ color: '#6366F1' }}>"remote"</span>{': '}
              <span style={{ color: '#22C55E' }}>true</span>{','}{'\n'}
              {'  '}<span style={{ color: '#6366F1' }}>"timezone"</span>{': '}
              <span style={{ color: 'var(--cyan)' }}>"WAT (UTC+1)"</span>{','}{'\n'}
              {'  '}<span style={{ color: '#6366F1' }}>"roles"</span>{': ['}{'\n'}
              {'    '}<span style={{ color: 'var(--cyan)' }}>"Senior Full-Stack"</span>{','}{'\n'}
              {'    '}<span style={{ color: 'var(--cyan)' }}>"Fractional CTO"</span>{','}{'\n'}
              {'    '}<span style={{ color: 'var(--cyan)' }}>"Technical Consultant"</span>{'\n'}
              {'  '}{'],'}{'\n'}
              {'  '}<span style={{ color: '#6366F1' }}>"response_time"</span>{': '}
              <span style={{ color: '#F59E0B' }}>"&lt; 24h"</span>{'\n'}
              <span style={{ color: 'var(--muted)' }}>{'}'}</span>
            </pre>

            <div style={{
              marginTop: 22, paddingTop: 18,
              borderTop: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div className="status-dot" />
                <span className="mono" style={{ fontSize: 11, color: '#22C55E' }}>
                  Accepting new projects
                </span>
              </div>
              <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>
                Updated Jun 2025
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}