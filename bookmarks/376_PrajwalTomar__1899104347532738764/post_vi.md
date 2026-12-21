# Cách cài đặt Cursor đúng cách

- **Tác giả:** Prajwal Tomar (@PrajwalTomar_)
- **Thời gian:** 2025-03-10 21:25:34 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/PrajwalTomar_/status/1899104347532738764
- **Loại:** thread (9 bài)

## Bài 1/9

Cách cài đặt Cursor đúng cách

Cursor Rules đã lỗi thời. Project Rules mới là cách đúng bây giờ. Đây là lý do nó quan trọng và cách cài đặt cho đúng: https://x.com/PrajwalTomar_/status/1899104347532738764/photo/1

![](image_01.jpg)

## Bài 2/9

1. Vì sao .cursorrules chưa đủ

Cursor ban đầu dùng một file .cursorrules duy nhất ở thư mục gốc của dự án, nhưng cách này có những vấn đề nghiêm trọng:

Kiểm soát hạn chế
Một file rules duy nhất áp dụng cho toàn bộ dự án, ngay cả khi không liên quan.

Quá tải ngữ cảnh
AI của Cursor phải xử lý mọi rule cùng lúc, thường dẫn đến các chỉ dẫn bị bỏ qua hoặc hiểu sai.

Thiếu khả năng mở rộng
Khi dự án lớn lên, .cursorrules trở nên phình to và khó quản lý.

Phản hồi AI không nhất quán
AI thường bỏ qua hoặc áp dụng sai rule vì file thiếu cấu trúc và độ chính xác.

Thay vì cải thiện code do AI tạo ra, .cursorrules thường dẫn đến kết quả khó đoán.

## Bài 3/9

2. Giới thiệu Project Rules của Cursor (các file .mdc)

Cursor đã giải quyết những vấn đề này bằng cách giới thiệu Project Rules, được lưu dưới dạng các file .mdc dạng module bên trong .cursor/rules/.

Điều này cho phép áp dụng rule chính xác theo từng loại file, module hoặc tính năng thay vì một file rules khổng lồ, quá tải.

Vì sao Project Rules tốt hơn:

Kiểm soát chi tiết
Rule được chia thành các file nhỏ hơn, có mục tiêu rõ ràng, đảm bảo AI tuân theo đúng chỉ dẫn cho từng phần của dự án.

Code do AI tạo ra tốt hơn
Vì Cursor chỉ tải các rule liên quan, phản hồi chính xác và nhất quán hơn.

Quản lý rule dễ hơn
Rule dạng module, dễ chỉnh sửa hơn, và có thể cập nhật độc lập mà không ảnh hưởng đến các phần không liên quan của dự án.

Điều này có nghĩa là ít rule bị bỏ qua hơn, phản hồi AI tốt hơn, và quy trình phát triển sạch sẽ hơn.

## Bài 4/9

3. Ví dụ từng bước: Cài đặt Project Rules

Đây là cách cài đặt Project Rules hiệu quả cho một quy trình phát triển có AI hỗ trợ sạch sẽ, hiệu quả hơn.

Bước 1: Rule chung (general.mdc)

Rule này áp dụng cho mọi file trong dự án.
File: general.mdc
Phạm vi: * (mọi file)

Nội dung:
- Use TypeScript for all development.
- Prioritize readability and maintainability in all code.
- Ensure function and variable names are clear and descriptive.
- Use concise, meaningful comments for complex logic.

Bản dịch:
- Dùng TypeScript cho mọi việc phát triển.
- Ưu tiên tính dễ đọc và dễ bảo trì trong mọi code.
- Đảm bảo tên hàm và tên biến rõ ràng, mô tả đúng.
- Dùng comment ngắn gọn, có ý nghĩa cho logic phức tạp.

![](image_02.jpg)

## Bài 5/9

Bước 2: Rule frontend (frontend.mdc)

Các rule này chỉ áp dụng cho file frontend (.tsx).
File: frontend.mdc
Phạm vi: *.tsx (component React)

Nội dung:
- Use functional React components instead of class components.
- Apply Tailwind CSS for styling; avoid inline styles.
- Components should be modular and reusable.
- Maintain a consistent and clear component structure.

