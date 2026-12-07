---
title: "Observer Pattern: Subscription, Notification và Cleanup"
excerpt: "Hiểu luồng đăng ký và nhận thông báo qua EventTarget, đồng thời tránh listener tồn tại lâu hơn cần thiết."
date: "2024-12-13"
updated: "2026-12-07"
category: "Design Patterns"
---

Sau khi một task được lưu, danh sách muốn cập nhật, bộ đếm muốn tính lại và notification muốn hiện thông báo. Nếu phần lưu task phải gọi trực tiếp từng thành phần, mỗi tính năng mới lại làm nó biết thêm một dependency.

Observer là cách để một nguồn phát thay đổi và các bên quan tâm đăng ký nhận. Bài này dùng EventTarget trong JavaScript để nhìn thấy từng bước; đây là mô hình event trong cùng một runtime, không phải message broker truyền giữa các server.

## 1. Xác định ba vai trò

Subject là nơi phát event. Observer là callback lắng nghe. Subscription là việc nối hai bên bằng event type và callback. Trong ví dụ, taskEvents là subject và onTaskChanged là observer.

Tên task-changed nên diễn tả một sự kiện đã xảy ra. Nếu thao tác lưu database thất bại, không nên phát event này như thể cập nhật đã hoàn tất.

## 2. Chạy ví dụ trong browser console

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

Kết quả console cần có đúng một dòng `Updated task: task-42`. addEventListener chỉ đăng ký, chưa chạy callback. dispatchEvent phát event mang detail.id; callback đọc id đó. removeEventListener kết thúc subscription.

Sau khi đoạn trên chạy, thử dispatch thêm task-changed với id khác. Console không được có thêm dòng từ callback đã gỡ. Đó là cách kiểm tra cleanup bằng hành vi, thay vì chỉ thấy một dòng removeEventListener trong source.

## 3. Callback cũ và callback mới không giống nhau

Hai biểu thức `() => console.log('changed')` tạo hai function khác nhau. Nếu đăng ký bằng một arrow function rồi gỡ bằng một arrow function mới, listener ban đầu vẫn còn. Giữ reference callback và cùng capture setting như [removeEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener) yêu cầu.

Lỗi này thường biểu hiện sau khi mở/đóng màn hình nhiều lần: một thao tác tạo nhiều thông báo. Muốn tái hiện, thực hiện cùng chu kỳ mount/unmount rồi đếm phản hồi khi phát một event.

## 4. Đưa subscription vào vòng đời màn hình

Trong React, subscription đến đối tượng bên ngoài là một tình huống phù hợp để dùng effect: đăng ký khi effect chạy và trả cleanup gỡ đúng listener. EventTarget dùng chung cần có identity ổn định; tạo mới trong mọi render có thể khiến bên phát và bên nghe làm việc với hai object khác nhau.

Tuy vậy, callback cha-con trực tiếp vẫn dễ theo dõi cho tương tác cục bộ. Không cần tạo event bus toàn ứng dụng chỉ để button báo cho form chứa nó.

## 5. Biết những gì ví dụ không bảo đảm

Event phát trước khi listener đăng ký sẽ không được lưu lại để phát lại. Reload trang làm mất subscription trong bộ nhớ. EventTarget không phải database, hàng đợi bền vững hoặc hệ thống retry job. Nếu nghiệp vụ yêu cầu email chắc chắn được gửi sau khi transaction thành công, cần thiết kế queue/outbox phù hợp thay vì dựa vào event browser.

## 6. Giữ luồng event có thể truy vết

Ghi rõ tên event, cấu trúc detail, nơi phát và chủ sở hữu cleanup. Với payload lớn, cân nhắc chỉ phát id để bên nhận đọc dữ liệu theo một nguồn thống nhất. Kiểm tra một listener, nhiều listener, không listener và listener đã hủy. Mục tiêu là giảm coupling mà vẫn biết được vì sao một thay đổi xảy ra.

## Tài liệu tham khảo

- [MDN — EventTarget](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget)
- [MDN — removeEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)
