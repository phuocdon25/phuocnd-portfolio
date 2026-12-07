import { getAllPosts } from "@/lib/blog";
import Hero from "@/components/Hero";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return <Hero dict={dict} locale={locale as Locale} posts={getAllPosts(locale as Locale)} />;
}
