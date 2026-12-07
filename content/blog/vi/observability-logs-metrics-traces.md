---
title: "Observability: Kết nối Logs, Metrics và Traces"
excerpt: "Chọn tín hiệu phù hợp khi điều tra API chậm, liên kết request xuyên service và giảm dữ liệu nhạy cảm trong telemetry."
date: "2026-12-07"
category: "Cloud · Observability"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Một API trả về 500 chỉ là dấu hiệu ban đầu. Để tìm nguyên nhân, cần biết lỗi xảy ra ở bước nào, ảnh hưởng bao nhiêu request và bắt đầu từ khi nào.

## Ba góc nhìn bổ sung cho nhau

| Signal | Câu hỏi ví dụ |
| --- | --- |
| Logs | Request này gặp lỗi gì? |
| Metrics | Error rate và latency thay đổi ra sao? |
| Traces | Thời gian của request phân bổ ở những bước nào? |

[OpenTelemetry Observability Primer](https://opentelemetry.io/docs/concepts/observability-primer/) giải thích cách các tín hiệu hỗ trợ việc hiểu hệ thống. Trace context giúp liên kết các span khi request đi qua nhiều thành phần.

## Thiết kế thông tin cần thu thập

Với API danh sách task, có thể bắt đầu bằng route, status, duration, service và trace ID. Khi điều tra, so sánh độ trễ tổng với các span truy vấn database hoặc gọi dịch vụ ngoài. Không cần ghi toàn bộ payload mới có thể debug.

## Telemetry cũng cần data minimization

Token, mật khẩu và nội dung cá nhân không nên tự động xuất hiện trong log hay span attributes. OpenTelemetry khuyến nghị chỉ thu thập thông tin cần thiết và có thể dùng processor để lọc hoặc chỉnh sửa thuộc tính. Xem [Handling Sensitive Data](https://opentelemetry.io/docs/security/handling-sensitive-data/).

Trước khi tăng lượng log, hãy kiểm tra retention, quyền truy cập và tín hiệu nào thực sự giúp điều tra sự cố. Một dashboard nhiều biểu đồ chưa chắc làm hệ thống dễ chẩn đoán hơn.

## Tài liệu tham khảo

- [OpenTelemetry — Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/)
- [OpenTelemetry — Handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/)
