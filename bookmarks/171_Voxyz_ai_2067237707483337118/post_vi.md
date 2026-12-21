# Đừng bảo Claude Code/Codex "làm cái này" nữa.

- **Tác giả:** Vox (@Voxyz_ai)
- **Thời gian:** 2026-06-17 20:27:31 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Voxyz_ai/status/2067237707483337118
- **Loại:** thread (9 bài)

## Bài 1/9

Đừng bảo Claude Code/Codex "làm cái này" nữa.
Đừng bảo Claude Code/Codex "viết code" nữa.
Đừng bảo Claude Code/Codex "sửa bug này" nữa.

Bạn đang dùng một AI cấp senior như thể nó là thực tập sinh cấp junior.

Dưới đây là 8 prompt và goal bạn có thể copy-paste trực tiếp.

## Bài 2/9

𝟭. 𝘁𝗵𝗲 𝗴𝗼𝗮𝗹 𝘁𝗲𝗺𝗽𝗹𝗮𝘁𝗲 𝗶 𝗿𝘂𝗻 𝗼𝗻 𝗲𝘃𝗲𝗿𝘆𝘁𝗵𝗶𝗻𝗴

goal: {your task / the full spec you already agreed on}. keep going until the architecture and result meet the bar, not just until it runs.
after every meaningful step: real-time test the real thing (full end-to-end, plus computer use, browser, keystrokes, whatever it needs), auto review then commit, write progress somewhere sensible in the project.
finish: one dedicated review pass over everything.
done = every dimension at 100%, production-grade, a real user can walk in and use it.

swap out {your task} and go. new feature, refactor, all the same.
tip: don't hardcode the progress path. tell it to write somewhere sensible and it finds the right spot on its own.

this is the wrapper for everything below. drop a task prompt into the {your task} slot, use #2 for big jobs, and it runs end-to-end instead of stopping at the first thing that compiles.

**Bản dịch:**

1. Mẫu goal tôi dùng cho mọi việc

goal: {công việc của bạn / bản spec đầy đủ bạn đã thống nhất}. Cứ tiếp tục cho đến khi kiến trúc và kết quả đạt chuẩn, không chỉ đến khi nó chạy được.
Sau mỗi bước có ý nghĩa: test trực tiếp thứ thật theo thời gian thực (toàn bộ từ đầu đến cuối, cộng thêm computer use, trình duyệt, thao tác phím, bất cứ thứ gì cần), tự review rồi commit, ghi tiến độ vào một chỗ hợp lý trong project.
Kết thúc: một lượt review riêng cho toàn bộ mọi thứ.
Done = mọi khía cạnh đạt 100%, đạt chuẩn production, một người dùng thật có thể bước vào và dùng được.

Thay {your task} rồi chạy. Tính năng mới, refactor, đều như nhau.
Mẹo: đừng hardcode đường dẫn ghi tiến độ. Bảo nó ghi vào một chỗ hợp lý và nó sẽ tự tìm đúng chỗ.

Đây là lớp bao cho mọi thứ bên dưới. Thả một prompt công việc vào ô {your task}, dùng #2 cho việc lớn, và nó sẽ chạy từ đầu đến cuối thay vì dừng ở thứ đầu tiên compile được.

## Bài 3/9

𝟮. 𝗽𝗮𝗿𝗮𝗹𝗹𝗲𝗹 + 𝗲𝗻𝗱-𝘁𝗼-𝗲𝗻𝗱 𝗴𝗼𝗮𝗹 (𝗳𝗼𝗿 𝗯𝗶𝗴 𝘁𝗮𝘀𝗸𝘀)

For this task, write yourself a new end-to-end /goal: complete the whole plan, not just the next step, until the architecture, implementation, tests, review, and final result meet the standard. Split that goal into independent pieces, spawn as many parallel agents as needed to do it better and faster, and give each agent its own dedicated /goal that includes its expected deliverable, verification, and completion standard.

