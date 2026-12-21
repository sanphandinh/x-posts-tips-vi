# T3 Code: xây dựng đội AI agent với mọi mô hình frontier (Khóa học đầy đủ)

- **Tác giả:** Codez (@0xCodez)
- **Thời gian:** 2026-11-23 02:32:28 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/0xCodez/status/2124586834072330269
- **Loại:** quote-article

> Bài viết được @0xCodez chia sẻ (quote) ngày 2026-11-30 23:11:18 (Asia/Saigon): https://x.com/0xCodez/status/2127435308899745928

![Ảnh bìa](image_01.jpg)

Hầu hết những người chạy AI agent đều có cùng một màn hình desktop. Claude Code ở một terminal. Codex ở một terminal khác. Một tab Gemini ở phía sau. Grok trên điện thoại. Và một con người ở giữa, copy-paste ngữ cảnh qua lại giữa các cửa sổ.

Đó không phải là một đội. Đó là bốn cái tab và một bộ định tuyến (router) rất mệt mỏi.

Giữa ngày 9 và 18 tháng 11, ba mô hình frontier đã ra mắt. @theo, người xây dựng T3 Code, không chọn một người thắng. Anh ấy thuê tất cả bọn chúng:

> Bài đăng được nhúng: https://x.com/i/status/2123273253850628260

Hướng dẫn này là bài đăng đó, biến thành một bản dựng hoàn chỉnh.

Cộng thêm một thứ mà bài của Theo không có: Grok Bot làm điều phối viên không bao giờ ngủ, nạp công việc vào đội trong lúc bạn offline.

> Thêm alpha về AI trên Substack của tôi: https://substack.com/@0xmovez

Hãy bookmark bài này. Bước 03 và 04 bạn sẽ mở lại ở mỗi dự án mới.

![](image_02.jpg)

T3 Code không phải là một mô hình. Nó là mặt phẳng điều khiển (control plane).

Một server nhỏ trên máy của bạn chạy agent riêng của từng nhà cung cấp (Claude Code, Codex, Antigravity, Grok Build và nhiều hơn nữa) và cho tất cả chúng các thread dùng chung, Git worktree, quyền hạn, một ứng dụng điện thoại, một MCP server, và cách bàn giao công việc cho nhau.

### 6 bước:

1. Cài đặt - T3 Code cộng năm agent trong một lần ngồi

1. Cấu hình - mặc định, dự phòng (fallback), worktree, quyền hạn

1. Thuê - điều lệ đội và prompt vai trò

1. Ủy quyền - để trưởng nhóm chạy một tính năng thật

1. Chơi thử & phát hành - review chéo họ mô hình, PR từ điện thoại của bạn

1. Chạy 24/7 - Grok Bot, lịch trình và webhook

### Đội hình, trước mọi lệnh

Quyết định công việc trước. Các vai trò dưới đây đến từ bài của Theo, từ các nhà phát triển công khai setup của họ, và từ việc mỗi nhà cung cấp nói mô hình của họ dùng để làm gì.

![](image_03.jpg)

- Fable 5.2 (Trưởng nhóm) - đặc tả (spec), chia việc, phần khó nhất. Mô hình của Anthropic cho công việc đòi hỏi cao.

- Opus 5.5 (Người xây dựng) - các phần song song trong worktree. Giá bằng một nửa Fable.

- Grok Bot (Điều phối viên) - luôn bật, trên cloud. Theo dõi hộp thư đến, X, Slack. Đưa task vào T3.

- Gemini 4 Neon (Người viết nội dung) - tài liệu, changelog, nội dung UI. Rẻ nhất trong năm mô hình.

- GPT-6.2 Astra (Người chơi thử) - Phá vỡ bản dựng. Khác họ mô hình, khác điểm mù.

---

## 01. Cài đặt - T3 Code cộng năm agent trong một lần ngồi

T3 Code chạy ở nơi code của bạn và các đăng nhập agent của bạn sống.

