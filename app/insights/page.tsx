import Link from "next/link";
import { articles } from "@/lib/content";
export const metadata = { title: "News, scholarships & study guides | Northstar", description: "Practical, research-led guidance on European scholarships, study destinations, university applications and student finances." };
export default function InsightsPage() {
  return <main className="insights-page">
    <header className="site-header"><Link href="/" className="brand"><span className="brand-mark"><span/></span><span className="brand-copy"><strong>NORTHSTAR</strong><small>EUROPEAN STUDY ADVISORY</small></span></Link><nav className="desktop-nav"><Link href="/">Home</Link><Link href="/#services">Services</Link><Link href="/#faq">FAQs</Link></nav><Link className="header-cta" href="/#services">Explore our support ↗</Link></header>
    <section className="insights-hero"><div className="eyebrow"><span/>THE KNOWLEDGE JOURNAL</div><h1>Study smarter.<br/><em>Choose with clarity.</em></h1><p>Scholarship research, country guides, application advice and practical financial planning for students exploring higher education in Europe.</p></section>
    <div className="insights-toolbar"><span>{articles.length} practical guides</span><span>Research-led information · Check official sources before acting</span></div>
    <section className="insights-list">{articles.map((article) => <article className="insights-list-card" key={article.slug}><div><span className="tag">{article.category.toUpperCase()}</span><h2>{article.title}</h2><p>{article.excerpt}</p></div><Link href={`/insights/${article.slug}`}>Read the guide ↗</Link></article>)}</section>
    <footer className="journal-footer"><span>Northstar · European Study Advisory</span><Link href="/">Back to homepage ↗</Link></footer>
  </main>;
}
