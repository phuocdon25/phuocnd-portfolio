import type { Metadata } from "next";
import Blog from "@/components/Blog";
import { getDictionary } from "@/i18n/dictionaries";
import { getAllPosts } from "@/lib/blog";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return { title: `${dict.blog.title}`, description: dict.blog.subtitle };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const posts = getAllPosts(locale as Locale);
  return <Blog dict={dict} locale={locale as Locale} posts={posts} />;
}