Điện thoại và trình duyệt của bạn chỉ là cửa sổ nhìn vào máy đó. Dành 20 phút cho toàn bộ bước này.

- 1.1 Cài đặt T3 Code:

```python
brew install --cask t3-code
# Windows
winget install T3Tools.T3Code
# macOS / Linux, command line (installs `t3`, then run `t3`)
curl -fsSL https://t3.codes/install.sh | sh
# Windows PowerShell, command line
irm https://t3.codes/install.ps1 | iex
# Try it once without installing
npx t3@latest
```

Bản dịch: cài bằng Homebrew trên macOS; trên Windows dùng winget; trên macOS/Linux qua dòng lệnh (cài `t3`, rồi chạy `t3`); trên Windows PowerShell qua dòng lệnh; hoặc thử một lần mà không cần cài bằng npx.

- 1.2 Đăng nhập vào ba harness mang bốn mô hình:

![](image_04.jpg)

Ba chi tiết tiết kiệm một giờ về sau:

- Hai tài khoản Claude? Cho tài khoản thứ hai thư mục riêng của nó bằng CLAUDE_CONFIG_DIR=~/.claude_personal claude auth login, rồi thêm một instance Claude thứ hai trong Settings → Providers. Các tài khoản riêng biệt giữ cách ly hoàn toàn.

- Codex qua gói ChatGPT dùng được, nhưng các tốc độ Fast cần một đăng nhập Codex CLI có sẵn thay vào đó.

- Antigravity có thể đăng nhập bằng Gemini API key thay vì tài khoản Google cá nhân. Google quyết định mô hình nào xuất hiện ở đó.

- 1.3 Kiểm tra giá của mọi ghế, từ nguồn gốc:

![](image_05.jpg)

![](image_06.jpg)

- 1.4 Kiểm tra khói (smoke-test) mọi ghế trước khi chúng gặp nhau:

Một nhà phát triển đã ghi lại setup T3 hai agent trên dev.to có một quy tắc: xác minh từng điểm kiểm tra riêng lẻ, và chạy một bài kiểm tra trả lời trước mọi lần sửa file.

Mở một thread cho mỗi mô hình và gửi:

```python
Reply with exactly: "ok from <your model name>".
Do not read, run or edit anything.
```

Bản dịch: Trả lời đúng chính xác: "ok from <tên mô hình của bạn>". Không đọc, chạy hay sửa bất cứ thứ gì.

Bốn thread trong thanh bên, bốn biểu tượng nhà cung cấp, bốn câu trả lời "ok".

Bộ chọn mô hình trong ô soạn thảo hiển thị mô hình theo tên, như chip "Opus 5.5 Medium" bên dưới.

![](image_07.jpg)

---

## 02. Cấu hình - mặc định, dự phòng, worktree, quyền hạn

Đây là bước biến một ứng dụng chat thành một đội.

Harry Smaje chạy hơn một tá thread mỗi ngày từ một chiếc MacBook và đã công khai mọi cài đặt anh ấy dùng. Đây là playbook đó được điều chỉnh cho năm mô hình của chúng ta.

- 2.1 Settings → Threads:

![](image_08.jpg)

- 2.2 Worktree: một người viết cho mỗi thư mục

Quy tắc của Flavio Copes từ bài phân tích sâu về T3 của anh ấy: một người viết trên checkout chính, worktree cho các task song song thật sự độc lập.

Đây là hình ảnh thực tế: mỗi thread được ghim vào nhánh riêng của nó trong thanh bên.

![](image_09.jpg)

- 2.3 một chế độ quyền cho mỗi vai trò

T3 Code có bốn chế độ. Chọn một chế độ cho mỗi vai trò, không phải theo tâm trạng:

![](image_10.jpg)

Hướng dẫn của Tailkits lưu ý các thread mới mặc định là Full access (truy cập đầy đủ). Hãy hạ nó xuống trước khi bạn hướng agent vào bất cứ thứ gì có giá trị.

