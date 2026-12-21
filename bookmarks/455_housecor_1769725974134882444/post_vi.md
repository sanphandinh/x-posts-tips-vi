# Tôi kiểm thử các ứng dụng web bằng 3 loại test:

- **Tác giả:** Cory House (@housecor)
- **Thời gian:** 2024-03-18 21:02:06 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/housecor/status/1769725974134882444
- **Loại:** post

Tôi kiểm thử các ứng dụng web bằng 3 loại test:

1. End-to-end (E2E) - Mục tiêu: Kiểm tra nhanh (smoke test) mỗi trang để đảm bảo nó tải thành công. Chỉ kiểm tra các phần tử tĩnh. Tránh kiểm tra bất cứ thứ gì có thể thay đổi. Không dùng mock. Thường dùng @playwrightweb hoặc @Cypress_io.

2. Test tích hợp (Integration test): Mục tiêu: Kiểm thử chi tiết các tính năng và luồng công việc với các endpoint được mock thông qua @ApiMocking. Thường dùng @playwrightweb hoặc @Cypress_io.

3. Test đơn vị (Unit test) - Mục tiêu: Đảm bảo một hàm hoặc một component đơn lẻ hoạt động. Thường dùng @vitest_dev và tập trung vào các hàm thuần túy (pure functions). Dùng Vitest với @TestingLib và jsdom để kiểm thử các component React một cách độc lập. Tôi thường chỉ viết unit test cho các component React có thể tái sử dụng. Đôi khi tôi hướng các unit test đó vào một story của @storybookjs (để tôi biết story đó hoạt động, và có phản hồi trực quan)
