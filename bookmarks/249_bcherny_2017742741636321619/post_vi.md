# Tôi là Boris và tôi đã tạo Claude Code. Tôi muốn chia sẻ nhanh một vài mẹo dùng Claude

- **Tác giả:** Boris Cherny (@bcherny)
- **Thời gian:** 2026-02-01 06:32:12 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/bcherny/status/2017742741636321619
- **Loại:** thread (12 bài)

## Bài 1/12

Tôi là Boris và tôi đã tạo Claude Code. Tôi muốn chia sẻ nhanh một vài mẹo dùng Claude Code, lấy trực tiếp từ đội Claude Code. Cách đội dùng Claude khác với cách tôi dùng nó. Hãy nhớ: không có một cách dùng Claude Code duy nhất đúng -- setup của mỗi người đều khác nhau. Bạn nên thử nghiệm để xem cách nào hợp với mình!

## Bài 2/12

1. Làm nhiều việc song song hơn

Khởi động 3–5 git worktree cùng lúc, mỗi worktree chạy một phiên Claude riêng song song. Đây là cách mở khóa năng suất lớn nhất, và là mẹo hàng đầu từ đội. Cá nhân tôi dùng nhiều bản checkout git, nhưng phần lớn đội Claude Code thích worktree hơn -- đó là lý do @amorriscode đã tích hợp hỗ trợ gốc cho chúng vào ứng dụng Claude Desktop!

Một số người cũng đặt tên cho worktree của họ và tạo shell alias (za, zb, zc) để có thể nhảy qua lại giữa chúng chỉ bằng một phím. Những người khác có một worktree "analysis" chuyên dụng chỉ để đọc log và chạy BigQuery

Xem https://code.claude.com/docs/en/common-workflows#run-parallel-claude-code-sessions-with-git-worktrees

![](image_01.jpg)

## Bài 3/12

2. Bắt đầu mọi nhiệm vụ phức tạp ở plan mode. Dồn năng lượng vào kế hoạch để Claude có thể triển khai thành công ngay trong một lần.

Một người cho một Claude viết kế hoạch, rồi họ khởi động một Claude thứ hai để review nó với vai trò staff engineer.

Một người khác nói rằng ngay khi có điều gì đi chệch hướng, họ chuyển lại về plan mode và lập kế hoạch lại. Đừng cứ cố đẩy tiếp. Họ cũng nói rõ với Claude là hãy vào plan mode cho các bước kiểm chứng, không chỉ cho việc xây dựng

![](image_02.jpg)

## Bài 4/12

3. Đầu tư vào http://CLAUDE.md của bạn. Sau mỗi lần sửa, hãy kết thúc bằng: "Update your http://CLAUDE.md so you don't make that mistake again."
(Bản dịch: "Cập nhật http://CLAUDE.md của bạn để bạn không mắc lại lỗi đó nữa.")
Claude giỏi đến mức đáng sợ trong việc tự viết quy tắc cho chính mình.

Hãy chỉnh sửa http://CLAUDE.md của bạn một cách tàn nhẫn theo thời gian. Cứ tiếp tục lặp lại cho đến khi tỷ lệ lỗi của Claude giảm xuống một cách đo lường được.

Một kỹ sư bảo Claude duy trì một thư mục ghi chú cho mọi nhiệm vụ/dự án, cập nhật sau mỗi PR. Sau đó họ trỏ http://CLAUDE.md vào thư mục đó.

![](image_03.jpg)

## Bài 5/12

4. Tạo skill của riêng bạn và commit chúng vào git. Tái sử dụng ở mọi dự án.

Mẹo từ đội:
- Nếu bạn làm điều gì đó hơn một lần một ngày, hãy biến nó thành một skill hoặc command
- Xây dựng một slash command /techdebt và chạy nó vào cuối mỗi phiên để tìm và loại bỏ code trùng lặp
- Thiết lập một slash command đồng bộ 7 ngày Slack, GDrive, Asana và GitHub thành một bản dump ngữ cảnh duy nhất
- Xây dựng các agent kiểu analytics-engineer, viết dbt model, review code và test các thay đổi ở môi trường dev

Tìm hiểu thêm: https://code.claude.com/docs/en/skills#extend-claude-with-skills

