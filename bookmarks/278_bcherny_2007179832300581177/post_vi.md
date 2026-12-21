# Tôi là Boris và tôi đã tạo ra Claude Code. Rất nhiều người đã hỏi tôi dùng Claude Code như thế nào, nên tôi

- **Tác giả:** Boris Cherny (@bcherny)
- **Thời gian:** 2026-01-03 02:58:58 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/bcherny/status/2007179832300581177
- **Loại:** thread (15 bài)

## Bài 1/15

Tôi là Boris và tôi đã tạo ra Claude Code. Rất nhiều người đã hỏi tôi dùng Claude Code như thế nào, nên tôi muốn khoe setup của mình một chút.

Setup của tôi có thể đơn giản đến bất ngờ! Claude Code dùng tốt ngay từ đầu, nên cá nhân tôi không tùy biến nó nhiều. Không có một cách dùng Claude Code nào là đúng duy nhất: chúng tôi cố ý xây dựng nó theo cách để bạn có thể dùng, tùy biến và hack nó theo bất cứ cách nào bạn thích. Mỗi người trong team Claude Code dùng nó rất khác nhau.

Vậy, bắt đầu thôi.

## Bài 2/15

1/ Tôi chạy 5 Claude song song trong terminal của mình. Tôi đánh số các tab từ 1-5, và dùng thông báo hệ thống để biết khi nào một Claude cần input https://code.claude.com/docs/en/terminal-config#iterm-2-system-notifications https://x.com/bcherny/status/2007179833990885678/photo/1

![](image_01.jpg)

## Bài 3/15

2/ Tôi cũng chạy 5-10 Claude trên http://claude.ai/code, song song với các Claude local của mình. Khi tôi code trong terminal, tôi thường chuyển các session local lên web (dùng &), hoặc tự khởi động các session trong Chrome, và đôi khi tôi sẽ --teleport qua lại. Tôi cũng bắt đầu vài session từ điện thoại (từ app Claude iOS) mỗi sáng và trong suốt cả ngày, rồi kiểm tra chúng sau.

![](image_02.jpg)

## Bài 4/15

3/ Tôi dùng Opus 4.5 với thinking cho mọi việc. Đây là model coding tốt nhất tôi từng dùng, và dù nó lớn hơn & chậm hơn Sonnet, vì bạn phải điều hướng nó ít hơn và nó dùng tool tốt hơn, nên cuối cùng nó gần như luôn nhanh hơn việc dùng một model nhỏ hơn.

## Bài 5/15

4/ Team của chúng tôi dùng chung một file http://CLAUDE.md duy nhất cho repo Claude Code. Chúng tôi check nó vào git, và cả team đóng góp nhiều lần mỗi tuần. Bất cứ khi nào chúng tôi thấy Claude làm sai điều gì, chúng tôi thêm nó vào http://CLAUDE.md, để Claude biết không làm lại lần sau.

Các team khác duy trì http://CLAUDE.md của riêng họ. Việc giữ cho file của mình luôn cập nhật là trách nhiệm của mỗi team.

![](image_03.jpg)

## Bài 6/15

5/ Trong lúc review code, tôi thường tag @.claude vào PR của đồng nghiệp để thêm điều gì đó vào http://CLAUDE.md như một phần của PR. Chúng tôi dùng GitHub action của Claude Code (/install-github-action) cho việc này. Đây là phiên bản Compounding Engineering của @danshipper theo cách của chúng tôi https://x.com/bcherny/status/2007179842928947333/photo/1

![](image_04.jpg)

## Bài 7/15

6/ Hầu hết các session bắt đầu ở Plan mode (shift+tab hai lần). Nếu mục tiêu của tôi là viết một Pull Request, tôi sẽ dùng Plan mode, và trao đổi qua lại với Claude cho đến khi tôi ưng kế hoạch của nó. Từ đó, tôi chuyển sang chế độ auto-accept edits và Claude thường có thể làm xong trong 1 lần. Một kế hoạch tốt thực sự rất quan trọng!

![](image_05.jpg)

## Bài 8/15

7/ Tôi dùng slash commands cho mọi workflow "vòng lặp bên trong" mà cuối cùng tôi phải làm nhiều lần mỗi ngày. Điều này giúp tôi khỏi phải prompt lặp lại, và cũng giúp Claude dùng được các workflow này. Các command được check vào git và nằm trong .claude/commands/.

