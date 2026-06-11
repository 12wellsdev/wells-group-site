import { useState } from 'react'
import FormShell, { Field, Group } from './FormShell.jsx'

const ENDPOINT = 'https://formspree.io/f/mqeoykrr'

export default function RequestBriefing() {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('ok')
        e.target.reset()
        window.scrollTo({ top: 0 })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <FormShell
      code="FORM WG-RB"
      name="Public"
      title="Request a briefing"
      meta={['REPLIES WITHIN TWO BUSINESS DAYS', 'NO OBLIGATION, NO AUTOMATED SALES SEQUENCE']}
    >
      {status === 'ok' ? (
        <div className="form-success">
          <p className="position-lead">Briefing request received.</p>
          <p className="contact-copy">
            We'll reply from support@thewellsgroupri.com within two business
            days — with a straight answer about whether and how we can help.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="dossier-form">
          <input type="hidden" name="_subject" value="New briefing request — thewellsgroupri.com" />

          <Group index="01" title="Who you are">
            <Field label="Full name" required>
              <input name="name" type="text" required autoComplete="name" />
            </Field>
            <Field label="Business name" required>
              <input name="business" type="text" required autoComplete="organization" />
            </Field>
            <Field label="Email" required>
              <input name="email" type="email" required autoComplete="email" />
            </Field>
            <Field label="Phone">
              <input name="phone" type="tel" autoComplete="tel" />
            </Field>
            <Field label="Current website (if any)" wide>
              <input name="website" type="text" placeholder="https://" />
            </Field>
          </Group>

          <Group index="02" title="What you need">
            <Field label="What do you need help with?" required>
              <select name="help_with" required defaultValue="">
                <option value="" disabled>Select one</option>
                <option>New website</option>
                <option>Website redesign</option>
                <option>Lead capture / forms</option>
                <option>Client intake system</option>
                <option>Business automation</option>
                <option>Not sure yet</option>
              </select>
            </Field>
            <Field label="How did you hear about us?">
              <input name="referral" type="text" />
            </Field>
            <Field label="Tell us about the project" required wide>
              <textarea
                name="description"
                rows="5"
                required
                placeholder="What the business does, where customers come from, and what the current website is or isn't doing."
              />
            </Field>
          </Group>

          <Group index="03" title="Budget & timeline">
            <Field label="Budget range" required>
              <select name="budget" required defaultValue="">
                <option value="" disabled>Select one</option>
                <option>Under $2,500</option>
                <option>$2,500 – $5,000</option>
                <option>$5,000 – $10,000</option>
                <option>$10,000+</option>
                <option>Not sure yet</option>
              </select>
            </Field>
            <Field label="Desired timeline" required>
              <select name="timeline" required defaultValue="">
                <option value="" disabled>Select one</option>
                <option>As soon as possible</option>
                <option>Within 1 month</option>
                <option>1–3 months</option>
                <option>Flexible</option>
              </select>
            </Field>
          </Group>

          {status === 'error' && (
            <p className="form-error mono mono-sm">
              SUBMISSION FAILED — PLEASE TRY AGAIN, OR EMAIL SUPPORT@THEWELLSGROUPRI.COM DIRECTLY.
            </p>
          )}

          <div className="form-actions">
            <button type="submit" className="cta cta-solid" disabled={status === 'sending'}>
              <span className="sq" />
              {status === 'sending' ? 'Sending…' : 'Submit briefing request'}
              <span className="arr">→</span>
            </button>
            <span className="mono mono-sm faint">
              READ BY A PERSON. ANSWERED BY THE SAME ONE.
            </span>
          </div>
        </form>
      )}
    </FormShell>
  )
}
