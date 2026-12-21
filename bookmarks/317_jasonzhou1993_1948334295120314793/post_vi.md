# Tôi đã dùng Claude Code sai cách...

- **Tác giả:** Jason Zhou (@jasonzhou1993)
- **Thời gian:** 2025-07-24 17:47:48 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/jasonzhou1993/status/1948334295120314793
- **Loại:** thread (9 bài)

## Bài 1/9

Tôi đã dùng Claude Code sai cách...

Đây là những gì tôi đã học được và cách tôi tối đa hoá hiệu năng của Claude Code

+ Những mẹo hay nhất THỰC SỰ hữu ích

👇 Thread ở bên dưới https://x.com/jasonzhou1993/status/1948334295120314793/photo/1

![](image_01.jpg)

## Bài 2/9

Cách thiết lập Claude Code
- Kết nối IDE
- /init để quét codebase
- http://CLAUDE.md
- ... https://x.com/jasonzhou1993/status/1948334298261799380/video/1

[![Video](image_02.jpg)](https://x.com/jasonzhou1993/status/1948334298261799380)

*Video (129s) — bấm vào ảnh để xem trên X.*

## Bài 3/9

Phát triển theo đặc tả (spec-driven development)

Kiro đã giới thiệu thuật ngữ này,

Nhưng tôi đã làm vậy trong Claude Code từ mấy tuần nay

Đây là cách tôi đưa việc phát triển theo đặc tả & lập kế hoạch vào quy trình của mình

Tôi có prompt đầy đủ trong @aibuilderclub_ https://x.com/jasonzhou1993/status/1948334300820377603/video/1

[![Video](image_03.jpg)](https://x.com/jasonzhou1993/status/1948334300820377603)

*Video (334s) — bấm vào ảnh để xem trên X.*

## Bài 4/9

Hầu hết mọi người không hiểu cách dùng hooks,

hoặc chỉ dùng cho những việc cơ bản như thông báo

Nhưng đó là một thứ rất mạnh

Đây là cách tôi dùng nó https://x.com/jasonzhou1993/status/1948334303672492409/video/1

[![Video](image_04.jpg)](https://x.com/jasonzhou1993/status/1948334303672492409)

*Video (183s) — bấm vào ảnh để xem trên X.*

## Bài 5/9

Super Claude & Các lệnh tuỳ chỉnh

Một bộ sưu tập tốt các lệnh được tạo sẵn https://x.com/jasonzhou1993/status/1948334306566234146/video/1

[![Video](image_05.jpg)](https://x.com/jasonzhou1993/status/1948334306566234146)

*Video (142s) — bấm vào ảnh để xem trên X.*

## Bài 6/9

Bạn có thể tiếp tục/xuất cuộc trò chuyện

Điều này cho phép tôi chuyển đổi giữa Claude Code/Cursor/ChatGPT mà không mất ngữ cảnh https://x.com/jasonzhou1993/status/1948334309825507390/video/1

[![Video](image_06.jpg)](https://x.com/jasonzhou1993/status/1948334309825507390)

*Video (38s) — bấm vào ảnh để xem trên X.*

## Bài 7/9

Cách đúng để hoàn tác các thay đổi & quản lý phiên bản

Bạn có thể nhấn esc + esc để quay lại lịch sử

 + ccundo HOẶC yoyo để quản lý phiên bản đúng cách https://x.com/jasonzhou1993/status/1948334312501473383/video/1

[![Video](image_07.jpg)](https://x.com/jasonzhou1993/status/1948334312501473383)

*Video (64s) — bấm vào ảnh để xem trên X.*

## Bài 8/9

Bạn thực sự có thể kết nối tới các model khác trong Claude Code bằng cách thay đổi base url

Và bạn chỉ cần thay đổi trong ~/.zshrc hoặc ~/.bashrc một lần cho tất cả https://x.com/jasonzhou1993/status/1948334315181572332/video/1

[![Video](image_08.jpg)](https://x.com/jasonzhou1993/status/1948334315181572332)

*Video (107s) — bấm vào ảnh để xem trên X.*

## Bài 9/9

Bên dưới là http://CLAUDE.md cho việc lập kế hoạch

Hooks và các ghi chú khác nằm trong @aibuilderclub_, Nếu bạn quan tâm, tôi cũng sẽ chia sẻ cách Claude Code được xây dựng trong các buổi hàng tuần sắp tới của @aibuilderclub_

```## Plan & Review

### Before starting work
- Always in plan mode to make a plan
- After get the plan, make sure you Write the plan to .claude/tasks/TASK_NAME.md.
- The plan should be a detailed implementation plan and the reasoning behind them, as well as tasks broken down.
- If the task require external knowledge or certain package, also research to get latest knowledge (Use Task tool for research)
- Don't over plan it, always think MVP.
- Once you write the plan, firstly ask me to review it. Do not continue until I approve the plan.

### While implementing
- You should update the plan as you work.
- After you complete tasks in the plan, you should update and append detailed descriptions of the changes you made, so following tasks can be easily hand over to other engineers.```

**Bản dịch:**

**Kế hoạch & Rà soát**

**Trước khi bắt đầu làm việc**
- Luôn ở chế độ lập kế hoạch (plan mode) để lập kế hoạch
- Sau khi có kế hoạch, hãy đảm bảo bạn viết kế hoạch vào .claude/tasks/TASK_NAME.md.
- Kế hoạch nên là một kế hoạch triển khai chi tiết và lý do đằng sau chúng, cũng như các nhiệm vụ được chia nhỏ.
- Nếu nhiệm vụ cần kiến thức bên ngoài hoặc một package nhất định, hãy nghiên cứu thêm để có kiến thức mới nhất (Dùng công cụ Task để nghiên cứu)
- Đừng lập kế hoạch quá mức, luôn nghĩ theo hướng MVP.
- Khi bạn viết xong kế hoạch, trước tiên hãy yêu cầu tôi rà soát nó. Đừng tiếp tục cho đến khi tôi phê duyệt kế hoạch.

**Trong khi triển khai**
- Bạn nên cập nhật kế hoạch trong lúc làm việc.
- Sau khi hoàn thành các nhiệm vụ trong kế hoạch, bạn nên cập nhật và bổ sung mô tả chi tiết về các thay đổi bạn đã thực hiện, để các nhiệm vụ tiếp theo có thể dễ dàng bàn giao cho các kỹ sư khác.
