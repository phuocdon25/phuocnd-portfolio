---
title: "AWS S3: Upload bằng Presigned URL và IAM Least Privilege"
excerpt: "Hiểu vai trò của backend trong luồng upload trực tiếp lên S3 và phạm vi quyền của URL có chữ ký."
date: "2026-12-07"
category: "Cloud · AWS"
updated: "2026-12-07"
---

Khi người dùng upload ảnh, có thể cho file đi thẳng từ browser lên S3 để application server không phải chuyển tiếp toàn bộ bytes. Backend vẫn giữ vai trò quyết định ai được upload, key nào được dùng và file nào được công khai.

Bài này thiết kế upload ảnh vào bucket private bằng AWS SDK for JavaScript v3. Cần tài khoản AWS, bucket thử nghiệm, region và server có IAM role/credentials phù hợp. Các ví dụ là phần tích hợp, không tự tạo bucket hay triển khai một API hoàn chỉnh.

## 1. Tách ba bước: xin quyền, truyền file, xác nhận

Browser gửi loại file và mục đích upload tới backend đã xác thực. Backend kiểm tra quyền và tạo upload record pending gắn với user. Sau đó nó ký URL cho đúng object key, trả URL cho browser để PUT bytes trực tiếp tới S3.

Upload xong, browser gọi bước finalize bằng upload ID. Server phải tra upload record của người gọi, kiểm tra object và chỉ đánh dấu usable khi đạt chính sách. Đừng nhận một key bất kỳ từ client rồi gắn ngay vào avatar.

## 2. Giới hạn quyền của bên ký

Policy mẫu dưới đây chỉ mô tả quyền PutObject vào một prefix. Thay tên bucket trước khi áp dụng; nó không bao gồm quyền đọc object, KMS hay các bước hậu kiểm khác.

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "s3:PutObject",
    "Resource": "arn:aws:s3:::YOUR_PRIVATE_BUCKET/uploads/*"
  }]
}
```

Quyền user của ứng dụng và quyền IAM là hai lớp khác nhau. IAM role cho phép server ký upload vào prefix; backend vẫn phải kiểm tra user nào được cấp key nào. [IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) khuyến nghị least privilege và temporary credentials thay vì nhúng access key dài hạn vào frontend.

## 3. Tạo URL bằng object key do server chọn

```js
// Server-side helper; npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
import { randomUUID } from "node:crypto";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({ region: process.env.AWS_REGION });

export async function signImageUpload(authorizedUserId, contentType) {
  const extensions = { "image/jpeg": "jpg", "image/png": "png" };
  const ext = extensions[contentType];
  if (!ext) throw new Error("Unsupported content type");
  if (!process.env.UPLOAD_BUCKET) throw new Error("Missing bucket");

  const key = `uploads/${encodeURIComponent(authorizedUserId)}/${randomUUID()}.${ext}`;
  const command = new PutObjectCommand({
    Bucket: process.env.UPLOAD_BUCKET,
    Key: key,
    ContentType: contentType,
  });
  const url = await getSignedUrl(s3, command, { expiresIn: 60 });
  return { key, url, contentType };
}
```

`authorizedUserId` phải lấy từ session đã kiểm tra, không lấy thẳng từ body. UUID tách upload mới khỏi object cũ. Không dùng filename của client làm toàn bộ key vì tên có thể trùng hoặc chứa cấu trúc đường dẫn không mong muốn.

Helper chỉ allowlist Content-Type khai báo; nó chưa xác minh bytes thật là ảnh và chưa áp giới hạn kích thước đáng tin cậy cho toàn bộ luồng. Nếu cần chặn kích thước từ bước nhận file, chọn cơ chế upload có policy phù hợp; sau upload vẫn cần hậu kiểm theo yêu cầu sản phẩm.

## 4. Browser upload và cách xác nhận

Dùng fetch(url, {method: 'PUT', headers: {'Content-Type': contentType}, body: file}) với URL và contentType được cấp. Chỉ chuyển sang finalize khi response.ok. Nếu request bị CORS, kiểm tra AllowedOrigins, PUT và các header cần thiết trong bucket CORS; CORS không cấp IAM permission.

Ví dụ chưa triển khai finalize, quét file, xóa upload bỏ dở hay quyền đọc ảnh. Những phần này phải được bổ sung trước khi dùng làm luồng production.

## 5. Hiểu giới hạn bảo mật của URL

[AWS S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) nêu rõ URL có thể dùng nhiều lần trước khi hết hạn và upload cùng key có thể thay thế object. Vì vậy không gọi đây là token dùng một lần. Thời hạn còn phụ thuộc credentials ký URL.

Không log nguyên URL ký sẵn. Nếu cần chống thay đổi sau finalize, thiết kế bước chuyển object đã kiểm tra sang key xuất bản hoặc dùng cơ chế kiểm soát version phù hợp; chỉ đặt pending thành complete trong database chưa làm URL PUT hết hiệu lực.

## 6. Các ca kiểm tra trước khi đưa lên thật

Thử upload hợp lệ, Content-Type không nằm trong allowlist, URL hết hạn và user khác finalize upload. Kiểm tra object vẫn private khi chưa duyệt. Mọi lần thử cần bucket/prefix riêng có thể dọn dẹp; không dùng ảnh cá nhân thật để kiểm tra cơ chế quyền.

## Tài liệu tham khảo

- [AWS S3 — Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- [AWS IAM — Security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [AWS SDK for JavaScript v3 — S3 examples](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/javascript_s3_code_examples.html)
- [AWS S3 — CORS configuration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ManageCorsUsing.html)
