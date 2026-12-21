# Trung Quốc đã open-source một OCR nhỏ bằng hạt đậu phộng, phân tích toàn bộ PDF 100 trang trong một lần..

- **Tác giả:** Superman (@thesupermannx)
- **Thời gian:** 2026-07-19 16:30:50 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/thesupermannx/status/2078774556249186345
- **Loại:** thread (2 bài)

## Bài 1/2

Trung Quốc đã open-source một OCR nhỏ bằng hạt đậu phộng, phân tích toàn bộ PDF 100 trang trong một lần..

Nó tên là Unlimited-OCR. Chỉ 3B tham số. Chạy ở local.

Mọi công cụ OCR khác đều cắt tài liệu của bạn thành từng trang và làm mất mạch nội dung. Cái này đọc toàn bộ trong một lượt duy nhất.

→ Phân tích "long-horizon" trong một lần (cửa sổ context 32K)
→ Đa ngôn ngữ, dùng ngay không cần cấu hình
→ 93% trên benchmark phân tích tiêu chuẩn (+6 so với baseline)
→ Tỷ lệ lỗi <0.11 sau 40 trang
→ Chạy 100% ở local trên phần cứng của riêng bạn
→ Hoạt động với Transformers, vLLM, SGLang, Docker, Ollama, llama.cpp

OCR đám mây truyền thống (Textract, Google Vision, Azure Doc Intelligence) tốn $1.50–$15 cho mỗi 1,000 trang.

Cái này chạy trên máy của bạn. Miễn phí. Mãi mãi.

Baidu đã xây dựng nó một cách rõ ràng để đẩy DeepSeek-OCR tiến thêm một bước. Đã có 1.9M lượt tải trên Hugging Face và hầu hết mọi người vẫn chưa biết nó tồn tại.

Open source 100%.

[![Video](image_01.jpg)](https://x.com/thesupermannx/status/2078774556249186345)

*Video (14s) — bấm vào ảnh để xem trên X.*

## Bài 2/2

http://huggingface.co/baidu/Unlimited-OCR

🔗 [baidu/Unlimited-OCR · Hugging Face](https://t.co/VYdPKKfWB6)

> Model Image-Text-to-Text với 3B tham số. Tải xuống, khám phá các file và chạy nó trên Hugging Face.
