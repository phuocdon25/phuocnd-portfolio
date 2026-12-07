---
title: "REST API: HTTP Semantics và Resource Authorization"
excerpt: "Thiết kế response dễ sử dụng, hiểu idempotency và kiểm tra quyền trên từng resource."
date: "2026-12-07"
category: "Backend · API Design"
updated: "2026-12-07"
---

Một endpoint có URL đẹp chưa chắc là một API tốt. Nếu frontend không biết lưu thành công trả gì, lỗi thuộc field nào hoặc request có được retry không, mỗi màn hình sẽ phải tự đoán một kiểu.

Bài này thiết kế hợp đồng API quản lý task theo workspace. Ví dụ tập trung vào request/response và quyền truy cập; không phụ thuộc một framework cụ thể.

## 1. Bắt đầu từ resource và hành động thực tế

```text
GET    /api/workspaces/7/tasks?status=open
POST   /api/workspaces/7/tasks
GET    /api/workspaces/7/tasks/42
PATCH  /api/workspaces/7/tasks/42
DELETE /api/workspaces/7/tasks/42
```

GET đọc danh sách hoặc chi tiết, POST tạo một task trong collection, PATCH chỉnh một phần task, DELETE xóa task. Cần quy định field nào được sửa, status hợp lệ và cách biểu diễn thời gian. URL có workspace giúp thể hiện ngữ cảnh, nhưng không tự bảo vệ dữ liệu.

Ví dụ PATCH chỉ nhận `{"status":"done"}`. Nó không nên âm thầm reset title hoặc assignee vì client không gửi hai field đó. Nếu muốn thay thế toàn bộ representation bằng PUT, hãy ghi rõ hợp đồng tương ứng.

## 2. Cho frontend biết phải làm gì sau response

| Tình huống trong hợp đồng mẫu | Response |
| --- | --- |
| Tạo task thành công | 201, body task và Location của resource |
| Xóa thành công, không trả dữ liệu | 204, không có body |
| Không có credentials hợp lệ | 401, kèm challenge thích hợp |
| Đã xác thực nhưng thiếu quyền | 403 hoặc 404 theo chính sách ẩn resource |
| Payload đúng JSON nhưng sai rule nghiệp vụ | 422 với lỗi theo field |
| Resource không còn tồn tại | 404 |

Đây là hợp đồng đề xuất cho ví dụ. HTTP semantics được chuẩn hóa trong [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html); cách đặt mã lỗi nghiệp vụ và câu chữ vẫn cần nhất quán trong sản phẩm.

## 3. Authorization phải gắn với object

Đã đăng nhập không đồng nghĩa được xem task 42. Với mọi thao tác, backend cần xác nhận người dùng được truy cập workspace 7 và task 42 thực sự thuộc workspace đó. Thử thay id trên URL là một ca kiểm tra quan trọng.

[OWASP BOLA](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/) mô tả nhóm lỗi bỏ sót quyền trên object. Dùng UUID thay số tăng dần chỉ làm id khó đoán hơn; nó không thay việc kiểm tra quyền.

## 4. Trả lỗi có cấu trúc ổn định

```json
{
  "error": {
    "code": "TASK_TITLE_REQUIRED",
    "message": "A task title is required.",
    "fields": {"title": ["Enter a title."]},
    "requestId": "demo-request-42"
  }
}
```

Mẫu envelope này do bài viết đề xuất, không phải response mặc định của Laravel. Nếu backend hiện dùng errors.title thì giữ convention đó hoặc thêm lớp chuyển đổi có chủ đích. Frontend nên dựa vào code/field để xử lý, không phân tích chuỗi message vì nội dung có thể được dịch.

Request ID giúp đối chiếu log, nhưng không trả stack trace, câu SQL hay credential cho client. Cùng một lỗi cần có status và body nhất quán giữa các endpoint.

## 5. Retry cần xét hiệu ứng

Giả sử client POST tạo task, server đã ghi nhưng response mất vì mạng. Gửi lại POST có thể tạo thêm một task. Nếu cần chống lặp, phải thiết kế idempotency key, phạm vi key, thời hạn và lưu kết quả theo giao dịch phù hợp; thêm một header tùy ý chưa đủ.

Idempotent nói về hiệu ứng dự kiến khi lặp cùng request, không bảo đảm response giống hệt. DELETE lần đầu có thể 204, lần sau 404 mà mục tiêu resource vẫn đã bị xóa.

## 6. Kiểm tra hợp đồng bằng dữ liệu thật của lab

Tạo hai user thuộc hai workspace khác nhau. User A tạo task, sau đó user B thử GET/PATCH/DELETE task đó. Xác nhận bị từ chối và dữ liệu không đổi. Thử PATCH một field rồi đọc lại các field còn lại. Với response 204, kiểm tra client không gọi json() vô điều kiện. Những ca này chứng minh hành vi tốt hơn việc chỉ thấy route trả 200.

## Tài liệu tham khảo

- [IETF — RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [OWASP — Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
