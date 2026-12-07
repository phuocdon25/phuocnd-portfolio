---
title: "Eloquent: Tránh N+1 Query và chọn Pagination phù hợp"
excerpt: "Nhận diện lazy loading trong vòng lặp, dùng eager loading có chủ đích và chọn offset hoặc cursor pagination."
date: "2026-12-07"
category: "Backend · Laravel"
updated: "2026-12-07"
---

Danh sách 20 task hiển thị đúng nhưng API chậm dần khi tăng page size. Một nguyên nhân dễ bỏ qua là serializer đọc `$task->assignee->name` trong vòng lặp. Dòng PHP trông đơn giản đó có thể khiến ORM truy vấn database cho từng task.

Bài này dùng Laravel 12 với Task thuộc Workspace và có người được phân công là User. Mục tiêu là nhận ra query phát sinh ở đâu, sửa đúng relationship và chọn pagination theo cách người dùng duyệt danh sách.

## 1. Hình dung N+1 bằng một trang ba task

Giả sử query đầu tiên lấy ba task. Khi không preload quan hệ, lần đọc assignee của task A, B và C có thể tạo thêm ba query. Khi đó một thao tác đọc danh sách có bốn query: một cho task và ba cho assignee. Đó là mô hình 1 + N.

Đây là ví dụ đếm để giải thích, không phải số đo từ ứng dụng thực tế. Nếu dùng `paginate()`, còn có query đếm tổng. Accessor, policy và relationship khác cũng có thể thêm SQL. Vì vậy cần quan sát toàn bộ request, không chỉ dòng lấy danh sách.

## 2. Nạp đúng quan hệ trước khi serialize

```php
// Task model: user_id may be nullable.
public function assignee(): BelongsTo
{
    return $this->belongsTo(User::class, 'user_id');
}

// List query, scoped to an already-authorized workspace.
$tasks = $workspace->tasks()
    ->select(['id', 'workspace_id', 'user_id', 'title'])
    ->with('assignee:id,name')
    ->orderByDesc('id')
    ->paginate(20);

return $tasks->through(fn ($task) => [
    'id' => $task->id,
    'title' => $task->title,
    'assignee' => $task->assignee?->name,
]);
```

Ví dụ giả định đã import `BelongsTo` và `User` trong model. `with()` yêu cầu Eloquent lấy assignee theo nhóm trước khi serializer truy cập. `user_id` phải có trong tập cột của task để ORM nối quan hệ; `id` phải có trong tập cột của user. Bỏ các khóa này có thể làm dữ liệu quan hệ không được ghép đúng.

Dấu `?->` xử lý task chưa có người phụ trách: kết quả assignee là null. UI có thể hiện “Chưa phân công”, thay vì khiến cả danh sách lỗi vì một record trống.

## 3. Đo cả trước và sau

Ở môi trường local, ghi nhận SQL bằng công cụ debug hoặc `DB::listen`, sau đó gọi cùng endpoint với cùng dữ liệu. Tìm các query user lặp lại theo từng task. Sau khi eager load, kiểm tra chúng được gom theo nhóm và payload vẫn đúng.

Chỉ bật `Model::preventLazyLoading()` theo chính sách của môi trường phát triển để phát hiện truy cập quan hệ chưa preload sớm. Không đưa SQL chứa dữ liệu người dùng vào log công khai.

## 4. Chọn kiểu phân trang theo UI

| Yêu cầu | Lựa chọn khởi đầu |
| --- | --- |
| UI cần tổng số trang và nhảy đến trang 8 | paginate(20) |
| Chỉ cần trước/sau, không cần tổng | simplePaginate(20) |
| Feed lớn, duyệt tiếp theo thứ tự ổn định | cursorPaginate(20) |

Để thử cursor trong ví dụ, thay lời gọi paginate bằng `cursorPaginate(20)` và giữ order theo id duy nhất. Client cần dùng URL/cursor server trả về thay vì tự tăng số trang. Khi đổi bộ lọc workspace hay status, bắt đầu lại cursor; cursor của tập dữ liệu cũ không đại diện cho bộ lọc mới.

## 5. Những ca dễ bị bỏ sót

Kiểm tra danh sách rỗng, task không có assignee, trang cuối và nhiều task cùng một user. Nếu thêm relationship lồng như assignee.department, phải xem serializer có cần nó không rồi mới preload. Không tải toàn bộ graph chỉ để làm query count đẹp hơn: bộ nhớ và kích thước response cũng là chi phí.

Đọc [Laravel Pagination](https://laravel.com/docs/12.x/pagination) trước khi dùng cursor với cột nullable hoặc thứ tự không unique. Cuối cùng, so sánh response và query ở nhiều page size; một trang demo ba record không đủ chứng minh endpoint đã sẵn sàng cho tập dữ liệu lớn.

## Tài liệu tham khảo

- [Laravel 12 — Eloquent Relationships](https://laravel.com/docs/12.x/eloquent-relationships)
- [Laravel 12 — Pagination](https://laravel.com/docs/12.x/pagination)
