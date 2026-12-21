# Cẩm nang viết prompt cho Cursor:

- **Tác giả:** CJ Zafir (@cjzafir)
- **Thời gian:** 2024-12-30 00:15:14 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/cjzafir/status/1873417505550868647
- **Loại:** thread (10 bài)

## Bài 1/10

Cẩm nang viết prompt cho Cursor:
🧵 https://x.com/cj_zZZz/status/1873417505550868647/photo/1

![](image_01.jpg)

## Bài 2/10

1. Prompt "Fix Errors" (Sửa lỗi)

Các mô hình AI như Sonnet 3.5 đôi khi có thể bỏ sót những chi tiết quan trọng, và điều đó kích hoạt một vòng lặp lỗi.

Hãy dùng prompt dưới đây để sửa vấn đề đó.

Việc này sẽ giúp AI phân tích nguyên nhân gốc rễ của lỗi, rồi tạo một kế hoạch từng bước để sửa lỗi. https://x.com/cj_zZZz/status/1873417509040472313/photo/1

![](image_02.jpg)

## Bài 3/10

2. Prompt "New feature" (Tính năng mới)

Khi bạn đã thực hiện thành công một component, bạn cần chỉ AI xem lại tài liệu để nó hiểu phạm vi công việc cho component tiếp theo.

Hãy dùng các hướng dẫn này để khiến AI viết một kế hoạch triển khai trước khi thực thi.

Tag tài liệu liên quan, và khi AI đã đọc qua file, nó có thể sẽ hỏi bạn một số câu hỏi.

Trả lời các câu hỏi đó và yêu cầu nó thực thi.

Chỉ một bước này sẽ loại bỏ một nửa số lần AI bịa thông tin (hallucination) cho mỗi component.

![](image_03.jpg)

## Bài 4/10

3. Cấu trúc phản hồi:

Cấu trúc này cung cấp thông tin cập nhật cho AI rằng nhiệm vụ tôi đang làm đã XONG, và giờ tôi cần chuyển sang nhiệm vụ TIẾP THEO.

     1. Cung cấp thông tin cập nhật:
"Header menu is now aligned in center perfectly."
*(Bản dịch: "Menu ở header giờ đã được căn giữa hoàn hảo.")*

     2. Đưa ra nhiệm vụ tiếp theo:
"Now we need a sign in and sign up buttons."
*(Bản dịch: "Giờ chúng ta cần các nút đăng nhập và đăng ký.")*

     3. Tag đúng tài liệu:
"Check @ (document name) and explain how you will implement this"
*(Bản dịch: "Hãy kiểm tra @ (tên tài liệu) và giải thích cách bạn sẽ triển khai việc này")*

![](image_04.jpg)

## Bài 5/10

4. File progress .md

Hãy dùng prompt này để theo dõi toàn bộ công việc. Việc này sẽ cung cấp ngữ cảnh tiến độ cho AI và giải quyết các lỗi trùng lặp.

"At the end of every completed step record your work log in @progress .md file. What features we implemented? What errors we encountered? How did we fixed all those errors.

Answer these 3 questions in a step by step manner and DO NOT miss any information."

