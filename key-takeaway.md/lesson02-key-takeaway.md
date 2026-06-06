# Git
## Giải thích câu lệnh 
git init : khởi tạo git trên thư mục. Sau khi khởi tạo git trên thư mục, toàn bộ các file sẽ nằm ở vùng working directory
git add <file_name> : Add 1 hoặc nhiều file sang vùng stagging
git add . : Add toàn bộ file sang vùng stagging
git commit -m "message" : commit các file ở vùng stagging sang vùng repository

## Bài toán
1. Tạo 1 thư mục mới không thuộc thư mục đã init git, ví dụ: lesson2
2. Tạo 3 file: file1.txt, file2.txt, file3.txt
3. Chạy lệnh git init : để khởi tạo git trên thư mục lesson2, sau khi khởi tạo toàn bộ file trên nằm ở vùng working directory
4. chạy lệnh git commit -m"init project" : commit đầu tiên- commit gốc
5. chạy lệnh git add file1.txt : add file1.txt sang vùng stagging
6. chạy lệnh git commit -m"add file1" : commit file1 sang vùng repository
7. chạy lệnh git commit -m"add file" : không có file nào ở vùng stagging để commit nên lệnh này chạy xong sẽ có dòng thông báo cho việc này.

# Branch
Mục đích: sinh ra các bản sao của bản gốc và có thể thay đổi trên nhánh.
Các lệnh về cơ bản về nhánh
    git branch // xem danh sách nhánh đang có
    git branch <tên nhánh> // tạo mới nhánh
    git switch <tên nhánh> // chuyển nhánh
    git checkout <tên nhánh> // chuyển nhánh
    git switch -c <tên nhánh> // đồng thời tạo nhánh mới và chuyển sang nhánh mới
    git branch -d <tên nhánh> // xóa nhánh