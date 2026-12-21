# 🔎 Chúng tôi đã phân tích hơn 2.500 file agents .md, và thấy các file hiệu quả nhất gồm:

- **Tác giả:** GitHub (@github)
- **Thời gian:** 2025-12-23 23:27:10 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/github/status/2003502651422449901
- **Loại:** thread (6 bài)

## Bài 1/6

🔎 Chúng tôi đã phân tích hơn 2.500 file agents .md, và thấy các file hiệu quả nhất gồm:

1️⃣ Các lệnh chạy được liên quan ở một mục đầu
2️⃣ Ví dụ code thay vì giải thích
3️⃣ Đặt ranh giới rõ ràng, như “Never commit secrets” (Không bao giờ commit secret)
4️⃣ Nêu rõ stack
5️⃣ Bao phủ sáu lĩnh vực cốt lõi: lệnh, kiểm thử, cấu trúc dự án, phong cách code, quy trình git, và ranh giới

## Bài 2/6

Nói mơ hồ thì không hiệu quả ❌

Hãy cho agent của bạn
✅Một công việc hoặc persona cụ thể
✅Các lệnh chính xác cần chạy
✅Ranh giới được định nghĩa rõ để tuân theo
✅Ví dụ rõ ràng về đầu ra tốt để agent làm theo

## Bài 3/6

Cảm thấy sẵn sàng xây agent đầu tiên của mình rồi? 🛠️

Đừng xây một trợ lý chung chung. Hãy chọn một việc cụ thể như viết tài liệu cho hàm hoặc thêm unit test.

## Bài 4/6

Nếu bạn lạc lối, Copilot cũng có thể giúp tạo một file cho bạn. Dùng IDE bạn ưa thích, mở một file mới tại .github/agents/test-agent.md và dùng prompt này ⬇️

Create a test agent for this repository. It should:
- Have the persona of a QA software engineer.
- Write tests for this codebase
- Run tests and analyzes results
- Write to “/tests/” directory only
- Never modify source code or remove failing tests
- Include specific examples of good test structure

Bản dịch: Tạo một test agent cho repository này. Nó cần:
- Có persona của một kỹ sư phần mềm QA.
- Viết test cho codebase này
- Chạy test và phân tích kết quả
- Chỉ viết vào thư mục “/tests/”
- Không bao giờ sửa mã nguồn hoặc xóa các test đang fail
- Bao gồm các ví dụ cụ thể về cấu trúc test tốt

## Bài 5/6

Đây là vài agent đáng thử
👉 @ docs-agent có thể viết tài liệu
👉@ test-agent sẽ viết test
👉@ api-agent sẽ xây các API endpoint
👉@ dev-deploy-agent sẽ xử lý build và triển khai tới môi trường dev local của bạn

Nhớ là Copilot có thể giúp bạn tạo các file agent .md cho những thứ này.

## Bài 6/6

Giờ hãy đi xây các custom agent của riêng bạn để xem chúng nâng cấp quy trình làm việc của bạn thế nào 🧑‍💻
