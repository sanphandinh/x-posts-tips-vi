# T3 Code: xây dựng đội AI agent với mọi frontier model (Khóa học đầy đủ)

- **Tác giả:** Codez (@0xCodez)
- **Thời gian:** 2026-11-23 02:32:28 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/0xCodez/status/2124586834072330269
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Hầu hết mọi người chạy AI agent đều có cùng một màn hình desktop. Claude Code trong một terminal. Codex trong một terminal khác. Một tab Gemini phía sau chúng. Grok trên điện thoại. Và một con người ở giữa, copy-paste ngữ cảnh giữa các cửa sổ.

Đó không phải là một đội. Đó là bốn tab và một router rất mệt mỏi.

Giữa ngày 9 và 18 tháng 11, ba frontier model đã ra mắt. @theo, người xây dựng T3 Code, đã không chọn một người thắng. Anh ấy thuê tất cả chúng:

> Bài đăng được nhúng: https://x.com/i/status/2123273253850628260

Hướng dẫn này chính là bài đăng đó, biến thành một bản dựng đầy đủ.

Cộng thêm một thứ mà bài đăng của Theo không có: Grok Bot làm người điều phối không bao giờ ngủ, nạp công việc vào đội trong khi bạn offline.

> Thêm alpha về AI trên Substack của tôi: https://substack.com/@0xmovez

Hãy bookmark bài này. Bước 03 và 04 bạn sẽ mở lại ở mỗi dự án mới.

![](image_02.jpg)

T3 Code không phải là một model. Nó là mặt phẳng điều khiển.

Một server nhỏ trên máy của bạn chạy agent riêng của từng nhà cung cấp (Claude Code, Codex, Antigravity, Grok Build và nhiều hơn nữa) và cho tất cả chúng các thread dùng chung, Git worktree, quyền, một ứng dụng điện thoại, một MCP server, và một cách để bàn giao công việc cho nhau.

### 6 bước:

1. Cài đặt - T3 Code cộng năm agent trong một lần ngồi

1. Cấu hình - mặc định, dự phòng, worktree, quyền

1. Tuyển dụng - điều lệ đội và prompt vai trò

1. Ủy quyền - để lead chạy một tính năng thật

1. Playtest & ship - review chéo họ model, PR từ điện thoại của bạn

1. Vận hành 24/7 - Grok Bot, lịch trình và webhook

### Đội, trước bất kỳ lệnh nào

Hãy quyết định công việc trước. Các vai trò dưới đây đến từ bài đăng của Theo, từ các nhà phát triển công bố setup của họ, và từ điều mỗi nhà cung cấp nói model của họ dành cho.

![](image_03.jpg)

- Fable 5.2 ( Lead ) - spec, chia việc, phần khó nhất. Model của Anthropic cho công việc đòi hỏi cao.

- Opus 5.5 ( Builders ) - các phần song song trong worktree. Giá bằng một nửa Fable.

- Grok Bot ( Dispatcher ) - luôn bật, trên cloud. Theo dõi hộp thư đến, X, Slack. Đưa task vào T3.

- Gemini 4 Neon ( Copywriter ) - tài liệu, changelog, chữ trên UI. Rẻ nhất trong năm model.

- GPT-6.2 Astra ( Playtester ) - Phá vỡ bản dựng. Khác họ, khác điểm mù.

---

## 01. Cài đặt - T3 Code cộng năm agent trong một lần ngồi

T3 Code chạy ở nơi code và các đăng nhập agent của bạn tồn tại.

Điện thoại và trình duyệt của bạn chỉ là những cửa sổ nhìn vào máy đó. Hãy dành 20 phút cho toàn bộ bước này.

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

Bản dịch: các lệnh trên giữ nguyên; các chú thích lần lượt là: Windows; macOS / Linux, dòng lệnh (cài `t3`, rồi chạy `t3`); Windows PowerShell, dòng lệnh; thử một lần mà không cài đặt.

