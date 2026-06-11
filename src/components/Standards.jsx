import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

const STANDARDS = [
  {
    code: 'S-01',
    name: 'No templates. Ever.',
    body: 'Every site is designed and written from zero, around the actual business. If a layout could be swapped onto a competitor’s site without anyone noticing, it failed.',
  },
  {
    code: 'S-02',
    name: 'Fast, or it doesn’t ship.',
    body: 'Pages are built to load fast on a phone on a weak connection — because that is where your customers are. Speed is checked before launch, not apologized for after.',
  },
  {
    code: 'S-03',
    name: 'The words are part of the build.',
    body: 'We write the copy with you. Placeholder text never survives to launch, and neither does the wall of adjectives most agency sites hide behind.',
  },
  {
    code: 'S-04',
    name: 'Every form is tested end-to-end.',
    body: 'Submission, notification, reply address, follow-up, booking link — we run the entire path as a customer would before the site goes live. A form that silently fails is worse than no form.',
  },
  {
    code: 'S-05',
    name: 'You own everything.',
    body: 'Domain, hosting, site, content, and accounts — in your name, with your access. If we disappeared tomorrow, your site keeps working and any developer could pick it up.',
  },
]

export default function Standards() {
  return (
    <section className="section" id="wg-04" data-code="WG—04" data-name="STANDARDS">
      <SectionHead
        code="WG—04"
        name="Standards"
        title="Build standards"
        meta={['CHECKED ON EVERY PROJECT', 'NO EXCEPTIONS, INCLUDING DEADLINES']}
      />

      <div className="eng-list">
        {STANDARDS.map((s, i) => (
          <Reveal key={s.code} delay={i * 0.05} y={16}>
            <div className="standard-row">
              <span className="std-code mono accent">{s.code}</span>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="eng-note mono mono-sm">
          <span className="accent">※</span>
          <span>
            THESE ARE NOT MARKETING CLAIMS. THEY ARE THE CHECKLIST WE RUN
            BEFORE A SITE GOES LIVE.
          </span>
        </div>
      </Reveal>
    </section>
  )
}