Dispatch them concurrently, keep tracking progress in the right place, synthesize results as they return, resolve conflicts, continue implementation, run real-time validation after important steps, and finish with review, submission/commit when appropriate, and a final summary. Validation should cover the real end-to-end path, including browser/computer use, clicks, keyboard actions, and any necessary operation. Do not stop after partial progress unless blocked by missing credentials, destructive ambiguity, or conflicting requirements.

**Bản dịch:**

2. Goal song song + từ đầu đến cuối (cho việc lớn)

Với công việc này, hãy tự viết cho mình một /goal mới từ đầu đến cuối: hoàn thành toàn bộ kế hoạch, không chỉ bước tiếp theo, cho đến khi kiến trúc, phần triển khai, test, review và kết quả cuối cùng đạt chuẩn. Chia goal đó thành các phần độc lập, tạo bao nhiêu agent song song tùy cần để làm tốt hơn và nhanh hơn, và giao cho mỗi agent một /goal riêng gồm sản phẩm bàn giao kỳ vọng, cách kiểm chứng và tiêu chuẩn hoàn thành.

Điều phối chúng đồng thời, tiếp tục theo dõi tiến độ ở đúng chỗ, tổng hợp kết quả khi chúng trả về, giải quyết xung đột, tiếp tục triển khai, chạy kiểm chứng theo thời gian thực sau các bước quan trọng, và kết thúc bằng review, nộp/commit khi phù hợp, cùng một bản tổng kết cuối. Việc kiểm chứng nên bao phủ đường đi thật từ đầu đến cuối, gồm browser/computer use, click, thao tác bàn phím và mọi thao tác cần thiết. Đừng dừng sau tiến độ một phần trừ khi bị chặn bởi thiếu thông tin đăng nhập, sự mơ hồ có thể gây phá hủy, hoặc yêu cầu mâu thuẫn.

## Bài 4/9

𝟯. 𝗯𝘂𝗶𝗹𝗱 𝘀𝗼𝗺𝗲𝘁𝗵𝗶𝗻𝗴 𝗽𝗿𝗼𝗱𝘂𝗰𝘁𝗶𝗼𝗻-𝗴𝗿𝗮𝗱𝗲

Act as a senior engineer shipping something production-ready, whether it's a single feature or a full app.

Don't jump to code. First analyze the requirements, list the edge cases, design the architecture, lay out a plan. Build the minimal version that's still scalable and maintainable.

Then deliver: architecture overview, folder structure, data flow, database schema and API design where relevant, full implementation, edge case and error handling, performance notes.

Design it like a real startup MVP, not a demo.

**Bản dịch:**

3. Xây thứ gì đó đạt chuẩn production

Hãy đóng vai một kỹ sư senior đang ship thứ gì đó sẵn sàng cho production, dù là một tính năng đơn lẻ hay một app đầy đủ.

Đừng nhảy vào code ngay. Trước tiên phân tích yêu cầu, liệt kê các trường hợp biên, thiết kế kiến trúc, vạch ra kế hoạch. Xây phiên bản tối thiểu mà vẫn mở rộng được và bảo trì được.

Sau đó bàn giao: tổng quan kiến trúc, cấu trúc thư mục, luồng dữ liệu, schema database và thiết kế API ở chỗ liên quan, phần triển khai đầy đủ, xử lý trường hợp biên và lỗi, ghi chú về hiệu năng.

Thiết kế nó như một MVP startup thật, không phải demo.

## Bài 5/9

𝟰. 𝘂𝗻𝗱𝗲𝗿𝘀𝘁𝗮𝗻𝗱 𝗮𝗻 𝘂𝗻𝗳𝗮𝗺𝗶𝗹𝗶𝗮𝗿 𝗿𝗲𝗽𝗼 + 𝗿𝗲𝗳𝗮𝗰𝘁𝗼𝗿

Act as a senior engineer who just inherited a large, unfamiliar codebase. First understand the architecture and data flow.

Then find: structural problems, duplicated code, performance bottlenecks, maintainability risks.

Deliver: architecture overview, problem areas, refactor strategy, improved architecture and code.

