---
title: "Next.js App Router: Locale Routing and Dictionaries"
excerpt: "Organize locale routes, load dictionaries, and preserve language during navigation in the App Router."
date: "2024-07-18"
updated: "2026-12-07"
category: "Next.js"
---

> A technical overview compiled from the references linked in this article.

Internationalization includes URLs, date formatting, and document language as well as translated text. A small bilingual portfolio can start with locale segments and dictionaries. The [Next.js guide](https://nextjs.org/docs/app/guides/internationalization) describes this approach.

## Put the locale in the route

```text
app/
  [locale]/
    layout.tsx
    page.tsx
    blog/
      [slug]/page.tsx
```

Pages receive dynamic values through `params`. With the current App Router API, await those values before reading them:

```tsx
const { locale, slug } = await params;
```

See [Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes) for the corresponding conventions.

## Define supported locales explicitly

Keep a clear allowlist such as `vi` and `en`. Decide whether unsupported locales use a fallback or a not-found page. Matching dictionary keys help avoid missing labels.

## Preserve context during a locale switch

A reader on a Vietnamese article should reach its English counterpart, when available. Check document language, metadata, menu labels, dates, and return links. If a translation is missing, make that outcome explicit rather than silently showing an unrelated article.

## References

- [Next.js — Internationalization](https://nextjs.org/docs/app/guides/internationalization)
- [Next.js — Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)
