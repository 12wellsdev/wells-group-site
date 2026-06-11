import { useEffect, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

/**
 * Fixed dossier chrome: top bar (wordmark / indexed nav / status clock),
 * left rail with scroll progress, bottom-right live readout.
 */
export default function Chrome() {
  const { scrollYProgress } = useScroll()
  const [pct, setPct] = useState(0)
  const [section, setSection] = useState('WG—00')
  const [clock, setClock] = useState('--:--:--')

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setPct(Math.min(99, Math.round(v * 100)))
  })

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      const p = (n) => String(n).padStart(2, '0')
      setClock(`${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('[data-code]')
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSection(e.target.dataset.code)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <header className="topbar">
        <a href="#top" className="wordmark">
          The Wells Group<sup>RI</sup>
        </a>
        <nav className="topnav">
          <a href="#wg-01"><b>01</b>Position</a>
          <a href="#wg-02"><b>02</b>Capabilities</a>
          <a href="#wg-03"><b>03</b>Method</a>
          <a href="#wg-04"><b>04</b>Standards</a>
          <a href="#wg-06"><b>06</b>Contact</a>
        </nav>
        <div className="status mono-sm mono">
          <span className="dot" />
          <span>STUDIO&nbsp;OPEN</span>
          <span className="faint">{clock}&nbsp;ET</span>
        </div>
      </header>

      <aside className="rail" aria-hidden="true">
        <span className="rail-label">WG / HP-03 / REV C</span>
        <div className="rail-track">
          <motion.div className="rail-progress" style={{ scaleY: scrollYProgress }} />
        </div>
        <span className="rail-label">Web &amp; business systems studio</span>
      </aside>

      <div className="readout mono mono-sm" aria-hidden="true">
        <div>SCROLL <b>{String(pct).padStart(3, '0')}%</b></div>
        <div>SEC <b>{section}</b></div>
        <div>41.82°N&nbsp;71.41°W</div>
      </div>
    </>
  )
}
