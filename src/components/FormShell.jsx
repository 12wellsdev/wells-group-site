import { Link } from 'react-router-dom'
import Reveal, { RuleReveal } from './Reveal.jsx'

/** Shared chrome for the form routes — same dossier language, slimmer frame. */
export default function FormShell({ code, name, title, meta = [], children }) {
  return (
    <div className="page form-page">
      <header className="topbar">
        <Link to="/" className="wordmark">
          The Wells Group<sup>RI</sup>
        </Link>
        <div />
        <div className="status mono mono-sm">
          <Link to="/" className="textlink">← Back to site</Link>
        </div>
      </header>

      <div className="form-wrap">
        <header className="sec-head">
          <div>
            <Reveal>
              <div className="sec-kicker mono">
                <span className="tick" />
                <span className="accent">{code}</span>
                <span className="mut">{name}</span>
              </div>
              <h1 className="display sec-title">{title}</h1>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="sec-meta mono mono-sm">
              {meta.map((m) => (
                <div key={m}>{m}</div>
              ))}
            </div>
          </Reveal>
        </header>
        <RuleReveal />
        {children}
      </div>
    </div>
  )
}

/** Mono uppercase field label with optional required marker. */
export function Field({ label, required, children, wide }) {
  return (
    <label className={`field ${wide ? 'field-wide' : ''}`}>
      <span className="field-label mono mono-sm">
        {label}
        {required && <span className="accent"> *</span>}
      </span>
      {children}
    </label>
  )
}

/** Numbered fieldset group with hairline frame. */
export function Group({ index, title, children }) {
  return (
    <fieldset className="form-group">
      <legend className="mono mono-sm">
        <span className="accent">{index}</span> — {title}
      </legend>
      <div className="field-grid">{children}</div>
    </fieldset>
  )
}
