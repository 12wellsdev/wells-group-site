import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

const CAPABILITIES = [
  {
    code: 'C-01',
    name: 'Custom Websites',
    desc: 'Premium websites designed, written, and built from zero — to make a business look established and turn visitors into inquiries. No themes, no page builders.',
    tags: ['Design', 'Copy', 'Build'],
  },
  {
    code: 'C-02',
    name: 'Website Redesigns',
    desc: 'For businesses whose current site is outdated, generic, or quietly costing them trust. We keep what works, rebuild what does not, and migrate carefully.',
    tags: ['Audit', 'Rebuild'],
  },
  {
    code: 'C-03',
    name: 'Lead Capture Systems',
    desc: 'Inquiry forms, quote requests, contact flows, and conversion paths that make it easy for a customer to act — and impossible for the inquiry to disappear.',
    tags: ['Forms', 'Conversion'],
  },
  {
    code: 'C-04',
    name: 'Client Intake Systems',
    desc: 'Structured intake forms for your team and sales reps, so every project starts with the information it actually needs instead of a string of follow-up calls.',
    tags: ['Internal', 'Operations'],
  },
  {
    code: 'C-05',
    name: 'Business Automation',
    desc: 'Simple, useful automation around follow-up, scheduling, client communication, and handoff. Built on standard tools your team can see and change.',
    tags: ['Follow-up', 'Scheduling'],
  },
  {
    code: 'C-06',
    name: 'AI-Assisted Systems',
    desc: 'Practical AI workflows only where they save real time or improve response quality — drafting replies, sorting inquiries, summarizing intake. No gimmicks.',
    tags: ['Where it pays', 'No hype'],
  },
]

export default function Capabilities() {
  return (
    <section className="section paper-section" id="wg-02" data-code="WG—02" data-name="CAPABILITIES">
      <SectionHead
        code="WG—02"
        name="Capabilities"
        title="Capabilities index"
        meta={['SIX DISCIPLINES, ONE STUDIO', 'EVERY PROJECT BUILT END TO END']}
      />

      <div className="cap-table">
        {CAPABILITIES.map((c, i) => (
          <Reveal key={c.code} delay={i * 0.05} y={14}>
            <div className="cap-row">
              <span className="cap-code">{c.code}</span>
              <h3 className="cap-name">{c.name}</h3>
              <p className="cap-desc">{c.desc}</p>
              <div className="cap-tags">
                {c.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="paper-footnote mono mono-sm">
          <span>WE DO NOT SELL: TEMPLATE FLIPS · TRAFFIC SCHEMES · AI HYPE · RETAINERS YOU DON'T NEED</span>
          <span>INDEX REV. C</span>
        </div>
      </Reveal>
    </section>
  )
}