- 1.2 Đăng nhập vào ba harness mang bốn model:

![](image_04.jpg)

Ba chi tiết giúp tiết kiệm một giờ sau này:

- Hai tài khoản Claude? Hãy cho tài khoản thứ hai thư mục riêng của nó bằng CLAUDE_CONFIG_DIR=~/.claude_personal claude auth login, rồi thêm một instance Claude thứ hai trong Settings → Providers. Các tài khoản riêng biệt vẫn hoàn toàn cô lập.

- Codex qua gói ChatGPT thì dùng được, nhưng các tốc độ Fast cần một đăng nhập Codex CLI có sẵn thay vào đó.

- Antigravity có thể đăng nhập bằng Gemini API key thay vì tài khoản Google cá nhân. Google quyết định model nào xuất hiện ở đó.

- 1.3 Kiểm tra giá của mọi ghế, từ nguồn:

![](image_05.jpg)

![](image_06.jpg)

- 1.4 Smoke-test mọi ghế trước khi chúng gặp nhau:

Một nhà phát triển đã ghi lại setup T3 hai agent trên dev.to có một quy tắc: xác minh từng điểm kiểm tra riêng lẻ, và chạy một bài kiểm tra trả lời trước bất kỳ chỉnh sửa file nào.

Mở một thread cho mỗi model và gửi:

```python
Reply with exactly: "ok from <your model name>".
Do not read, run or edit anything.
```

Bản dịch: Trả lời chính xác: "ok from <tên model của bạn>". Đừng đọc, chạy hay chỉnh sửa bất cứ thứ gì.

Bốn thread trong thanh bên, bốn icon nhà cung cấp, bốn câu trả lời "ok".

Bộ chọn model trong khung soạn hiển thị model theo tên, như chip "Opus 5.5 Medium" bên dưới.

![](image_07.jpg)

---

## 02. Cấu hình - mặc định, dự phòng, worktree, quyền

Đây là bước biến một ứng dụng chat thành một đội.

Harry Smaje chạy hơn một tá thread mỗi ngày từ một MacBook và đã công bố mọi cài đặt anh ấy dùng. Đây là playbook đó được điều chỉnh cho năm model của chúng ta.

- 2.1 Settings → Threads:

![](image_08.jpg)

- 2.2 Worktree: một người viết cho mỗi thư mục

Quy tắc của Flavio Copes từ bài phân tích sâu về T3 của anh ấy: một người viết trên bản checkout chính, worktree cho các task song song thực sự độc lập.

Đây là điều đó trông thế nào trong thực tế: mỗi thread được ghim vào branch riêng của nó trong thanh bên.

![](image_09.jpg)

- 2.3 một chế độ quyền cho mỗi vai trò

T3 Code có bốn chế độ. Chọn một chế độ cho mỗi vai trò, không phải theo tâm trạng:

![](image_10.jpg)

Hướng dẫn của Tailkits lưu ý các thread mới mặc định là Full access. Hãy hạ nó xuống trước khi bạn cho agent tiếp cận bất cứ thứ gì có giá trị.

Trên Antigravity, Auto chỉ xuất hiện nếu đăng nhập của bạn cung cấp nó; nếu không thread chạy ở chế độ Supervised. Grok Build không cung cấp Auto-accept edits.

- 2.4 Cho các MCP server của bạn ăn kiêng

Mỗi agent song song tải bản sao riêng của mọi MCP server.

Smaje chạy 19 phiên Claude trên một M4 Pro với 24 GB và chạm tới 371 tiến trình MCP và 11 GB swap. Đây là stack MCP của một phiên nặng thế nào:

![](image_11.jpg)

---

## 03. Tuyển dụng - điều lệ đội và prompt vai trò

Một agent con bắt đầu với prompt của bạn và không gì khác. Nó không thấy lịch sử của agent cha.

GILD đã phát hiện điều này khi chạy các agent nghiên cứu trong T3 Code và ghi quy tắc xuống: viết prompt của agent con như một bản brief đầy đủ.

