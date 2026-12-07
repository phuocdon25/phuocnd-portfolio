---
title: "React 19: Actions, Form State và Optimistic UI"
excerpt: "Tổng hợp những API quan trọng của React 19 và cách lựa chọn khi xây dựng form, mutation và giao diện phản hồi nhanh."
date: "2024-09-26"
updated: "2026-12-07"
category: "React"
---

Một form đổi tên cần nhiều hơn một button Save: phải đọc input, báo đang gửi, hiển thị lỗi và xác nhận thành công. Nếu xử lý rời rạc bằng nhiều boolean, rất dễ xuất hiện UI vừa “đang lưu” vừa “đã lưu”.

Bài này tập trung vào form Actions được giới thiệu trong React 19, không liệt kê mọi thay đổi của các phiên bản sau. Bạn có thể dùng React 19 với Vite để chạy ví dụ; nếu đặt trong Next.js App Router, thêm `'use client'` ở đầu file component.

## 1. Hiểu ba giá trị của useActionState

`useActionState` nhận action và state ban đầu, trả về state kết quả, hàm dispatch và trạng thái pending. Khi đưa dispatch vào `<form action={...}>`, React chuyển FormData cho action theo luồng form. Đối chiếu chữ ký trong [useActionState reference](https://react.dev/reference/react/useActionState).

Action có tham số đầu là state trước, tham số sau mới là payload. Một lỗi phổ biến là coi tham số đầu là FormData rồi gọi get(), khiến code lỗi ngay khi submit.

## 2. Chạy một demo không cần backend

Lưu component bên dưới vào app React 19 và render nó. Hàm saveName cố ý chỉ mô phỏng độ trễ, không gửi request và không lưu thông tin sau khi reload. Nhờ vậy có thể học UI state trước khi tích hợp API thật.

```tsx
import { useActionState } from 'react';

type Result = { ok: boolean; message: string };

async function saveName(_previous: Result, form: FormData): Promise<Result> {
  const name = String(form.get('name') ?? '').trim();
  if (name.length < 2) return { ok: false, message: 'Use at least 2 characters.' };
  await new Promise(resolve => setTimeout(resolve, 700));
  if (name === 'error') return { ok: false, message: 'Demo save failed. Try again.' };
  return { ok: true, message: `Demo accepted: ${name}` };
}

export default function ProfileForm() {
  const [result, submit, pending] = useActionState(saveName, {
    ok: false, message: '',
  });
  return (
    <form action={submit}>
      <label htmlFor="name">Display name</label>
      <input id="name" name="name" required />
      <button disabled={pending}>
        {pending ? 'Saving…' : 'Save'}
      </button>
      <p role="status">{result.message}</p>
    </form>
  );
}
```

Nhập Phước rồi bấm Save: trong khoảng chờ, button đổi thành Saving… và bị disable; sau đó hiện Demo accepted: Phước. Nhập đúng chuỗi error để mô phỏng lỗi nghiệp vụ. Input bị xóa sau một form action hoàn tất là hành vi cần cân nhắc khi thiết kế form uncontrolled; với sản phẩm thật, quyết định rõ dữ liệu nào phải giữ lại sau lỗi.

## 3. Tách lỗi có thể dự đoán và lỗi bất ngờ

Tên quá ngắn là lỗi người dùng có thể sửa, nên action trả state có message. Khi thay phần giả lập bằng fetch, kiểm tra response.ok và map lỗi field từ backend. Lỗi network cần được bắt để trả phản hồi hữu ích, đồng thời giữ logging phù hợp cho điều tra.

Validation phía client không thay validation và authorization phía server. Action chạy trong browser của ví dụ này không tự trở thành Server Action và không có quyền truy cập database.

## 4. Khi nào cần useFormStatus hoặc useOptimistic?

Nếu button submit nằm sâu trong component riêng, useFormStatus của react-dom có thể đọc trạng thái form cha. Hook phải được dùng ở component nằm trong form liên quan; gọi nó ở component tạo ra form không tự đọc được form đó.

useOptimistic hữu ích khi muốn tạm hiển thị một thay đổi trước khi server xác nhận. Ví dụ đánh dấu task done ngay, nhưng nếu server từ chối, UI phải quay về trạng thái có căn cứ và báo lỗi. Chỉ dùng optimistic UI khi đã xác định được cách reconcile; đừng đổi giao diện rồi bỏ qua kết quả ghi.

## 5. Các thao tác cần tự thử

Thử tên hợp lệ, một ký tự, chuỗi toàn khoảng trắng, error và bấm liên tục khi đang chờ. Với bản có API, thử mạng chậm và mất mạng. Kiểm tra message được đọc bởi assistive technology, button quay lại trạng thái có thể dùng và người dùng có thể sửa để gửi lại.

Actions giúp tổ chức luồng tương tác, nhưng hợp đồng API và trạng thái thất bại vẫn cần được thiết kế. Đó là phần quyết định form có dễ dùng trong điều kiện thực tế hay không.

## Tài liệu tham khảo

- [React Team — React 19 stable](https://react.dev/blog/2024/12/05/react-19)
- [React — useActionState](https://react.dev/reference/react/useActionState)
