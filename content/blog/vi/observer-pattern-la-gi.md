---
title: "Observer Pattern: Subscription, Notification và Cleanup"
excerpt: "Hiểu luồng đăng ký và nhận thông báo qua EventTarget, đồng thời tránh listener tồn tại lâu hơn cần thiết."
date: "2024-12-13"
updated: "2026-12-07"
category: "Design Patterns"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

Observer Pattern mô tả cách một nguồn thay đổi thông báo cho nhiều bên quan tâm. Trong JavaScript trên trình duyệt, [EventTarget](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget) cung cấp một cơ chế event có thể dùng để minh họa mô hình này.

## Từ ý tưởng đến ví dụ

Một màn hình quản lý công việc có thể phát thông báo sau khi task được cập nhật. Các phần hiển thị khác lắng nghe thông báo thay vì được gọi trực tiếp từng nơi.

```js
const taskEvents = new EventTarget();
const onTaskChanged = (event) => {
  console.log("Updated task:", event.detail.id);
};

taskEvents.addEventListener("task-changed", onTaskChanged);
taskEvents.dispatchEvent(new CustomEvent("task-changed", {
  detail: { id: "task-42" },
}));
taskEvents.removeEventListener("task-changed", onTaskChanged);
```

Đây là ví dụ minh họa trong trình duyệt, không phải implementation state store dành cho production.

## Subscription cần có vòng đời

Khi một component hoặc màn hình không còn dùng listener, hãy gỡ đăng ký. `removeEventListener` cần đúng event type, cùng callback và giá trị capture tương ứng. Tạo một arrow function mới khi gỡ listener sẽ không đại diện cho callback đã đăng ký. [MDN giải thích quy tắc đối chiếu listener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener).

## Khi nào nên giữ cách đơn giản hơn?

Nếu một tương tác chỉ diễn ra giữa component cha và con, callback trực tiếp thường dễ theo dõi hơn event bus dùng chung. Khi dùng Observer, nên ghi rõ ai phát event, ai đăng ký và ai chịu trách nhiệm cleanup; đừng để luồng dữ liệu trở nên khó truy vết.

## Tài liệu tham khảo

- [MDN — EventTarget](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget)
- [MDN — removeEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)
