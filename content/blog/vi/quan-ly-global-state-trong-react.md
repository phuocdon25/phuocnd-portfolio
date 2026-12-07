---
title: "State Management trong React: Local State, Reducer và Context"
excerpt: "Phân biệt state cục bộ và state dùng chung; tổ chức reducer, context và derived state theo phạm vi sử dụng."
date: "2024-08-02"
updated: "2026-12-07"
category: "React"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Trước khi đưa một giá trị vào global store, hãy xác định component nào thực sự cần đọc hoặc thay đổi nó. Một dialog chỉ dùng trong một màn hình thường không cần chia sẻ state với toàn bộ ứng dụng.

## Bắt đầu từ cấu trúc state

React khuyến khích tránh state dư thừa, mâu thuẫn hoặc bị lặp lại. Chẳng hạn, khi đã có `items` và `selectedId`, có thể tìm item đang chọn trong lúc render thay vì lưu thêm một bản sao của item. Cách này giảm nguy cơ hai giá trị lệch nhau. [Hướng dẫn cấu trúc state](https://react.dev/learn/choosing-the-state-structure) giải thích các tình huống cụ thể.

```tsx
const [selectedId, setSelectedId] = useState<string | null>(null);
const selectedItem = items.find(item => item.id === selectedId) ?? null;
```

## Khi nào dùng Reducer và Context?

Reducer phù hợp khi các thao tác cập nhật đã thành nhiều loại sự kiện, như thêm, sửa và xóa task. Context giúp truyền state hoặc dispatch xuống cây component sâu hơn mà không phải chuyền qua từng lớp props. Hai công cụ có thể phối hợp, nhưng giải quyết hai nhiệm vụ khác nhau. Xem [Reducer kết hợp Context](https://react.dev/learn/scaling-up-with-reducer-and-context).

## Checklist trước khi thêm global store

- Đặt state gần các component sử dụng nó.
- Giữ một nguồn dữ liệu chính cho mỗi giá trị.
- Tính derived values khi render nếu chi phí phù hợp.
- Khi một thao tác cần sửa nhiều nơi, kiểm tra lại cấu trúc và phạm vi state.

Với dữ liệu lấy từ API, hãy xác định thêm ai quản lý cache và thời điểm làm mới; đừng để một bản sao local vô tình trở thành dữ liệu chính thứ hai.

## Tài liệu tham khảo

- [React — Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)
- [React — Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)
