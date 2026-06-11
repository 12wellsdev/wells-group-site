import Reveal, { RuleReveal } from './Reveal.jsx'

/** Dossier-style section header: indexed kicker, expanded-caps title,
    right-aligned metadata, then a measured rule. */
export default function SectionHead({ code, name, title, meta = [] }) {
  return (
    <>
      <header className="sec-head">
        <div>
          <Reveal>
            <div className="sec-kicker mono">
              <span className="tick" />
              <span className="accent">{code}</span>
              <span className="mut">{name}</span>
            </div>
            <h2 className="display sec-title">{title}</h2>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="sec-meta mono mono-sm">
            {meta.map((m) => (
              <div key={m}>{m}</div>
            ))}
          </div>
        </Reveal>
      </header>
      <RuleReveal />
    </>
  )
}
