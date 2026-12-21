# Cách tôi xây dựng ThinkAI cho khách hàng trong 3 tuần bằng @lovable + @cursor_ai

- **Tác giả:** Prajwal Tomar (@PrajwalTomar_)
- **Thời gian:** 2025-02-03 22:07:05 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/PrajwalTomar_/status/1886431220449345798
- **Loại:** thread (11 bài)

## Bài 1/11

Cách tôi xây dựng ThinkAI cho khách hàng trong 3 tuần bằng @lovable + @cursor_ai

Tôi không viết một dòng code nào cho MVP này.

Đây là quy trình chính xác tôi đã làm theo để xây dựng nó, NHANH và hiệu quả. https://x.com/PrajwalTomar_/status/1886431220449345798/video/1

[![Video](image_01.jpg)](https://x.com/PrajwalTomar_/status/1886431220449345798)

*Video (80s) — bấm vào ảnh để xem trên X.*

## Bài 2/11

1. Bắt đầu với một bản brief dự án thật chắc

Trước khi viết bất kỳ dòng code nào, sự rõ ràng là chìa khóa.

Tôi bắt đầu bằng cách xác định:
- Sản phẩm là gì? Một web app để học sinh chủ động tương tác với tài liệu học tập.
- Dành cho ai? Sinh viên đại học và những người học suốt đời.
- Nó giải quyết vấn đề gì? Giúp người dùng ghi nhớ các chủ đề phức tạp thông qua các bài quiz, bản tóm tắt và phản hồi do AI tạo ra.

Prompt:
"I’m building a web app called ThinkAI, an AI-powered study assistant that helps students retain information better through quizzes and summaries. Could you help me draft a structured project brief for this MVP?"

Bản dịch prompt: "Tôi đang xây dựng một web app tên ThinkAI, một trợ lý học tập ứng dụng AI giúp học sinh ghi nhớ thông tin tốt hơn thông qua các bài quiz và bản tóm tắt. Bạn có thể giúp tôi soạn một bản brief dự án có cấu trúc cho MVP này không?"

Một bản brief rõ ràng đảm bảo mọi quyết định đều khớp với mục tiêu cuối cùng.

## Bài 3/11

2. Tạo danh sách tính năng bằng AI

Khi vấn đề đã rõ, tôi chuyển sang ChatGPT để xác định bộ tính năng.

Prompt:
"Here’s the project brief: [Insert Brief]. Generate a list of key features and technical requirements for building this MVP."

Bản dịch prompt: "Đây là bản brief dự án: [Chèn brief]. Hãy tạo danh sách các tính năng chính và yêu cầu kỹ thuật để xây dựng MVP này."

Các tính năng cốt lõi được xác định cho ThinkAI:

- Theo dõi tiến độ thủ công: Người dùng nhập số trang hoặc mốc thời gian để đồng bộ tiến độ học.
- Quiz theo nhu cầu: AI tạo quiz dựa trên nội dung người dùng đang học.
- Quiz theo lịch: Lời nhắc định kỳ gợi ý người dùng kiểm tra kiến thức của mình.
- Tóm tắt bằng AI: Các bản tóm tắt học tập nhanh được tạo từ tài liệu gần đây.
- Phản hồi cá nhân hóa: Gợi ý cải thiện dựa trên kết quả học tập.

Điều này cho tôi một nền tảng có cấu trúc để làm việc.

## Bài 4/11

3. Soạn PRD

Bây giờ, tôi cần sắp xếp và ưu tiên các tính năng thành một Tài liệu Yêu cầu Sản phẩm (PRD - Product Requirements Document).

Tôi dùng framework MoSCoW để phân loại tính năng:

- Must-Have (Bắt buộc có): Theo dõi thủ công, quiz, tóm tắt, phản hồi.
- Should-Have (Nên có): Độ khó quiz thích ứng (dự kiến làm sau).
- Could-Have (Có thể có): Giải thích dạng hội thoại bằng AI (phạm vi tương lai).
- Won’t-Have (Sẽ không có): Phân tích video tự động (dự kiến ở giai đoạn 2).

Prompt:
"Here’s the feature list: [Insert feature list]. Use the MoSCoW framework to categorize features based on their importance for the MVP, ensuring a fast and focused release."

Bản dịch prompt: "Đây là danh sách tính năng: [Chèn danh sách tính năng]. Hãy dùng framework MoSCoW để phân loại các tính năng dựa trên mức độ quan trọng của chúng đối với MVP, đảm bảo ra mắt nhanh và tập trung."

Một PRD rõ ràng đảm bảo tôi chỉ xây những gì thiết yếu cho lúc ra mắt.

## Bài 5/11

4. Chuẩn bị tài liệu thiết yếu

Trước khi bắt đầu phát triển, hãy chuẩn bị sẵn các tài liệu chính này:

- Tài liệu Yêu cầu Dự án: Xác định phạm vi, tính năng và mục tiêu của MVP
- Tài liệu Tech Stack: Nêu rõ các framework và công nghệ
- Tài liệu Luồng Ứng dụng: Vẽ ra toàn bộ hành trình của người dùng
- Tài liệu Hướng dẫn Frontend: Đảm bảo UI nhất quán
- Tài liệu Cấu trúc Backend: Thiết lập các API route, schema DB và logic cốt lõi

Lưu các tài liệu này dưới dạng file .md trong thư mục gốc của cả Cursor và Lovable. Giữ mọi thứ ngăn nắp ngay từ đầu giúp việc cộng tác suôn sẻ hơn và tăng tốc phát triển.

## Bài 6/11

5. Vẽ ra các màn hình và cấu trúc

Tiếp theo, tôi vẽ ra các màn hình cốt lõi cần cho Thinkai.

Prompt:
"Based on this PRD and core features, list all the screens required for the MVP."

Bản dịch prompt: "Dựa trên PRD này và các tính năng cốt lõi, hãy liệt kê tất cả các màn hình cần cho MVP."

ThinkAI cần:
- Landing Page – Giới thiệu sản phẩm.
- Đăng ký/Đăng nhập – Xác thực người dùng.
- Dashboard học tập – Theo dõi tiến độ học.
- Giao diện Quiz – Tạo các câu hỏi bằng AI.
- Trang Tóm tắt – Hiển thị các bản tóm tắt học tập do AI tạo.

Với lộ trình này trong tay, tôi chuyển sang phát triển.

## Bài 7/11

6. Xây dựng 70-80% MVP trong Lovable

Tôi dùng Lovable để xử lý phần nền tảng.

Phần này bao gồm:
- Thiết kế UI cho dashboard học tập.
- Xác thực với Supabase.
- Thiết lập database để theo dõi tiến độ học và lưu kết quả quiz.

Lovable loại bỏ công việc boilerplate và để tôi tập trung vào chức năng.

## Bài 8/11

7. Tích hợp GitHub

Lovable tự động tạo một repo GitHub cho dự án, giữ mọi thay đổi được quản lý phiên bản.

Điều này giúp đồng bộ dự án vào Cursor một cách liền mạch để thêm logic nâng cao.

## Bài 9/11

8. Supabase cho thiết lập backend

Đối với xác thực, lưu trữ dữ liệu và kết nối API, tôi dùng Supabase.

Tôi thiết lập:
- Đăng ký và đăng nhập người dùng bằng xác thực email.
- Một database để lưu tiến độ học, các bài quiz và bản tóm tắt do AI tạo.
- Các API endpoint để lấy gợi ý học tập.

Prompt:
"Set up Supabase authentication using phone authentication as the provider."

Bản dịch prompt: "Thiết lập xác thực Supabase dùng xác thực qua điện thoại làm nhà cung cấp."

## Bài 10/11

9. Quiz và tóm tắt bằng AI

Giá trị cốt lõi của ThinkAI đến từ các bài quiz và bản tóm tắt do AI tạo.

Dùng API của OpenAI, tôi triển khai:
- Quiz theo nhu cầu: Người dùng có thể tự kiểm tra bất cứ lúc nào.
- Quiz theo lịch: Một lời nhắc gợi ý họ theo các khoảng thời gian đã đặt.
- Tóm tắt: AI tạo các ý chính dựa trên tài liệu học.

Prompt:
"Integrate OpenAI’s API to generate quizzes based on study material input and provide AI summaries on demand."

Bản dịch prompt: "Tích hợp API của OpenAI để tạo quiz dựa trên tài liệu học được nhập vào và cung cấp bản tóm tắt bằng AI theo nhu cầu."

Điều này biến ThinkAI thành một công cụ học tập chủ động thay vì chỉ là một công cụ ghi chú thụ động.

## Bài 11/11

10. Chuyển sang Cursor cho logic nâng cao

Khi ứng dụng cốt lõi đã được xây trong Lovable, tôi chuyển sang Cursor để tinh chỉnh sâu hơn.

Ở đây, tôi triển khai:

- Theo dõi buổi học: Người dùng nhập thủ công số trang hoặc mốc thời gian.
- Phân tích kết quả quiz: Hệ thống theo dõi câu trả lời đúng/sai và gợi ý các điểm yếu.
- Gợi ý cá nhân hóa: Người dùng nhận gợi ý học tập dựa trên kết quả quiz.

Prompt:
"Optimize the study progress tracking feature and implement quiz performance analysis with targeted recommendations."

Bản dịch prompt: "Tối ưu tính năng theo dõi tiến độ học và triển khai phân tích kết quả quiz với các gợi ý có mục tiêu."

Phát triển có AI hỗ trợ của Cursor giúp việc debug và tinh chỉnh các tính năng này nhanh hơn nhiều.
