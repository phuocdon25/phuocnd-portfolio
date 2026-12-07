---
title: "Observability: Kết nối Logs, Metrics và Traces"
excerpt: "Chọn tín hiệu phù hợp khi điều tra API chậm, liên kết request xuyên service và giảm dữ liệu nhạy cảm trong telemetry."
date: "2026-12-07"
category: "Cloud · Observability"
updated: "2026-12-07"
---

Người dùng nói trang danh sách task “lúc nhanh lúc chậm”. Log access cho thấy nhiều request vẫn 200, nên chỉ đếm lỗi 500 sẽ bỏ qua trải nghiệm này. Muốn điều tra cần biết mức ảnh hưởng, request cụ thể và bước nào chiếm thời gian.

Bài này đi qua một tình huống giả lập, dùng Logs, Metrics và Traces làm ba góc nhìn bổ sung. Các số bên dưới là dữ liệu minh họa để luyện đọc, không phải benchmark hay kết quả đo production.

## 1. Bắt đầu bằng câu hỏi cần trả lời

| Câu hỏi | Signal hữu ích |
| --- | --- |
| Chậm ở bao nhiêu request và từ lúc nào? | Metrics theo route, error rate, latency |
| Request a đã gặp việc gì? | Structured logs có correlation |
| Phần nào trong request a mất thời gian? | Trace với span theo thao tác |

[OpenTelemetry primer](https://opentelemetry.io/docs/concepts/observability-primer/) giải thích nền tảng của các signal. OpenTelemetry giúp thu thập/xử lý telemetry; vẫn cần hệ thống lưu trữ và công cụ truy vấn/hiển thị phù hợp. Cài SDK không tự tạo một dashboard đủ dùng.

## 2. Đọc hai log có cùng trace ID

```json
{"service":"task-api","event":"request.completed","route":"GET /tasks","status":200,"duration_ms":1260,"trace_id":"demo-trace-a"}
{"service":"task-api","event":"db.slow_query","operation":"list_tasks","duration_ms":1100,"trace_id":"demo-trace-a"}
```

Cả hai dòng cùng demo-trace-a nên có thể ghép vào một lượt xử lý. Request tổng 1260 ms, query mẫu 1100 ms: nên bắt đầu điều tra database hơn là đoán animation frontend gây chậm. Đây mới là hướng điều tra, chưa đủ kết luận thiếu index; phải xem query, plan và thời gian chờ kết nối thực tế.

Dùng JSON có field ổn định để lọc theo event, route và trace_id. Tránh viết mọi thông tin thành một chuỗi tự do rồi buộc người trực phải tìm bằng mắt.

## 3. Đọc timeline thay vì chỉ cộng mọi span

```text
GET /tasks              1260 ms  [root span]
  authenticate            20 ms
  database.list_tasks   1100 ms
  serialize               30 ms
  other work             110 ms
```

Timeline này được đơn giản hóa thành các bước tuần tự. Trong ứng dụng thật, span con có thể chồng thời gian hoặc nằm trong span khác, nên cộng toàn bộ duration sẽ đếm trùng. Xem cấu trúc cha-con và khoảng thời gian trên trace viewer.

Khi request gọi service khác, phải truyền trace context qua boundary để nối span. Một request ID tự đặt ở service A không tự động trở thành distributed trace ở service B. Muốn instrument tự động, cần chọn SDK/instrumentation theo runtime và khởi tạo trước các thư viện cần được instrument theo hướng dẫn của chúng.

## 4. Tính metric với mẫu số rõ ràng

Ví dụ đơn giản sau tính tỷ lệ response 5xx trong một tập request đã thu thập:

```js
function summarizeRequests(requests) {
  if (requests.length === 0) return { total: 0, errors: 0, errorRate: null };
  const errors = requests.filter(item => item.status >= 500).length;
  return { total: requests.length, errors, errorRate: errors / requests.length };
}
// summarizeRequests([{status: 200}, {status: 500}, {status: 200}])
// -> {total: 3, errors: 1, errorRate: 1 / 3}
```

Tập rỗng trả null cho errorRate để không tạo một tỷ lệ có vẻ đáng tin khi không có dữ liệu. Trong hệ thống thật, còn cần cửa sổ thời gian, cách aggregate và phân loại lỗi theo SLO; không tải mọi log về JavaScript chỉ để tính dashboard production.

Theo dõi latency distribution như p95 bên cạnh trung bình. Đừng dùng user_id, task_id hoặc raw URL chứa id làm label metric tùy tiện: số tổ hợp lớn làm chi phí và khả năng truy vấn tăng mạnh. Trace ID phù hợp để tìm request cụ thể trong log/trace, không phải dimension vô hạn cho mọi counter.

## 5. Loại dữ liệu nhạy cảm ngay từ thiết kế

Chọn allowlist field như route template, status, operation và duration. Không dump Authorization header, cookie hay nội dung task vào log. [OpenTelemetry sensitive-data guidance](https://opentelemetry.io/docs/security/handling-sensitive-data/) mô tả các cách giảm/lọc thông tin; lọc ở collector không phải lý do để ứng dụng thu thập tùy tiện từ đầu.

Quy định retention, người được xem và cách kiểm tra redaction. Dùng dữ liệu giả để thử pipeline, tránh đưa thông tin cá nhân vào bản ghi debug.

## 6. Diễn tập một lần điều tra

Tạo một request thử có thao tác chậm có kiểm soát trong môi trường lab. Xác nhận metric cho thấy ảnh hưởng, lấy một trace đại diện, tìm log cùng trace ID rồi xác định bước chậm. Sau khi bỏ độ trễ giả, chạy lại để kiểm tra tín hiệu phản ánh thay đổi. Bài này chưa triển khai exporter/collector cụ thể; mục tiêu là hiểu cần quan sát gì trước khi chọn backend observability.

## Tài liệu tham khảo

- [OpenTelemetry — Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/)
- [OpenTelemetry — Handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/)
