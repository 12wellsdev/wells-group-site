import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Position() {
  return (
    <section className="section" id="wg-01" data-code="WG—01" data-name="POSITION">
      <SectionHead
        code="WG—01"
        name="Position"
        title="What we are for"
        meta={['REF: POSITION STATEMENT', 'REVISION C', 'READING TIME 60 SEC']}
      />

      <div className="position-grid">
        <Reveal>
          <p className="position-lead">
            Template sites make good businesses look interchangeable.
            <em> We build websites that make them look established</em> — and
            the systems behind them that make sure no inquiry gets lost.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="position-body">
            <p>
              Most business websites fail quietly. The site looks like everyone
              else's, the contact form goes to an inbox nobody watches, and the
              follow-up depends on whoever remembers.
            </p>
            <p>
              The Wells Group works on exactly that gap. We design and build
              the website, write the words, wire the forms, and connect the
              follow-up — one studio, end to end, with the same person
              answering your messages who builds your site.
            </p>
            <p>
              We are a small studio by intent. That is what keeps the work
              sharp.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.22} className="position-side">
          <div className="sidenote mono mono-sm">
            <span className="n">N.01</span> — "Built": designed, written, and
            wired end-to-end. The form submits, the notification arrives, the
            follow-up sends. We test the whole path before launch.
          </div>
          <div className="sidenote mono mono-sm">
            <span className="n">N.02</span> — Small by design. A limited number
            of projects at a time, each with principal-level attention.
          </div>
        </Reveal>
      </div>
    </section>
  )
}
