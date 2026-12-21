# Đội quân agent @openclaw này vận hành cả một công ty với 400 đô la/tháng. Đây là cấu trúc chính xác cần làm theo

- **Tác giả:** Jacob Klug (@Jacobsklug)
- **Thời gian:** 2026-03-05 20:32:04 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Jacobsklug/status/2029550513747112377
- **Loại:** post

Đội quân agent @openclaw này vận hành cả một công ty với 400 đô la/tháng. Đây là cấu trúc chính xác cần làm theo.

(bookmark để xem sau)

1/ Lõi

→ Jarvis (bộ não)
→ Model: Opus 4.6 qua Claude Max OAuth
→ Tự động chuyển mọi tác vụ đến đúng sub-agent. URL YouTube đi vào, nó chuyển cho Clipper. Báo cáo nghiên cứu đến, nó chuyển cho Scribe. Toàn bộ logic điều phối tác vụ nằm trong các file MD có cấu trúc mà agent đọc từ đó.

2/ Nghiên cứu

→ Atlas (chuyên viên nghiên cứu sâu)
→ Model: Claude qua OAuth
→ API: Brave Search, X API, FireCrawl
→ Cron: Mỗi 1 giờ
→ Chạy nghiên cứu sâu trên X, Reddit và web không ngừng nghỉ. Được huấn luyện theo framework viral của MrBeast từ mọi podcast anh ấy làm về phân tích YouTube, cộng thêm cấu trúc bài viết viral của Dan Koe. Xuất ra các báo cáo nghiên cứu và một file MD playbook viral tổng mà đội nội dung lấy ra dùng.

3/ Nội dung

→ Scribe (người viết quảng cáo)
→ Model: GLM 5
→ Cron: Mỗi 3 giờ
→ Lấy nghiên cứu từ Atlas và viết các bài nháp khớp với giọng điệu và phong cách của nhà sáng lập.

→ Trendy (người săn xu hướng)
→ Model: GLM 4.7
→ API: X API
→ Cron: Mỗi 2 giờ
→ Quét X và Reddit để tìm chủ đề đang thịnh hành và các mẫu viral. Báo cáo kết quả lại để Scribe có thể viết nội dung kịp thời xoay quanh những gì đang hiệu quả ngay lúc này.

4/ Thiết kế

→ Image Designer
→ Model: Nano Banana Pro (Google API)
→ Tạo hình ảnh theo yêu cầu.

→ Video Producer
→ Model: Higgs Field API + Brok Imagine API
→ Tạo video UGC bằng AI và nội dung video.

→ Motion Designer
→ Model: Claude Code (OAuth) + Remotion
→ Sản xuất đồ hoạ chuyển động và nội dung hoạt hình.

5/ Phát triển

→ Clawed (lập trình viên cao cấp)
→ Model: Claude Code (OAuth) + Codex 5.3 (API)
→ Cron: Mỗi đêm lúc 11 giờ tối
→ Rà soát toàn bộ codebase, xác định những gì còn thiếu, và gửi pull request trước buổi sáng. Tính năng đầu tiên nó từng xây là một mục FAQ mà nó nhận ra trang chủ cần. Nó khởi tạo nhiều agent bên trong Claude Code để một con rà soát, một con xây dựng, một con xử lý bảo mật song song.

→ Sentinel (người rà soát code + giám sát lỗi)
→ Model: LLM riêng (đóng vai lớp rà soát thứ hai)
→ Cron: Mỗi 2 giờ
→ Rà soát mọi pull request từ Clawed trước khi bất cứ thứ gì được merge vào GitHub. Cũng giám sát môi trường production để phát hiện lỗi và sự cố do người dùng báo cáo.

6/ Tăng trưởng

→ Atlas + Scribe làm việc cùng nhau
→ Atlas tìm các thread Reddit nơi mọi người phàn nàn về đối thủ hoặc xin gợi ý công cụ clipping. Scribe soạn câu trả lời. Nhà sáng lập sao chép và đăng. Chỉ riêng quy trình này đã mang về hơn 450 người dùng cho SaaS với chi phí quảng cáo bằng không.

7/ Vận hành

→ Clipper (agent cắt clip)
→ API: Poster API
→ Theo yêu cầu (được Jarvis kích hoạt khi một URL YouTube được dán vào)
→ Lấy URL YouTube, cắt clip, thêm phụ đề, và tự động lên lịch đăng lên các kênh mạng xã hội.

→ Ryder (hỗ trợ giờ hành chính 9 đến 5)
→ Theo yêu cầu
→ Xử lý các tác vụ cho công việc ban ngày của nhà sáng lập. Viết bài, nghiên cứu, hỗ trợ công việc hằng ngày.

Phân tích chi tiết: 6 agent chạy trên các model Claude.

Phần còn lại chạy trên credit API rẻ hơn qua GLM, Higgs Field, Brok Imagine và các dịch vụ khác.

Đây là cách các nhà sáng lập một mình đang vận hành cả công ty bây giờ. Đội ngũ đã được xây sẵn. Bạn chỉ cần thiết lập nó.

![](image_01.jpg)
