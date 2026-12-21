# Gần đây dùng Opus và Astra viết không ít UI, phát hiện một bí quyết tránh AI slop và làm giao diện đẹp hơn:

- **Tác giả:** Zihua (@luinlee)
- **Thời gian:** 2026-10-22 08:49:44 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/luinlee/status/2113085361836744764
- **Loại:** thread (3 bài)

## Bài 1/3

Gần đây dùng Opus và Astra viết không ít UI, phát hiện một bí quyết tránh AI slop và làm giao diện đẹp hơn:

Trong AGENTS.md thêm vào “Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.”
(Bản dịch: “Tránh các nhãn phụ và mô tả không cần thiết. Hãy để bố cục tự giải thích.”)

## Bài 2/3

Không thêm cái này, hai model này (đặc biệt là Opus) tạo ra trang thường có đủ loại chữ kiểu slogan khó hiểu, hơn nữa giao diện rất dễ trở nên giống sách hướng dẫn sử dụng. Phần lớn thời gian những chữ mang tính giải thích này có thể tránh bằng thiết kế tốt hơn. Câu này có thể khiến model dành thời gian suy nghĩ về UI/UX, chứ không phải thêm giải thích cho mọi vấn đề mơ hồ

## Bài 3/3

Cũng có thể thử công cụ AI code review https://heydeer.ai mà chúng tôi làm để ràng buộc: tạo một check file để yêu cầu khi review tránh secondary labels and descriptions là được (cụ thể có thể để coding agent của bạn xem https://heydeer.ai/docs/check).

🔗 [Agent AI Code Review Chính Xác Nhất · HeyDeer · Dùng Thử Miễn Phí](https://t.co/nJOKqvvAcZ)

> HeyDeer là một agent AI code review cho GitHub pull request, với độ chính xác cao nhất trong chế độ xem mặc định của ReviewBench. Nó bắt được các vấn đề thật trong mọi PR trước khi chúng được phát hành và sửa chúng theo yêu cầu.
