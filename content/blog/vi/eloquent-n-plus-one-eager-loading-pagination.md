---
title: "Eloquent: Tránh N+1 Query và chọn Pagination phù hợp"
excerpt: "Nhận diện lazy loading trong vòng lặp, dùng eager loading có chủ đích và chọn offset hoặc cursor pagination."
date: "2026-12-07"
category: "Backend · Laravel"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Một API trả về danh sách task có thể chạy thêm query khi serializer đọc assignee của từng task. Kết quả hiển thị vẫn đúng, nhưng số query tăng theo số record — đây là tình huống N+1 thường gặp.

## Load relationship có chủ đích

Trong Laravel 12, `with()` cho phép eager load relationship trước khi duyệt kết quả. Ví dụ dưới đây giả định model `Task` đã có relationship `assignee` và được import đúng trong ứng dụng:

```php
$tasks = Task::query()
    ->with('assignee')
    ->orderByDesc('id')
    ->paginate(20);
```

Không nên kết luận số query chỉ từ đoạn code: relationship lồng nhau, accessor và serializer vẫn có thể kích hoạt truy vấn khác. Đọc [Eloquent Relationships](https://laravel.com/docs/12.x/eloquent-relationships) rồi đo SQL thực tế của endpoint.

## Offset hay Cursor?

`paginate()` phù hợp khi giao diện cần số trang và tổng số kết quả. Cursor pagination là lựa chọn khác cho luồng next/previous, nhưng yêu cầu thứ tự dựa trên một cột unique hoặc tổ hợp unique, và không hỗ trợ giá trị null ở các cột sắp xếp. Xem [Laravel Pagination](https://laravel.com/docs/12.x/pagination).

## Đo với dữ liệu đủ lớn

Thử trang rỗng, trang cuối, task không có assignee và tập dữ liệu lớn hơn demo. Khi đo hiệu năng, theo dõi cả số query, thời gian và kích thước response. Eager load mọi relationship có thể làm payload nặng hơn dù giảm lazy loading.

## Tài liệu tham khảo

- [Laravel 12 — Eloquent Relationships](https://laravel.com/docs/12.x/eloquent-relationships)
- [Laravel 12 — Pagination](https://laravel.com/docs/12.x/pagination)
