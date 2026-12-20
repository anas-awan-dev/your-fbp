import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { insights, getInsight } from '../../../components/Home/insights';
import '../../home.css';

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return {};
  return {
    title: `${post.title} | YourFBP Insights`,
    description: post.summary,
    alternates: { canonical: `/insights/${post.slug}` },
  };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();
  const others = insights.filter((i) => i.slug !== post.slug).slice(0, 4);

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
          <a href="https://calendly.com/yourfbp-info/30min" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a Free Consultation</a>
        </div>
      </header>

      <section className="art-hero">
        <div className="wrap">
          <Link href="/insights" className="back">← All insights</Link>
          <div className="meta"><span className="tag2">{post.tag}</span><time>{post.date}</time></div>
          <h1>{post.title}</h1>
          <p className="lead">{post.summary}</p>
        </div>
      </section>

      <article className="article">
        <div dangerouslySetInnerHTML={{ __html: post.body }} />
        <div className="note">
          This article is general information, not personal advice. Tax rules change and depend on your circumstances, so please speak to us before acting.
        </div>
        <div className="art-cta">
          <div>
            <h3>Want to know how this affects you?</h3>
            <p>Book a free 30-minute consultation with our team.</p>
          </div>
          <a href="https://calendly.com/yourfbp-info/30min" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a Free Consultation</a>
        </div>
      </article>

      <section className="art-more">
        <h2>More insights</h2>
        <div className="insights">
          {others.map((o) => (
            <Link key={o.slug} className="post" href={`/insights/${o.slug}`}>
              <div className="post-top"><span className="tag2">{o.tag}</span><time>{o.date}</time></div>
              <h3>{o.title}</h3>
              <span className="more">Read more →</span>
            </Link>
          ))}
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
