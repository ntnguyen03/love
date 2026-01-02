# Hướng dẫn deploy Node.js app

1. Cài đặt Node.js nếu chưa có: https://nodejs.org/
2. Mở terminal tại thư mục dự án này.
3. Chạy lệnh sau để cài đặt Express:

    npm install express

4. Chạy server:

    node server.js

5. Truy cập http://localhost:3000 trên trình duyệt để xem trang web.

## Deploy lên hosting
- Có thể deploy lên các dịch vụ như Heroku, Vercel, hoặc VPS.
- Đảm bảo chuyển toàn bộ thư mục `public` và file `server.js` lên server.
- Cài đặt các package cần thiết bằng `npm install` trước khi chạy.
