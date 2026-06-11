import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]
const EASE_HARD = [0.83, 0, 0.17, 1]

/** Standard scroll reveal — one deliberate arrival, no re-trigger. */
export default function Reveal({ children, delay = 0, y = 20, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** A rule that draws itself in from the left when scrolled into view. */
export function RuleReveal({ className = 'rule', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1.1, delay, ease: EASE_HARD }}
      style={{ transformOrigin: 'left' }}
    />
  )
}

export { EASE, EASE_HARD }
