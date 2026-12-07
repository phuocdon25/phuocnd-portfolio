---
title: "PostgreSQL: Index và cách đọc Query Plan bằng EXPLAIN"
excerpt: "Bắt đầu tối ưu query bằng dữ liệu đo được, hiểu chi phí index và phân biệt estimate với execution thực tế."
date: "2026-12-07"
category: "Database · PostgreSQL"
updated: "2026-12-07"
---

“Query chậm thì thêm index” là lời khuyên thiếu mất bước quan trọng: index nào và phục vụ query nào? Một index trên title không giúp nhiều cho màn hình đang lọc workspace và sắp xếp theo id.

Bài này có một thí nghiệm SQL nhỏ: lấy 20 task mới nhất của workspace 42. Dùng PostgreSQL và một session psql thử nghiệm. Bảng TEMP bên dưới chỉ tồn tại trong session đó, tránh tạo hoặc sửa bảng nghiệp vụ.

## 1. Tạo dữ liệu có quy luật

```sql
CREATE TEMP TABLE demo_tasks (
  id bigint PRIMARY KEY,
  workspace_id integer NOT NULL,
  title text NOT NULL
);
INSERT INTO demo_tasks
SELECT n, n % 1000, 'Task ' || n
FROM generate_series(1, 100000) AS n;
ANALYZE demo_tasks;

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title FROM demo_tasks
WHERE workspace_id = 42 ORDER BY id DESC LIMIT 20;

CREATE INDEX demo_tasks_workspace_id_idx
ON demo_tasks (workspace_id, id DESC);
ANALYZE demo_tasks;

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title FROM demo_tasks
WHERE workspace_id = 42 ORDER BY id DESC LIMIT 20;
```

Chạy toàn bộ trong cùng một kết nối để giữ bảng tạm. Mỗi workspace có 100 task do phép chia dư `n % 1000`. Với workspace 42, kết quả đầu tiên phải là id 99042, rồi 98042, 97042; tổng cộng trả 20 dòng. Đây là điều kiện để đối chiếu tính đúng trước khi bàn tốc độ.

Dữ liệu đều như vậy giúp giải thích ví dụ, nhưng khác production nơi một workspace có thể chiếm phần lớn bảng. Không suy rộng số đo từ tập mẫu này cho mọi ứng dụng.

## 2. Đọc plan theo câu hỏi cụ thể

Tìm node scan, điều kiện lọc và có Sort riêng hay không. Trước khi có composite index, planner có thể chọn scan theo primary key rồi lọc, hoặc scan tuần tự và sort. Sau khi thêm index, xem `Index Cond` có dùng workspace_id không và việc lấy 20 dòng đã tận dụng thứ tự hay chưa.

Không bắt buộc plan phải có một tên node cố định để coi là đúng. Planner lựa chọn theo thống kê, chi phí và phiên bản. [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) giải thích rằng cost là đơn vị ước tính của planner, không phải milliseconds; EXPLAIN ANALYZE thực sự chạy câu lệnh.

## 3. Vì sao thứ tự cột có ý nghĩa?

Bài toán mẫu trước tiên gom các row cùng workspace_id, rồi cần id giảm dần. Composite index `(workspace_id, id DESC)` khớp hai việc đó. Nó không chứng minh rằng mọi query chỉ lọc title hay chỉ sort id toàn hệ thống đều được hưởng cùng lợi ích.

Có thể đổi query thành workspace_id 42 và id nhỏ hơn 80042 để quan sát một trang tiếp theo theo keyset. Hãy đối chiếu row trả về với điều kiện mới, thay vì chỉ thấy Index Scan rồi kết luận thành công.

## 4. So sánh bằng chứng, không chép con số

Lưu plan trước và sau trong môi trường của bạn. So sánh actual rows, loops, buffers và execution time. Chạy lại vài lần để nhận ra ảnh hưởng của cache. Nếu số row ước lượng lệch xa thực tế, kiểm tra statistics và phân bố dữ liệu trước khi ép planner bỏ Seq Scan.

Bài viết không đưa số milliseconds mẫu vì chưa có benchmark trên máy của người đọc. Một số đo không rõ phần cứng, dữ liệu và trạng thái cache rất dễ gây hiểu lầm.

## 5. Khi index không đáng thêm

Bảng nhỏ hoặc query đọc phần lớn bảng có thể phù hợp với sequential scan. Index còn tốn dung lượng và công cập nhật khi ghi. Trước khi tạo index production, xem tần suất query, chi phí ghi và cách triển khai tránh ảnh hưởng hoạt động.

Kết thúc bài lab bằng cách đóng session psql; bảng tạm tự biến mất. Với câu lệnh UPDATE hoặc DELETE, không dùng EXPLAIN ANALYZE trên dữ liệu thật chỉ để “xem thử”: nó thực thi thay đổi.

## Tài liệu tham khảo

- [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [PostgreSQL — Introduction to Indexes](https://www.postgresql.org/docs/current/indexes-intro.html)
