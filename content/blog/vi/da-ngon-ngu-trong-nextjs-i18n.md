---
title: "Next.js App Router: Locale Routing và Dictionary"
excerpt: "Tổ chức route vi/en, nạp dictionary và giữ đúng ngôn ngữ khi điều hướng trong Next.js App Router."
date: "2024-07-18"
updated: "2026-12-07"
category: "Next.js"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Internationalization gồm nhiều phần hơn việc dịch chữ: URL, định dạng ngày và ngôn ngữ tài liệu cần nhất quán. Với portfolio nhỏ có hai ngôn ngữ, có thể bắt đầu bằng locale segment và dictionary riêng. [Next.js Internationalization](https://nextjs.org/docs/app/guides/internationalization) mô tả cấu trúc này.

## Đặt locale trong route

```text
app/
  [locale]/
    layout.tsx
    page.tsx
    blog/
      [slug]/page.tsx
```

Các trang con nhận locale qua `params`. Với API App Router hiện hành, cần chờ giá trị này trước khi dùng:

```tsx
const { locale, slug } = await params;
```

Tham khảo [Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes) khi khai báo kiểu và xử lý route.

## Chỉ chấp nhận locale được hỗ trợ

Ứng dụng nên có một danh sách rõ ràng như `vi` và `en`; locale khác cần có fallback hoặc trả về trang không tìm thấy theo thiết kế sản phẩm. Dictionary nên có cùng cấu trúc key để tránh thiếu nhãn khi chuyển ngôn ngữ.

## Chuyển ngôn ngữ cần giữ ngữ cảnh

Từ `/vi/blog/react-19-tong-quan`, liên kết tiếng Anh nên trỏ đến bài tương ứng trong `/en/blog/…`. Nếu một bài chưa có bản dịch, hãy quyết định cách thông báo thay vì lặng lẽ đưa người đọc sang một nội dung khác.

Checklist kiểm tra gồm: `html lang`, metadata, nhãn menu, ngày tháng và đường dẫn quay lại. Việc chọn thư viện i18n có thể để sau khi nhu cầu vượt quá khả năng của dictionary đơn giản.

## Tài liệu tham khảo

- [Next.js — Internationalization](https://nextjs.org/docs/app/guides/internationalization)
- [Next.js — Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)
