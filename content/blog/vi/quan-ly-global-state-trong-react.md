---
title: "State Management trong React: Local State, Reducer và Context"
excerpt: "Phân biệt state cục bộ và state dùng chung; tổ chức reducer, context và derived state theo phạm vi sử dụng."
date: "2024-08-02"
updated: "2026-12-07"
category: "React"
---

Trong màn hình task, ô tìm kiếm, dialog chỉnh sửa, danh sách từ API và theme đều là “state”, nhưng chúng không có cùng phạm vi hay vòng đời. Đưa tất cả vào một global store ngay từ đầu thường làm việc tìm nguồn cập nhật khó hơn.

Bài này thiết kế một bảng task nhỏ. Mục tiêu là biết giá trị nào cần lưu, đặt ở đâu và khi nào Reducer + Context thực sự có ích.

## 1. Vẽ bản đồ state trước khi chọn thư viện

| Giá trị | Nơi bắt đầu hợp lý trong ví dụ |
| --- | --- |
| Nội dung đang gõ trong dialog | Local state của dialog |
| status filter có thể chia sẻ bằng URL | Search parameter |
| Tasks đang chỉnh trong một màn hình | State ở màn hình hoặc provider của màn hình |
| Kết quả API và trạng thái làm mới | Lớp quản lý server data có quy tắc cache |
| Theme toàn ứng dụng | Provider dùng chung |

Đây là hướng tổ chức cho tình huống mẫu. Nếu người dùng cần reload vẫn giữ filter, local state thuần không đáp ứng yêu cầu đó; URL hoặc lưu trữ có chủ đích mới phù hợp.

## 2. Loại bỏ bản sao dễ lệch nhau

Giả sử đã có tasks và selectedId. Tính selectedTask bằng tasks.find trong render, thay vì lưu thêm một object selectedTask. Khi title của task được sửa, giá trị được chọn sẽ đọc từ danh sách mới, không giữ bản sao title cũ.

Tương tự, số task done có thể tính bằng filter().length. Chỉ tối ưu việc tính khi đo thấy cần; đừng thêm effect để đồng bộ từng giá trị suy ra. [React State Structure](https://react.dev/learn/choosing-the-state-structure) giải thích nguyên tắc tránh redundant state.

## 3. Gom quy tắc cập nhật vào reducer

```js
function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added':
      if (tasks.some(task => task.id === action.task.id)) return tasks;
      return [...tasks, action.task];
    case 'statusChanged':
      return tasks.map(task => task.id === action.id
        ? { ...task, status: action.status }
        : task);
    case 'removed':
      return tasks.filter(task => task.id !== action.id);
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
```

Ví dụ cố ý bỏ qua add trùng id và báo lỗi với action không biết. Đó là hợp đồng của reducer này. Nếu sản phẩm muốn merge task trùng, cần đổi yêu cầu và test tương ứng.

`map` chỉ tạo object mới cho task đổi status. Mảng input không bị sửa trực tiếp. Reducer không gọi API hoặc sinh id ngẫu nhiên; những việc đó diễn ra ở event handler/service rồi gửi action chứa dữ liệu đã xác định.

## 4. Dùng Context khi nhiều nhánh cùng cần truy cập

Với TypeScript, bổ sung các type vào reducer như ghi trong ví dụ, rồi đặt provider quanh đúng màn hình task:

```tsx
import { createContext, useContext, useReducer } from 'react';
import type { Dispatch, ReactNode } from 'react';

type Task = { id: string; title: string; status: string };
type Action =
  | { type: 'added'; task: Task }
  | { type: 'statusChanged'; id: string; status: string }
  | { type: 'removed'; id: string };
// Give tasksReducer the parameters (tasks: Task[], action: Action).
const TasksContext = createContext<Task[] | null>(null);
const DispatchContext = createContext<Dispatch<Action> | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  return (
    <TasksContext.Provider value={tasks}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const tasks = useContext(TasksContext);
  if (tasks === null) throw new Error('Wrap this screen in TasksProvider');
  return tasks;
}
```

Component đọc danh sách gọi useTasks(). Component sửa task có thể đọc DispatchContext qua custom hook có cùng kiểm tra null, rồi dispatch statusChanged. Provider không cần bọc toàn ứng dụng chỉ vì một màn hình dùng nó.

Context truyền giá trị qua cây component, còn reducer quy định cách chuyển state. Tách hai context giúp component chỉ dùng dispatch không phải phụ thuộc trực tiếp vào giá trị tasks; đó không phải bảo đảm mọi component trong cây sẽ không render lại.

## 5. Kiểm tra việc chuyển state

Bắt đầu với task a/todo và b/done. Gửi statusChanged cho a thành done: b phải giữ nguyên, input ban đầu vẫn todo cho a. Gửi removed với id không tồn tại: nội dung danh sách không mất task nào. Thêm id trùng: danh sách vẫn có một bản ghi theo hợp đồng mẫu.

Nếu API cũng cập nhật cùng danh sách, xác định rõ dữ liệu nào là authoritative và khi nào reconcile. Tránh duy trì một bản trong query cache và một bản global khác mà không có quy tắc đồng bộ.

## Tài liệu tham khảo

- [React — Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure)
- [React — Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)
