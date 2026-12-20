import type { Metadata } from 'next';
import Link from 'next/link';
import { insights } from '../../components/Home/insights';
import '../home.css';

export const metadata: Metadata = {
  title: 'Insights | YourFBP – Tax, Accounting & Business Finance Guides',
  description:
    'Plain-English guides from YourFBP on saving tax, reliefs and allowances, personal tax, pensions, landlord tax, Making Tax Digital and the latest Budget.',
  alternates: { canonical: '/insights' },
};

const CALENDLY_URL = 'https://calendly.com/yourfbp-info/30min';

export default function InsightsIndex() {
  return (
    <div className="fbp">
      <header>
        <div className="wrap nav">
          <Link href="/" className="logo" aria-label="YourFBP home">
            <div className="logo-mark">FBP</div>
            <div className="logo-txt"><b>YourFBP</b><small>Finance Business Partner</small></div>
          </Link>
          <nav className="menu">
            <Link href="/#services">Services</Link>
            <Link href="/#sectors">Sectors</Link>
            <Link href="/#about">About</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/pk">Pakistan</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a Free Consultation</a>
        </div>
      </header>

      <section className="art-hero">
        <div className="wrap">
          <Link href="/" className="back">← Home</Link>
          <h1 style={{ marginTop: 22 }}>Insights &amp; Tax Guides</h1>
          <p className="lead">
            Plain-English guides on saving tax, reliefs and allowances, personal and business tax, and the latest changes from HMRC and the Budget.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 60 }}>
        <div className="wrap">
          <div className="insights">
            {insights.map((o) => (
              <Link key={o.slug} className="post" href={`/insights/${o.slug}`}>
                <div className="post-top"><span className="tag2">{o.tag}</span><time>{o.date}</time></div>
                <h3>{o.title}</h3>
                <p>{o.summary}</p>
                <span className="more">Read more →</span>
              </Link>
            ))}
          </div>

          <div className="art-cta" style={{ marginTop: 60 }}>
            <div>
              <h3>Want advice for your situation?</h3>
              <p>Book a free 30-minute consultation with our team.</p>
            </div>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a Free Consultation</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="fbot" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
            <span>© {new Date().getFullYear()} YourFBP – Your Finance Business Partner. All rights reserved.</span>
            <span><a href="mailto:info@yourfbp.com">info@yourfbp.com</a> · <a href="tel:+923098402154">+92 309 8402154</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