Vì vậy đội nhận hai thứ: một file điều lệ mà mọi agent đều đọc, và một định dạng brief mà mọi lần bàn giao đều dùng.

- 3.1 Điều lệ: TEAM.md trong thư mục gốc repo của bạn

Claude Code, Codex, Antigravity và Grok Build đều đọc các file hướng dẫn dự án (Grok Build liệt kê hỗ trợ AGENTS.md trên x.ai/cli).

Đặt các quy tắc của đội trong một file và tham chiếu nó từ mỗi file:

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

Bản dịch: TEAM.md · đọc file này trước bất kỳ task nào. Vai trò: Lead (Fable 5.2): viết SPEC.md, chia việc, nhận phần khó nhất. Builders (Opus 5.5): mỗi người một phần, mỗi người một worktree. Playtester (GPT-6.2 Astra): chỉ đọc. Báo cáo bug, không bao giờ sửa chúng. Copywriter (Gemini 4 Neon): chỉ docs/, README.md, CHANGELOG.md, src/i18n/. Dispatcher (Grok Bot): đưa task vào. Không bao giờ merge, không bao giờ deploy. Quy tắc: Mọi lần bàn giao dùng định dạng BRIEF bên dưới. Một task chỉ xong khi kiểm tra DONE WHEN của nó đạt. Tối đa 3 vòng review. Tối đa 4 lần bàn giao agent-với-agent mà không có con người. Không bao giờ động vào .env*, migrations, hoặc cấu hình CI mà không hỏi con người. Định dạng BRIEF: BRIEF FOR / ROLE / GOAL / CONTEXT / DONE WHEN / DO NOT / RETURN.

- 3.2 Brief: bảy trường, mỗi lần

```python
BRIEF FOR: @<model>
ROLE:      <lead | builder | playtester | copywriter>
GOAL:      <the outcome in one sentence>
CONTEXT:   <files, decisions made, link to SPEC.md>
DONE WHEN: <a test passes, a command returns 0, a checklist is true>
DO NOT:    <files to leave alone, commands never to run>
RETURN:    <exactly what to report back>
```

Bản dịch: BRIEF FOR: @<model>. ROLE: <lead | builder | playtester | copywriter>. GOAL: <kết quả trong một câu>. CONTEXT: <file, các quyết định đã đưa ra, link tới SPEC.md>. DONE WHEN: <một test đạt, một lệnh trả về 0, một checklist là đúng>. DO NOT: <file cần để yên, lệnh không bao giờ chạy>. RETURN: <chính xác điều cần báo cáo lại>.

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

Bản dịch: Bạn là tech lead. Đọc TEAM.md trước. Chưa viết code tính năng. Task: <tính năng>. Acceptance test: <cách tôi sẽ biết nó hoạt động>. 1. Đọc codebase. Viết SPEC.md: mục tiêu, file bị động tới, rủi ro, kế hoạch test. 2. Dừng lại và chờ tôi phê duyệt SPEC.md. 3. Chia công việc thành các phần động tới các file khác nhau. 4. Với mỗi phần, dùng delegate_task để khởi động một builder trên @opus trong worktree riêng của nó, với một BRIEF đầy đủ. 5. Tự nhận phần khó nhất. 6. Khi các builder xong, ủy quyền một review chỉ đọc cho @astra kèm diff. 7. Sửa điều nó tìm thấy. Dừng sau 3 vòng review và báo cáo. 8. Ủy quyền README, CHANGELOG và chữ UI cho @neon cuối cùng. Báo cáo: các phần, người phụ trách, kết quả test, rủi ro còn mở.

Tại sao High mà không phải max? Theo, về việc làm được nhiều việc với Fable mà không chạm giới hạn:

> Bài đăng được nhúng: https://x.com/i/status/2072481845363822914

- Builder · Opus 5.5:

