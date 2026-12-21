# Anthropic vừa công bố hướng dẫn prompting chính thức cho Opus 5.5.

- **Tác giả:** Charlie Hills (@charliejhills)
- **Thời gian:** 2026-09-26 18:21:40 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/charliejhills/status/2103807209004290536
- **Loại:** thread (2 bài)

## Bài 1/2

Anthropic vừa công bố hướng dẫn prompting chính thức cho Opus 5.5.

Nếu bạn vẫn viết prompt theo cách bạn đã làm cho Opus 5, bạn đang trả nhiều hơn và nhận được ít hơn.

Đây là những gì đã thay đổi 👇

1. Mặc định mức nỗ lực medium
Medium trên 5.5 đã vượt trội high trên Opus 5, với chi phí thấp hơn. Đẩy tối đa theo thói quen chỉ đốt token.

2. Bỏ "think step by step" [nghĩ từng bước một]
Suy luận giờ đã tích hợp sẵn. Mô hình quyết định một nhiệm vụ cần bao nhiêu suy nghĩ, vì vậy bảo nó nghĩ chăm hơn không thêm được gì.

3. Một lần điểm danh không phải vạch đích
Trong các lần chạy dài, nó gửi cập nhật tiến độ dọc đường. Nếu nó dừng lại để báo cáo, hãy bảo nó tiếp tục đi.

4. Rào chắn bất cứ thứ gì bạn dán vào
Đặt email, tài liệu và văn bản web vào các phần hoặc thẻ được dán nhãn rõ ràng. Bằng cách đó nó có thể phân biệt chỉ thị của bạn với tài liệu nó đang xử lý.

5. Cho nghỉ hưu các giải pháp vòng vo về hình ảnh của bạn
Những trình đọc biểu đồ tùy chỉnh và các bước OCR bạn đã dựng có lẽ là gánh nặng chết. Nó tự đọc ảnh chụp màn hình, sơ đồ và biểu đồ một cách chính xác.

6. Đối với công việc thiết kế, hãy gọi tên điều bạn không muốn
"Make it unique" [Làm cho nó độc đáo] cho bạn thứ chung chung. "No purple gradients, no centered hero, no emoji icons" [Không gradient tím, không hero căn giữa, không icon emoji] cho bạn thứ khác biệt. Nó tuân theo các lệnh cấm cụ thể tốt hơn nhiều so với chỉ dẫn mơ hồ.

♻️ Đăng lại để tiết kiệm cho ai đó vài hóa đơn API.

[![Video](image_01.jpg)](https://x.com/charliejhills/status/2103807209004290536)

*Video (16s) — bấm vào ảnh để xem trên X.*

## Bài 2/2

Hướng dẫn:

https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5

🔗 [Prompting Claude Opus 5.5](https://t.co/sCerKmMWNw)

> Những khác biệt hành vi so với Claude Opus 5 và các mẫu prompting cùng harness giải quyết chúng: hiệu chỉnh mức nỗ lực, hành vi suy nghĩ trong tích hợp API và chat, cập nhật tiến độ, không có người trông coi...
