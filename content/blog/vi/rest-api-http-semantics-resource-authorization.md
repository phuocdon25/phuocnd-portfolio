---
title: "REST API: HTTP Semantics và Resource Authorization"
excerpt: "Thiết kế response dễ sử dụng, hiểu idempotency và kiểm tra quyền trên từng resource."
date: "2026-12-07"
category: "Backend · API Design"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Thiết kế API bắt đầu từ resource và hành vi mà client cần, không chỉ từ tên endpoint. Một contract rõ ràng giúp frontend phân biệt kết quả thành công, lỗi đầu vào và lỗi quyền truy cập.

## Đọc đúng ý nghĩa HTTP

Theo [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), idempotency nói về tác động dự kiến trên server khi gửi lại cùng request; nó không yêu cầu mọi response giống hệt nhau. PUT, DELETE và các safe method có tính idempotent theo semantics của chuẩn.

| Trường hợp | Status thường dùng |
| --- | --- |
| Trả về kết quả thành công | 200 |
| Tạo resource mới | 201 |
| Thành công, không có response content | 204 |
| Request thiếu thông tin xác thực hợp lệ | 401 |
| Server từ chối thao tác | 403 |

Một response 204 không kèm JSON body. Với mutation có thể retry, cần xác định cách tránh tạo tác vụ trùng; không tự coi một POST là idempotent chỉ vì client gửi cùng payload.

## Kiểm tra quyền ở cấp resource

Người dùng đăng nhập thành công chưa chắc được phép đọc `/tasks/42`. Server vẫn cần kiểm tra quyền trên task cụ thể. OWASP gọi việc bỏ sót kiểm tra này là [Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/).

Trong kiểm thử, thử truy cập một resource được phép và một resource không được phép bằng cùng tài khoản. Kết quả cần chứng minh dữ liệu được bảo vệ; việc endpoint chỉ trả đúng status trong một happy path là chưa đủ.

## Tài liệu tham khảo

- [IETF — RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [OWASP — Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
