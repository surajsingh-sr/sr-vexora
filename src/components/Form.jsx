import { useState } from 'react'

const SERVICE_ID = 'service_1vm64hd'
const OWNER_TEMPLATE = 'template_1te6qle'
const CLIENT_TEMPLATE = 'template_4f4r0dd'
const PUBLIC_KEY = 'C8STvQuP78Yeu_qpx'

async function sendMail(template_id, template_params) {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ service_id: SERVICE_ID, template_id, user_id: PUBLIC_KEY, template_params })
  })
  if (!res.ok) throw new Error(await res.text())
}

export default function Form({ url, fields, button, success, initial = {} }) {
  const [status, setStatus] = useState({})

  async function submit(e) {
    e.preventDefault()
    const form = e.target
    const data = Object.fromEntries(new FormData(form))
    const type = url.split('/').pop() // booking, contact ya feedback
    setStatus({ busy: true })

    try {
      await sendMail(OWNER_TEMPLATE, {
        email: data.email,
        subject: `New ${type}: ${data.service || data.subject || data.name}`,
        message: fields.map(([name, label]) => `${label}: ${data[name]}`).join('\n')
      })

      if (type === 'booking') {
        // EmailJS 1 second mein 1 hi request leta hai
        await new Promise(r => setTimeout(r, 1100))
        await sendMail(CLIENT_TEMPLATE, { email: data.email }).catch(console.error)
      }

      form.reset()
      setStatus({ ok: type === 'feedback' ? 'Thank you for your feedback!' : success })
    } catch (err) {
      console.error(err)
      setStatus({ error: 'Could not send. Please try again.' })
    }
  }

  return (
    <form onSubmit={submit} className="form">
      {fields.map(([name, label, type = 'text', options, optional]) => (
        <label key={name}>
          {label}
          {type === 'textarea' ? (
            <textarea name={name} rows="4" required={!optional} maxLength="2000" />
          ) : type === 'select' ? (
            <select name={name} defaultValue={initial[name]} required>
              {options.map(o => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input name={name} type={type} required={!optional} maxLength="200" />
          )}
        </label>
      ))}
      <button className="btn" disabled={status.busy}>{status.busy ? 'Sending…' : button}</button>
      {(status.ok || status.error) && (
        <p role="status" className={status.ok ? 'toast' : 'toast bad'}>{status.ok || status.error}</p>
      )}
    </form>
  )
}