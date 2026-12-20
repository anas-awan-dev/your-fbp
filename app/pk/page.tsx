import type { Metadata } from 'next';
import Link from 'next/link';
import PkEnquiryForm from '../../components/Pk/PkEnquiryForm';
import '../home.css';

export const metadata: Metadata = {
  title: 'YourFBP Pakistan | FBR Tax Filing, SECP Company Registration, Trademarks & Bookkeeping',
  description:
    'YourFBP Pakistan: FBR income tax returns and NTN, sales tax, SECP company registration and annual filings, trademark and IP registration with IPO-Pakistan, bookkeeping and finance business partnering.',
  alternates: { canonical: '/pk' },
};

const CALENDLY_URL = 'https://calendly.com/yourfbp-info/30min';

const ic = (d: string) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
);

const ICONS = {
  tax: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  receipt: '<path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 1 .7V2l-1 .7-3-2-3 2-3-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  shield: '<path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/>',
  building: '<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/>',
  tm: '<circle cx="12" cy="12" r="9"/><path d="M8 9h4M10 9v6M13 15V9l1.5 3L16 9v6"/>',
  books: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
};

const services: { icon: keyof typeof ICONS; title: string; desc: string; items: string[] }[] = [
  {
    icon: 'tax',
    title: 'FBR Income Tax',
    desc: 'Accurate returns filed on IRIS for salaried individuals, businesses, AOPs and companies.',
    items: [
      'NTN registration & IRIS account setup',
      'Income tax returns & wealth statements',
      'Active Taxpayer List (ATL) / filer status',
      'Withholding statements & advance tax',
      'Tax refunds & revised returns',
    ],
  },
  {
    icon: 'receipt',
    title: 'Sales Tax',
    desc: 'Federal and provincial sales tax registration and monthly compliance.',
    items: [
      'STRN registration with FBR',
      'Monthly sales tax returns & payments',
      'Provincial sales tax on services (PRA, SRB, KPRA, BRA)',
      'Input tax reconciliation',
    ],
  },
  {
    icon: 'shield',
    title: 'FBR Notices, Audits & Disputes',
    desc: 'Calm, well-documented responses when FBR gets in touch.',
    items: [
      'Replies to FBR notices',
      'Tax audit support & documentation',
      'Amended assessments & appeals support',
      'Default surcharge & penalty reviews',
    ],
  },
  {
    icon: 'building',
    title: 'SECP Corporate Services',
    desc: 'Company formation and ongoing compliance with the Companies Act, 2017.',
    items: [
      'Name reservation & company incorporation (Private Ltd, SMC, LLP)',
      'Annual return (Form A) & annual accounts filing',
      'Ultimate Beneficial Ownership (Form 19)',
      'Changes in directors, shares, capital & address',
      'Foreign company registration & company closure',
    ],
  },
  {
    icon: 'tm',
    title: 'Intellectual Property & Trademarks',
    desc: 'Protect your brand, designs and creative work with IPO-Pakistan.',
    items: [
      'Trademark search & availability check',
      'Trademark filing, follow-up & registration',
      'Trademark renewals every 10 years',
      'Copyright & industrial design registration',
      'International trademarks via the Madrid Protocol',
    ],
  },
  {
    icon: 'books',
    title: 'Bookkeeping & Accounting',
    desc: 'Clean monthly books that are always ready for FBR, SECP and your bank.',
    items: [
      'Monthly bookkeeping (QuickBooks, Xero, Zoho Books)',
      'Bank & payment reconciliations',
      'Annual financial statements',
      'Payroll, EOBI & social security',
    ],
  },
  {
    icon: 'chart',
    title: 'Finance Business Partnering',
    desc: 'A part-time finance team that helps you make better decisions, not just file forms.',
    items: [
      'Virtual CFO / finance manager',
      'Budgets, forecasts & cash-flow planning',
      'Monthly MIS & KPI dashboards',
      'Costing, pricing & profitability analysis',
      'Bank loan & investor packs',
    ],
  },
  {
    icon: 'globe',
    title: 'Freelancers, Exporters & Overseas Pakistanis',
    desc: 'Tax set up the right way for income earned from abroad or by Pakistanis living abroad.',
    items: [
      'Tax filing for freelancers & IT exporters',
      'PSEB registration support',
      'Foreign remittance & export income records',
      'Returns & filer status for overseas Pakistanis',
    ],
  },
];

const dates = [
  { d: '31 Dec 2026', t: 'Company tax returns', x: 'Tax Year 2026 income tax returns for companies with a 30 June year-end.' },
  { d: '15th monthly', t: 'Sales tax & withholding', x: 'Monthly sales tax payments and withholding statements for the previous month.' },
  { d: '25 Dec · 25 Mar · 15 Jun', t: 'Advance tax', x: 'Quarterly advance income tax instalments for businesses and individuals who must pay them.' },
  { d: 'Within 30 days of AGM', t: 'SECP annual return', x: 'Form A annual return, with Ultimate Beneficial Ownership details (Form 19).' },
  { d: '30 Sep 2027', t: 'Individual & AOP returns', x: 'Normal due date for Tax Year 2027 returns of individuals and AOPs (FBR may extend it).' },
];

const who = [
  ['Startups & SMEs', 'From company registration to your first audit-ready accounts.'],
  ['Freelancers & IT exporters', 'Get your export income, filer status and records in order.'],
  ['Overseas Pakistanis', 'Stay a filer and manage property and investment income in Pakistan remotely.'],
  ['Foreign companies', 'Set up in Pakistan with SECP, FBR and bank requirements handled.'],
];

