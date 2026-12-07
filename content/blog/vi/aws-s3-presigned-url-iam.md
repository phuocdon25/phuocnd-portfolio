---
title: "AWS S3: Upload bằng Presigned URL và IAM Least Privilege"
excerpt: "Hiểu vai trò của backend trong luồng upload trực tiếp lên S3 và phạm vi quyền của URL có chữ ký."
date: "2026-12-07"
category: "Cloud · AWS"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Upload trực tiếp từ browser lên object storage có thể giảm lượng file đi qua application server. Tuy nhiên, backend vẫn cần quyết định ai được upload, vào object key nào và trong khoảng thời gian nào.

## Luồng tham khảo

```text
Browser -> Backend: xin quyền upload
Backend: xác thực, kiểm tra quyền, chọn object key
Backend -> Browser: presigned URL giới hạn thời gian
Browser -> S3: upload theo URL được cấp
Backend: kiểm tra object trước khi gắn vào resource
```

Theo [Amazon S3 Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html), URL có thể dùng nhiều lần trước khi hết hạn; upload cùng key có thể thay thế object hiện có. Vì vậy không nên mô tả nó là URL dùng một lần mặc định. Dùng key riêng cho upload mới và không ghi URL ký sẵn vào log công khai.

## Quyền ký URL không nên quá rộng

IAM cần giới hạn action và resource theo tác vụ. [AWS IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) khuyến nghị least privilege và ưu tiên temporary credentials phù hợp với workload. Không đặt access key dài hạn trong mã frontend.

## Kiểm tra trước khi xuất bản ảnh

Luồng production còn cần chính sách về kích thước, loại file, quyền đọc, CORS và cách xác nhận upload hoàn tất. Các quy tắc này cần được xác định theo yêu cầu của sản phẩm cụ thể.

## Tài liệu tham khảo

- [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- [AWS IAM — Security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
