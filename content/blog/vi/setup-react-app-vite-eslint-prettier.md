---
title: "React + Vite: Thiết lập TypeScript, ESLint và Prettier"
excerpt: "Khởi tạo ứng dụng React và phân chia rõ lint, format, typecheck, build trong quy trình phát triển."
date: "2024-07-28"
updated: "2026-12-07"
category: "Developer Tooling"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Một setup dễ duy trì cần có các lệnh kiểm tra rõ ràng. Với ứng dụng React phía client, template TypeScript của Vite là một điểm khởi đầu phù hợp; hãy đối chiếu yêu cầu Node.js trong [Vite Getting Started](https://vite.dev/guide/) trước khi cài đặt.

## Khởi tạo project

```bash
npm create vite@latest portfolio-demo -- --template react-ts
cd portfolio-demo
npm install
npm run dev
```

Template và dependency có thể thay đổi theo phiên bản. Nên đọc `package.json` vừa tạo thay vì giả định mọi dự án Vite có cùng scripts hoặc cấu hình ESLint.

## Tách format khỏi lint

ESLint tìm các vấn đề theo rule của dự án; Prettier giữ định dạng mã nhất quán. Với Prettier, cài dependency cố định và khai báo cấu hình cùng thư mục cần bỏ qua theo [hướng dẫn cài đặt](https://prettier.io/docs/install).

```bash
npm install --save-dev --save-exact prettier
```

Các scripts gợi ý dưới đây cần được thêm vào `package.json`; chúng không phải cam kết rằng template đã tạo sẵn:

```json
{
  "format": "prettier --write src",
  "format:check": "prettier --check src",
  "typecheck": "tsc -b --pretty false"
}
```

## Trước khi đưa code lên review

Chạy lint, kiểm tra format, typecheck và build theo scripts thực tế. Sau đó mở ứng dụng để kiểm tra luồng chính, console và responsive layout. Một build thành công chưa chứng minh tương tác trên trình duyệt đã đúng.

## Tài liệu tham khảo

- [Vite — Getting Started](https://vite.dev/guide/)
- [Prettier — Install](https://prettier.io/docs/install)
