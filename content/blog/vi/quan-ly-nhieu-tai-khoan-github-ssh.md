---
title: "GitHub SSH: Tách tài khoản cá nhân và công việc bằng Host Alias"
excerpt: "Tổ chức SSH key, Host Alias và repository identity để giảm nhầm lẫn khi làm việc với nhiều tài khoản GitHub."
date: "2024-07-12"
updated: "2026-12-07"
category: "Git & SSH"
---

> Bài tổng hợp kỹ thuật, biên soạn lại từ các tài liệu được dẫn nguồn trong bài.

SSH key quyết định tài khoản được dùng để xác thực kết nối, còn `user.name` và `user.email` xác định danh tính ghi trong commit. Hai phần cần được cấu hình riêng để tránh hiểu nhầm rằng đổi email commit sẽ đổi tài khoản đăng nhập.

## Chuẩn bị key riêng

Theo [GitHub Docs](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent), hãy kiểm tra key hiện có trước khi tạo key mới. Dùng tên file khác nhau để tránh ghi đè và chỉ thêm public key vào đúng tài khoản GitHub; private key cần được giữ kín.

## Đặt Host Alias

Ví dụ cấu hình trong `~/.ssh/config`:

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

`HostName` vẫn trỏ đến GitHub; alias cho phép chọn key theo đường dẫn remote. Ý nghĩa các directive được mô tả trong [OpenSSH ssh_config](https://man.openbsd.org/ssh_config).

```bash
git remote set-url origin git@gh-personal:phuocdon25/example-repo.git
```

Lệnh trên chỉ là ví dụ cho repository có sẵn; thay owner và tên repo cho đúng dự án. Trong từng repository, kiểm tra thêm `git config user.email` và `git remote -v` trước khi push.

## Kiểm tra kết nối

Dùng `ssh -T git@gh-personal` và alias công việc tương ứng. Đối chiếu tên tài khoản trong thông báo xác thực theo [hướng dẫn kiểm tra SSH của GitHub](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection).

## Tài liệu tham khảo

- [GitHub — Generating an SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent)
- [OpenSSH — ssh_config](https://man.openbsd.org/ssh_config)
- [GitHub — Testing an SSH connection](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection)
