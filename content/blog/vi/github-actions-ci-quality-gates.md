---
title: "GitHub Actions: Quality Gates trước khi Deploy"
excerpt: "Tổ chức pipeline lint, typecheck, test và build; tách kiểm tra pull request khỏi quyền triển khai."
date: "2026-12-07"
category: "DevOps · CI/CD"
updated: "2026-12-07"
---

Một pull request trông hợp lý vẫn có thể làm build thất bại vì thiếu file, type không khớp hoặc dependency chỉ tồn tại trên máy người viết. CI chạy lại các kiểm tra trên môi trường mới để phát hiện những lệch đó trước khi merge.

Bài này dùng chính cấu trúc portfolio Next.js với npm, package-lock.json, TypeScript và các test script Node. Workflow là cấu hình mẫu để thêm vào repository; bài viết không tự bật GitHub Actions hoặc deployment cho người đọc.

## 1. Xác định mỗi gate chứng minh điều gì

Lint tìm vấn đề theo rule. Typecheck kiểm tra các quan hệ kiểu mà TypeScript nhìn thấy. Test so sánh hành vi với kỳ vọng cụ thể. Build kiểm tra khả năng tạo bản phát hành. Bốn bước bổ sung cho nhau: test xanh không chứng minh build tải font thành công, còn build xanh không chứng minh kết quả tìm kiếm đúng.

Trước khi tạo workflow, chạy các lệnh bên dưới ở máy local. Đối với repository khác, đổi đường dẫn test và script theo package.json thật; không giả định project nào cũng có npm test.

## 2. Viết một job dễ đọc log

Lưu file mẫu thành `.github/workflows/quality.yml`. Các major version action bên dưới được đối chiếu với [GitHub Node.js workflow guide](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs) tại thời điểm cập nhật bài.

```yaml
name: Node quality checks
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  quality:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: '24'
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: node tests/blog.test.mjs
      - run: node tests/blog-examples.test.mjs
      - run: node tests/hobbies.test.mjs
      - run: npm run build
```

Mỗi run là một step riêng để log chỉ rõ lỗi ở đâu. `npm ci` dùng lockfile và yêu cầu lockfile khớp package.json. Cache npm giúp tái sử dụng dữ liệu tải về; nó không thay thế bước cài dependency hay chứng minh bộ test đã chạy.

Node 24 được chọn vì các test của ví dụ này import TypeScript. Chọn runtime theo yêu cầu project, không chỉ vì máy cá nhân đang cài bản đó. Khi dùng self-hosted runner, kiểm tra yêu cầu runner của action trước khi đổi major version.

## 3. Thử pipeline bằng một lỗi có chủ đích

Trên branch thử nghiệm, tạo một type mismatch nhỏ và xác nhận job dừng tại typecheck. Sửa lại rồi tạo một assertion sai trong test để xác nhận bước test thực sự phát hiện lỗi. Sau khi hoàn tác thay đổi thử, pipeline cần chạy hết tới build.

Cách này kiểm tra gate có tác dụng, thay vì chỉ thấy dấu xanh của một workflow chưa chạy test nào. Không merge các lỗi thử nghiệm vào main.

## 4. Đọc failure theo tầng

Nếu npm ci lỗi, xem lockfile và phiên bản Node trước. Nếu test chỉ lỗi trên CI, kiểm tra timezone, đường dẫn phân biệt hoa thường và dữ liệu test có phụ thuộc máy hay không. Nếu build không tải được font hoặc dịch vụ ngoài, phân biệt lỗi network của môi trường với lỗi source; đừng tắt toàn bộ build để lấy dấu xanh.

Một job thành công chưa tự chặn merge. Cần cấu hình branch protection/ruleset yêu cầu đúng status check nếu đó là chính sách của repository.

## 5. Tách quyền kiểm tra và triển khai

Workflow mẫu chỉ cần đọc source, không cần khóa deploy. Khi có deployment, dùng job hoặc workflow riêng và môi trường được bảo vệ phù hợp. Đừng dùng pull_request_target để chạy code chưa tin cậy chỉ nhằm lấy secret.

Tag major dễ đọc nhưng có thể thay đổi. Với repository cần kiểm soát chặt dependency CI, pin action bằng SHA đã kiểm tra và có quy trình cập nhật. Giữ log đủ debug, tránh in token hoặc toàn bộ environment. Sau deploy vẫn cần smoke test vì cấu hình runtime khác môi trường build.

## Tài liệu tham khảo

- [GitHub — Building and testing Node.js](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs)
- [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use)