```python
BRIEF FOR: @opus
ROLE:      builder
GOAL:      Add rate limiting to POST /api/upload: 60 requests/min per API key.
CONTEXT:   SPEC.md section 2. Use the Redis client in lib/redis.ts.
DONE WHEN: `npm test -- upload` passes and a new test covers the 429 path.
DO NOT:    touch /ui, change package.json, run migrations.
RETURN:    files changed, test output, anything you were unsure about.
```

Bản dịch: BRIEF FOR: @opus. ROLE: builder. GOAL: Thêm giới hạn tần suất cho POST /api/upload: 60 request/phút cho mỗi API key. CONTEXT: SPEC.md mục 2. Dùng Redis client trong lib/redis.ts. DONE WHEN: `npm test -- upload` đạt và một test mới bao phủ đường 429. DO NOT: động vào /ui, thay đổi package.json, chạy migrations. RETURN: file đã thay đổi, đầu ra test, bất cứ điều gì bạn không chắc chắn.

- Playtester · GPT-6.2 Astra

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

Bản dịch: BRIEF FOR: @astra. ROLE: playtester (chỉ đọc). GOAL: Phá vỡ thay đổi này. Tìm bug mà người dùng thật sẽ gặp. CONTEXT: Task: <task>. Diff kết hợp từ các builder. SPEC.md. DONE WHEN: bạn đã thử: đầu vào rỗng, đầu vào khổng lồ, hai tab cùng lúc, mạng chậm, unicode (ví dụ "Piña"), xác thực hết hạn, thiếu quyền. DO NOT: chỉnh sửa hay sửa bất cứ thứ gì. Chỉ báo cáo. RETURN: danh sách đánh số. Mỗi mục: bước tái hiện, kỳ vọng, thực tế, mức độ nghiêm trọng 1-3.

- Copywriter · Gemini 4 Neon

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

Bản dịch: BRIEF FOR: @neon. ROLE: copywriter. GOAL: Cập nhật README.md, CHANGELOG.md và các chuỗi UI cho tính năng này. CONTEXT: SPEC.md, diff cuối cùng. Giọng điệu: câu ngắn, không thuật ngữ, không cường điệu. DONE WHEN: mọi chuỗi mới hướng tới người dùng đều có nội dung, và mục changelog nói điều gì đã thay đổi và vì sao người dùng nên quan tâm, trong 3 dòng hoặc ít hơn. DO NOT: động vào bất cứ thứ gì ngoài docs/, README.md, CHANGELOG.md, src/i18n/. RETURN: file đã chỉnh sửa và mục changelog.

---

## 04. Ủy quyền - để lead chạy một tính năng thật

Trong T3 Code, một agent có thể khởi động các agent khác trên bất kỳ nhà cung cấp hay model nào. Công cụ đó là delegate_task, được phát hành cùng MCP server riêng của T3 Code:

> Bài đăng được nhúng: https://x.com/i/status/2106123856759120317

![](image_12.jpg)

- 4.1 Khởi động lead:

Cmd/Ctrl+K → thread mới → Claude → Fable 5.2, effort High, chế độ Supervised.

Dán Prompt 01 kèm task của bạn. Hướng dẫn khởi động nhanh của chính Theo cho một dự án mới chính xác là luồng này:

> Bài đăng được nhúng: https://x.com/i/status/2114500712168292431

- 4.2 Gọi đúng model bằng @:

Gõ @ cộng một phần tên model trong khung soạn, như @opus, @astra, @neon. Nó báo cho agent biết model nào cần dùng khi ủy quyền, mà không thay đổi model của chính thread. Nối các từ lại cho một nhà cung cấp cụ thể: @opus:opencode.

- 4.3 Ghim vạch đích bằng /goal:

Trên Claude, Codex và OpenCode 2.2.5+, /goal giữ agent làm việc qua các lượt cho đến khi nó phán đoán mục tiêu đã đạt. Thread hiển thị Goal và tiến độ của nó.

