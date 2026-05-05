import React, { useEffect, useState } from 'react'

export default function LandingAnimation({ onComplete }) {
  const [visible, setVisible] = useState(true)
  const [show, setShow] = useState(true)

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(false), 1800)
    const t2 = setTimeout(() => { setShow(false); onComplete() }, 2500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onComplete])

  if (!show) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: '#0a0a0a',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.7s ease'
    }}>
      <span style={{
        fontSize: '3.5rem',
        fontWeight: '700',
        letterSpacing: '0.5em',
        textTransform: 'uppercase',
        fontFamily: "'Cinzel Decorative', serif",
        background: 'linear-gradient(135deg, #a855f7, #7c3aed, #c084fc)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.7s ease'
      }}>
        Eagle
      </span>
    </div>
  )
}