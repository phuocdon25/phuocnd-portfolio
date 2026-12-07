---
title: "Docker Compose: Service, Network và Healthcheck"
excerpt: "Phân biệt container đã start với service đã sẵn sàng; tổ chức môi trường local có database."
date: "2026-12-07"
category: "Developer Tooling · Docker"
updated: "2026-12-07"
---

Chạy được database trên máy mình chưa đủ để đồng đội có cùng môi trường. Docker Compose giúp mô tả service, network và volume trong một file. Lỗi hay gặp là API khởi động trước khi database sẵn sàng, rồi báo connection refused dù vài giây sau database hoạt động bình thường.

Thay vì một fragment thiếu Dockerfile, bài này dùng lab hoàn chỉnh chỉ gồm PostgreSQL và một container chạy query kiểm tra. Cần Docker Engine đang hoạt động và Compose plugin; không cần source API hoặc mở port database ra host.

## 1. Khai báo hai service có thể tự chạy

Tạo thư mục mới dành riêng cho lab và lưu nội dung sau thành `compose.yaml`. Mật khẩu là giá trị demo cho môi trường local, không dùng cho production.

```yaml
name: portfolio-compose-lab
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: demo
      POSTGRES_PASSWORD: local-demo-only
      POSTGRES_DB: demo
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U demo -d demo"]
      interval: 2s
      timeout: 3s
      retries: 15
    volumes:
      - demo-db:/var/lib/postgresql/data
  probe:
    image: postgres:17-alpine
    environment:
      PGPASSWORD: local-demo-only
    depends_on:
      db:
        condition: service_healthy
    command: ["psql", "-h", "db", "-U", "demo", "-d", "demo", "-c", "SELECT 1 AS ready;"]
volumes:
  demo-db:
```

`db` là service chạy database lâu dài. `probe` là chương trình chạy một lần: kết nối tới database rồi in kết quả SELECT. Cả hai cùng network mặc định của project Compose. Vì thế hostname là `db`, không phải localhost. Localhost trong probe trỏ về chính container probe.

Không có `ports` vì các container liên lạc nội bộ. Điều này cũng tránh chiếm cổng 5432 của project khác. Nếu công cụ trên host cần kết nối, bổ sung một mapping tới cổng host đang trống và chỉ bind địa chỉ loopback theo nhu cầu.

## 2. Chờ readiness thay vì đoán thời gian sleep

Healthcheck dùng pg_isready để kiểm tra database. `condition: service_healthy` khiến probe đợi điều kiện này trước khi chạy. Xem [Compose startup order](https://docs.docker.com/compose/how-tos/startup-order/) để phân biệt dependency đã start với dependency đã healthy.

Healthcheck này không chứng minh migration đã chạy hoặc tài khoản ứng dụng có đủ mọi quyền. Nó chỉ kiểm tra phần readiness mà lệnh pg_isready cung cấp; probe tiếp tục kiểm tra khả năng chạy query với credentials demo.

## 3. Chạy và đọc kết quả

```bash
docker compose config --quiet
docker compose up --abort-on-container-exit --exit-code-from probe
docker compose logs db probe
docker compose down
```

Sau SELECT, log probe cần có cột ready với giá trị 1 và exit code 0. `--exit-code-from probe` dùng kết quả probe làm kết quả lệnh, còn `--abort-on-container-exit` dừng các container khi probe kết thúc. Đây là cách chạy lab, không phải lệnh phù hợp cho API production cần hoạt động liên tục.

`down` xóa container và network của project nhưng giữ named volume demo-db. Nếu cần xóa dữ liệu lab, chỉ trong thư mục/project này mới dùng `docker compose down --volumes`. Đó là thao tác xóa dữ liệu volume, không phải bước debug vô hại cho mọi project.

## 4. Lần theo lỗi thay vì tăng timeout tùy ý

| Hiện tượng | Kiểm tra đầu tiên |
| --- | --- |
| Cannot connect to Docker daemon | Engine đã chạy và user có quyền truy cập chưa |
| Password authentication failed | Credentials và dữ liệu volume từ lần khởi tạo trước |
| Hostname không resolve | Hai service có cùng network không |
| DB healthy nhưng app lỗi thiếu bảng | Migration và schema mà app đang dùng |

Đổi POSTGRES_PASSWORD trong YAML không tự đổi password của database đã khởi tạo trong volume cũ. Vì thế cần hiểu dữ liệu đang lưu ở đâu trước khi sửa cấu hình.

## 5. Chuyển từ lab sang ứng dụng

Khi thay probe bằng API, khai báo image/build thật và biến kết nối với host db. Giữ xử lý lỗi kết nối ở application: database có thể mất sau startup. Retry cần giới hạn và phải xét tính an toàn của thao tác ghi; một request tạo đơn không nên bị lặp vô điều kiện chỉ vì kết nối không rõ trạng thái.

## Tài liệu tham khảo

- [Docker — Why use Compose?](https://docs.docker.com/compose/intro/features-uses/)
- [Docker — Control startup and shutdown order](https://docs.docker.com/compose/how-tos/startup-order/)
- [Docker — Networking in Compose](https://docs.docker.com/compose/how-tos/networking/)
