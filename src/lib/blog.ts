import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/config";

// content/blog/{locale}/*.md
function postsDir(locale: Locale) {
  return path.join(process.cwd(), "content", "blog", locale);
}

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updated?: string;
  category?: string;
  cover?: string;
  content: string;
};

function readPost(locale: Locale, fileName: string): BlogPost {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(postsDir(locale), fileName), "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title ?? slug,
    excerpt: data.excerpt ?? "",
    date: data.date ? String(data.date) : "",
    updated: data.updated ? String(data.updated) : undefined,
    category: data.category,
    cover: data.cover,
    content,
  };
}

export function getAllPosts(locale: Locale): BlogPost[] {
  const dir = postsDir(locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => readPost(locale, f))
    .sort(comparePostsByDate);
}

export function getPostDate(post: Pick<BlogPost, "date" | "updated">): string {
  return post.updated || post.date;
}

export function comparePostsByDate(a: BlogPost, b: BlogPost): number {
  return getPostDate(b).localeCompare(getPostDate(a))
    || b.date.localeCompare(a.date)
    || a.slug.localeCompare(b.slug);
}

export function getPostBySlug(
  locale: Locale,
  slug: string,
): BlogPost | undefined {
  const file = ["md", "mdx"]
    .map((ext) => `${slug}.${ext}`)
    .find((f) => fs.existsSync(path.join(postsDir(locale), f)));
  return file ? readPost(locale, file) : undefined;
}

export function formatDate(date: string, locale: Locale): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString(locale === "en" ? "en-US" : "vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