*(Bản dịch: "Ở cuối mỗi bước đã hoàn thành, hãy ghi lại nhật ký công việc của bạn vào file @progress .md. Chúng ta đã triển khai những tính năng nào? Chúng ta đã gặp những lỗi nào? Chúng ta đã sửa tất cả những lỗi đó như thế nào.

Hãy trả lời 3 câu hỏi này theo từng bước và ĐỪNG bỏ sót bất kỳ thông tin nào.")*

![](image_05.jpg)

## Bài 6/10

5. File project-status .md

AI nên tiếp tục công việc từ chỗ chúng ta đã dừng lại. File này sẽ giúp AI lưu nhật ký công việc và hiểu điều gì đã xong, điều gì còn lại.

"At the end of the session record your work log in @ project-status .md file.

First check @ progress .md file to understand all the features we have implemented in this session.

Then write a detailed session report which should provide detailed context for next work session"

*(Bản dịch: "Ở cuối phiên làm việc, hãy ghi lại nhật ký công việc của bạn vào file @ project-status .md.

Trước tiên hãy kiểm tra file @ progress .md để hiểu tất cả các tính năng chúng ta đã triển khai trong phiên này.

Sau đó hãy viết một báo cáo chi tiết về phiên làm việc, báo cáo này nên cung cấp ngữ cảnh chi tiết cho phiên làm việc tiếp theo")*

![](image_06.jpg)

## Bài 7/10

6. Mẹo dùng Cursor Agent

Cursor agent có thể làm quá tay và làm hỏng codebase.

"Read instructions in @ (document name) to understand the scope of work for this feature.

Use chain of thought reasoning to create a step by step implementation plan.

Ensure you explain how every section of this feature works providing macro-level details.

Break these items into detailed numbered steps."

*(Bản dịch: "Hãy đọc các hướng dẫn trong @ (tên tài liệu) để hiểu phạm vi công việc cho tính năng này.

Hãy dùng suy luận theo chuỗi tư duy (chain of thought) để tạo một kế hoạch triển khai từng bước.

Hãy đảm bảo bạn giải thích cách mỗi phần của tính năng này hoạt động, cung cấp các chi tiết ở mức tổng thể.

Hãy chia các mục này thành các bước đánh số chi tiết.")*

Việc này sẽ cho bạn bản kế hoạch mà AI sắp triển khai. Bạn có thể kiểm tra xem mọi thứ có khớp với yêu cầu không rồi phê duyệt.

Việc này sẽ giải quyết mọi chỉnh sửa không cần thiết của Cursor Agent.

## Bài 8/10

7. Đính kèm tài liệu.

Hãy tạo một thư mục "Documentation" hoặc "Instructions".

Sau đó đính kèm tất cả các tài liệu cốt lõi trong thư mục đó.
- Project Requirements Doc (PRD) (Tài liệu yêu cầu sản phẩm)
- App Flow Doc (Tài liệu luồng ứng dụng)
- Frontent Guidelines Doc (Tài liệu hướng dẫn frontend) [nguyên văn tác giả viết "Frontent"]
- Backend Structure Doc (Tài liệu cấu trúc backend)
- Tech Stack Doc (Tài liệu tech stack)
- File Structure Doc (Tài liệu cấu trúc file)

bạn có thể dùng mô hình o1, nhưng với cách viết prompt đúng (nó có thể làm quá mức với những phần không mong muốn và thông tin thừa)

![](image_07.jpg)

## Bài 9/10

Giải pháp tốt nhất là làm các tài liệu này bằng @CodeGuidedev

Tôi đã tự động hóa quy trình này cho bạn. Nó sẽ giúp bạn có tất cả các tài liệu cần thiết trong 20-30 phút.

Dùng kết hợp Sonnet 3.5, o1-preview và GPT4o để tạo tài liệu.

Thông thường mất 7-8 giờ làm việc để chuẩn bị xong mọi tài liệu với ChatGPT (đọc, tinh chỉnh, lặp lại từng tài liệu)

![](image_08.jpg)

## Bài 10/10

@CodeGuidedev Hôm nay đến đây thôi.

Hãy bookmark bài viết để dùng sau. Hãy xây dựng những thứ tuyệt vời.

Đăng ký tại http://codeguide.dev

Giảm giá 30% trong thời gian giới hạn cho gói Yearly (hằng năm).

CodeGuide 1.2 sẽ ra mắt trong 3 ngày nữa. 🙌

🔗 [CodeGuide - Ngữ cảnh dựa trên đặc tả cho việc lập trình bằng AI](https://t.co/pLQyHIKJ4M)

> Không còn AI bịa thông tin nữa. Hãy biến ý tưởng của bạn thành một cơ sở tri thức về dự án mà các mô hình AI của bạn có thể tham chiếu. Tạo PRD, đặc tả kỹ thuật và wireframe cho Cursor, Windsurf và các công cụ lập trình bằng AI khác.