Trên Antigravity, Auto chỉ xuất hiện nếu đăng nhập của bạn cung cấp nó; nếu không thread chạy Supervised (có giám sát). Grok Build không cung cấp Auto-accept edits (tự động chấp nhận sửa).

- 2.4 Cho các MCP server của bạn ăn kiêng

Mỗi agent song song tải bản sao riêng của mọi MCP server.

Smaje chạy 19 phiên Claude trên M4 Pro với 24 GB và chạm 371 tiến trình MCP và 11 GB swap. Đây là sức nặng của chồng MCP của một phiên:

![](image_11.jpg)

---

## 03. Thuê - điều lệ đội và prompt vai trò

Một agent con bắt đầu với prompt của bạn và không gì khác. Nó không thấy lịch sử của agent cha.

GILD phát hiện điều này khi chạy các agent nghiên cứu trong T3 Code và viết quy tắc xuống: viết prompt của agent con như một bản giao việc (brief) hoàn chỉnh.

Vì vậy đội nhận hai thứ: một file điều lệ mà mọi agent đều đọc, và một định dạng brief mà mọi lần bàn giao đều dùng.

- 3.1 Điều lệ: TEAM.md ở thư mục gốc repo của bạn

Claude Code, Codex, Antigravity và Grok Build đều đọc các file hướng dẫn dự án (Grok Build liệt kê hỗ trợ AGENTS.md trên x.ai/cli).

Đặt các quy tắc đội vào một file và tham chiếu nó từ mỗi file:

```python
# TEAM.md · read this before any task

## Roles
- Lead (Fable 5.2): writes SPEC.md, splits work, takes the hardest slice.
- Builders (Opus 5.5): one slice each, one worktree each.
- Playtester (GPT-6.2 Astra): read-only. Reports bugs, never fixes them.
- Copywriter (Gemini 4 Neon): docs/, README.md, CHANGELOG.md, src/i18n/ only.
- Dispatcher (Grok Bot): files tasks. Never merges, never deploys.

## Rules
- Every handoff uses the BRIEF format below.
- A task is done only when its DONE WHEN check passes.
- Max 3 review rounds. Max 4 agent-to-agent handoffs without a human.
- Never touch .env*, migrations, or CI config without asking the human.

## BRIEF format
BRIEF FOR / ROLE / GOAL / CONTEXT / DONE WHEN / DO NOT / RETURN
```

Bản dịch: TEAM.md · đọc cái này trước mọi task. **Vai trò:** Trưởng nhóm (Fable 5.2): viết SPEC.md, chia việc, nhận phần khó nhất. Người xây dựng (Opus 5.5): mỗi người một phần, mỗi người một worktree. Người chơi thử (GPT-6.2 Astra): chỉ đọc. Báo bug, không bao giờ sửa chúng. Người viết nội dung (Gemini 4 Neon): chỉ docs/, README.md, CHANGELOG.md, src/i18n/. Điều phối viên (Grok Bot): tạo task. Không bao giờ merge, không bao giờ deploy. **Quy tắc:** Mọi lần bàn giao dùng định dạng BRIEF bên dưới. Một task chỉ xong khi kiểm tra DONE WHEN của nó đạt. Tối đa 3 vòng review. Tối đa 4 lần bàn giao agent-với-agent mà không có con người. Không bao giờ chạm vào .env*, migrations, hay cấu hình CI mà không hỏi con người. **Định dạng BRIEF:** BRIEF FOR / ROLE / GOAL / CONTEXT / DONE WHEN / DO NOT / RETURN (GIAO CHO / VAI TRÒ / MỤC TIÊU / NGỮ CẢNH / XONG KHI / KHÔNG ĐƯỢC / TRẢ VỀ).

- 3.2 Bản brief: bảy trường, mọi lần

```python
BRIEF FOR: @<model>
ROLE:      <lead | builder | playtester | copywriter>
GOAL:      <the outcome in one sentence>
CONTEXT:   <files, decisions made, link to SPEC.md>
DONE WHEN: <a test passes, a command returns 0, a checklist is true>
DO NOT:    <files to leave alone, commands never to run>
RETURN:    <exactly what to report back>
```

