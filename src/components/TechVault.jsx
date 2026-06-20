import { useState, useEffect, useRef } from 'react'
import { TECH_STACK, ALL_TECH } from '../data/content'

function SkillBar({ name, level, delay, animate }) {
  const isHigh = level > 88
  const isMid  = level > 78

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '190px 1fr 44px',
      alignItems: 'center',
      gap: 16,
      opacity: animate ? 1 : 0,
      transform: animate ? 'translateX(0)' : 'translateX(-12px)',
      transition: `all 0.4s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
    }} className="skill-row">
      <span className="mono" style={{ fontSize: 12, color: 'var(--text-dim)' }}>{name}</span>
      <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            borderRadius: 2,
            width: animate ? `${level}%` : '0%',
            background: isHigh
              ? 'linear-gradient(90deg, #06B6D4, #0891B2)'
              : isMid
              ? 'linear-gradient(90deg, #6366F1, #4F46E5)'
              : 'linear-gradient(90deg, #475569, #334155)',
            transition: `width 1.25s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
          }}
        />
      </div>
      <span className="mono" style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'right' }}>
        {level}%
      </span>
    </div>
  )
}

export default function TechVault() {
  const [activeTab, setActiveTab] = useState('Frontend')
  const [animate, setAnimate]     = useState(false)
  const tabs = Object.keys(TECH_STACK)

  useEffect(() => {
    setAnimate(false)
    const t = setTimeout(() => setAnimate(true), 60)
    return () => clearTimeout(t)
  }, [activeTab])

  // Trigger on mount
  useEffect(() => { setTimeout(() => setAnimate(true), 200) }, [])

  const double = [...ALL_TECH, ...ALL_TECH]

  return (
    <section id="tech-vault" style={{ padding: '120px 48px' }}>
      <div className="container">
        <div style={{ marginBottom: 46 }}>
          <span className="section-label">// TECH_VAULT.CONFIG</span>
          <h2 className="section-title">Technology Stack</h2>
          <p className="section-sub">
            Tools chosen not for résumé padding, but for what they unlock in production.
          </p>
        </div>

        {/* Tab bar */}
        <div className="tab-bar">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`tab-btn${activeTab === tab ? ' active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skill bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {TECH_STACK[activeTab].map(({ name, level }, i) => (
            <SkillBar key={name} name={name} level={level} delay={i * 0.07} animate={animate} />
          ))}
        </div>

        {/* Infinite marquee */}
        <div style={{ marginTop: 60, overflow: 'hidden', position: 'relative' }}>
          {/* Fade masks */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: 64, zIndex: 2,
            background: 'linear-gradient(90deg, #09090B, transparent)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', right: 0, top: 0, bottom: 0, width: 64, zIndex: 2,
            background: 'linear-gradient(-90deg, #09090B, transparent)',
            pointerEvents: 'none',
          }} />
          <div className="marquee-track">
            {double.map((t, i) => (
              <span key={i} className="tag" style={{ flexShrink: 0, padding: '6px 14px', fontSize: 11 }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
              }
