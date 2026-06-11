import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

const POSITIONS = [
  ['D-01', 'We take a limited number of projects at a time.', 'Each one gets principal-level attention, start to finish.'],
  ['D-02', 'The person you talk to is the person who builds.', 'No account layer, no handoffs, no telephone game.'],
  ['D-03', 'Scope and price go in writing before work begins.', 'Changes are agreed in advance, not discovered on an invoice.'],
  ['D-04', 'We build on standard, portable tools.', 'If we disappeared tomorrow, your site keeps working — and any developer could pick it up.'],
  ['D-05', 'When the site is live and the systems run, the project is done.', 'Ongoing help is available. A subscription is not required.'],
]

export default function Disposition() {
  return (
    <section className="section" id="wg-05" data-code="WG—05" data-name="DISPOSITION">
      <SectionHead
        code="WG—05"
        name="Disposition"
        title="How we operate"
        meta={['FIVE STANDING POSITIONS', 'WRITTEN INTO EVERY PROPOSAL']}
      />

      <div className="disp-list">
        {POSITIONS.map(([no, lead, rest], i) => (
          <Reveal key={no} delay={i * 0.05} y={14}>
            <div className="disp-item">
              <span className="no">{no}</span>
              <p>
                {lead} <b>{rest}</b>
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
