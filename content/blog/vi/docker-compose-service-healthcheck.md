---
title: "Docker Compose: Service, Network và Healthcheck"
excerpt: "Phân biệt container đã start với service đã sẵn sàng; tổ chức môi trường local có database."
date: "2026-12-07"
category: "Developer Tooling · Docker"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Một ứng dụng có API và database cần cấu hình môi trường có thể lặp lại. Compose giúp khai báo nhiều service trong một file, nhưng container đang chạy chưa chắc service bên trong đã sẵn sàng nhận request. Xem [Why use Compose?](https://docs.docker.com/compose/intro/features-uses/).

## Mỗi service có trách nhiệm riêng

API kết nối database qua tên service trong network Compose, không mặc định qua `localhost`. Cần chọn rõ nơi lưu dữ liệu và những port thật sự cần mở ra host để tránh xung đột với project khác.

## Khai báo readiness

Đoạn YAML dưới đây chỉ minh họa dependency của API; nó giả định API đã có Dockerfile và service `db` đã được cấu hình PostgreSQL cùng credentials phù hợp:

```yaml
services:
  api:
    build: .
    depends_on:
      db:
        condition: service_healthy
  db:
    healthcheck:
      test: ["CMD-SHELL", "pg_isready"]
      interval: 5s
      timeout: 3s
      retries: 10
```

Đây là fragment để ghép vào cấu hình hoàn chỉnh, không phải file chạy độc lập. [Startup order](https://docs.docker.com/compose/how-tos/startup-order/) giải thích cách Compose chờ dependency có healthcheck thành công.

## Application vẫn cần xử lý mất kết nối

Readiness lúc khởi động không bảo đảm database sẽ luôn hoạt động. API nên có xử lý lỗi kết nối và retry phù hợp với thao tác. Khi debug, kiểm tra log, hostname, credentials và trạng thái healthcheck trước khi tăng thời gian chờ một cách tùy ý.

## Tài liệu tham khảo

- [Docker — Why use Compose?](https://docs.docker.com/compose/intro/features-uses/)
- [Docker — Control startup and shutdown order](https://docs.docker.com/compose/how-tos/startup-order/)
