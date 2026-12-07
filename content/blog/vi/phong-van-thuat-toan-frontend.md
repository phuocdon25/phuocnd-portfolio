---
title: "Ôn thuật toán JavaScript: Map, Set và cách kiểm tra kết quả"
excerpt: "Bài ôn tập cho Frontend Developer với ví dụ gom nhóm dữ liệu, xử lý trùng lặp và lựa chọn test case."
date: "2024-07-10"
updated: "2026-12-07"
category: "JavaScript"
---

Những bài toán gom nhóm và loại trùng xuất hiện ngay trong UI: chia task thành các cột, tổng hợp trạng thái hoặc ghép dữ liệu từ nhiều trang API. Điểm quan trọng không chỉ là nhớ Map hay Set, mà là xác định kết quả đúng trước khi viết vòng lặp.

Bài này dùng JavaScript thuần, chạy được trong browser console hoặc Node hiện đại. Đây là bài luyện tập có dữ liệu mẫu, không phải tường thuật một buổi phỏng vấn cá nhân.

## 1. Chốt yêu cầu gom nhóm

Đầu vào là mảng task có id và status hợp lệ. Đầu ra là Map từ status sang danh sách id, giữ thứ tự status xuất hiện lần đầu và thứ tự task trong từng nhóm. ID trùng vẫn được giữ ở bước này; loại trùng là bài toán riêng.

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
```js
const tasks = [
  { id: 'a', status: 'todo' },
  { id: 'b', status: 'done' },
  { id: 'c', status: 'todo' },
];
console.log([...groupByStatus(tasks)]);
// [['todo', ['a', 'c']], ['done', ['b']]]
```

Khi gặp task a, chưa có todo nên tạo mảng mới rồi thêm a. Gặp b thì tạo nhóm done. Gặp c thì lấy lại mảng todo đã có và thêm c. Hai task khác status không bị đưa nhầm vào cùng nhóm.

`bucket.push` chỉ sửa mảng nhóm mới tạo, không sửa object task hoặc mảng input. Việc phân biệt object nào bị thay đổi quan trọng hơn nhận xét chung chung rằng “push là không được dùng”.

## 2. Đọc được chi phí của cách giải

Vòng lặp thăm mỗi task một lần, thực hiện các thao tác Map để tra và ghi nhóm. Bộ nhớ phụ lưu các nhóm cùng toàn bộ id đầu ra, nên tăng theo số task. Không cần lặp toàn mảng cho từng status đã biết trước.

[MDN Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) mô tả insertion order và yêu cầu hiệu năng truy cập trung bình sublinear; đừng biến mô tả đó thành cam kết mọi thao tác trên mọi engine đều có thời gian cố định tuyệt đối.

## 3. Set không tự loại object cùng nội dung

`new Set([{id:'a'}, {id:'a'}]).size` là 2 vì hai object khác reference. Nếu yêu cầu là duy nhất theo id, phải so sánh chính id. Ở đây chọn quy tắc giữ bản xuất hiện đầu tiên:

```js
function uniqueById(tasks) {
  const seen = new Set();
  return tasks.filter(task => {
    if (seen.has(task.id)) return false;
    seen.add(task.id);
    return true;
  });
}
// uniqueById([{id: 'a', title: 'First'}, {id: 'a', title: 'Later'}])
// -> [{id: 'a', title: 'First'}]
```

Nếu sản phẩm muốn bản cuối thắng vì dữ liệu mới hơn, hàm này không đáp ứng. Cần đổi thuật toán hoặc dùng Map theo id và làm rõ thứ tự đầu ra. Không có một cách “deduplicate đúng” độc lập với yêu cầu giữ bản nào.

## 4. Thử các ca mà đáp án trông có vẻ đúng vẫn sai

| Input | Điều cần assert |
| --- | --- |
| Mảng rỗng | Không có nhóm hoặc task nào |
| a/todo, b/done, c/todo | todo chứa đúng a,c; done chỉ chứa b |
| Hai task id a với title khác | uniqueById giữ title đầu theo hợp đồng |
| Hai id 1 và '1' | Được xem là hai key khác nếu chưa chuẩn hóa |
| Task thiếu status | Cần quyết định reject hay gom nhóm riêng trước khi dùng production |

Assert cả giá trị và thứ tự, không chỉ độ dài. Chụp input trước khi chạy để phát hiện mutation ngoài ý muốn. Với code trong bài, input hợp lệ là điều kiện đầu vào; lớp parse/validation cho payload API chưa được triển khai.

## 5. Đem cách suy nghĩ này vào công việc

Trước một bài toán transform dữ liệu, hãy viết ví dụ nhỏ có đáp án bằng tay, chỉ rõ duplicate policy và dữ liệu thiếu. Sau đó chọn cấu trúc phù hợp rồi kiểm tra các trường hợp biên. Một lời giải ngắn nhưng giấu yêu cầu sẽ khó bảo trì hơn lời giải giải thích được vì sao từng record có mặt trong kết quả.

## Tài liệu tham khảo

- [MDN — Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [MDN — Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
