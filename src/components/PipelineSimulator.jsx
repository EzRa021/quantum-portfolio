import { useState, useRef, useEffect } from 'react'
import { PIPELINE_STEPS } from '../data/content'

export default function PipelineSimulator() {
  const [running,   setRunning]   = useState(false)
  const [current,   setCurrent]   = useState(-1)
  const [done,      setDone]      = useState([])
  const [logs,      setLogs]      = useState([])
  const [totalTime, setTotalTime] = useState(0)
  const logRef = useRef(null)

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [logs])

  function run() {
    if (running) return
    setRunning(true)
    setCurrent(-1)
    setDone([])
    setTotalTime(0)

    const initLogs = [
      '$ git push origin main → webhook triggered',
      '▸ Runner: ubuntu-latest  Node: 20.x  Rust: stable',
      '▸ Restoring dependency cache...',
      '',
    ]
    setLogs(initLogs)

    let delay = 600
    let elapsed = 0

    PIPELINE_STEPS.forEach((step, i) => {
      // Start step
      setTimeout(() => {
        setCurrent(step.id)
        setLogs(prev => [...prev, `▸ [${step.name}] $ ${step.cmd}`])
      }, delay)

      delay  += step.ms
      elapsed += step.ms
      const sid = step.id
      const cap = elapsed

      // Complete step
      setTimeout(() => {
        setDone(prev => [...prev, sid])
        setTotalTime(cap)
        setLogs(prev => [...prev, `✓ [${step.name}] passed in ${step.ms}ms`])

        if (i === PIPELINE_STEPS.length - 1) {
          setTimeout(() => {
            setRunning(false)
            setCurrent(-1)
            setLogs(prev => [
              ...prev, '',
              '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
              `✓ DEPLOYMENT SUCCESSFUL — Zero downtime`,
              `  Build: a3f9c2d → prod.  Total: ${(cap / 1000).toFixed(1)}s`,
              '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            ])
          }, 300)
        }
      }, delay)
    })
  }

  function reset() {
    if (running) return
    setLogs([])
    setDone([])
    setCurrent(-1)
    setTotalTime(0)
  }

  return (
    <div style={{
      border: '1px solid var(--border)',
      borderRadius: 10,
      background: 'var(--surface)',
      overflow: 'hidden',
    }}>
      {/* Window chrome */}
      <div className="pipeline-toolbar" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 16px',
        borderBottom: '1px solid var(--border)',
        background: 'rgba(30,41,59,0.25)',
      }}>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22C55E' }} />
          <span className="mono" style={{ fontSize: 10, color: 'var(--muted)', marginLeft: 8 }}>
            pipeline.yml — GitHub Actions Simulator
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={reset}
            disabled={running}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--muted)',
              padding: '4px 12px', borderRadius: 4,
              cursor: running ? 'not-allowed' : 'pointer',
              fontSize: 11, fontFamily: 'var(--font-mono)',
              transition: 'all 0.2s',
            }}
          >
            RESET
          </button>
          <button
            onClick={run}
            disabled={running}
            style={{
              background: running
                ? 'rgba(6,182,212,0.08)'
                : 'linear-gradient(135deg, #06B6D4, #0891B2)',
              border: `1px solid ${running ? 'rgba(6,182,212,0.2)' : '#06B6D4'}`,
              color: running ? '#06B6D4' : '#09090B',
              padding: '4px 14px', borderRadius: 4,
              cursor: running ? 'not-allowed' : 'pointer',
              fontSize: 11, fontWeight: 700,
              fontFamily: 'var(--font-mono)',
              transition: 'all 0.2s',
            }}
          >
            {running ? '● RUNNING...' : '▶ RUN PIPELINE'}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="pipeline-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 288 }}>
        {/* Steps column */}
        <div style={{
          padding: 18,
          borderRight: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', gap: 7,
        }}>
          {PIPELINE_STEPS.map(step => {
            const isDone   = done.includes(step.id)
            const isActive = current === step.id

            return (
              <div
                key={step.id}
                className={`pipeline-step${isActive ? ' active' : isDone ? ' done' : ''}`}
                style={{
                  padding: '9px 13px',
                  borderRadius: 7,
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}
              >
                {/* Step indicator */}
                <div style={{
                  width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isDone ? '#22C55E' : isActive ? step.color : 'var(--border)',
                  fontSize: 9, color: '#09090B', fontWeight: 700,
                  transition: 'all 0.3s',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {isDone ? '✓' : step.id}
                </div>

                <div style={{ flex: 1 }}>
                  <div className="mono" style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.1em',
                    color: isDone ? '#22C55E' : isActive ? step.color : 'var(--muted)',
                    transition: 'color 0.3s',
                  }}>
                    {step.name}
                  </div>
                  <div className="mono" style={{ fontSize: 9, color: 'var(--muted)', marginTop: 1 }}>
                    ~{step.ms}ms
                  </div>
                </div>

                {/* Pulse dots */}
                {isActive && (
                  <div style={{ display: 'flex', gap: 3 }}>
                    {[0, 1, 2].map(i => (
                      <div key={i} style={{
                        width: 3, height: 3, borderRadius: '50%',
                        background: step.color,
                        animation: `blink 0.8s ease infinite`,
                        animationDelay: `${i * 0.2}s`,
                      }} />
                    ))}
                  </div>
                )}
              </div>
            )
          })}

          {/* Total time */}
          {totalTime > 0 && !running && (
            <div className="mono" style={{
              fontSize: 10, color: '#22C55E', marginTop: 4,
              padding: '6px 13px',
              border: '1px solid rgba(34,197,94,0.2)',
              borderRadius: 6,
              background: 'rgba(34,197,94,0.04)',
            }}>
              Total pipeline: {(totalTime / 1000).toFixed(1)}s
            </div>
          )}
        </div>

        {/* Log output */}
        <div
          ref={logRef}
          style={{
            padding: 16,
            overflowY: 'auto',
            maxHeight: 310,
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            lineHeight: 1.75,
          }}
        >
          {logs.length === 0 ? (
            <span style={{ color: 'var(--muted)', opacity: 0.5 }}>
              $ Waiting for pipeline trigger...<span className="cursor" style={{ width: 6, height: 12 }} />
            </span>
          ) : (
            logs.map((line, i) => (
              <div key={i} style={{
                color: line.startsWith('✓')          ? '#22C55E'
                     : line.startsWith('▸')          ? 'var(--text-dim)'
                     : line.includes('SUCCESSFUL')   ? 'var(--cyan)'
                     : line.startsWith('━')          ? '#22C55E'
                     : line.startsWith('  Build')    ? '#22C55E'
                     : 'var(--muted)',
              }}>
                {line || <br />}
              </div>
            ))
          )}
          {running && <span className="cursor" style={{ width: 6, height: 12 }} />}
        </div>
      </div>
    </div>
  )
}
