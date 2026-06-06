# Cài đặt
nvm : Quản lý version node js
Nodejs: cài thông quan nvm (recommend) hoặc cài trực tiếp
Git: Quản lý source code ở máy cá nhân
Github: share code
Visual studio code: code editor, dùng để code cho đẹp và tiện


# Playwright 
    1. Playwright là gì
        Là 1 framework do microsoft phát triển
        web: https://playwright.dev/
        Ra đời 31/1/2020
    2. Ưu điểm
        Cross browser- hỗ trợ lên tới 143 phiên bản trình duyệt
        Cross platform window, linux, mac
    3. Tại sao lại học Playwright Typescript
        Dễ cài đặt
        Cú pháp đơn giản, Dễ hiểu
        Up to date, Framework trending
        Tính năng xịn sò: auto-wait, Code-gen, Web-first assertion, auto-retry assertion giúp giảm flaky tests (lúc pass, lúc fail)
        Report đầy đủ thông tin
            - Pass/fail theo từng loại trình duyệt
            - Chi tiết ở từng thời điểm:“gọi API nào”, “response trả về gì”, “ứng với dòng code nào

# Git & GitHub
## Cấu hình Git
    git config --global user.name "Tên bạn"
    git config --global user.email "email của bạn"
    git config --global init.defaultBranch main

## Kết nối với GitHub
    Tạo SSSH key
        ssh-keygen -t rsa -b 4096 -C "nguyetnhu.cmc@gmail.com"
    Lấy nội dung ssh key : cat~/.ssh/id_rsa.pub
    Truy cập: https://github.com/settings/ssh/new để thêm ssh key

# Cài đặt Playwright
    Tạo thư mục mới, ví dụ My-Playwright
    Mở thư mục bằng vs Code
    Open terminal tới thư mục và chạy lệnh: npm init playwight@latest
    Enter mặc định ở các bước cài đặt, text happy hacking hiển thị sau khi hoàn thành cài đặt

# Đưa code lên GitHub
    Git push origin main
        Tạo repo 
            Khởi tạo repo: git init
            Tạo repo GitHub và liên kết tới repo local: git remote add origin <ssh_link>

            Thêm file vào staging: git add .
            Commit file: git commit -m "message"
            Push code: git push origin main 
            

