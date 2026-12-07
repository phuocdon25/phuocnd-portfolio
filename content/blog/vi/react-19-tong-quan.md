---
title: "React 19: Actions, Form State và Optimistic UI"
excerpt: "Tổng hợp những API quan trọng của React 19 và cách lựa chọn khi xây dựng form, mutation và giao diện phản hồi nhanh."
date: "2024-09-26"
updated: "2026-12-07"
category: "React"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

React 19 đã có bản stable; nội dung dưới đây tập trung vào các API được giới thiệu trong phiên bản này, không phải danh sách thay đổi của mọi bản React mới hơn. [Thông báo React 19](https://react.dev/blog/2024/12/05/react-19) là điểm bắt đầu để đọc đầy đủ.

## Chọn API theo bài toán

| Bài toán | API cần tìm hiểu |
| --- | --- |
| Kết quả và trạng thái pending của form | `useActionState` |
| Phản hồi tạm thời trước khi server trả kết quả | `useOptimistic` |
| Nút submit cần biết trạng thái form cha | `useFormStatus` từ `react-dom` |

Actions hỗ trợ tổ chức các cập nhật bất đồng bộ. Tuy nhiên, việc xử lý nghiệp vụ, kiểm tra quyền và phản hồi lỗi vẫn thuộc trách nhiệm của ứng dụng; hook không tự tạo backend.

## Form cần thể hiện những trạng thái nào?

Với form chỉnh sửa hồ sơ, nên xác định trước trạng thái ban đầu, đang gửi, lỗi validation và thành công. `useActionState` nhận action cùng initial state rồi trả về state, dispatcher và trạng thái pending. Khi gắn dispatcher vào thuộc tính `action` của form, logic submit và kết quả có thể được tổ chức cùng nhau. Xem [API useActionState](https://react.dev/reference/react/useActionState).

## Optimistic UI cần có đường quay lại

Có thể hiển thị thay đổi ngay để giảm cảm giác chờ. Nếu request thất bại, UI cần quay về trạng thái đã xác nhận và giải thích cách thử lại. Đừng coi thông báo “đang lưu” là bằng chứng dữ liệu đã được lưu thành công.

Khi áp dụng vào dự án, hãy thử cả submit lặp, mạng chậm và lỗi server trước khi tối ưu hiệu ứng hiển thị.

## Tài liệu tham khảo

- [React Team — React 19 stable](https://react.dev/blog/2024/12/05/react-19)
- [React — useActionState](https://react.dev/reference/react/useActionState)
