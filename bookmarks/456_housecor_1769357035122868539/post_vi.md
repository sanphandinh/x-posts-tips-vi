# Tôi thường cấu hình @playwrightweb để chạy các test end-to-end (E2E) và test dùng mock riêng biệt.

- **Tác giả:** Cory House (@housecor)
- **Thời gian:** 2024-03-17 20:36:04 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/housecor/status/1769357035122868539
- **Loại:** thread (2 bài)

## Bài 1/2

Tôi thường cấu hình @playwrightweb để chạy các test end-to-end (E2E) và test dùng mock riêng biệt.

Cách làm như sau:
1. Đặt các test e2e và test dùng mock vào các thư mục riêng biệt.

2. Tạo hai npm script riêng biệt. Thứ nhất, `playwright:e2e` khởi động ứng dụng và chạy các test trong thư mục e2e. Thứ hai, `playwright:mocked` chạy bản build prod (để các test chạy nhanh), chạy các test trong thư mục mocked, và khởi động Mock Service Worker (@ApiMocking) để mock tất cả các endpoint của chúng ta.

3. Cấu hình lệnh webserver của Playwright để đọc một biến môi trường (env var), để Playwright có thể khởi động ứng dụng có hoặc không có mock. Biến môi trường này được đặt trong các npm script được nhắc đến ở bước 2.

Kết quả: Các test E2E đảm bảo mỗi trang tải thành công và hiển thị nội dung cơ bản như kỳ vọng, như header và tiêu đề trang. Các test dùng mock đảm bảo mọi tính năng hoạt động như kỳ vọng với dữ liệu mock. 🔥

Đây là đoạn code liên quan:

![// package.json scripts
"start": "vite --port 3000 --open --strictPort",
"start-mocked": "cross-env VITE_ENABLE_MOCKS=TRUE npm run start",
"build": "tsc && vite build",
"build-and-serve-with-mocks": "cross-env VITE_ENABLE_MOCKS=TRUE npm run build && serve build -s",
"playwright:e2e": "playwright test e2e",
"playwright:mocked": "cross-env START_APP_COMMAND=build-and-serve-with-mocks playwright test mocked", 
"playwright:ci": "npm run playwright:mocked && npm run playwright:e2e",
  
// playwright.config.json
/* Run local dev server before starting the tests */
webServer: {
  command: "npm run " + (process.env.START_APP_COMMAND ?? "start"),
  port: 3000,
},](image_01.jpg)

## Bài 2/2

Vấn đề: Nếu tôi muốn cấu hình Playwright để sử dụng các phản hồi mock khác nhau cho một test cụ thể thì sao?

Giải pháp: playwright-msw

https://www.npmjs.com/package/playwright-msw