export default function PakistanPage() {
  return (
    <div className="fbp">
      <header>
        <div className="wrap nav">
          <Link href="/pk" className="logo" aria-label="YourFBP Pakistan">
            <div className="logo-mark">FBP</div>
            <div className="logo-txt"><b>YourFBP</b><small>Pakistan</small></div>
          </Link>
          <nav className="menu">
            <a href="#pk-services">Services</a>
            <a href="#pk-dates">Deadlines</a>
            <a href="#pk-who">Who We Help</a>
            <a href="#pk-contact">Contact</a>
            <Link href="/">UK &amp; International</Link>
          </nav>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a Free Consultation</a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-mark">PK</div>
        <div className="wrap hero-grid">
          <div>
            <span className="tag">YourFBP Pakistan</span>
            <h1>FBR. SECP. IPO.<br /><span>One partner.</span></h1>
            <p className="lead">
              Tax filings, company registration, trademarks and bookkeeping for businesses, freelancers and overseas Pakistanis, all handled by one team.
            </p>
            <div className="ctas">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a Free Consultation</a>
              <a href="#pk-services" className="btn btn-ghost">Explore Pakistan Services</a>
            </div>
            <div className="ticks">
              <span>✓ FBR IRIS filings</span>
              <span>✓ SECP corporate compliance</span>
              <span>✓ IPO-Pakistan trademarks</span>
              <span>✓ Monthly bookkeeping</span>
            </div>
          </div>
          <div className="glass">
            <h3>Getting started</h3>
            <p>Three simple steps to get your compliance in order.</p>
            <div className="track"><i>1</i><i>2</i><i>3</i></div>
            <div className="steps-mini">
              <div><b>Free consultation</b><span>Tell us about your business and what FBR or SECP needs from you.</span></div>
              <div><b>Clear quote</b><span>A fixed fee in rupees, agreed upfront, with no surprises.</span></div>
              <div><b>We file &amp; follow up</b><span>We prepare, file and track everything, and keep you updated.</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec" id="pk-services">
        <div className="wrap">
          <div className="sec-head">
            <span className="pill">Pakistan Services</span>
            <h2>Everything Your Business Needs in Pakistan</h2>
            <p>Tax, corporate and IP compliance, plus the finance support to help you grow.</p>
          </div>
          <div className="svc-grid pk-grid">
            {services.map((s) => (
              <div className="svc" key={s.title}>
                <div className="ic">{ic(ICONS[s.icon])}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <a href="#pk-contact">Enquire →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="why">
        <div className="wrap why-grid">
          <div><div className="ic">{ic(ICONS.shield)}</div><h3>On Time, Every Time</h3><p>We track every FBR and SECP deadline for you.</p></div>
          <div><div className="ic">{ic(ICONS.receipt)}</div><h3>Fixed Fees in PKR</h3><p>Clear pricing agreed before we start.</p></div>
          <div><div className="ic">{ic(ICONS.globe)}</div><h3>Local &amp; International</h3><p>Pakistan compliance, with UK and global experience.</p></div>
          <div><div className="ic">{ic(ICONS.chart)}</div><h3>More Than Filing</h3><p>Finance partnering that improves your profits.</p></div>
        </div>
      </section>

      {/* DATES */}
      <section className="dates-wrap" id="pk-dates">
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: 40 }}>
            <span className="pill">Key Information</span>
            <h2>Pakistan Compliance Calendar</h2>
            <p>The FBR and SECP deadlines our clients plan around. Pakistan&apos;s tax year runs from 1 July to 30 June.</p>
          </div>
          <ol className="dates">
            {dates.map((x) => (
              <li key={x.t}><time>{x.d}</time><b>{x.t}</b><span>{x.x}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHO */}
      <section className="sec" id="pk-who">
        <div className="wrap">
          <div className="sec-head">
            <span className="pill">Who We Help</span>
            <h2>Built for Pakistan&apos;s Growing Businesses</h2>
          </div>
          <div className="sectors pk-who">
            {who.map(([t, d]) => (
              <div className="sector" key={t}>
                <div className="ic">{ic(ICONS.chart)}</div>
                <div><h3>{t}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="wrap">
          <h2>Ready to Get Compliant and Grow?</h2>
          <p>Book a free 30-minute consultation. We&apos;ll review your FBR, SECP and bookkeeping position and tell you exactly what&apos;s needed.</p>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a Free Consultation</a>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec" id="pk-contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="pill">Contact</span>
            <h2>Talk to Our Pakistan Team</h2>
            <p>Send us a message and we&apos;ll reply within one working day.</p>
          </div>
          <div className="contact-grid">
            <div className="cinfo">
              <a href="mailto:info@yourfbp.com"><div className="ic">{ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}</div><div><small>Email us</small><b>info@yourfbp.com</b></div></a>
              <a href="tel:+923098402154"><div className="ic">{ic('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>')}</div><div><small>Call us</small><b>+92 309 8402154</b></div></a>
              <div><div className="ic">{ic(ICONS.globe)}</div><div><small>Serving clients across</small><b>Pakistan &amp; overseas Pakistanis</b></div></div>
            </div>
            <PkEnquiryForm />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="fbot" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
            <span>© {new Date().getFullYear()} YourFBP – Your Finance Business Partner. All rights reserved.</span>
            <span><Link href="/">UK &amp; International site</Link> · <Link href="/insights">Insights</Link> · <a href="mailto:info@yourfbp.com">info@yourfbp.com</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
