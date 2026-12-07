---
title: "Laravel: Form Request, Validation và Authorization"
excerpt: "Tách rule đầu vào khỏi controller và phân biệt validation với quyền thao tác trên resource."
date: "2026-12-07"
category: "Backend · Laravel"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Một endpoint tạo task cần trả lời hai câu hỏi: dữ liệu có đúng định dạng không, và người gọi có quyền tạo task ở workspace này không? Validation và authorization nên được thiết kế như hai kiểm tra riêng.

## Đưa rule vào Form Request

Với Laravel 12, Form Request gom logic validation và authorization của request vào một class. Controller có thể nhận dữ liệu đã được kiểm tra qua `validated()`. Xem [Laravel Validation](https://laravel.com/docs/12.x/validation).

Ví dụ phần `rules()` trong request tạo task:

```php
public function rules(): array
{
    return [
        'title' => ['required', 'string', 'max:160'],
        'priority' => ['required', 'in:low,normal,high'],
    ];
}
```

Không lấy toàn bộ payload rồi coi mọi field đều được phép ghi. Chọn rõ field ứng dụng chấp nhận, và xử lý các giá trị do server quyết định ở server.

## Validation không thay thế Policy

Rule `exists` có thể kiểm tra một record có tồn tại, nhưng chưa chứng minh người gọi được phép dùng record đó. Policy hoặc Gate phù hợp để kiểm tra quyền trên resource; [Laravel Authorization](https://laravel.com/docs/12.x/authorization) trình bày hai cơ chế này.

## Các trường hợp nên kiểm tra

- Payload thiếu title hoặc priority ngoài danh sách.
- Người dùng đăng nhập nhưng không thuộc workspace.
- Request hợp lệ và người gọi được phép tạo task.
- Response lỗi có cấu trúc mà frontend có thể hiển thị.

Đây là cách tổ chức đề xuất cho endpoint mẫu, không phải business rule áp dụng cho mọi sản phẩm.

## Tài liệu tham khảo

- [Laravel 12 — Validation](https://laravel.com/docs/12.x/validation)
- [Laravel 12 — Authorization](https://laravel.com/docs/12.x/authorization)
