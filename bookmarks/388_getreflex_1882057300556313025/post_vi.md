# Hãy xây dựng một ứng dụng RAG dùng DeepSeek-R1 chạy cục bộ (100% mã nguồn mở):

- **Tác giả:** Reflex (@getreflex)
- **Thời gian:** 2025-01-22 20:26:42 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/getreflex/status/1882057300556313025
- **Loại:** thread (9 bài)

## Bài 1/9

Hãy xây dựng một ứng dụng RAG dùng DeepSeek-R1 chạy cục bộ (100% mã nguồn mở):

## Bài 2/9

1. Hãy xem ứng dụng RAG mà chúng ta đang xây dựng!

Ứng dụng này cho phép bạn tải lên các file PDF và trò chuyện với chúng bằng mô hình DeepSeek-R1 chạy cục bộ.

Được xây dựng hoàn toàn bằng Python với Reflex https://x.com/getreflex/status/1882057301391000021/video/1

[![Video](image_01.jpg)](https://x.com/getreflex/status/1882057301391000021)

*Video (51s) — bấm vào ảnh để xem trên X.*

## Bài 3/9

2. Trạng thái phía backend

Định nghĩa các biến trạng thái để quản lý cuộc trò chuyện, việc tải file lên và cơ sở kiến thức.

Phương thức setup_llamaindex khởi tạo LlamaIndex với các mô hình tùy chỉnh và một mẫu prompt. Nó cũng tải các tài liệu đã tải lên từ thư mục, lập chỉ mục cho chúng và thiết lập một công cụ truy vấn https://x.com/getreflex/status/1882057302548578507/photo/1

![](image_02.jpg)

## Bài 4/9

3. Tiếp theo, hãy xử lý việc tải file lên & xử lý các câu hỏi!

Phương thức handle_upload lưu các file, mã hóa chúng, thêm vào cơ sở kiến thức, & khởi tạo LlamaIndex để truy vấn.

Phương thức process_question lấy các câu trả lời dạng streaming từ LlamaIndex, cập nhật các cuộc trò chuyện theo thời gian thực. https://x.com/getreflex/status/1882057304981262543/photo/1

![](image_03.jpg)

## Bài 5/9

4. Giờ hãy làm việc với frontend

Hãy bắt đầu bằng cách định nghĩa thanh bên!

Nó cho phép người dùng tải PDF lên, hiển thị bản xem trước và hiển thị các file trong cơ sở kiến thức. Thành phần này đảm bảo việc xử lý file liền mạch và thiết kế trực quan. https://x.com/getreflex/status/1882057307690868932/photo/1

![](image_04.jpg)

## Bài 6/9

5. Tiếp theo, hãy định nghĩa thanh hành động!

Thành phần này cho phép người dùng gửi tin nhắn bằng cách nhập các câu truy vấn của họ.

Nó bao gồm một trường nhập để nhập prompt, một nút gửi và phản hồi về trạng thái xử lý của ứng dụng. https://x.com/getreflex/status/1882057310610079804/photo/1

![](image_05.jpg)

## Bài 7/9

6. Tiếp theo, hãy định nghĩa các thành phần chat, message và pdf_preview.

Chúng hiển thị cuộc hội thoại, hiển thị từng tin nhắn hỏi đáp riêng lẻ và kết xuất PDF đã tải lên. Cùng nhau, chúng tạo nên giao diện trò chuyện tương tác. https://x.com/getreflex/status/1882057313663475940/photo/1

![](image_06.jpg)

## Bài 8/9

7. Cuối cùng, xây dựng Giao diện chính

Giờ chúng ta đưa mọi thứ lại với nhau! Hàm index gắn kết thanh bên, giao diện trò chuyện và thanh hành động thành giao diện người dùng chính. https://x.com/getreflex/status/1882057316414947582/photo/1

![](image_07.jpg)

## Bài 9/9

Xem code tại đây: https://github.com/reflex-dev/reflex-llm-examples

🔗 [GitHub - reflex-dev/reflex-llm-examples](https://t.co/6hKggnGRau)

> Đóng góp cho quá trình phát triển của reflex-dev/reflex-llm-examples bằng cách tạo một tài khoản trên GitHub.