Bản dịch: BRIEF FOR (GIAO CHO): @<mô hình>; ROLE (VAI TRÒ): <trưởng nhóm | người xây dựng | người chơi thử | người viết nội dung>; GOAL (MỤC TIÊU): <kết quả trong một câu>; CONTEXT (NGỮ CẢNH): <file, các quyết định đã đưa ra, link tới SPEC.md>; DONE WHEN (XONG KHI): <một test đạt, một lệnh trả về 0, một checklist đúng>; DO NOT (KHÔNG ĐƯỢC): <file để yên, lệnh không bao giờ chạy>; RETURN (TRẢ VỀ): <chính xác những gì cần báo cáo lại>.

- 3.3 Bốn prompt vai trò

```python
You are the tech lead. Read TEAM.md first. Do not write feature code yet.

Task: <feature>
Acceptance test: <how I will know it works>

1. Read the codebase. Write SPEC.md: goal, files touched, risks, test plan.
2. Stop and wait for my approval of SPEC.md.
3. Split the work into slices that touch different files.
4. For each slice, use delegate_task to start a builder on @opus in its own
   worktree, with a full BRIEF.
5. Take the hardest slice yourself.
6. When builders finish, delegate a read-only review to @astra with the diff.
7. Fix what it finds. Stop after 3 review rounds and report.
8. Delegate README, CHANGELOG and UI copy to @neon last.

Report: slices, owners, test results, open risks.
```

Bản dịch: Bạn là trưởng nhóm kỹ thuật. Đọc TEAM.md trước. Chưa viết code tính năng. Task: <tính năng>. Test chấp nhận: <cách tôi biết nó hoạt động>. 1. Đọc codebase. Viết SPEC.md: mục tiêu, file bị chạm, rủi ro, kế hoạch test. 2. Dừng và chờ tôi phê duyệt SPEC.md. 3. Chia công việc thành các phần chạm vào các file khác nhau. 4. Với mỗi phần, dùng delegate_task để khởi động một người xây dựng trên @opus trong worktree riêng của nó, với một BRIEF đầy đủ. 5. Tự nhận phần khó nhất. 6. Khi người xây dựng xong, ủy quyền một review chỉ đọc cho @astra kèm diff. 7. Sửa những gì nó tìm thấy. Dừng sau 3 vòng review và báo cáo. 8. Ủy quyền README, CHANGELOG và nội dung UI cho @neon cuối cùng. Báo cáo: các phần, người phụ trách, kết quả test, rủi ro còn mở.

Vì sao High mà không phải max? Theo, về việc làm được nhiều việc với Fable mà không chạm giới hạn:

> Bài đăng được nhúng: https://x.com/i/status/2072481845363822914

- Người xây dựng · Opus 5.5:

```python
BRIEF FOR: @opus
ROLE:      builder
GOAL:      Add rate limiting to POST /api/upload: 60 requests/min per API key.
CONTEXT:   SPEC.md section 2. Use the Redis client in lib/redis.ts.
DONE WHEN: `npm test -- upload` passes and a new test covers the 429 path.
DO NOT:    touch /ui, change package.json, run migrations.
RETURN:    files changed, test output, anything you were unsure about.
```

Bản dịch: GIAO CHO: @opus; VAI TRÒ: người xây dựng; MỤC TIÊU: Thêm giới hạn tốc độ (rate limiting) cho POST /api/upload: 60 request/phút cho mỗi API key; NGỮ CẢNH: SPEC.md mục 2. Dùng Redis client trong lib/redis.ts; XONG KHI: `npm test -- upload` đạt và một test mới bao phủ đường 429; KHÔNG ĐƯỢC: chạm /ui, thay đổi package.json, chạy migrations; TRẢ VỀ: file đã thay đổi, đầu ra test, bất cứ điều gì bạn không chắc.

- Người chơi thử · GPT-6.2 Astra

