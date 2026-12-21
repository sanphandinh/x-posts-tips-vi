# Khóa học cấp tốc lập trình với AI: Cách tôi xây MVP nhanh bằng AI

- **Tác giả:** Prajwal Tomar (@PrajwalTomar_)
- **Thời gian:** 2025-02-08 21:17:27 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/PrajwalTomar_/status/1888230667084845194
- **Loại:** thread (9 bài)

## Bài 1/9

Khóa học cấp tốc lập trình với AI: Cách tôi xây MVP nhanh bằng AI

Tôi đã nghỉ công việc 9-5 [giờ hành chính] vào tháng 11 để tập trung vào agency MVP của mình.

Hôm nay, tôi vừa hoàn thành MVP thứ 14 cho khách hàng.

Đây là tất cả những gì tôi đã học được về lập trình với AI, một khóa học cấp tốc cho các lập trình viên muốn xây dựng NHANH HƠN. https://x.com/PrajwalTomar_/status/1888230667084845194/photo/1

![](image_01.jpg)

## Bài 2/9

1. Lập trình với AI là 70% lên kế hoạch, 30% triển khai

Hầu hết lập trình viên nhảy thẳng vào viết code với AI, nhưng nếu không có ngữ cảnh phù hợp, các mô hình sẽ tự giả định và làm hỏng dự án.

Một cách tiếp cận có cấu trúc là chìa khóa để có kết quả đáng tin cậy.

Đây là cách tôi làm.

## Bài 3/9

2. Bắt đầu với ChatGPT Voice để lên ý tưởng & tính năng

Trước khi viết một dòng code nào, tôi động não toàn bộ dự án bằng ChatGPT Voice.

Tôi chia nhỏ:
- Ý tưởng cốt lõi
- Các tính năng thiết yếu
- Luồng ứng dụng (các trang, điều hướng, hành động của người dùng)

Khi đã hài lòng, tôi yêu cầu ChatGPT phác thảo một bản dàn ý dự án có cấu trúc.

Điều này đảm bảo tôi có hướng đi rõ ràng trước khi tiến lên.

![](image_02.jpg)

## Bài 4/9

3. Tạo tài liệu dự án bằng @CodeGuidedev

Với một kế hoạch rõ ràng, tôi chuyển sang CodeGuide để tạo tất cả tài liệu dự án cần thiết.

Trước đây tôi tốn hàng giờ cho bước này, nhưng sau khi thử nhiều công cụ, @codeguidedev là tốt nhất cho tài liệu lập trình có AI hỗ trợ. Nó thực sự được xây dựng cho các mô hình lập trình AI như Claude Sonnet 3.5.

Các tài liệu tôi tạo từ CodeGuide:

- PRD (Product Requirements Document — Tài liệu yêu cầu sản phẩm)
- Tổng quan tech stack
- Cấu trúc file
- Hướng dẫn frontend & backend
- File .cursorrules cho Cursor

Những tài liệu này là bắt buộc vì chúng cung cấp ngữ cảnh chi tiết cho các công cụ lập trình AI.

CodeGuide cũng cung cấp một kế hoạch triển khai 50 bước, thực sự khá hữu ích.

![](image_03.jpg)

## Bài 5/9

4. Thiết kế các màn hình UI bằng @Lovable

Khi tài liệu đã sẵn sàng, tôi thiết kế frontend bằng Lovable.

Nó nhanh, đơn giản và tạo ra các tài nguyên UI sạch, hiện đại mà không gặp những nút thắt thiết kế thường thấy.

Tôi sao chép nội dung PRD từ CodeGuide và dán vào Lovable để cung cấp tổng quan đầy đủ về dự án.

Sau đó tôi bắt đầu lắp ráp UI.

Tôi thiết kế các màn hình UI theo từng trang để biết các trang sẽ kết nối với nhau như thế nào.

## Bài 6/9

5. Lắp ráp codebase trong @Cursor

Giờ đến giai đoạn viết code thực sự.

Đầu tiên, tôi tạo một thư mục Instructions ở thư mục gốc và thêm tất cả tài liệu đã tạo từ CodeGuide vào.

Trước khi viết code, tôi hỏi Cursor:
"Go through all files in the Instructions folder and summarize what you understand about my project."
[Hãy xem qua tất cả các file trong thư mục Instructions và tóm tắt những gì bạn hiểu về dự án của tôi.]

Bước này thiết lập ngữ cảnh phù hợp cho AI, ngăn chặn những giả định ngẫu nhiên.

Tiếp theo, tôi chạy:
"Follow the @ implementation-plan(.)md file and start coding from Step 1."
[Hãy làm theo file @ implementation-plan(.)md và bắt đầu viết code từ Bước 1.]

Mỗi bước xây dựng dựa trên bước trước, giữ cho dự án có cấu trúc.

Một mẹo hữu ích: Tôi cũng yêu cầu Cursor cập nhật file Kế hoạch triển khai sau mỗi bước thành công để giữ tiến độ luôn được cập nhật.

![](image_04.jpg)

## Bài 7/9

6. Tech stack tối ưu cho AI của tôi

Để lập trình có AI hỗ trợ, tôi dùng một stack hoạt động tốt với các công cụ AI:

- Next.js (App Router) với TypeScript
- TailwindCSS + shadcn cho styling
- Supabase cho cơ sở dữ liệu & lưu trữ
- Vercel để triển khai nhanh

## Bài 8/9

7. Các bước cuối: Triển khai & mở rộng

Khi codebase đã sẵn sàng, tôi triển khai mọi thứ lên Vercel để ra mắt nhanh và suôn sẻ.

Quy trình:
- Động não ý tưởng với ChatGPT Voice
- Tạo tài liệu dự án bằng @CodeGuideDev
- Thiết kế các màn hình UI bằng @Lovable
- Lắp ráp codebase trong @Cursor
- Dùng @Supabase cho backend
- Triển khai MVP lên @Vercel

Với các công cụ phù hợp và quy trình làm việc có cấu trúc, lập trình với AI trở thành một lợi thế thay vì một thách thức.

## Bài 9/9

Suy nghĩ cuối

Lập trình với AI không phải là thay thế lập trình viên. Nó là làm việc thông minh hơn.

Với các công cụ phù hợp, bạn có thể giảm đáng kể thời gian phát triển mà không hy sinh chất lượng.

Nếu bạn đang dùng AI để phát triển, bạn cấu trúc quy trình làm việc của mình như thế nào? Hãy cùng thảo luận.
