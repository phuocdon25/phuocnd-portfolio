import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { getAllPosts, getPostBySlug, formatDate, getPostDate } from "@/lib/blog";
import { getDictionary } from "@/i18n/dictionaries";
import { locales, type Locale } from "@/i18n/config";

// Pre-render sẵn tất cả bài viết của mọi locale lúc build (static)
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllPosts(locale as Locale).map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale as Locale, slug);
  if (!post) return { title: "404" };
  return {
    title: `${post.title} - ${getDictionary(locale as Locale).profile.name}`,
    description: post.excerpt,
    openGraph: { type: "article", publishedTime: post.date, modifiedTime: getPostDate(post) },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale as Locale, slug);
  if (!post) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <Link
        href={`/${locale}/blog`}
        className="mb-8 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-primary"
      >
        ← {dict.blog.backLabel}
      </Link>

      {post.category && (
        <span className="mb-3 inline-block rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
          {post.category}
        </span>
      )}

      <h1 className="text-3xl font-bold leading-tight md:text-4xl">
        <span className="text-gradient">{post.title}</span>
      </h1>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
        <span>{dict.blog.publishedLabel} <time dateTime={post.date}>{formatDate(post.date, locale as Locale)}</time></span>
        {post.updated && <span>{dict.blog.updatedLabel} <time dateTime={post.updated}>{formatDate(post.updated, locale as Locale)}</time></span>}
      </div>

      {post.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.cover}
          alt={post.title}
          className="mt-6 w-full rounded-2xl border border-border bg-card object-cover"
        />
      )}

      <hr className="my-8 border-border" />

      <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-bold prose-a:text-primary prose-code:text-primary prose-img:rounded-2xl prose-img:border prose-img:border-border">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {post.content}
        </ReactMarkdown>
      </div>
    </article>
  );
}
