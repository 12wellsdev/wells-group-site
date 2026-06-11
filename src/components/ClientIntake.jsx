import { useEffect, useState } from 'react'
import FormShell, { Field, Group } from './FormShell.jsx'

const ENDPOINT = 'https://formspree.io/f/mojznddz'

const SCOPE_ITEMS = [
  'New website build',
  'Website redesign',
  'Lead capture system',
  'Client intake system',
  'Booking system',
  'Contact form',
  'Business automation',
  'AI-assisted workflow',
  'SEO setup',
  'Copywriting',
  'Branding support',
  'Other',
]

const ASSET_ITEMS = [
  ['domain_purchased', 'Domain purchased?'],
  ['hosting_purchased', 'Hosting purchased?'],
  ['logo_available', 'Logo available?'],
  ['brand_guidelines_available', 'Brand guidelines available?'],
  ['photos_videos_available', 'Photos / videos available?'],
  ['testimonials_available', 'Testimonials / reviews available?'],
]

function YesNo({ name }) {
  return (
    <select name={name} defaultValue="">
      <option value="" disabled>Select</option>
      <option>Yes</option>
      <option>No</option>
      <option>Unsure</option>
    </select>
  )
}

export default function ClientIntake() {
  const [status, setStatus] = useState('idle')

  // internal route — keep it out of search indexes
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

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
      code="FORM WG-PI"
      name="Internal"
      title="New project intake"
      meta={['STAFF USE — AFTER SPEAKING WITH A PROSPECT', 'INCOMPLETE FIELDS SLOW DOWN SCOPING']}
    >
      {status === 'ok' ? (
        <div className="form-success">
          <p className="position-lead">
            New project intake submitted successfully.
          </p>
          <p className="contact-copy">
            The details have been forwarded to The Wells Group.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="dossier-form">
          <input type="hidden" name="_subject" value="New project intake — internal" />

          <Group index="01" title="Sales rep information">
            <Field label="Sales rep name" required>
              <input name="rep_name" type="text" required />
            </Field>
            <Field label="Sales rep email" required>
              <input name="rep_email" type="email" required />
            </Field>
          </Group>

          <Group index="02" title="Client information">
            <Field label="Client name" required>
              <input name="client_name" type="text" required />
            </Field>
            <Field label="Company name" required>
              <input name="company_name" type="text" required />
            </Field>
            <Field label="Client email" required>
              <input name="client_email" type="email" required />
            </Field>
            <Field label="Client phone">
              <input name="client_phone" type="tel" />
            </Field>
            <Field label="Website URL (if any)">
              <input name="website_url" type="text" placeholder="https://" />
            </Field>
            <Field label="Business address">
              <input name="business_address" type="text" />
            </Field>
          </Group>

          <Group index="03" title="Business overview">
            <Field label="Industry">
              <input name="industry" type="text" />
            </Field>
            <Field label="Years in business">
              <input name="years_in_business" type="text" />
            </Field>
            <Field label="What does the business do?" wide>
              <textarea name="business_description" rows="3" />
            </Field>
            <Field label="Primary services / products" wide>
              <textarea name="primary_services" rows="2" />
            </Field>
            <Field label="Service area">
              <input name="service_area" type="text" />
            </Field>
          </Group>

          <Group index="04" title="Project scope">
            <div className="scope-grid field-wide">
              {SCOPE_ITEMS.map((item) => (
                <label key={item} className="scope-item mono mono-sm">
                  <input type="checkbox" name="scope" value={item} />
                  <span>{item}</span>
                </label>
              ))}
            </div>
            <Field label="If other, describe" wide>
              <input name="scope_other" type="text" />
            </Field>
          </Group>

          <Group index="05" title="Project goals">
            <Field label="Why does the client want this project?" wide>
              <textarea name="goal_reason" rows="3" />
            </Field>
            <Field label="Biggest current business problem" wide>
              <textarea name="biggest_problem" rows="2" />
            </Field>
            <Field label="Desired features" wide>
              <textarea name="desired_features" rows="2" />
            </Field>
            <Field label="Competitors they like">
              <input name="competitors_liked" type="text" />
            </Field>
            <Field label="Websites they like">
              <input name="websites_liked" type="text" />
            </Field>
            <Field label="Brand / style notes" wide>
              <textarea name="brand_style_notes" rows="2" />
            </Field>
          </Group>

          <Group index="06" title="Assets & technical">
            {ASSET_ITEMS.map(([name, label]) => (
              <Field key={name} label={label}>
                <YesNo name={name} />
              </Field>
            ))}
          </Group>

          <Group index="07" title="Budget & timeline">
            <Field label="Budget range" required>
              <select name="budget_range" required defaultValue="">
                <option value="" disabled>Select one</option>
                <option>Under $2,500</option>
                <option>$2,500 – $5,000</option>
                <option>$5,000 – $10,000</option>
                <option>$10,000+</option>
                <option>To be determined</option>
              </select>
            </Field>
            <Field label="Desired launch date">
              <input name="desired_launch_date" type="text" placeholder="e.g. early August" />
            </Field>
            <Field label="Urgency level">
              <select name="urgency" defaultValue="">
                <option value="" disabled>Select</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </Field>
            <Field label="Decision maker confirmed?">
              <select name="decision_maker_confirmed" defaultValue="">
                <option value="" disabled>Select</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </Field>
          </Group>

          <Group index="08" title="Internal notes">
            <Field label="Sales rep notes" wide>
              <textarea name="rep_notes" rows="3" />
            </Field>
            <Field label="Next steps" wide>
              <textarea name="next_steps" rows="2" />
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
              {status === 'sending' ? 'Submitting…' : 'Submit project intake'}
              <span className="arr">→</span>
            </button>
            <span className="mono mono-sm faint">INTERNAL DOCUMENT — DO NOT SHARE THIS LINK</span>
          </div>
        </form>
      )}
    </FormShell>
  )
}
