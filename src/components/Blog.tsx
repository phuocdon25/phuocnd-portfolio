import Link from "next/link";
import type { Dictionary } from "@/data/content.vi";
import type { Locale } from "@/i18n/config";
import type { BlogPost } from "@/lib/blog";
import { formatDate, getPostDate } from "@/lib/blog";
import Section from "./Section";
import Arrow from "./Arrow";

export default function Blog({ dict, locale, posts }: { dict: Dictionary; locale: Locale; posts: BlogPost[] }) {
  return (
    <Section id="blog" title={dict.blog.title} eyebrow="BLOG">
      <div className="notebook-introduction"><p>{dict.blog.subtitle}</p><span>{String(posts.length).padStart(2, "0")} {locale === "vi" ? "bài viết" : "posts"}</span></div>
      {posts.length === 0 ? <p className="empty-note">{dict.blog.emptyText}</p> : <div className="notebook-list">
        {posts.map((post, i) => (
          <Link key={post.slug} href={`/${locale}/blog/${post.slug}`} className="notebook-entry">
            <span className="entry-index">{String(i + 1).padStart(2, "0")}</span>
            <div className="entry-body"><div className="note-meta"><span>{post.category}</span><time dateTime={getPostDate(post)}>{post.updated && `${dict.blog.updatedLabel} `}{formatDate(getPostDate(post), locale)}</time></div><h2>{post.title}</h2><p>{post.excerpt}</p></div>
            <span className="entry-action"><Arrow className="h-6 w-6" /><span>{dict.editorial.readPost}</span></span>
          </Link>
        ))}
      </div>}
    </Section>
  );
}