🔗 [Mở rộng Claude bằng skill - Tài liệu Claude Code](https://t.co/uJ1LGmzclv)

> Tạo, quản lý và chia sẻ skill để mở rộng khả năng của Claude trong Claude Code. Bao gồm custom command và skill tích hợp sẵn.

## Bài 6/12

5. Claude tự sửa hầu hết bug. Đây là cách chúng tôi làm:

Bật Slack MCP, rồi dán một thread bug trên Slack vào Claude và chỉ nói "fix."
(Bản dịch: "sửa đi.")
Không cần chuyển đổi ngữ cảnh chút nào.

Hoặc, chỉ cần nói "Go fix the failing CI tests."
(Bản dịch: "Đi sửa các test CI đang fail đi.")
Đừng quản lý vi mô cách làm.

Trỏ Claude vào docker log để xử lý sự cố hệ thống phân tán -- nó có khả năng đáng ngạc nhiên trong việc này.

![](image_04.jpg)

## Bài 7/12

6. Nâng tầm cách viết prompt của bạn

a. Thách thức Claude. Nói "Grill me on these changes and don't make a PR until I pass your test."
(Bản dịch: "Chất vấn tôi về những thay đổi này và đừng tạo PR cho đến khi tôi vượt qua bài kiểm tra của bạn.")
Hãy để Claude làm người review của bạn. Hoặc, nói "Prove to me this works"
(Bản dịch: "Chứng minh cho tôi thấy cái này hoạt động")
và để Claude so sánh hành vi giữa main và nhánh tính năng của bạn

b. Sau một bản sửa tầm thường, hãy nói: "Knowing everything you know now, scrap this and implement the elegant solution"
(Bản dịch: "Với mọi thứ bạn biết bây giờ, hãy bỏ cái này đi và triển khai giải pháp thanh lịch")

c. Viết spec chi tiết và giảm sự mơ hồ trước khi giao việc. Bạn càng cụ thể, kết quả càng tốt

## Bài 8/12

7. Thiết lập Terminal & Môi trường

Đội rất thích Ghostty! Nhiều người thích khả năng render đồng bộ, màu 24-bit và hỗ trợ unicode đúng chuẩn của nó.

Để xoay xở với nhiều Claude dễ hơn, hãy dùng /statusline để tùy chỉnh thanh trạng thái của bạn, luôn hiển thị mức sử dụng ngữ cảnh và nhánh git hiện tại. Nhiều người trong chúng tôi cũng tô màu và đặt tên cho các tab terminal, đôi khi dùng tmux — một tab cho mỗi nhiệm vụ/worktree.

Dùng nhập liệu bằng giọng nói. Bạn nói nhanh hơn gõ 3 lần, và nhờ đó prompt của bạn chi tiết hơn nhiều. (nhấn fn x2 trên macOS)

Thêm mẹo: https://code.claude.com/docs/en/terminal-config

![](image_05.jpg)

## Bài 9/12

8. Dùng subagent

a. Thêm "use subagents"
(Bản dịch: "dùng subagent")
vào bất kỳ yêu cầu nào mà bạn muốn Claude dồn thêm sức mạnh tính toán vào vấn đề

b. Chuyển các nhiệm vụ riêng lẻ cho subagent để giữ cửa sổ ngữ cảnh của agent chính sạch và tập trung

c. Chuyển các yêu cầu cấp quyền tới Opus 4.5 qua một hook — để nó quét tìm tấn công và tự động phê duyệt những yêu cầu an toàn (xem https://code.claude.com/docs/en/hooks#permissionrequest)

![](image_06.jpg)

## Bài 10/12

9. Dùng Claude cho dữ liệu & phân tích

Yêu cầu Claude Code dùng CLI "bq" để kéo và phân tích số liệu ngay lập tức. Chúng tôi có một skill BigQuery được check-in vào codebase, và mọi người trong đội đều dùng nó cho các truy vấn phân tích trực tiếp trong Claude Code. Cá nhân tôi đã không viết một dòng SQL nào trong hơn 6 tháng.

Điều này áp dụng cho bất kỳ cơ sở dữ liệu nào có CLI, MCP hoặc API.

## Bài 11/12

10. Học cùng Claude

Một vài mẹo từ đội để dùng Claude Code cho việc học:

a. Bật phong cách đầu ra "Explanatory" hoặc "Learning" trong /config để Claude giải thích *lý do* đằng sau các thay đổi của nó

b. Để Claude tạo một bài trình bày HTML trực quan giải thích code lạ. Nó làm slide tốt đến bất ngờ!

c. Yêu cầu Claude vẽ sơ đồ ASCII của các giao thức và codebase mới để giúp bạn hiểu chúng

d. Xây dựng một skill học lặp lại ngắt quãng: bạn giải thích hiểu biết của mình, Claude hỏi tiếp để lấp khoảng trống, lưu kết quả lại

## Bài 12/12

Hy vọng những mẹo này hữu ích! Tiếp theo bạn muốn nghe về điều gì?
