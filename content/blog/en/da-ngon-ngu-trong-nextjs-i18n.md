---
title: "Next.js App Router: Locale Routing and Dictionaries"
excerpt: "Organize locale routes, load dictionaries, and preserve language during navigation in the App Router."
date: "2024-07-18"
updated: "2026-12-07"
category: "Next.js"
---

A bilingual site needs more than translated navigation. URLs, document language, dates, and article identity must stay consistent when a reader switches languages.

This example targets Next.js 16 App Router, vi/en dictionaries, and shared article slugs. It assumes a valid locale root layout already exists.

## 1. Put the locale in the route tree

Use src/app/[locale] for layouts and pages, with blog/[slug]/page.tsx below it. The locale chooses language; the slug chooses the article. Next 16 entry-point params are promises and must be awaited.

The official [internationalization guide](https://nextjs.org/docs/app/guides/internationalization) describes this route-segment approach.

## 2. Validate actual URL values

```ts
// src/i18n/dictionaries.ts
export const dictionaries = {
  vi: { home: 'Trang chủ', greeting: 'Xin chào' },
  en: { home: 'Home', greeting: 'Hello' },
};
export type Locale = keyof typeof dictionaries;
export function isLocale(value: string): value is Locale {
  return value === 'vi' || value === 'en';
}
```
```tsx
// src/app/[locale]/page.tsx
import { notFound } from 'next/navigation';
import { dictionaries, isLocale } from '@/i18n/dictionaries';

export default async function Home({
  params,
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = dictionaries[locale];
  return <h1>{dict.greeting}, Phước!</h1>;
}
```

The guard narrows the TypeScript type and returns 404 for unsupported values such as fr. A type assertion alone does not perform a runtime check.

The root layout should likewise await and validate params, set html lang, and supply the right dictionary to navigation and footer.

## 3. Preserve article identity during switching

```js
function localizedPath(pathname, targetLocale) {
  if (!['vi', 'en'].includes(targetLocale)) throw new Error('Unsupported locale');
  const segments = pathname.split('/');
  if (!['vi', 'en'].includes(segments[1])) throw new Error('Expected locale prefix');
  segments[1] = targetLocale;
  return segments.join('/');
}
// localizedPath('/vi/blog/react-19-tong-quan', 'en')
// -> '/en/blog/react-19-tong-quan'
```

This helper accepts a pathname only. Reattach search and hash separately when the product needs to preserve them. Both locales must actually contain the destination article.

A CMS with translated slugs needs an article-ID-to-localized-slug mapping. Replacing the prefix cannot discover a differently named translation.

## 4. Avoid redirect loops

A proxy may choose a locale for the root URL, but must recognize paths already carrying one. Exclude framework internals, API routes, and static assets according to the project structure. Redirecting an icon request to HTML can make unrelated browser behavior look broken.

Do not repeatedly reload to synchronize a locale already represented by the URL. Navigate on an intentional switch or when resolving a missing prefix.

## 5. Localize metadata and dates

Use Intl.DateTimeFormat with explicit locale and timezone choices. Date-only publication values benefit from a consistent timezone so another machine does not show the previous day. Translate title and description, and verify document lang as well as visible copy.

## 6. Test direct links, not just the homepage

Open a Vietnamese article directly, switch to English, reload, and go Back. Confirm the same article and correct navigation language at every step. Try an unsupported locale, a missing translation, and query parameters. Check that images and icons still return assets rather than redirected HTML.

## References

- [Next.js — Internationalization](https://nextjs.org/docs/app/guides/internationalization)
- [Next.js — Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)
