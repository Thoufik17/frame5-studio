import { useState } from 'react'
import Button from './Button.jsx'
import { serviceNames } from '../data/services.js'
import { site } from '../data/site.js'

const empty = { name: '', business: '', phone: '', email: '', description: '' }
const fields = [
  ['name', 'Full name', 'text', 'name', true],
  ['business', 'Business name', 'text', 'organization', false],
  ['phone', 'Phone number', 'tel', 'tel', true],
  ['email', 'Email address', 'email', 'email', true],
]

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  const digits = v.phone.replace(/\D/g, '')
  if (!/^[+\d\s()-]+$/.test(v.phone) || digits.length < 10 || digits.length > 13) e.phone = 'Enter a phone number with at least 10 digits.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter an email address like name@example.com.'
  if (!v.service) e.service = 'Choose the service you need.'
  if (v.description.trim().length < 10) e.description = 'Describe your project in at least 10 characters.'
  return e
}

const summary = (v) =>
  `Enquiry for FRAME5 Studio\nName: ${v.name}\nBusiness: ${v.business || '-'}\nPhone: ${v.phone}\nEmail: ${v.email}\nService: ${v.service}\nProject: ${v.description}`

export default function EnquiryForm({ service, setService }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed | unconfigured
  const all = { ...values, service }

  const change = (e) => {
    const { name, value } = e.target
    if (name === 'service') setService(value)
    else setValues((v) => ({ ...v, [name]: value }))
    setErrors((x) => ({ ...x, [name]: undefined }))
    if (status !== 'sending') setStatus('idle')
  }

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const found = validate(all)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) { form.elements[first].focus(); return }
    if (form.elements.botcheck.checked) return
    if (!site.formKey) { setStatus('unconfigured'); return }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: site.formKey, subject: `Website enquiry: ${service}`, from_name: 'FRAME5 website', ...all }),
        signal: AbortSignal.timeout(15000),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error()
      setStatus('sent'); setValues(empty); setService('')
    } catch {
      setStatus('failed')
    }
  }

  const field = (name, label, required, control) => (
    <div className={`field field-${name}`}>
      <label htmlFor={`f-${name}`}>{label}{required ? <span className="req" aria-hidden="true"> *</span> : <span className="muted"> (optional)</span>}</label>
      {control({ id: `f-${name}`, name, value: all[name], onChange: change, required,
        'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `e-${name}` : undefined })}
      {errors[name] && <span className="error" id={`e-${name}`}>{errors[name]}</span>}
    </div>
  )

  const fallback = (
    <span className="fallback">
      <a href={`${site.whatsapp}?text=${encodeURIComponent(summary(all))}`} target="_blank" rel="noopener noreferrer">Send it on WhatsApp</a>
      <a href={`mailto:${site.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(summary(all))}`}>Send it by email</a>
    </span>
  )

  return (
    <form className="form" onSubmit={submit} noValidate>
      <p className="muted">Fields marked <span className="req">*</span> are required.</p>
      {fields.map(([name, label, type, auto, req]) => (
        <div key={name} className="cell">{field(name, label, req, (p) => <input {...p} type={type} autoComplete={auto} />)}</div>
      ))}
      {field('service', 'Required service', true, (p) => (
        <select {...p}><option value="">Choose a service</option>{serviceNames.map((s) => <option key={s}>{s}</option>)}</select>
      ))}
      {field('description', 'Project description', true, (p) => <textarea {...p} rows="5" />)}
      <input type="checkbox" name="botcheck" className="sr-only" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending enquiry…' : 'Send enquiry'}</Button>
      <p className="muted small">Your details are used only to reply to this enquiry.</p>
      <div role="status" aria-live="polite" className="status">
        {status === 'sent' && <p className="ok">Enquiry sent. We will contact you using the details you gave.</p>}
        {status === 'failed' && <p className="bad">Your enquiry was not sent. Your text is still here, so try again or use one of these: {fallback}</p>}
        {status === 'unconfigured' && <p className="bad">Online sending isn’t set up yet, so nothing has been sent. Your details are ready to go: {fallback}</p>}
        {Object.values(errors).some(Boolean) && <p className="bad">Check the highlighted fields.</p>}
      </div>
    </form>
  )
}
