---
title: "Next.js App Router: Locale Routing và Dictionary"
excerpt: "Tổ chức route vi/en, nạp dictionary và giữ đúng ngôn ngữ khi điều hướng trong Next.js App Router."
date: "2024-07-18"
updated: "2026-12-07"
category: "Next.js"
---

Dịch menu sang tiếng Anh là bước đầu. Một website hai ngôn ngữ còn cần URL đúng, html lang đúng, ngày tháng đúng và nút đổi ngôn ngữ không làm người đọc mất bài đang xem.

Bài này dùng Next.js App Router 16 với hai locale vi/en, dictionary nhỏ và cùng slug giữa hai bản dịch. Cấu trúc đủ đơn giản cho portfolio; không cần thêm thư viện i18n chỉ để thay vài nhãn.

## 1. Đưa locale vào cấu trúc route

Đặt page và layout của nội dung vào `src/app/[locale]/`. Trang blog chi tiết nằm ở `[locale]/blog/[slug]/page.tsx`. Khi mở `/vi/blog/...`, locale là vi, còn slug xác định bài viết.

Theo [Next.js Internationalization](https://nextjs.org/docs/app/guides/internationalization), locale segment có thể truyền xuống các trang con. Trong Next 16, params là Promise ở các entry point này nên phải await trước khi đọc.

## 2. Giới hạn locale thay vì ép kiểu tùy ý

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

Kiểm tra isLocale giúp thu hẹp kiểu và xử lý `/fr` rõ ràng bằng 404 trong ví dụ. Viết `locale as Locale` đơn thuần không kiểm tra giá trị URL lúc runtime.

Root layout tương ứng cũng cần await params, kiểm tra locale rồi trả `<html lang={locale}>`. Nếu dùng layout gốc theo locale, nhớ các thành phần chung như navigation và footer phải nhận đúng dictionary. Ví dụ page ở trên giả định layout hợp lệ đã tồn tại.

## 3. Chuyển ngôn ngữ mà giữ bài đang đọc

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

Hàm chỉ nhận pathname và thay đúng segment đầu. Nếu cần giữ query string hoặc hash, ghép lại search/hash sau khi tính pathname; đừng đưa toàn bộ URL vào một hàm chỉ xử lý path. Hai locale dùng chung slug trong ví dụ, nhưng nội dung phải thực sự có bản dịch ở đích.

Nếu CMS có slug khác theo ngôn ngữ, cần bảng ánh xạ article ID → localized slug. Không thể chỉ thay /vi bằng /en rồi giả định mọi route tương ứng tồn tại.

## 4. Redirect trang gốc mà không tạo vòng lặp

Có thể dùng proxy để chọn locale khi người đọc vào `/`. Trước khi redirect, kiểm tra path đã có locale hợp lệ chưa. Bỏ qua route nội bộ như `_next`, API và static assets theo cấu trúc project. Một matcher quá rộng có thể làm request ảnh hoặc favicon bị đưa sang trang HTML.

Đừng tự reload liên tục để “đồng bộ ngôn ngữ”. Locale trong URL đã là một nguồn rõ ràng cho trang hiện tại; chỉ điều hướng khi người dùng đổi hoặc cần xử lý URL thiếu locale.

## 5. Ngày tháng và metadata cũng là bản dịch

Dùng Intl.DateTimeFormat với locale và timezone đã chọn. Với ngày xuất bản chỉ có YYYY-MM-DD, một timezone nhất quán giúp tránh lệch sang ngày trước ở máy người đọc. Dịch title/description và kiểm tra html lang, không chỉ nội dung body.

## 6. Kiểm tra cả điều hướng và direct link

Mở trực tiếp một bài VI, đổi sang EN, reload và dùng Back. Mỗi bước phải giữ đúng bài tương ứng, nhãn menu và locale. Thử locale không hỗ trợ, bài thiếu bản dịch và URL có query. Kiểm tra favicon/ảnh vẫn trả asset thật, không phải redirect HTML. Đây là cách phát hiện những lỗi mà chỉ bấm chuyển ngôn ngữ ở trang chủ không thấy được.

## Tài liệu tham khảo

- [Next.js — Internationalization](https://nextjs.org/docs/app/guides/internationalization)
- [Next.js — Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)
