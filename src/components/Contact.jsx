import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Contact() {
  return (
    <section className="section" id="wg-06" data-code="WG—06" data-name="CONTACT">
      <SectionHead
        code="WG—06"
        name="Contact"
        title="Open a file"
        meta={['REPLIES WITHIN TWO BUSINESS DAYS', 'INCLUDING A STRAIGHT "NOT US"']}
      />

      <div className="contact-grid">
        <Reveal>
          <p className="contact-copy">
            Tell us about the business — what you do, where customers come
            from, and what the current website is or isn't doing for you. We
            read every briefing request and reply with a straight answer about
            whether and how we can help.
          </p>
          <a href="mailto:support@thewellsgroupri.com" className="contact-email">
            support@thewellsgroupri.com
          </a>
          <div style={{ marginTop: 44 }}>
            <Link to="/request-briefing" className="cta cta-solid">
              <span className="sq" />
              Request a briefing
              <span className="arr">→</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="offices">
            <div className="office">
              <h4>Rhode Island</h4>
              <span className="mono mono-sm">41.82°N 71.41°W</span>
              <p>Home base. Local clients get face time when it helps.</p>
            </div>
            <div className="office">
              <h4>Remote</h4>
              <span className="mono mono-sm">ANYWHERE</span>
              <p>Most projects run fully remote — calls, shared docs, and a live build link from week two.</p>
            </div>
            <div className="office">
              <h4>Response</h4>
              <span className="mono mono-sm">≤ 2 BUSINESS DAYS</span>
              <p>Every inquiry gets a real reply from the person who would do the work.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