Ví dụ, Claude và tôi dùng một slash command /commit-push-pr hàng chục lần mỗi ngày. Command này dùng inline bash để tính trước git status và vài thông tin khác để command chạy nhanh và tránh trao đổi qua lại với model (https://code.claude.com/docs/en/slash-commands#bash-command-execution)

![](image_06.jpg)

## Bài 9/15

8/ Tôi thường xuyên dùng vài subagent: code-simplifier đơn giản hóa code sau khi Claude làm xong, verify-app có hướng dẫn chi tiết để test Claude Code từ đầu đến cuối, và cứ thế. Tương tự slash commands, tôi xem subagents như cách tự động hóa các workflow phổ biến nhất mà tôi làm cho hầu hết các PR.

https://code.claude.com/docs/en/sub-agents

![](image_07.jpg)

## Bài 10/15

9/ Chúng tôi dùng một PostToolUse hook để format code của Claude. Claude thường tạo ra code đã được format tốt ngay từ đầu, và hook xử lý 10% cuối cùng để tránh lỗi format trong CI sau này. https://x.com/bcherny/status/2007179852047335529/photo/1

![](image_08.jpg)

## Bài 11/15

10/ Tôi không dùng --dangerously-skip-permissions. Thay vào đó, tôi dùng /permissions để cho phép trước các lệnh bash phổ biến mà tôi biết là an toàn trong môi trường của mình, để tránh các prompt xin quyền không cần thiết. Hầu hết các lệnh này được check vào .claude/settings.json và chia sẻ với team. https://x.com/bcherny/status/2007179854077407667/photo/1

![](image_09.jpg)

## Bài 12/15

11/ Claude Code dùng tất cả các tool của tôi thay cho tôi. Nó thường tìm kiếm và đăng lên Slack (qua MCP server), chạy các truy vấn BigQuery để trả lời các câu hỏi về analytics (dùng bq CLI), lấy error logs từ Sentry, v.v. Cấu hình Slack MCP được check vào .mcp.json của chúng tôi và chia sẻ với team.

![](image_10.jpg)

## Bài 13/15

12/ Với các tác vụ chạy rất lâu, tôi sẽ hoặc (a) prompt Claude để nó kiểm chứng công việc của mình bằng một background agent khi làm xong, (b) dùng agent Stop hook để làm điều đó một cách xác định hơn, hoặc (c) dùng plugin ralph-wiggum (ban đầu do @GeoffreyHuntley nghĩ ra). Tôi cũng sẽ dùng --permission-mode=dontAsk hoặc --dangerously-skip-permissions trong một sandbox để tránh các prompt xin quyền trong session, để Claude có thể làm việc mà không bị tôi chặn lại.

https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ralph-wiggum

https://code.claude.com/docs/en/hooks-guide

![](image_11.jpg)

## Bài 14/15

13/ Một mẹo cuối cùng: có lẽ điều quan trọng nhất để có kết quả tuyệt vời từ Claude Code -- hãy cho Claude một cách để kiểm chứng công việc của nó. Nếu Claude có vòng lặp phản hồi đó, nó sẽ tăng chất lượng kết quả cuối cùng lên gấp 2-3 lần.

Claude test mọi thay đổi tôi đưa lên http://claude.ai/code bằng extension Claude Chrome. Nó mở trình duyệt, test UI, và lặp lại cho đến khi code chạy được và UX cảm thấy tốt.

Việc kiểm chứng trông khác nhau với mỗi lĩnh vực. Nó có thể đơn giản như chạy một lệnh bash, hoặc chạy một bộ test, hoặc test app trong trình duyệt hay trình giả lập điện thoại. Hãy đảm bảo đầu tư để việc này thật vững chắc.

https://code.claude.com/docs/en/chrome

🔗 [Claude Code](https://t.co/XJ8WxOxjo0)

> Một session Claude Code được chia sẻ trên claude.ai/code

## Bài 15/15

Tôi hy vọng điều này hữu ích! Mẹo dùng Claude Code của bạn là gì? Bạn muốn nghe về điều gì tiếp theo?
