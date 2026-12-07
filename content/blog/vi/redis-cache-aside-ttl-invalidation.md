---
title: "Redis: Cache-Aside, TTL và Cache Invalidation"
excerpt: "Hiểu luồng cache hit/miss và những quyết định cần có để tránh trả dữ liệu cũ ngoài dự kiến."
date: "2026-12-07"
category: "Database · Redis"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Cache có ích khi một phép đọc tốn chi phí được lặp lại nhiều lần. Trước khi triển khai, cần biết người dùng chấp nhận dữ liệu cũ trong bao lâu và database nào là nguồn dữ liệu chính.

## Luồng Cache-Aside

Ứng dụng đọc Redis trước. Khi cache miss, nó truy vấn database rồi lưu kết quả vào cache cho các lần đọc sau. [Redis Cache-Aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) mô tả mô hình và vấn đề consistency đi kèm.

Ví dụ lệnh Redis dưới đây lưu payload minh họa trong 90 giây:

```text
SET demo:task:42 '{"id":42,"status":"open"}' EX 90
GET demo:task:42
TTL demo:task:42
DEL demo:task:42
```

Tùy chọn `EX` của [SET](https://redis.io/docs/latest/commands/set/) gắn expiration ngay khi lưu giá trị. Ví dụ chỉ dùng key demo; đây không phải lệnh cần chạy trên dữ liệu production.

## TTL không tự giải quyết consistency

Khi database thay đổi, cache cũ có thể vẫn còn. Cần quyết định invalidation sau khi ghi thành công, cách retry nếu Redis lỗi và liệu có cần cơ chế mạnh hơn khi nhiều request chạy đồng thời. Chỉ đặt TTL không đồng nghĩa với đồng bộ tức thì.

## Theo dõi cả chi phí và lỗi

Đo hit rate, độ trễ và số lần fallback về database. Thử cache trống, key hết hạn, cache không truy cập được và nhiều request cùng miss. Kết quả cần đúng ngay cả khi cache không giúp tăng tốc.

## Tài liệu tham khảo

- [Redis — Cache-Aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
- [Redis — SET](https://redis.io/docs/latest/commands/set/)
