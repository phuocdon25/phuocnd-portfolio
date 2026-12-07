---
title: "PostgreSQL: Index và cách đọc Query Plan bằng EXPLAIN"
excerpt: "Bắt đầu tối ưu query bằng dữ liệu đo được, hiểu chi phí index và phân biệt estimate với execution thực tế."
date: "2026-12-07"
category: "Database · PostgreSQL"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Khi API chậm, thêm index vào mọi cột chưa phải cách chẩn đoán. Trước tiên cần xác định query, điều kiện lọc, cách sắp xếp và lượng dữ liệu thực tế.

## Đọc plan trước khi thay đổi

`EXPLAIN` cho biết plan mà PostgreSQL dự định dùng. Ví dụ này giả định đã có bảng `tasks` với các cột được nêu:

```sql
EXPLAIN
SELECT id, title
FROM tasks
WHERE status = 'open'
ORDER BY id DESC
LIMIT 20;
```

Quan sát loại scan, số row được ước lượng và các bước sort. Chi phí trong plan là đơn vị ước lượng của planner, không phải thời gian mili giây. `EXPLAIN ANALYZE` thực sự chạy câu lệnh; hãy chọn môi trường và query phù hợp trước khi dùng. Xem [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html).

## Index luôn có đánh đổi

Index có thể giúp tìm record nhanh hơn, nhưng cần dung lượng và thêm chi phí bảo trì khi ghi dữ liệu. PostgreSQL cũng có thể chọn sequential scan khi plan đó phù hợp hơn, chẳng hạn bảng nhỏ hoặc query lấy nhiều row. [Index Introduction](https://www.postgresql.org/docs/current/indexes-intro.html) trình bày nguyên tắc cơ bản.

## Một vòng tối ưu có thể kiểm chứng

Ghi lại query và độ trễ, thử thay đổi trên dữ liệu đại diện, so sánh plan và đo lại. Kiểm tra thêm tác động lên insert/update trước khi áp dụng index vào production. Mục tiêu là cải thiện workload cụ thể, không phải buộc mọi query đều dùng index.

## Tài liệu tham khảo

- [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [PostgreSQL — Introduction to Indexes](https://www.postgresql.org/docs/current/indexes-intro.html)