```python
BRIEF FOR: @astra
ROLE:      playtester (read-only)
GOAL:      Break this change. Find bugs a real user would hit.
CONTEXT:   Task: <task>. Combined diff from the builders. SPEC.md.
DONE WHEN: you tried: empty input, huge input, two tabs at once, slow network,
           unicode (e.g. "Piña"), expired auth, missing permissions.
DO NOT:    edit or fix anything. Report only.
RETURN:    numbered list. Each: repro steps, expected, actual, severity 1-3.
```

Bản dịch: GIAO CHO: @astra; VAI TRÒ: người chơi thử (chỉ đọc); MỤC TIÊU: Phá thay đổi này. Tìm bug mà người dùng thật sẽ gặp; NGỮ CẢNH: Task: <task>. Diff kết hợp từ những người xây dựng. SPEC.md; XONG KHI: bạn đã thử: đầu vào rỗng, đầu vào khổng lồ, hai tab cùng lúc, mạng chậm, unicode (ví dụ "Piña"), xác thực hết hạn, thiếu quyền; KHÔNG ĐƯỢC: sửa hay chữa bất cứ thứ gì. Chỉ báo cáo; TRẢ VỀ: danh sách đánh số. Mỗi mục: các bước tái hiện, kỳ vọng, thực tế, mức độ nghiêm trọng 1-3.

- Người viết nội dung · Gemini 4 Neon

```python
BRIEF FOR: @neon
ROLE:      copywriter
GOAL:      Update README.md, CHANGELOG.md and UI strings for this feature.
CONTEXT:   SPEC.md, the final diff. Tone: short sentences, no jargon, no hype.
DONE WHEN: every new user-facing string has copy, and the changelog entry
           says what changed and why a user should care, in 3 lines or less.
DO NOT:    touch anything outside docs/, README.md, CHANGELOG.md, src/i18n/.
RETURN:    edited files and the changelog entry.
```

Bản dịch: GIAO CHO: @neon; VAI TRÒ: người viết nội dung; MỤC TIÊU: Cập nhật README.md, CHANGELOG.md và các chuỗi UI cho tính năng này; NGỮ CẢNH: SPEC.md, diff cuối cùng. Giọng điệu: câu ngắn, không thuật ngữ, không thổi phồng; XONG KHI: mọi chuỗi mới hướng tới người dùng đều có nội dung, và mục changelog nói điều gì đã thay đổi và vì sao người dùng nên quan tâm, trong 3 dòng hoặc ít hơn; KHÔNG ĐƯỢC: chạm bất cứ thứ gì ngoài docs/, README.md, CHANGELOG.md, src/i18n/; TRẢ VỀ: các file đã sửa và mục changelog.

---

## 04. Ủy quyền - để trưởng nhóm chạy một tính năng thật

Trong T3 Code, một agent có thể khởi động các agent khác trên bất kỳ nhà cung cấp hay mô hình nào. Công cụ đó là delegate_task, đi kèm MCP server riêng của T3 Code:

> Bài đăng được nhúng: https://x.com/i/status/2106123856759120317

![](image_12.jpg)

- 4.1 Khởi động trưởng nhóm:

Cmd/Ctrl+K → thread mới → Claude → Fable 5.2, effort High, chế độ Supervised.

Dán Prompt 01 với task của bạn. Khởi động nhanh riêng của Theo cho một dự án mới chính xác là luồng này:

> Bài đăng được nhúng: https://x.com/i/status/2114500712168292431

- 4.2 Gọi tên mô hình đúng bằng @:

Gõ @ cộng một phần tên mô hình trong ô soạn thảo, như @opus, @astra, @neon. Nó cho agent biết mô hình nào sẽ dùng khi ủy quyền, mà không thay đổi mô hình riêng của thread. Nối các từ cho một nhà cung cấp cụ thể: @opus:opencode.

- 4.3 Ghim vạch đích bằng /goal:

Trên Claude, Codex và OpenCode 2.2.5+, /goal giữ agent làm việc qua các lượt cho đến khi nó đánh giá mục tiêu đã đạt. Thread hiển thị Goal và tiến độ của nó.

