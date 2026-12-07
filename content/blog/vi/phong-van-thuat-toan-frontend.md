---
title: "Ôn thuật toán JavaScript: Map, Set và cách kiểm tra kết quả"
excerpt: "Bài ôn tập cho Frontend Developer với ví dụ gom nhóm dữ liệu, xử lý trùng lặp và lựa chọn test case."
date: "2024-07-10"
updated: "2026-12-07"
category: "JavaScript"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Đây là bài ôn tập kỹ thuật, không phải lời kể về một buổi phỏng vấn cụ thể. Mục tiêu là luyện cách giải thích dữ liệu đầu vào, yêu cầu đầu ra và các trường hợp biên trước khi viết code.

## Dùng Map để gom nhóm

`Map` lưu các cặp key-value và giữ thứ tự thêm key. Nó hữu ích khi cần lập bảng tra cứu hoặc gom dữ liệu theo một thuộc tính. Xem [Map trên MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map).

```js
function groupByStatus(tasks) {
  const groups = new Map();
  for (const task of tasks) {
    const bucket = groups.get(task.status) ?? [];
    bucket.push(task.id);
    groups.set(task.status, bucket);
  }
  return groups;
}
```

Ví dụ này tạo các nhóm mới và không thay đổi từng object task. Trong một bài toán thực tế, cần quyết định thêm cách xử lý task thiếu `status` thay vì ngầm đoán yêu cầu.

## Set không tự so sánh nội dung object

`Set` giúp giữ các giá trị duy nhất. Với object, hai object có nội dung giống nhau nhưng khác reference vẫn là hai phần tử khác nhau. Nếu muốn loại task trùng theo `id`, hãy xác định rõ khóa so sánh thay vì chỉ dùng `new Set(tasks)`. [Set trên MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) mô tả cách so sánh giá trị.

## Kiểm tra kết quả thật

Thử mảng rỗng, nhiều task cùng status, nhiều status khác nhau và ID lặp. Assert nhóm trả về cùng các ID cụ thể; kiểm tra riêng số lượng nhóm là chưa đủ. Khi phân tích chi phí, nêu rõ số lần duyệt và bộ nhớ bổ sung, tránh mặc định mọi implementation đều có cùng độ phức tạp.

## Tài liệu tham khảo

- [MDN — Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [MDN — Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
