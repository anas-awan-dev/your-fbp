'use client';

import React, { useState } from 'react';

const SERVICES = [
  'FBR Income Tax Return & Wealth Statement',
  'NTN / Active Taxpayer (ATL) Registration',
  'Sales Tax (FBR / PRA / SRB / KPRA / BRA)',
  'FBR Notice, Audit or Refund',
  'SECP Company Registration',
  'SECP Annual Filings & Corporate Changes',
  'Trademark / Intellectual Property',
  'Bookkeeping & Accounting',
  'Finance Business Partner / Virtual CFO',
  'Freelancer / IT Export Tax',
  'Overseas Pakistani Tax',
  'Something else',
];

export default function PkEnquiryForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          service: `[Pakistan] ${data.service}`,
          message: `City: ${data.city || '-'}\n\n${data.message}`,
        }),
      });
      if (!res.ok) throw new Error('failed');
      form.reset();
      setState('ok');
    } catch {
      setState('err');
    }
  }

  return (
    <form className="enq" onSubmit={onSubmit} noValidate>
      <div className="row2">
        <label>Full name<input name="name" required placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" required placeholder="you@company.pk" /></label>
      </div>
      <div className="row2">
        <label>Phone / WhatsApp<input name="phone" type="tel" required placeholder="+92 3xx xxxxxxx" /></label>
        <label>City<input name="city" placeholder="Lahore, Karachi, Islamabad…" /></label>
      </div>
      <label>
        I need help with
        <select name="service" required defaultValue={SERVICES[0]}>
          {SERVICES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        How can we help?
        <textarea name="message" required placeholder="Tell us a little about your business or tax situation" />
      </label>
      <button className="btn btn-primary" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send Enquiry →'}
      </button>
      {state === 'ok' && (
        <div className="ok" style={{ display: 'block' }}>
          Thank you. We&apos;ve received your enquiry and will reply within one working day.
        </div>
      )}
      {state === 'err' && (
        <div className="ok err" style={{ display: 'block' }}>
          Sorry, your message could not be sent. Please email info@yourfbp.com or call +92 309 8402154.
        </div>
      )}
    </form>
  );
}
