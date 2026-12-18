import { useState } from 'react'
import { basics } from '../data'

// Web3Forms delivers each message to the email registered with this access key.
// The key is meant to be public; it only allows sending to that one inbox.
const ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = '03ab68df-4980-4524-b0ef-1461ccb928bb'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const onSubmit = async (e) => {
    e.preventDefault(); setStatus('submitting')
    const form = e.target
    const data = Object.fromEntries(new FormData(form))
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...data, access_key: ACCESS_KEY, subject: `Portfolio message from ${data.name}`, from_name: 'Portfolio contact form' })
      })
      const json = await res.json().catch(() => ({}))
      if (res.ok && json.success === true) { setStatus('success'); form.reset() }
      else setStatus('error')
    } catch { setStatus('error') }
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />
      <input className="card bg-transparent" type="text" name="name" placeholder="Your name" required />
      <input className="card bg-transparent" type="email" name="email" placeholder="Your email" required />
      <textarea className="card bg-transparent" name="message" placeholder="Your message" rows="5" required />
      <button className="badge w-fit" disabled={status==='submitting'}>{status==='submitting' ? 'Sending…' : 'Send message'}</button>
      {status==='success' && <div className="text-green-400">Thanks! I’ll get back to you soon.</div>}
      {status==='error' && <div className="text-red-400">Something went wrong. Please email me at <a className="link" href={basics.links.email}>{basics.email}</a> instead.</div>}
    </form>
  )
}