- 4.4 Xem đội làm việc

Mở Agents. Mỗi agent con xuất hiện như thread riêng của nó mà bạn có thể mở bên cạnh lead. Dừng lead và các agent con của nó cũng dừng.

Các phê duyệt của agent con đến với bạn qua lead. Khi một lượt kết thúc, nó hiện như thế này:

![](image_13.jpg)

- 4.5 Hỏi mà không làm gián đoạn: side chat

Bắt đầu một tin nhắn bằng /btw hoặc /side. Nó mở một side chat bắt đầu với mọi thứ thread biết, trong khi thread vẫn tiếp tục làm việc.

```python
/btw why did you split the upload work into two slices instead of one?
/btw which file is the riskiest change so far, and why?
```

Bản dịch: /btw tại sao bạn chia công việc upload thành hai phần thay vì một? /btw file nào là thay đổi rủi ro nhất cho đến nay, và tại sao?

---

## 05. Playtest & ship - review chéo họ model, PR từ điện thoại của bạn

Một reviewer từ cùng họ model chia sẻ điểm mù của builder.

Đó là toàn bộ lý do Astra ở trong đội này. Các con số công khai tốt nhất đến từ GILD, những người chạy Opus và Astra trên công việc của nhau bên trong T3 Code:

![](image_14.jpg)

Hai quy tắc từ những người đang chạy việc này:

- Giới hạn vòng lặp review ở 3 vòng. Sau đó, đó là quyết định của con người (GILD).

- Chỉ đọc là một lời hứa, không phải một khóa. Smaje bảo reviewer đọc, không chỉnh sửa, "bởi vì không có gì thực thi điều đó." Hãy nói điều đó trong prompt và giữ reviewer ở chế độ Supervised.

- 5.1 Ship từ bảng bên phải

Mỗi thread có branch của nó, một diff so với main, và một nút cho commit, push và PR:

```python
npx t3 connect   # pair the phone app with your machine

```

Bản dịch: npx t3 connect # ghép ứng dụng điện thoại với máy của bạn.

> Bài đăng được nhúng: https://x.com/i/status/2082613200441524514

Tiêu chuẩn của Theo cho việc khi nào để agent merge, sau thế hệ Fable 5.1 và Astra:

> Bài đăng được nhúng: https://x.com/i/status/2095691652442837310

---

## 06. Vận hành 24/7 - Grok Bot, lịch trình và webhook

Mọi thứ cho đến nay bắt đầu khi bạn ngồi xuống. Bước 06 khiến đội bắt đầu mà không cần bạn.

Grok Bot là agent thường trực của xAI. Nó chạy trên máy tính cloud riêng của nó, đăng nhập vào các công cụ và website hiện có của bạn, làm việc liên tục, và nhắn lại khi nó cần phê duyệt.

Nó ra mắt dạng beta vào ngày 11 tháng 8 và dạng Grok Bot 1.0 vào ngày 11 tháng 11, với Team Bots dùng chung trong Slack và Teams.

> Bài đăng được nhúng: https://x.com/i/status/2120582957782200586

Bên trong đội này, nó không phải là coder. Nó là người điều phối: nó theo dõi những nơi công việc đến từ, và đưa các task sạch vào T3 Code.

- 6.1 Kết nối Grok Bot với T3 Code qua MCP

T3 Code chạy một MCP server cho "các agent bên ngoài". Theo tài liệu, bất kỳ agent nào hỗ trợ remote MCP server qua HTTP với OAuth đều có thể kết nối, và các agent được host phải dùng địa chỉ T3 Connect.

1. Trong T3 Code: Settings → Environments → menu environment → Copy MCP URL (với T3 Connect đã bật, để một bot trên cloud có thể tới được nó)

1. Trong Grok Bot: thêm một remote MCP server với URL đó và chọn OAuth

1. Phê duyệt đăng nhập trên trang của T3 và chọn Supervised, không phải Full access
