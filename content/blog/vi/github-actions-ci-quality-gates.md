---
title: "GitHub Actions: Quality Gates trước khi Deploy"
excerpt: "Tổ chức pipeline lint, typecheck, test và build; tách kiểm tra pull request khỏi quyền triển khai."
date: "2026-12-07"
category: "DevOps · CI/CD"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

CI hữu ích khi các kiểm tra quan trọng chạy lại được trên một môi trường sạch. Với Node.js, GitHub hướng dẫn checkout source, thiết lập Node phù hợp và cài dependency trước khi build/test trong [Node.js workflow tutorial](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs).

## Quality Gates cần khớp project

Ví dụ các bước shell sau dành cho project đã khai báo đầy đủ các scripts tương ứng:

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

Không sao chép nguyên danh sách nếu repository chưa có `typecheck` hoặc `test`. Trước tiên xác định command thực tế và định nghĩa kết quả cần kiểm chứng. Một test chỉ kiểm tra mock được gọi không thay thế cho kiểm tra dữ liệu trả về đúng.

## Tách CI và deployment

Pull request từ nguồn chưa tin cậy không nên nhận cùng quyền với job triển khai production. Cấp `GITHUB_TOKEN` các permissions tối thiểu; với action bên thứ ba, xem xét pin commit SHA và quy trình cập nhật. Tham khảo [GitHub Actions Secure Use](https://docs.github.com/en/actions/reference/security/secure-use).

## Bằng chứng trước khi release

Giữ log và artifact đủ để truy vết failure, nhưng tránh đưa secret vào output. Sau quality gates, vẫn cần smoke test môi trường đã triển khai vì cấu hình runtime, database và network có thể khác môi trường CI.

## Tài liệu tham khảo

- [GitHub — Building and testing Node.js](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs)
- [GitHub Actions — Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use)
