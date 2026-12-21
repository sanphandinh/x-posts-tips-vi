# Cứ thất bại khi xây bất cứ thứ gì phức tạp bằng AI

- **Tác giả:** Dan Mindru (@d4m1n)
- **Thời gian:** 2025-05-12 16:06:21 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/d4m1n/status/1921854448147591645
- **Loại:** thread (14 bài)

## Bài 1/14

Cứ thất bại khi xây bất cứ thứ gì phức tạp bằng AI

Cho đến khi tôi thử cách này: https://x.com/d4m1n/status/1921854448147591645/photo/1

![](image_01.jpg)

## Bài 2/14

Nếu bạn thích xem video hơn thì tôi có cho bạn đây
https://www.youtube.com/watch?v=dH4mc9VQ96g 🙌

Để tôi kể cách tôi đã làm:

🔗 [Hướng dẫn cài đặt TaskMaster AI và Cursor để vibe coding toàn bộ ứng dụng với Claude Sonnet](https://t.co/UtNwkcHS8V)

> Tất cả prompt có tại https://shipixen.com/tutorials/reduce-ai-coding-erro...

## Bài 3/14

Tôi đã xây cả một ứng dụng bằng cách này.

https://imgxai.com/imgxai

Đó là một giao diện tạo ảnh ChatGPT miễn phí, dùng key của chính bạn, với rất nhiều tùy chọn nâng cao: tạo nhiều ảnh, hệ thống hàng đợi, các job chạy song song và kiểm soát chi tiết từ tỉ lệ khung hình đến chất lượng đến masking. https://x.com/d4m1n/status/1921854455378567329/video/1

[![Video](image_02.jpg)](https://x.com/d4m1n/status/1921854455378567329)

*Video (24s) — bấm vào ảnh để xem trên X.*

## Bài 4/14

1. Viết yêu cầu chi tiết.
Dành 15-20 phút và suy nghĩ kỹ việc này. AI không biết bạn muốn xây gì.

Hãy ngắn gọn nhưng trình bày mọi chi tiết, bao gồm cả tech stack. https://x.com/d4m1n/status/1921854458582978786/photo/1

![](image_03.jpg)

## Bài 5/14

2. Tạo một file PRD.txt / tài liệu yêu cầu sản phẩm.
(Prompt có trong bài blog bên dưới)

Lấy phần trên và tạo các yêu cầu.
Kiểm tra lại các yêu cầu này. https://x.com/d4m1n/status/1921854462156538097/photo/1

![](image_04.jpg)

![](image_05.jpg)

![](image_06.jpg)

![](image_07.jpg)

## Bài 6/14

3. Dùng một hệ thống quản lý task.
Có vài lựa chọn:

1. Taskmaster AI https://www.task-master.dev/
2. Roocode Boomerang Tasks https://docs.roocode.com/features/boomerang-tasks
3. Shrimp Task Manager https://github.com/cjo4m06/mcp-shrimp-task-manager
4. Cline Task Tool https://docs.cline.bot/exploring-clines-tools/new-task-tool

Sau khi thử tất cả, tôi thích TaskMaster AI hơn.
MCP của nó hoạt động rất tốt với Cursor, nhưng bạn cũng có thể dùng CLI trực tiếp.

## Bài 7/14

Nhưng lý do lớn nhất để dùng TaskMaster AI:
Nó dùng Perplexity để tìm kiếm trên web và có vẻ giỏi hơn nhiều trong việc xác định độ phức tạp nhờ vậy.

Theo những gì tôi thấy, nó cũng xác định đúng các dependency và giỏi triển khai các task theo thứ tự hợp lý.

Quay lại việc xây dựng.

## Bài 8/14

4. Dùng một vòng lặp build đơn giản mà *chỉ* làm việc với các task, bất kể thế nào.

Đây là vòng lặp prompt:

"Show tasks"
"Hiển thị các task"
"What's the next task I should work on? Please consider dependencies and priorities."
"Task tiếp theo tôi nên làm là gì? Hãy cân nhắc các dependency và mức ưu tiên."
"Implement task 2 and all of its subtasks."
"Triển khai task 2 và tất cả subtask của nó."
"I'd like to add a new task that ..."
"Tôi muốn thêm một task mới là ..."

Thêm vài ví dụ nữa trong bài blog bên dưới, nhưng cũng không có gì nhiều. Chỉ là đừng đi ra ngoài hệ thống quản lý task, mọi thứ sẽ bắt đầu sai lệch khi ứng dụng của bạn trở nên phức tạp.

## Bài 9/14

Mẹo:
- Luôn bắt đầu từ một codebase đã được bootstrap sẵn. Đừng bao giờ bắt đầu từ con số không. Lý tưởng nhất là bootstrap nó với một thư viện component, nhưng cũng hãy cân nhắc validation form và database v.v.

- Coi bug như task. Đừng chỉ nói "sửa đi" — hãy mô tả bug, điều bạn kỳ vọng, và nó đang lỗi thế nào. Rồi tạo một task mới và để AI xử lý một cách có hệ thống. Nếu bạn để nó vá víu bug, bạn chỉ đang đẩy vấn đề về sau.

- Khi prompt AI làm task tiếp theo, hãy đảm bảo cung cấp thêm ngữ cảnh, ví dụ sở thích về UI, tài liệu API v.v. Bạn cũng có thể đính kèm hình ảnh!

- Luôn bắt đầu một chat mới khi triển khai task tiếp theo

- Hãy linh hoạt: loại bỏ các task đã lỗi thời và thêm task mới trong quá trình làm, nhưng nhớ yêu cầu nó phân tích.

## Bài 10/14

Tất cả các prompt này và nhiều hơn nữa có trong bài blog này:

https://shipixen.com/tutorials/reduce-ai-coding-errors-with-taskmaster-ai 💪

🔗 [Cách giảm lỗi khi code bằng AI với Claude TaskMaster AI, một MCP quản lý task](https://t.co/MUaE9dG7Vq)

> Học cách cài đặt một MCP server quản lý task (Claude TaskMaster AI) để giảm lỗi code bằng AI trong Cursor, Windsurf, Lovable. Viết PRD, phân tích độ phức tạp và chia nhỏ task.

## Bài 11/14

Tôi mất vài giờ để xây Imgx AI.

Trong trường hợp tốt nhất, tôi có thể đạt mức này trong vài ngày thay vì vậy, nên tôi khá ấn tượng với những gì cách này làm được ngay cả với các model hiện tại.

Cái này trong tay một lập trình viên giỏi là một combo tuyệt vời!
Bạn nghĩ sao về ứng dụng?
Nó cũng khá hay phải không?

https://imgxai.com/imgx

🔗 [Tạo ảnh chuyên nghiệp với API gpt-image-1](https://t.co/PVXNniZD6z)

> Giao diện tạo ảnh ChatGPT còn thiếu. Làm cho người dùng Pro.

## Bài 12/14

Cảm ơn @EyalToledano RẤT NHIỀU vì đã làm công cụ này.

Nó cực kỳ tuyệt vời và đã thay đổi hoàn toàn góc nhìn của tôi về việc code bằng AI.

CẢM ƠN 🙏

## Bài 13/14

Xin lỗi tôi đúng là ngốc, link là: https://imgxai.com/imgx 🤦‍♂️

🔗 [Tạo ảnh chuyên nghiệp với API gpt-image-1](https://t.co/JI1knmxmrR)

> Giao diện tạo ảnh ChatGPT còn thiếu. Làm cho người dùng Pro.

## Bài 14/14

Đây là điều tuyệt đối tốt nhất bạn có thể làm để thành công lâu dài:

Chia nhỏ các file lớn hơn 500 dòng.
AI không giỏi xử lý file lớn.
Nó sẽ xóa mất thứ này thứ kia và làm hỏng UI.

Vì vậy nếu bạn có một file lớn hơn 500 dòng, hãy chia nó thành các module nhỏ hơn trước khi làm một task mới.

Đây là prompt bạn có thể dùng:
"Break down this file into logical modules so it's easier to ready.
Create directories if needed and move utils and interfaces to separate files, maintaining a domain-driven file structure."
"Chia file này thành các module hợp lý để dễ đọc hơn.
Tạo thư mục nếu cần và chuyển utils và interface sang các file riêng, duy trì cấu trúc file theo hướng domain-driven."
