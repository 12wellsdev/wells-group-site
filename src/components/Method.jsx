import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

const PHASES = [
  {
    id: 'A',
    name: 'Diagnose',
    spec: 'WEEK 1',
    body: 'We get clear on the business: the offer, the customers, the current website, and where leads are being lost. You talk, we take notes, and we put what we heard in writing so nothing is built on a guess.',
  },
  {
    id: 'B',
    name: 'Design',
    spec: 'WEEKS 1–2',
    body: 'Structure, message, visual direction, and the conversion path — defined and agreed before anything is built. You see the plan for every page, including the words, not just the pictures.',
  },
  {
    id: 'C',
    name: 'Build',
    spec: 'WEEKS 2–5',
    body: 'We build the website, the pages, the forms, and the systems that support them. You see real progress on a real link, not mockups of progress.',
  },
  {
    id: 'D',
    name: 'Connect',
    spec: 'FINAL WEEK',
    body: 'Forms wired to notifications, intake routed to the right inbox, booking links connected, analytics in place, and the handoff documented. Every path tested end-to-end before launch.',
  },
  {
    id: 'E',
    name: 'Refine',
    spec: 'POST-LAUNCH',
    body: 'We watch how the site actually performs after launch — where people land, where they act, where they stall — and adjust. Small corrections, made from evidence.',
  },
]

/** 2D echo of the hero array — same orbital language, drafted as a diagram. */
function EngagementDiagram() {
  return (
    <svg className="method-diagram" viewBox="0 0 600 600" fill="none" aria-hidden="true">
      {/* graduated outer ring */}
      <g className="spin" opacity="0.5">
        {Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2
          const r1 = i % 6 === 0 ? 268 : 276
          const x1 = 300 + Math.cos(a) * r1
          const y1 = 300 + Math.sin(a) * r1
          const x2 = 300 + Math.cos(a) * 284
          const y2 = 300 + Math.sin(a) * 284
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity="0.45" />
        })}
      </g>

      <circle cx="300" cy="300" r="284" stroke="currentColor" strokeOpacity="0.18" />
      <g className="spin-r">
        <circle cx="300" cy="300" r="216" stroke="currentColor" strokeOpacity="0.16" strokeDasharray="2 7" />
      </g>
      <circle cx="300" cy="300" r="148" stroke="currentColor" strokeOpacity="0.14" />
      <g className="spin">
        <circle cx="300" cy="300" r="84" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="1 5" />
      </g>

      {/* center core */}
      <circle cx="300" cy="300" r="5" fill="#ff4f00" />
      <circle cx="300" cy="300" r="14" stroke="#ff4f00" strokeOpacity="0.5" />

      {/* phase nodes on the second ring — five phases, 72° apart */}
      {[
        { a: -90, label: 'A' },
        { a: -18, label: 'B' },
        { a: 54, label: 'C' },
        { a: 126, label: 'D' },
        { a: 198, label: 'E' },
      ].map(({ a, label }) => {
        const rad = (a * Math.PI) / 180
        const x = 300 + Math.cos(rad) * 216
        const y = 300 + Math.sin(rad) * 216
        return (
          <g key={label}>
            <line x1="300" y1="300" x2={x} y2={y} stroke="currentColor" strokeOpacity="0.1" />
            <rect x={x - 14} y={y - 14} width="28" height="28" fill="#131512" stroke="currentColor" strokeOpacity="0.5" />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fill={label === 'A' ? '#ff4f00' : 'currentColor'}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="12"
            >
              {label}
            </text>
          </g>
        )
      })}

      {/* annotations */}
      <text x="300" y="582" textAnchor="middle" fill="currentColor" fillOpacity="0.45" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2">
        FIG. 02 — PROJECT GEOMETRY / FIVE PHASES, ONE STUDIO
      </text>
      <text x="300" y="30" textAnchor="middle" fill="currentColor" fillOpacity="0.3" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2">
        EVERY PHASE ENDS IN SOMETHING YOU CAN SEE
      </text>
    </svg>
  )
}

export default function Method() {
  return (
    <section className="section" id="wg-03" data-code="WG—03" data-name="METHOD">
      <SectionHead
        code="WG—03"
        name="Method"
        title="How a project runs"
        meta={['FIVE PHASES, IN ORDER', 'TIMELINES VARY WITH SCOPE — THE SEQUENCE DOES NOT']}
      />

      <div className="method-grid">
        <Reveal className="method-diagram-wrap" y={0}>
          <EngagementDiagram />
        </Reveal>

        <div>
          {PHASES.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06} y={16}>
              <div className="phase">
                <span className="phase-id num-condensed">{p.id}</span>
                <div>
                  <div className="phase-head">
                    <h3>{p.name}</h3>
                    <span className="phase-spec mono mono-sm">{p.spec}</span>
                  </div>
                  <p>{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.1}>
            <div className="terms">
              <h4>Standing terms — every project</h4>
              <dl>
                <div className="term">
                  <dt>Scope &amp; price</dt>
                  <dd>In writing before work begins</dd>
                </div>
                <div className="term">
                  <dt>Communication</dt>
                  <dd>Direct with the person building it</dd>
                </div>
                <div className="term">
                  <dt>Templates</dt>
                  <dd>None — designed from zero</dd>
                </div>
                <div className="term">
                  <dt>Ownership</dt>
                  <dd>Domain, site, and content are yours</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
