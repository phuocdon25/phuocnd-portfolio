import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/data/content.vi";
import type { Locale } from "@/i18n/config";
import type { BlogPost } from "@/lib/blog";
import { formatDate, getPostDate } from "@/lib/blog";
import Arrow from "./Arrow";

export default function Hero({ dict, locale, posts }: { dict: Dictionary; locale: Locale; posts: BlogPost[] }) {
  const e = dict.editorial;
  const recent = posts.slice(0, 3);
  return (
    <div className="journal-shell">
      <section className="journal-hero" aria-labelledby="home-heading">
        <div className="hero-copy">
          <p className="eyebrow"><span className="ink-dot" />{e.journal}<span className="eyebrow-rule" /></p>
          <p className="handwritten hero-greeting">{dict.hero.greetingLine1}</p>
          <h1 id="home-heading" className="journal-headline">{e.headline} <span className="underlined-ink">{e.highlight}</span></h1>
          <p className="hero-introduction">{e.introduction}</p>
          <div className="hero-actions">
            <Link className="ink-button" href={`/${locale}/about`}>{e.read}<Arrow className="h-4 w-4" /></Link>
            <Link className="text-link" href={`/${locale}/contact`}>{e.meet}<Arrow className="h-4 w-4" /></Link>
          </div>
        </div>
        <figure className="journal-postcard">
          <span aria-hidden className="paper-tape" />
          <div className="postcard-meta"><span>PERSONAL SPACE</span><span>No. 01</span></div>
          <div className="postcard-art">
            <Image src={dict.hero.banners[0]} alt={locale === "vi" ? "Ngôi nhà nhỏ và khu vườn, minh hoạ nét vẽ tay" : "A hand-drawn little house and garden"} fill sizes="(max-width: 767px) 90vw, 40vw" priority className="object-contain p-6" />
          </div>
          <figcaption>{e.illustration}<svg aria-hidden="true" viewBox="0 0 70 25" className="h-6 w-16" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M2 15c15-18 32 17 58-7m-5-3 8 1-1 8" /></svg></figcaption>
          <span aria-hidden className="postcard-stamp">CODE<br />& LIFE</span>
        </figure>
      </section>

      <section className="chapter-index" aria-labelledby="chapter-heading">
        <div className="index-label"><span className="eyebrow">PORTFOLIO</span><h2 id="chapter-heading" className="handwritten">{e.contents}</h2></div>
        <div className="chapter-links">
          {e.chapters.map((chapter, i) => (
            <Link key={chapter.href} href={`/${locale}${chapter.href}`} className="chapter-link">
              <span className="chapter-number">0{i + 1}</span>
              <div><h3>{chapter.title}</h3><p>{chapter.text}</p></div>
              <Arrow className="chapter-arrow h-5 w-5" />
            </Link>
          ))}
        </div>
      </section>

      <section className="home-notes" aria-labelledby="latest-heading">
        <div className="journal-section-heading"><div><p className="eyebrow">BLOG</p><h2 id="latest-heading">{e.latest}</h2></div><Link className="text-link" href={`/${locale}/blog`}>{e.allPosts}<Arrow className="h-4 w-4" /></Link></div>
        {recent.length ? (
          <div className="recent-notes-grid">
            {recent.map((post, i) => (
              <Link key={post.slug} href={`/${locale}/blog/${post.slug}`} className={`note-preview ${i === 0 ? "note-preview-featured" : ""}`}>
                <div className="note-meta"><span>{post.category}</span><time dateTime={getPostDate(post)}>{post.updated && `${dict.blog.updatedLabel} `}{formatDate(getPostDate(post), locale)}</time></div>
                <span aria-hidden className="note-page-number">0{i + 1}</span>
                <h3>{post.title}</h3><p>{post.excerpt}</p>
                <span className="note-read">{e.readPost}<Arrow className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        ) : <p className="empty-note">{dict.blog.emptyText}</p>}
      </section>
    </div>
  );
}
