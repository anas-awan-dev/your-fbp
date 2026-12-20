'use client';

import React, { useEffect } from 'react';
import markup from '../components/Home/markup';
import './home.css';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Your Finance Business Partner',
      alternateName: 'YourFBP',
      url: 'https://yourfbp.com',
      description:
        'Accountancy, tax, bookkeeping, payroll and wealth advisory for individuals and growing businesses across the UK, Europe, the Middle East and Asia.',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+92-309-8402154',
        contactType: 'customer service',
        email: 'info@yourfbp.com',
      },
      foundingDate: '2008',
      numberOfEmployees: 75,
      areaServed: ['GB', 'Europe', 'Middle East', 'Asia'],
    },
    {
      '@type': 'WebSite',
      url: 'https://yourfbp.com',
      name: 'Your Finance Business Partner',
    },
  ],
};

const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/yourfbp-info/30min';

export default function Home() {
  useEffect(() => {
    const root = document.getElementById('fbp-home');
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const on = (el: Element | null, ev: string, fn: EventListener) => {
      if (!el) return;
      el.addEventListener(ev, fn);
      cleanups.push(() => el.removeEventListener(ev, fn));
    };

    // Footer year
    const yr = root.querySelector('#yr');
    if (yr) yr.textContent = String(new Date().getFullYear());

    // Mobile menu
    const menu = root.querySelector('#menu');
    on(root.querySelector('[data-menu-toggle]'), 'click', () => menu?.classList.toggle('open'));
    root.querySelectorAll('#menu a').forEach((a) => on(a, 'click', () => menu?.classList.remove('open')));

    // Carousels (used when client logos / testimonials are added back)
    root.querySelectorAll<HTMLElement>('[data-slide]').forEach((btn) =>
      on(btn, 'click', () => {
        const track = document.getElementById(btn.dataset.slide || '');
        const dir = Number(btn.dataset.dir || 1);
        track?.scrollBy({ left: dir * track.clientWidth * 0.9, behavior: 'smooth' });
      })
    );

    // Calendly: load the widget if a booking link is configured
    if (CALENDLY_URL && !document.querySelector('script[src*="calendly"]')) {
      const s = document.createElement('script');
      s.src = 'https://assets.calendly.com/assets/external/widget.js';
      s.async = true;
      document.head.appendChild(s);
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://assets.calendly.com/assets/external/widget.css';
      document.head.appendChild(l);
    }
    root.querySelectorAll('[data-book]').forEach((btn) =>
      on(btn, 'click', (e) => {
        if (!CALENDLY_URL) return; // no booking link: fall through to the contact form
        e.preventDefault();
        if (window.Calendly) window.Calendly.initPopupWidget({ url: CALENDLY_URL });
        else window.open(CALENDLY_URL, '_blank', 'noopener');
      })
    );

    // "Enquire" links on service cards pre-select that service in the form
    root.querySelectorAll<HTMLElement>('[data-service]').forEach((a) =>
      on(a, 'click', () => {
        const sel = root.querySelector<HTMLSelectElement>('#enquiry select[name="service"]');
        if (sel && a.dataset.service) sel.value = a.dataset.service;
      })
    );

    // Enquiry form -> /api/contact (emails the team + auto-reply)
    const form = root.querySelector<HTMLFormElement>('#enquiry');
    on(form, 'submit', async (e) => {
      e.preventDefault();
      if (!form) return;
      const status = form.querySelector<HTMLElement>('.ok');
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      const show = (msg: string, isError: boolean) => {
        if (!status) return;
        status.textContent = msg;
        status.classList.toggle('err', isError);
        status.style.display = 'block';
      };
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      const label = button?.innerHTML;
      if (button) {
        button.disabled = true;
        button.textContent = 'Sending…';
      }
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error('send failed');
        form.reset();
        show("Thank you. We've received your message and will reply within one working day.", false);
      } catch {
        show('Sorry, your message could not be sent. Please email info@yourfbp.com or try again.', true);
      } finally {
        if (button) {
          button.disabled = false;
          if (label) button.innerHTML = label;
        }
      }
    });

    // Newsletter: send as an enquiry so the team receives the sign-up
    const news = root.querySelector<HTMLFormElement>('#newsletter');
    on(news, 'submit', async (e) => {
      e.preventDefault();
      if (!news) return;
      const email = (news.querySelector('input') as HTMLInputElement | null)?.value || '';
      const btn = news.querySelector('button');
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Newsletter subscriber',
            email,
            phone: 'Not provided',
            service: 'Newsletter sign-up',
            message: `Please add ${email} to the finance tips mailing list.`,
          }),
        });
        if (!res.ok) throw new Error();
        news.reset();
        if (btn) btn.textContent = 'Thanks ✓';
      } catch {
        if (btn) btn.textContent = 'Try again';
      }
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div id="fbp-home" className="fbp" dangerouslySetInnerHTML={{ __html: markup }} />
    </>
  );
}
