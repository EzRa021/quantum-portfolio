import { useState } from 'react'
import { EXPERIENCE } from '../data/content'

const STATUS_COLOR = { active: '#22C55E', archived: '#475569' }

export default function Experience() {
        const [activeId, setActiveId] = useState('01')
        const active = EXPERIENCE.find(e => e.id === activeId)

        return (
                <section id="experience" style={{ padding: '120px 48px' }}>
                        <div className="container">
                                {/* Header */}
                                <div style={{ marginBottom: 46 }}>
                                        <span className="section-label">// WORK_HISTORY.LOG</span>
                                        <h2 className="section-title">Production Experience</h2>
                                        <p className="section-sub">
                                                Five years of shipping software that operates at real scale, with real consequences.
                                        </p>
                                </div>

                                {/* Panel */}
                                <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: '280px 1fr',
                                        border: '1px solid var(--border)',
                                        borderRadius: 12,
                                        overflow: 'hidden',
                                        background: 'var(--border)',
                                        gap: 1,
                                }} className="exp-panel">
                                        {/* Sidebar */}
                                        <div style={{ background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>
                                                {EXPERIENCE.map(e => (
                                                        <div
                                                                key={e.id}
                                                                className={`exp-tab${activeId === e.id ? ' active' : ''}`}
                                                                onClick={() => setActiveId(e.id)}
                                                        >
                                                                <div className="mono" style={{
                                                                        fontSize: 10, marginBottom: 4, letterSpacing: '0.1em',
                                                                        color: activeId === e.id ? 'var(--cyan)' : 'var(--muted)',
                                                                }}>
                                                                        [{e.id}] {e.period}
                                                                </div>
                                                                <div style={{
                                                                        fontSize: 13, fontWeight: 600, marginBottom: 2,
                                                                        color: activeId === e.id ? 'var(--text)' : 'var(--text-dim)',
                                                                }}>
                                                                        {e.role}
                                                                </div>
                                                                <div style={{ fontSize: 11, color: 'var(--muted)' }}>{e.company}</div>
                                                                {e.status === 'active' && (
                                                                        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 5 }}>
                                                                                <div style={{
                                                                                        width: 5, height: 5, borderRadius: '50%',
                                                                                        background: '#22C55E', boxShadow: '0 0 6px #22C55E',
                                                                                }} />
                                                                                <span className="mono" style={{ fontSize: 9, color: '#22C55E', letterSpacing: '0.1em' }}>ACTIVE</span>
                                                                        </div>
                                                                )}
                                                        </div>
                                                ))}
                                        </div>

                                        {/* Detail */}
                                        {active && (
                                                <div key={active.id} style={{ background: 'var(--bg)', padding: '34px 38px' }} className="anim-fade-in exp-detail">
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 26 }}>
                                                                <div>
                                                                        <div className="mono" style={{ fontSize: 10, color: 'var(--cyan)', marginBottom: 6, letterSpacing: '0.1em' }}>
                                                                                ROLE / {active.period}
                                                                        </div>
                                                                        <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{active.role}</h3>
                                                                        <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>{active.company} — {active.location}</div>
                                                                </div>
                                                                <span className="mono" style={{ fontSize: 36, color: 'var(--border)', fontWeight: 700 }}>{active.id}</span>
                                                        </div>

                                                        {/* Highlights */}
                                                        <div style={{ marginBottom: 26 }}>
                                                                {active.highlights.map((h, i) => (
                                                                        <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 13, alignItems: 'flex-start' }}>
                                                                                <span className="mono" style={{ color: 'var(--cyan)', fontSize: 12, marginTop: 3, flexShrink: 0 }}>▸</span>
                                                                                <span style={{ fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.65 }}>{h}</span>
                                                                        </div>
                                                                ))}
                                                        </div>

                                                        {/* Stack */}
                                                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 18 }}>
                                                                <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 10, letterSpacing: '0.1em' }}>
                                                                        STACK_TRACE
                                                                </div>
                                                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                                                        {active.stack.map(s => <span key={s} className="tag">{s}</span>)}
                                                                </div>
                                                        </div>
                                                </div>
                                        )}
                                </div>
                        </div>
                </section>
        )
}