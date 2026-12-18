import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

// Public Web3Forms form identifier; keep the existing portfolio inbox.
const formKey = "cd72b636-b8bf-4ecb-8c49-1156f4d3fa9c";

export default function ContactPanel() {
  const [status, setStatus] = useState('idle');
  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.has('botcheck')) return;
    setStatus('sending');
    try {
      const result = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: formKey,
          name: fields.get('name'), email: fields.get('email'),
          subject: 'Portfolio Contact: ' + fields.get('subject'),
          message: fields.get('message'),
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!result.ok || !(await result.json()).success) throw new Error('Submission was not accepted');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }
  return <form className="contact-form" onSubmit={send}>
    <div className="form-row">
      <label>Name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your name" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={180} placeholder="you@example.com" /></label>
    </div>
    <label>Subject<input name="subject" required maxLength={120} placeholder="What are you building?" /></label>
    <label>Message<textarea name="message" minLength={10} maxLength={2500} required rows={4} placeholder="A little about your idea…" /></label>
    <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
    <button className="button primary" disabled={status === 'sending'} type="submit">{status === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} aria-hidden="true" /></button>
    <p className="form-status" role="status" aria-live="polite">{status === 'sent' ? 'Message sent. Thank you for getting in touch.' : status === 'error' ? <>Message not sent. Please try again or <a href="mailto:kuldeepzack24@gmail.com">email me directly</a>.</> : null}</p>
  </form>;
}