- 4.4 Xem đội làm việc

Mở Agents. Mỗi agent con xuất hiện như thread riêng của nó mà bạn có thể mở bên cạnh trưởng nhóm. Dừng trưởng nhóm và các agent con của nó cũng dừng.

Các phê duyệt của agent con đến với bạn qua trưởng nhóm. Khi một lượt kết thúc, nó hiện như thế này:

![](image_13.jpg)

- 4.5 Hỏi mà không làm gián đoạn: side chat

Bắt đầu một tin nhắn bằng /btw hoặc /side. Nó mở một side chat bắt đầu với mọi thứ thread biết, trong khi thread vẫn tiếp tục làm việc.

```python
/btw why did you split the upload work into two slices instead of one?
/btw which file is the riskiest change so far, and why?
```

Bản dịch: /btw vì sao bạn chia công việc upload thành hai phần thay vì một? /btw file nào là thay đổi rủi ro nhất cho đến nay, và vì sao?

---

## 05. Chơi thử & phát hành - review chéo họ mô hình, PR từ điện thoại của bạn

Một reviewer từ cùng họ mô hình chia sẻ điểm mù của người xây dựng.

Đó là toàn bộ lý do Astra có mặt trong đội này. Các con số công khai tốt nhất đến từ GILD, những người chạy Opus và Astra trên công việc của nhau bên trong T3 Code:

![](image_14.jpg)

Hai quy tắc từ những người đang chạy việc này:

- Giới hạn vòng lặp review ở 3 vòng. Sau đó, đó là quyết định của con người (GILD).

- Chỉ đọc là một lời hứa, không phải một ổ khóa. Smaje bảo các reviewer đọc, không sửa, "bởi vì không có gì thực thi nó." Hãy nói điều đó trong prompt và giữ reviewer ở Supervised.

- 5.1 Phát hành từ bảng bên phải

Mỗi thread có nhánh của nó, một diff so với main, và một nút cho commit, push và PR:

```python
npx t3 connect   # pair the phone app with your machine

```

Bản dịch: npx t3 connect # ghép ứng dụng điện thoại với máy của bạn.

> Bài đăng được nhúng: https://x.com/i/status/2082613200441524514

Ngưỡng của Theo cho việc khi nào để agent merge, sau thế hệ Fable 5.1 và Astra:

> Bài đăng được nhúng: https://x.com/i/status/2095691652442837310

---

## 06. Chạy 24/7 - Grok Bot, lịch trình và webhook

Mọi thứ cho đến nay bắt đầu khi bạn ngồi xuống. Bước 06 khiến đội bắt đầu mà không cần bạn.

Grok Bot là agent thường trực của xAI. Nó chạy trên máy tính cloud riêng của nó, đăng nhập vào các công cụ và trang web hiện có của bạn, làm việc liên tục, và nhắn lại khi nó cần phê duyệt.

Nó ra mắt dạng beta vào ngày 11 tháng 8 và dạng Grok Bot 1.0 vào ngày 11 tháng 11, với Team Bots dùng chung trong Slack và Teams.

> Bài đăng được nhúng: https://x.com/i/status/2120582957782200586

Bên trong đội này nó không phải là một coder. Nó là điều phối viên: nó theo dõi những nơi công việc đến từ đó, và đưa các task sạch vào T3 Code.

- 6.1 Kết nối Grok Bot với T3 Code qua MCP

T3 Code chạy một MCP server cho "các agent bên ngoài". Theo tài liệu, bất kỳ agent nào hỗ trợ remote MCP server qua HTTP với OAuth đều có thể kết nối, và các agent được host phải dùng địa chỉ T3 Connect.

1. Trong T3 Code: Settings → Environments → menu environment → Copy MCP URL (với T3 Connect đã bật, để một bot cloud có thể tới được nó)

1. Trong Grok Bot: thêm một remote MCP server với URL đó và chọn OAuth

1. Phê duyệt đăng nhập trên trang của T3 và chọn Supervised, không phải Full access