Bản dịch:
- Dùng functional component React thay vì class component.
- Áp dụng Tailwind CSS để tạo kiểu; tránh inline style.
- Component nên dạng module và tái sử dụng được.
- Duy trì cấu trúc component nhất quán và rõ ràng.

![](image_03.jpg)

## Bài 6/9

Bước 3: Rule backend (backend.mdc)

Các rule này chỉ áp dụng cho logic backend (file API và database .ts).
File: backend.mdc
Phạm vi: api/**/*.ts (mọi file API backend)

Nội dung:
- Always validate API inputs before processing requests.
- Use async/await consistently; avoid callbacks.
- Follow RESTful API conventions for clear endpoint structures.
- Optimize database queries for performance and scalability.
- Log errors properly but avoid excessive debugging logs in production.

Bản dịch:
- Luôn validate dữ liệu đầu vào của API trước khi xử lý request.
- Dùng async/await nhất quán; tránh callback.
- Tuân theo quy ước API RESTful để cấu trúc endpoint rõ ràng.
- Tối ưu truy vấn database cho hiệu năng và khả năng mở rộng.
- Ghi log lỗi đúng cách nhưng tránh log debug quá mức trong production.

![](image_04.jpg)

## Bài 7/9

4. Project Rules đã cải thiện chất lượng code của agency tôi như thế nào

Chuyển sang Project Rules đã có tác động ngay lập tức lên quy trình làm việc của chúng tôi.

Ít lỗi AI hơn
Cursor tuân theo các rule cụ thể, có phạm vi rõ ràng, giảm các gợi ý sai.

Không còn sửa đi sửa lại
AI giờ nhớ các tiêu chuẩn code mà không cần nhắc liên tục.

Tiêu chuẩn code nhất quán trên mọi dự án
Mọi lập trình viên trong team tuân theo cùng một bộ rule có cấu trúc mà không cần thêm nỗ lực.

Chu kỳ phát triển nhanh hơn
Code do AI tạo ra cần ít sửa đổi hơn, cho phép chúng tôi ship MVP nhanh hơn.

Kết quả? Ít debug hơn, code sạch hơn, và sự hỗ trợ của AI đáng tin cậy hơn.

## Bài 8/9

5. Thực hành tốt nhất để cấu trúc Project Rules

Để tận dụng tối đa Project Rules, hãy tuân theo các thực hành tốt nhất này:

Giữ rule dạng module và cụ thể
- Tách rule frontend, backend và database thay vì dùng một file lớn.

Dùng nhắm mục tiêu phạm vi chính xác
- *.tsx → Chỉ áp dụng cho component frontend React.
- api/**/*.ts → Chỉ áp dụng cho logic API backend.
- **/*.sql → Chỉ áp dụng cho truy vấn database.

Thường xuyên cập nhật và tinh chỉnh rule
- Nếu một rule quá rộng, hãy chia nó thành các rule nhỏ hơn, cụ thể hơn.
- Rà soát và điều chỉnh rule khi dự án tiến triển.

Dùng Global Rules cho các tiêu chuẩn code phổ quát
- Tiêu chuẩn toàn cục (clean code, tính dễ đọc, comment, v.v.) để trong general.mdc.
- Project Rules áp dụng cho các phần code cụ thể (frontend, backend, v.v.).

## Bài 9/9

6. Kết luận cuối: Project Rules là một bước ngoặt

Project Rules của Cursor mang lại cải tiến lớn so với .cursorrules:

- Code do AI tạo ra chính xác hơn và tuân theo các thực hành tốt nhất.
- Rule dễ quản lý, cập nhật và mở rộng trên các dự án hơn.
- Ít thời gian sửa lỗi AI và viết lại code được tạo kém hơn.
- Code nhất quán, có cấu trúc trên mọi dự án và team.

Cursor không chỉ là một IDE có AI hỗ trợ, nó là một công cụ thích ứng với tiêu chuẩn code của bạn khi được cài đặt đúng.

Nếu bạn vẫn đang dùng .cursorrules, bạn đang giới hạn tiềm năng của Cursor.

Hãy bắt đầu dùng Project Rules hôm nay và kiểm soát hoàn toàn code do AI tạo ra.

Có câu hỏi nào không? Cùng thảo luận nhé.
