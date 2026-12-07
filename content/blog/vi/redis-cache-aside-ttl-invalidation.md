---
title: "Redis: Cache-Aside, TTL và Cache Invalidation"
excerpt: "Hiểu luồng cache hit/miss và những quyết định cần có để tránh trả dữ liệu cũ ngoài dự kiến."
date: "2026-12-07"
category: "Database · Redis"
updated: "2026-12-07"
---

Một trang chi tiết task được đọc liên tục nhưng ít thay đổi. Đọc database cho mọi lần có thể tốn tài nguyên; cache giúp giữ bản sao để phục vụ lại. Vấn đề là bản sao có thể cũ, và đọc nhanh một task mà người dùng không được phép xem vẫn là lỗi.

Bài này dùng task 42 làm ví dụ, với database là nguồn dữ liệu chính. Redis chỉ giữ bản sao có thời hạn. Trước khi viết code, giả định màn hình chấp nhận trạng thái chậm cập nhật trong một khoảng ngắn; không áp dụng nguyên xi cho số dư hay quyết định authorization.

## 1. Hiểu key, hit, miss và TTL bằng thao tác nhỏ

Trong một Redis thử nghiệm, chạy lần lượt các lệnh dưới đây bằng redis-cli. Chúng chỉ dùng một key demo:

```text
SET demo:task:42 '{"id":42,"status":"open"}' EX 90
GET demo:task:42
TTL demo:task:42
DEL demo:task:42
GET demo:task:42
```

GET đầu trả chuỗi JSON. TTL trả số giây còn lại, nên không nhất thiết bằng đúng 90 sau khi bạn đọc bài rồi mới chạy. DEL xóa key; GET cuối trả nil. Cache hit nghĩa là có giá trị để đọc, cache miss nghĩa là phải lấy từ nguồn chính.

`SET ... EX 90` gắn hạn dùng cùng thao tác ghi. [SET reference](https://redis.io/docs/latest/commands/set/) mô tả tùy chọn này. Không tách thành SET rồi EXPIRE một cách tùy tiện: nếu tiến trình chết giữa hai bước, có thể để lại key không có expiration.

## 2. Đặt cache trong luồng đọc

Pseudocode bên dưới thể hiện thứ tự thao tác, không phải API của một Redis SDK cụ thể:

```text
readTask(id):
  key = "task:v1:" + workspaceId + ":" + id
  try cached = cache.get(key)
  if cached exists: return decode(cached)
  task = database.findAuthorizedTask(workspaceId, id)
  if task exists:
    try cache.set(key, encode(task), ttl=90 seconds)
  return task

updateTask(id, input):
  updated = database.transaction(updateAuthorizedTask)
  try cache.delete(keyFor(updated))
  return updated
```

Key có workspace để tránh trộn task giữa tenant; `v1` giúp thay schema cache sau này. Việc scope và kiểm tra quyền phải diễn ra trước khi dùng dữ liệu cache cho người gọi. Một cách là tách authorization khỏi payload cache, thay vì coi “đọc được key” là “có quyền xem”.

Cache lỗi không nên biến thành giá trị null giả. Ở ví dụ này, lỗi đọc Redis cho phép fallback về database; lỗi ghi cache không làm mất kết quả đọc thành công. Đặt timeout ngắn và theo dõi số lần fallback để database không bị quá tải âm thầm.

## 3. Vì sao xóa cache sau khi ghi vẫn chưa tuyệt đối?

Xét timeline: request A đọc giá trị cũ từ database; request B cập nhật database và xóa cache; sau đó A ghi lại giá trị cũ vào cache. Cache cũ lại tồn tại dù thao tác xóa của B đã thành công.

Đó là lý do TTL và invalidation đơn giản không mang lại strong consistency. Cần xác định mức stale chấp nhận được; nếu không chấp nhận, cân nhắc không cache dữ liệu đó hoặc thiết kế cơ chế version/event phù hợp. Bài lab chưa triển khai cơ chế chống race này.

## 4. Kiểm tra bằng một chuỗi hành động

Đọc lần đầu khi key trống: phải nhận đúng task từ database. Đọc lại: so sánh cùng payload. Sửa status rồi đọc: dữ liệu cần phản ánh chính sách invalidation đã chọn. Cho key hết hạn: lần đọc sau vẫn đúng. Ngắt Redis thử nghiệm: endpoint phải xử lý fallback theo thiết kế, không treo vô hạn.

Khi nhiều request cùng miss một key nóng, chúng có thể cùng đổ về database. Theo dõi hit rate, latency và lượng query; cân nhắc coalescing hoặc giới hạn đồng thời khi đã đo thấy stampede. TTL dài hơn chỉ thay đổi thời điểm vấn đề, không tự loại bỏ nó.

## Tài liệu tham khảo

- [Redis — Cache-Aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
- [Redis — SET](https://redis.io/docs/latest/commands/set/)
