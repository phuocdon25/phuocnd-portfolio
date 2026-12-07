---
title: "React + Vite: Thiết lập TypeScript, ESLint và Prettier"
excerpt: "Khởi tạo ứng dụng React và phân chia rõ lint, format, typecheck, build trong quy trình phát triển."
date: "2024-07-28"
updated: "2026-12-07"
category: "Developer Tooling"
---

Một project React mới không chỉ cần mở được trang localhost. Nó còn cần cách kiểm tra code nhất quán để người khác clone về vẫn biết chạy gì, lỗi thuộc đâu và file nào cần commit.

Bài này khởi tạo ứng dụng client bằng template react-ts của Vite, giữ ESLint từ template rồi thêm Prettier và typecheck rõ ràng. Đây là hướng dẫn cho project mới, không phải yêu cầu chuyển ứng dụng Next.js hiện tại sang Vite.

## 1. Kiểm tra runtime rồi tạo ứng dụng

Dùng `node --version` và `npm --version` trước khi cài. [Vite Getting Started](https://vite.dev/guide/) ghi yêu cầu Node và cảnh báo template có thể cần phiên bản cao hơn; nếu package manager báo engines không phù hợp, giải quyết runtime trước thay vì ép cài bỏ qua.

```bash
npm create vite@latest portfolio-demo -- --template react-ts
cd portfolio-demo
npm install
npm install --save-dev --save-exact prettier
npm run dev -- --port 5178 --strictPort
```

Port 5178 là ví dụ: chọn một cổng đang trống. strictPort khiến lệnh báo rõ nếu cổng đã bị dùng. Đừng dừng một server dự án khác để giành cổng. Mở URL được Vite in ra và thử sửa App.tsx để xác nhận cập nhật giao diện.

Vì dùng latest lúc scaffold, cấu hình có thể khác giữa thời điểm đọc bài. Sau khi tạo, đọc package.json và eslint.config.* thật, giữ lockfile để các lần cài tiếp theo có dependency nhất quán.

## 2. Phân công việc cho từng công cụ

ESLint áp rule và phát hiện nhóm lỗi có thể kiểm tra tĩnh. TypeScript kiểm tra kiểu. Prettier định dạng code. Build tạo output để triển khai. Không nên coi một lệnh thành công là tất cả công cụ đã hoàn thành trách nhiệm.

Template React TypeScript hiện có ESLint; hãy chạy npm run lint trước khi sửa cấu hình. Tránh chép một .eslintrc cũ từ bài khác đè lên flat config của template. Khi có rule formatting xung đột, đối chiếu hướng dẫn tích hợp với formatter đang dùng.

## 3. Thêm format và typecheck vào scripts hiện có

Ghép các key bên dưới vào scripts của package.json, giữ lại dev, build, lint và preview. Đây là phần bổ sung, không phải toàn bộ package.json:

```json
{
  "format": "prettier --write src",
  "format:check": "prettier --check src",
  "typecheck": "tsc -b --pretty false"
}
```

Tạo `.prettierrc.json` chứa `{"singleQuote":true,"semi":true}`. Nếu định format ngoài src, tạo `.prettierignore` phù hợp để bỏ dist, coverage và file sinh tự động. [Prettier Install](https://prettier.io/docs/install) hướng dẫn cài local và kiểm tra format theo project.

`format` có sửa file; `format:check` chỉ kiểm tra. CI nên kiểm tra rồi fail nếu lệch, để tác giả nhìn thấy và commit thay đổi định dạng có chủ đích.

## 4. Tự tạo một lỗi để hiểu các gate

Viết `const age: number = 'twenty';` vào một vị trí thực sự được TypeScript kiểm tra rồi chạy typecheck: phải thấy lỗi kiểu. Sửa lại, format code và chạy các gate. Test thử này giúp xác nhận lệnh đang đọc đúng project, không chỉ tồn tại trong scripts.

```bash
npm run format
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run preview -- --port 4178 --strictPort
```

## 5. Mở cả bản build trong browser

Vào URL preview, tải lại một lần và kiểm tra Console/Network. Thử mobile, link chính và asset. Dev server chạy được chưa chứng minh đường dẫn asset đúng ở bản deploy.

Biến đưa ra frontend có thể được người dùng đọc trong bundle; không đặt secret database hay private API key vào biến VITE_*. Nếu cần quyền bí mật, để việc gọi dịch vụ đó ở backend.

## 6. Những gì nên có trước commit đầu

Commit source, cấu hình và lockfile; bỏ node_modules và dist. Ghi runtime và lệnh chạy trong README. Sau đó thử npm ci ở một checkout sạch. Nếu đồng đội phải làm các bước bí mật ngoài README mới chạy được, setup vẫn chưa tái lập được.

## Tài liệu tham khảo

- [Vite — Getting Started](https://vite.dev/guide/)
- [Prettier — Install](https://prettier.io/docs/install)