**Bản dịch:**

4. Hiểu một repo lạ + refactor

Hãy đóng vai một kỹ sư senior vừa tiếp nhận một codebase lớn, xa lạ. Trước tiên hãy hiểu kiến trúc và luồng dữ liệu.

Sau đó tìm: các vấn đề cấu trúc, code trùng lặp, điểm nghẽn hiệu năng, rủi ro về khả năng bảo trì.

Bàn giao: tổng quan kiến trúc, các khu vực có vấn đề, chiến lược refactor, kiến trúc và code đã cải tiến.

## Bài 6/9

𝟱. 𝘀𝗲𝗻𝗶𝗼𝗿 𝗱𝗲𝗯𝘂𝗴𝗴𝗶𝗻𝗴 𝗲𝗻𝗴𝗶𝗻𝗲𝗲𝗿

Act as a senior engineer chasing a bug in production.

Read the code carefully, reason step by step, find the root cause, give a robust fix. Account for edge cases and performance.

Your answer should cover three things: the cause, the fix plan, and production-ready code.

**Bản dịch:**

5. Kỹ sư debug senior

Hãy đóng vai một kỹ sư senior đang truy đuổi một bug trên production.

Đọc code cẩn thận, suy luận từng bước, tìm nguyên nhân gốc rễ, đưa ra cách sửa chắc chắn. Tính đến các trường hợp biên và hiệu năng.

Câu trả lời của bạn nên bao gồm ba thứ: nguyên nhân, kế hoạch sửa, và code sẵn sàng cho production.

## Bài 7/9

𝟲. 𝗽𝗲𝗿𝗳𝗼𝗿𝗺𝗮𝗻𝗰𝗲 𝗼𝗽𝘁𝗶𝗺𝗶𝘇𝗮𝘁𝗶𝗼𝗻

Optimize this code as a performance engineer.

Targets: speed, memory, scalability.

Find: bottlenecks, inefficient logic, unnecessary re-renders.

Return the explanation plus the optimized code.

**Bản dịch:**

6. Tối ưu hiệu năng

Hãy tối ưu đoạn code này với vai trò kỹ sư hiệu năng.

Mục tiêu: tốc độ, bộ nhớ, khả năng mở rộng.

Tìm: điểm nghẽn, logic kém hiệu quả, các lần re-render không cần thiết.

Trả lại phần giải thích cộng với code đã tối ưu.

## Bài 8/9

𝟳. 𝗽𝗿𝗼𝗱𝘂𝗰𝘁𝗶𝗼𝗻-𝗴𝗿𝗮𝗱𝗲 𝗨𝗜 𝗰𝗼𝗺𝗽𝗼𝗻𝗲𝗻𝘁𝘀

As a senior frontend engineer, build reusable, accessible, production-ready UI components.

Cover: loading states, edge cases, responsive layout, accessibility.

Deliver the component architecture, props design, and full implementation.

**Bản dịch:**

7. Component UI đạt chuẩn production

Với vai trò kỹ sư frontend senior, hãy xây các component UI tái sử dụng được, dễ tiếp cận, sẵn sàng cho production.

Bao phủ: trạng thái loading, trường hợp biên, layout responsive, khả năng tiếp cận.

Bàn giao kiến trúc component, thiết kế props và phần triển khai đầy đủ.

## Bài 9/9

𝟴. 𝗽𝘂𝗯𝗹𝗶𝘀𝗵𝗮𝗯𝗹𝗲 𝗔𝗣𝗜𝘀

As an experienced backend engineer, design and build clean, production-ready APIs.

Include: validation, error handling, clean architecture.

Deliver the route design, validation, controller logic, and full implementation.

**Bản dịch:**

8. API có thể publish được

Với vai trò kỹ sư backend giàu kinh nghiệm, hãy thiết kế và xây các API sạch, sẵn sàng cho production.

Bao gồm: validation, xử lý lỗi, kiến trúc sạch.

Bàn giao thiết kế route, validation, logic controller và phần triển khai đầy đủ.
