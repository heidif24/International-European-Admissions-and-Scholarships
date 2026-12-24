import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/lib/content";
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const article = getArticle(slug);
  return article ? { title: `${article.title} | Northstar`, description: article.excerpt } : {};
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const article = getArticle(slug); if (!article) notFound();
  return <main className="insights-page">
    <header className="site-header"><Link href="/" className="brand"><span className="brand-mark"><span/></span><span className="brand-copy"><strong>NORTHSTAR</strong><small>EUROPEAN STUDY ADVISORY</small></span></Link><nav className="desktop-nav"><Link href="/">Home</Link><Link href="/insights">News &amp; guides</Link></nav><Link className="header-cta" href="/#services">Explore our support ↗</Link></header>
    <article className="article-shell"><Link href="/insights" className="article-back">← All news &amp; guides</Link><div className="article-meta">{article.category} · {article.readTime}</div><h1>{article.title}</h1><p className="article-deck">{article.excerpt}</p><div className="article-body">{article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}</section>)}</div><div className="article-note"><strong>Important:</strong> This guide is general educational information, not an admission, scholarship, legal or immigration decision. Requirements, fees and deadlines change. Verify details with the responsible university, funding provider or government authority before acting. The consultancy does not provide or guarantee admission, scholarships, visas or residence permits.</div><div className="article-sources"><strong>Further official information</strong><ul>{article.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul><p>{article.updatedAt}</p></div></article>
    <footer className="journal-footer"><span>Northstar · European Study Advisory</span><Link href="/insights">Explore more guides ↗</Link></footer>
  </main>;
}
