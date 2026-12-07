---
title: "GitHub SSH: Tách tài khoản cá nhân và công việc bằng Host Alias"
excerpt: "Tổ chức SSH key, Host Alias và repository identity để giảm nhầm lẫn khi làm việc với nhiều tài khoản GitHub."
date: "2024-07-12"
updated: "2026-12-07"
category: "Git & SSH"
---

Bạn có tài khoản GitHub công ty và cá nhân trên cùng máy. Đã đổi email commit sang email cá nhân nhưng push vẫn báo dùng tài khoản công ty. Nguyên nhân là hai thiết lập này trả lời hai câu hỏi khác nhau: ai là tác giả commit và ai đang xác thực kết nối GitHub.

Bài này dùng hai Host Alias để chọn key riêng cho từng repository, tránh đổi cấu hình mặc định mỗi lần chuyển dự án. Ví dụ áp dụng cho OpenSSH; các tên key và owner bên dưới cần thay bằng thông tin thật của bạn.

## 1. Phân biệt ba lớp cấu hình

`user.name` và `user.email` đi vào metadata commit. SSH key dùng để GitHub nhận diện tài khoản kết nối. Remote URL chỉ định repository đích và alias được dùng. Sửa một lớp không tự sửa hai lớp còn lại.

Ví dụ commit có email cá nhân nhưng remote trỏ qua key công ty vẫn có thể push bằng quyền công ty, nếu account đó được cấp quyền repo. Ngược lại, đăng nhập SSH thành công không chứng minh account có quyền ghi vào mọi repo.

## 2. Chuẩn bị key mà không ghi đè key cũ

Kiểm tra các public key đang có trước. Nếu cần tạo mới, dùng `ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_personal -C 'personal-github'` và chọn passphrase phù hợp. Không chạy lệnh nếu file đích đã tồn tại mà chưa hiểu đó là key nào.

Thêm nội dung file `.pub` vào đúng GitHub account qua Settings → SSH and GPG keys. File không có đuôi .pub là private key: không tải lên GitHub, không đưa vào repository và không gửi vào chat. Key công việc cần được giữ theo chính sách của công ty.

## 3. Thêm alias vào config hiện có

Ghép các block sau vào `~/.ssh/config`, không ghi đè toàn bộ file nếu đang có host khác:

```sshconfig
Host gh-personal
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_personal
  IdentitiesOnly yes

Host gh-work
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_work
  IdentitiesOnly yes
```

Host là tên bạn dùng trong remote, HostName mới là máy chủ thật. User vẫn là git, không phải username GitHub. IdentityFile chọn private key tương ứng; IdentitiesOnly giúp tránh dùng nhầm các identity khác từ agent. Cấu hình cụ thể nên đặt trước các default quá rộng theo [OpenSSH ssh_config](https://man.openbsd.org/ssh_config).

## 4. Kiểm tra account trước rồi mới đổi remote

```bash
ssh -T git@gh-personal
ssh -T git@gh-work

git remote -v
git remote set-url origin git@gh-personal:phuocdon25/example-repo.git
git config --local user.name "Your Name"
git config --local user.email "YOUR_VERIFIED_EMAIL"
git config --show-origin --get user.email
git ls-remote origin HEAD
```

Thực hiện trong đúng repository và thay example-repo, tên cùng email đã xác minh. Các lệnh git config dùng phạm vi local để không đổi danh tính của dự án khác. `ls-remote` chỉ đọc ref, giúp xác nhận đường đi tới repo mà chưa push.

Thông báo ssh -T phải chào đúng username tương ứng. GitHub không cung cấp shell; theo [hướng dẫn kiểm tra SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection), xác thực thành công vẫn có thể kết thúc bằng exit code 1. Đọc message thay vì coi mọi exit 1 là sai key.

## 5. Debug theo thông báo thực tế

Permission denied publickey: kiểm tra đường dẫn key, public key đã gắn đúng account và alias có được áp dụng. Repository not found: kiểm tra owner/repo và quyền account vừa xác thực. Nếu remote bắt đầu bằng https:// thì các Host Alias SSH này chưa tham gia kết nối; Git có thể đang dùng credential helper cho HTTPS.

`git config --show-origin` giúp tìm email đến từ file nào. Khi cần verbose SSH, xem phần chọn identity trên máy mình và tránh chia sẻ toàn bộ log có thông tin môi trường không cần thiết.

## 6. Giới hạn của thay đổi

Đổi config chỉ ảnh hưởng các commit mới; nó không viết lại tác giả commit cũ. Nếu lịch sử cũ có email sai, đó là một tác vụ riêng cần đánh giá tác động tới người cùng làm. Không force-push chỉ để thử kết nối SSH.

## Tài liệu tham khảo

- [GitHub — Generating an SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent)
- [OpenSSH — ssh_config](https://man.openbsd.org/ssh_config)
- [GitHub — Testing an SSH connection](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection)
