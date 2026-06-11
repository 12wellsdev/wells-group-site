import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EASE_HARD } from './Reveal.jsx'

// three.js + R3F load as a separate chunk so the page paints immediately
const HeroScene = lazy(() => import('./HeroScene.jsx'))

const LINES = ['A sharper website.', 'A cleaner intake.', 'A business that feels built.']

function MaskedLine({ text, index, outline }) {
  return (
    <span className="line-mask">
      <motion.span
        style={{ display: 'block' }}
        className={outline ? 'outline' : undefined}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay: 0.45 + index * 0.13, ease: EASE_HARD }}
      >
        {text}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.06])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90])

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="hero-canvas-wrap" style={{ opacity: sceneOpacity }}>
        <Suspense fallback={null}>
          <HeroScene scrollProgress={scrollYProgress} />
        </Suspense>
      </motion.div>
      <div className="hero-haze" />

      {/* technical annotations */}
      <motion.div
        className="fig-label tl mono mono-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <div>FIG. 01 — ORBITAL ARRAY</div>
        <div>432 GRADUATIONS / 3 PATHS</div>
        <div>RENDER WEBGL2 / 60 FPS TARGET</div>
      </motion.div>
      <motion.div
        className="fig-label br mono mono-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.75 }}
      >
        <div>DOC WG-HP-03 / REV C</div>
        <div>BUILT IN-HOUSE / NO TEMPLATE</div>
      </motion.div>

      <motion.div className="hero-inner" style={{ y: contentY }}>
        <motion.div
          className="hero-kicker mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
        >
          <span>The Wells Group · Web &amp; business systems studio</span>
          <span className="right">Rhode Island, USA<br />Working anywhere</span>
        </motion.div>

        <h1 className="display hero-h1">
          {LINES.map((l, i) => (
            <MaskedLine key={l} text={l} index={i} outline={i === 2} />
          ))}
        </h1>

        <div className="hero-foot">
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: EASE_HARD }}
          >
            We build premium websites and the systems around them — lead
            capture, client intake, follow-up — so attention becomes inquiries,
            and inquiries become work. Designed from zero. Never a template.
          </motion.p>
          <div />
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25, ease: EASE_HARD }}
          >
            <a href="#wg-02" className="textlink">Capabilities index ↓</a>
            <Link to="/request-briefing" className="cta">
              <span className="sq" />
              Request a briefing
              <span className="arr">→</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <div className="meta-strip mono mono-sm">
        <div><b>STATUS</b>Independent studio — privately run</div>
        <div><b>PRACTICE</b>Websites · lead capture · intake · automation</div>
        <div><b>CLIENTS</b>Local &amp; service businesses that run on trust</div>
        <div><b>BASE</b>Rhode Island · 41.82°N 71.41°W</div>
      </div>
    </section>
  )
}
