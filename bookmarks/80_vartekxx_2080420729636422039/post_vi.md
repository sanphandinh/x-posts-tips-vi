# Context Engineering: phương pháp Karpathy-Cherny đã thay thế việc viết prompt

- **Tác giả:** vartekx (@vartekxx)
- **Thời gian:** 2026-07-08 21:32:50 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/vartekxx/status/2074864291568664646
- **Loại:** quote-article

> Bài viết được @vartekxx chia sẻ (quote) ngày 2026-07-24 05:32:08 (Asia/Saigon): https://x.com/vartekxx/status/2080420729636422039

![Ảnh bìa](image_01.jpg)

>  Prompt engineering là một chỉ dẫn. Context engineering là toàn bộ hệ điều hành.

---

### Cùng một mô hình có thể đạt 0.637 hoặc 0.488 trên cùng một benchmark.

Cùng trọng số. Cùng câu hỏi. Khác biệt duy nhất là còn có gì khác trong context window khi mô hình trả lời.

Khoảng cách đó không phải sai số làm tròn. Đó là khác biệt giữa một công cụ hữu ích và một bộ tự động hoàn thành đắt tiền.

Mọi người đang tranh cãi mô hình nào tốt nhất. GPT đấu với Claude đấu với Gemini. Benchmark, bảng xếp hạng, bảng giá. Trong khi đó, những người thực sự đang làm sản phẩm với AI đã ngừng quan tâm đến mô hình từ nhiều tháng trước.

> Họ đang kỹ thuật hoá context.

Context engineering là kỹ năng đã thay thế prompt engineering vào năm 2025. Và vào năm 2026, hai người đã biến nó thành một hệ thống: Andrej Karpathy định nghĩa khung lý thuyết. Boris Cherny xây dựng công cụ.

Bài viết này sẽ giải thích:

1 - context engineering thực chất là gì và vì sao prompt của bạn chiếm chưa tới 5% những gì quan trọng

2 - khung của Karpathy: context window CHÍNH LÀ chương trình của bạn

3 - khung của Cherny: ngừng viết prompt, bắt đầu thiết kế vòng lặp

4 - cách tự xây dựng trên Claude Code, với các prompt copy-paste được

5 - phần thành thật: những gì điều này không sửa được

### Hãy bookmark bài này.

---

## Phần 1 | Sự tiến hoá mà hầu hết mọi người đã bỏ lỡ

Có một dòng thời gian mà hầu hết người dùng AI chưa nhận ra. Ba lần chuyển đổi mô hình tư duy trong bốn năm:

![](image_02.jpg)

Prompt engineering là viết một chỉ dẫn tốt. Bạn trau chuốt câu chữ hoàn hảo, nhấn enter, và hy vọng điều tốt nhất sẽ xảy ra.

Context engineering là thiết kế mọi thứ mô hình nhìn thấy: file nào, lịch sử nào, kết quả công cụ nào, quy tắc nào. Prompt là một thành phần. Context là toàn bộ hệ điều hành.

Loop engineering là thiết kế hệ thống làm context engineering thay cho bạn, tự động, lặp đi lặp lại, trong lúc bạn ngủ.

Mỗi lớp không thay thế lớp trước. Nó xây dựng chồng lên trên. Một prompt cẩu thả bên trong một vòng lặp hoàn hảo vẫn tạo ra công việc cẩu thả, chỉ là nhanh hơn. Nhưng đòn bẩy đã dịch chuyển. Và hầu hết mọi người chưa nhận ra.

---

## Phần 2 | Karpathy

## Context window CHÍNH LÀ chương trình của bạn

![](image_03.jpg)

Vào tháng 4 năm 2026, Andrej Karpathy đã có một bài nói chuyện tại Sequoia AI Ascent, làm thay đổi cách toàn ngành nghĩ về AI.

Khung của ông: Software 3.0.

- Software 1.0: con người viết code tường minh

- Software 2.0: con người huấn luyện mạng nơ-ron bằng dữ liệu

- Software 3.0: con người lập trình mô hình thông qua context

Phần quan trọng không phải là "viết prompt tốt hơn". Phần quan trọng là context window trở thành bề mặt lập trình mới. Bạn không còn viết các chỉ dẫn xác định nữa. Bạn đang đưa context cho một trình thông dịch thông minh có thể đọc, suy luận, gọi công cụ, kiểm tra môi trường và thích ứng.

> "Context engineering là nghệ thuật và khoa học tinh tế của việc lấp đầy context window bằng đúng thông tin cần thiết cho bước tiếp theo."  - Andrej Karpathy

Hãy nghĩ LLM như một hệ điều hành mới. Mô hình là CPU. Context window là RAM. Và giống như một hệ điều hành quyết định thứ gì vừa trong RAM của CPU, context engineering quyết định thứ gì vừa trong bộ nhớ làm việc của mô hình.

Khác biệt giữa một agent tốt và một agent tệ không nằm ở mô hình. Nó nằm ở thứ bên trong context window khi mô hình chạy.

![](image_04.jpg)

Bốn thao tác của context engineering

Karpathy và cộng đồng nghiên cứu đã thống nhất bốn thao tác cốt lõi. Mọi thứ bạn làm với context đều thuộc một trong bốn thao tác này:

- Write (Viết) - lưu context bên ngoài window. CLAUDE.md, skills, các file trạng thái. Những thứ agent có thể đọc lại sau này thay vì giữ trong bộ nhớ.

- Select (Chọn) - chỉ truy xuất những gì liên quan ngay lúc này. Không phải mọi thứ. Không phải các đoạn ngẫu nhiên. Đúng 5 tài liệu cần thiết trong số 50,000 tài liệu.

- Compress (Nén) - tóm tắt thông tin cũ để tiết kiệm token. Khi lịch sử quá dài, hãy nén nó lại. Kết quả công cụ mới luôn được ưu tiên hơn cuộc hội thoại cũ.

- Isolate (Cách ly) - cấp cho các nhiệm vụ con context sạch riêng của chúng. Đây là "tường lửa context" mà Boris Cherny đã phát minh. Mỗi subagent có một window mới tinh. Chỉ đầu ra có cấu trúc mới chảy ngược lại.

Một vấn đề thực tế gọi là "context rot" (thối rữa context) xảy ra khi bạn bỏ qua các thao tác này. Khi cuộc hội thoại dài ra, các token không liên quan chất đống, tỉ lệ tín hiệu trên nhiễu giảm xuống, và mô hình bắt đầu đưa ra quyết định tệ hơn. Window không nhỏ đi. Nó trở nên lộn xộn.

> Cùng một mô hình có thể đạt 0.637 hoặc 0.488 trên MMLU chỉ tuỳ thuộc vào cách bạn cấu trúc context. Cùng mô hình. Cùng câu hỏi. Context khác nhau. Kết quả khác nhau.

---

## Phần 3 | Cherny

### Ngừng viết prompt. Bắt đầu thiết kế vòng lặp.

![](image_05.jpg)

Boris Cherny đã xây dựng Claude Code. Ông dùng nó mỗi ngày. Và vào tháng 6 năm 2026, ông nói một điều đã lan khắp cộng đồng lập trình viên:

> "Tôi không còn viết prompt cho Claude nữa. Tôi có các vòng lặp chạy và viết prompt cho Claude, đồng thời tìm ra việc cần làm. Công việc của tôi là viết vòng lặp." - Boris Cherny, người tạo ra Claude Code

Đó không phải marketing. Cherny chạy các vòng lặp liên tục trong công việc của chính mình: một agent săn tìm các cải tiến kiến trúc, một agent khác hợp nhất các abstraction bị trùng lặp, cả hai gửi PR vô thời hạn. Vòng lặp làm việc viết prompt. Ông thiết kế hệ thống.

Loop Engineering kết nối với Context Engineering như thế nào

Hầu hết các bài viết mô tả vòng lặp là "cấp độ tiếp theo" sau context engineering. Cách mô tả đó ngược rồi. Một vòng lặp không có context engineering tốt chỉ là cách đắt tiền để tạo ra rác ở chế độ tự động. Context engineering là công thức. Vòng lặp là căn bếp nấu công thức đó lặp đi lặp lại.

Mỗi chu kỳ của một vòng lặp thực hiện đúng bốn thao tác mà Karpathy đã mô tả:

- Write: vòng lặp lưu trạng thái xuống đĩa sau mỗi lần chạy (điều gì hiệu quả, điều gì thất bại, tiếp theo là gì)

- Select: ở chu kỳ tiếp theo, vòng lặp chỉ tải trạng thái liên quan, không tải toàn bộ lịch sử

- Compress: các lần chạy cũ được tóm tắt. Kết quả mới được ưu tiên.

- Isolate: các subagent xử lý nhiệm vụ con trong context window riêng của chúng. Vòng lặp chính giữ sạch.

Nếu bốn thao tác đó tệ, vòng lặp làm chúng tệ nhanh hơn. Nếu chúng tốt, vòng lặp làm chúng tốt mãi mãi. Context engineering là nền móng. Vòng lặp là động cơ vận hành nó.

Đó là lý do bài viết này dạy context engineering trước và vòng lặp sau. Hãy làm đúng context trước. Rồi tự động hoá nó.

![](image_06.jpg)

5 khối xây dựng của Cherny cho một vòng lặp hoạt động được

Mọi vòng lặp hoạt động được, dù bạn xây dựng nó trong Claude Code, Codex, hay các script bash, đều được lắp ráp từ năm mảnh:

- Automation (Tự động hoá) - nhịp tim. /loop cho nhịp chạy, /goal cho điều kiện dừng.

- Skill (Kỹ năng) - kiến thức dự án trong một file markdown. Viết một lần, được mọi lần chạy đọc.

- Sub-agents - tách người làm khỏi người kiểm tra. Một bên viết, một bên xác minh.

- Connectors - cho phép vòng lặp hành động trong môi trường thật của bạn. Mở PR, nhắn Slack, cập nhật ticket.

- Verifier (Bộ xác minh) - cổng kiểm soát. Test, kiểm tra kiểu, bản build tự động từ chối công việc tệ.

Cherny chia sẻ một dữ kiện: chỉ cần cho Claude các phương pháp xác minh hiệu quả thường cải thiện chất lượng đầu ra cuối cùng lên 2-3 lần.

> Không có bộ xác minh, bạn không có vòng lặp. Bạn có agent tự đồng ý với chính nó lặp đi lặp lại.

---

## Phần 4 | Tự xây dựng

### Context Engineering trên Claude Code: từng bước một

![](image_07.jpg)

Lý thuyết xong rồi. Đây là cách xây dựng. Mọi prompt bên dưới đều copy-paste được.

> 4.1 - Thiết lập lớp context (CLAUDE.md)

CLAUDE.md là lớp context bền vững. Nó tải ở đầu mỗi phiên. Không có nó, mỗi phiên bắt đầu từ con số không và agent phát minh lại các quy ước của bạn.

```bash
claude /init
```

Claude dựng một khung nền từ codebase của bạn. Sau đó hãy biên tập nó:

```markdown
# Project: e-commerce-api
# Stack: Node.js, TypeScript, PostgreSQL, Prisma

Test command: bun test
Lint command: bun run lint

# Rules
- Functional style, no classes
- Explicit error handling, no silent catches
- All API routes require Zod validation
- Payment routes require idempotency keys
- Never use `any` type
- Always run tests before committing
```

> Bản dịch:
>
> # Dự án: e-commerce-api
> # Stack: Node.js, TypeScript, PostgreSQL, Prisma
>
> Lệnh test: bun test
> Lệnh lint: bun run lint
>
> # Quy tắc
> - Phong cách functional, không dùng class
> - Xử lý lỗi tường minh, không nuốt lỗi âm thầm
> - Mọi API route đều yêu cầu validate bằng Zod
> - Các route thanh toán yêu cầu idempotency key
> - Không bao giờ dùng kiểu `any`
> - Luôn chạy test trước khi commit

Giữ nó dưới 200 dòng. Claude chú ý đáng tin cậy tới khoảng 150 chỉ dẫn. Mỗi dòng phải xứng đáng có mặt.

> 4.2 - Viết spec, không viết prompt

Prompt là một điều ước. Spec là một mệnh lệnh. Phiên bản context engineering của "viết một prompt tốt" là "thiết kế toàn bộ đầu vào mà mô hình cần để tạo ra đầu ra đúng".

```plaintext
❌ bad prompt:

Refactor the auth system
```

> Bản dịch:
>
> ❌ prompt tệ:
>
> Refactor hệ thống auth

```plaintext
✅ good spec:

# Task: Migrate auth from session cookies to JWT

GOAL: Replace session-based auth with JWT tokens
      across all 23 API routes in /src/routes/

SCOPE:
- IN: /src/routes/, /src/middleware/auth.ts
- OUT: /src/routes/webhooks/ (leave untouched)

OUTPUT:
- Modified route files with JWT validation
- New /src/middleware/jwt.ts
- Updated tests for every changed route

ON CONFLICT: flag the file, do not resolve silently
STOP CONDITION: all tests green, no type errors
```

> Bản dịch:
>
> ✅ spec tốt:
>
> # Nhiệm vụ: Chuyển auth từ session cookie sang JWT
>
> MỤC TIÊU: Thay auth dựa trên session bằng JWT token trên toàn bộ 23 API route trong /src/routes/
>
> PHẠM VI:
> - TRONG: /src/routes/, /src/middleware/auth.ts
> - NGOÀI: /src/routes/webhooks/ (để nguyên, không động vào)
>
> ĐẦU RA:
> - Các file route đã sửa với validate JWT
> - File mới /src/middleware/jwt.ts
> - Test đã cập nhật cho mọi route đã thay đổi
>
> KHI XUNG ĐỘT: đánh dấu file, không tự xử lý âm thầm
> ĐIỀU KIỆN DỪNG: mọi test đều xanh, không có lỗi kiểu

> 4.3 - Cách ly context bằng subagent

Đây là "tường lửa context" của Cherny. Mỗi subagent có context window sạch riêng. Agent chính giữ tập trung.

```plaintext
Break this migration into subtasks.
Spawn a subagent for each route file.
Each subagent: migrate the route, update
its tests, verify tests pass.
Report only failures back to me.
```

> Bản dịch:
>
> Chia việc chuyển đổi này thành các nhiệm vụ con.
> Tạo một subagent cho mỗi file route.
> Mỗi subagent: chuyển đổi route, cập nhật test của nó, xác minh test pass.
> Chỉ báo lại cho tôi các trường hợp thất bại.

Không có subagent, một agent duy nhất trên một nhiệm vụ phức tạp sẽ lấp đầy context của nó cho đến khi chết đuối. Subagent giữ mỗi nhiệm vụ con trong phạm vi và sạch sẽ.

> 4.4 - Thêm xác minh (cổng kiểm soát)

CLAUDE.md mang tính khuyến nghị, được tuân theo khoảng 70%. Hook mang tính xác định, được thực thi 100%. Với bất cứ điều gì không thể thương lượng, hãy dùng hook.

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "npx prettier --write $FILE_PATH"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "agent",
            "prompt": "Run full test suite. If any test fails, fix it. Do not stop until all tests pass."
          }
        ]
      }
    ]
  }
}
```

> Bản dịch phần prompt trong hook Stop: "Chạy toàn bộ bộ test. Nếu bất kỳ test nào thất bại, hãy sửa nó. Không dừng cho đến khi mọi test đều pass."

Hook Stop đó là cổng xác minh. Claude không thể kết thúc cho đến khi test pass. Không cần con người. Đây là mảnh biến một prompt thành một vòng lặp.

> 4.5 - Xây dựng vòng lặp context tự cải thiện

Đây là nơi Karpathy và Cherny hội tụ. Context mà agent nhìn thấy nên tốt hơn sau mỗi lần chạy, không đặt lại về con số không.

```plaintext
After completing the task:
1. Review what succeeded and what failed
2. Score output against the spec criteria
3. Write 2-3 short entries to learnings.md
4. If any failure repeated a known mistake
   from learnings.md, escalate it to CLAUDE.md
   as a hard rule

Keep entries action-oriented.
One-liners get used. Dense paragraphs get skipped.
```

> Bản dịch:
>
> Sau khi hoàn thành nhiệm vụ:
> 1. Xem lại điều gì thành công và điều gì thất bại
> 2. Chấm điểm đầu ra theo các tiêu chí của spec
> 3. Viết 2-3 mục ngắn vào learnings.md
> 4. Nếu bất kỳ thất bại nào lặp lại một lỗi đã biết từ learnings.md, hãy nâng nó lên CLAUDE.md thành một quy tắc cứng
>
> Giữ các mục hướng đến hành động.
> Câu một dòng sẽ được dùng. Đoạn văn dày đặc sẽ bị bỏ qua.

```markdown
# learnings.md - loaded every session

2026-07-01: Payment API expects idempotency key
  in the header, not the body. Added to CLAUDE.md.

2026-07-03: Auth middleware expects token in
  x-auth-token, not Authorization. Three subagents
  hit this independently. Now a hard rule.

2026-07-05: Test suite takes 45s full run.
  Use --filter for iteration, full suite on
  final commit only.
```

> Bản dịch:
>
> # learnings.md - được tải mỗi phiên
>
> 2026-07-01: Payment API mong đợi idempotency key ở header, không phải ở body. Đã thêm vào CLAUDE.md.
>
> 2026-07-03: Middleware auth mong đợi token ở x-auth-token, không phải Authorization. Ba subagent đã gặp điều này độc lập. Giờ là một quy tắc cứng.
>
> 2026-07-05: Bộ test chạy toàn bộ mất 45 giây. Dùng --filter khi lặp, chỉ chạy toàn bộ bộ test ở commit cuối cùng.

Mỗi lần chạy viết những bài học mới. Lần chạy tiếp theo đọc chúng. Context tích luỹ theo lãi kép. Đây là Vòng lặp Karpathy áp dụng cho chính context.

![](image_08.jpg)

> 4.6 - Tự động hoá bằng /loop

Giờ biến nó thành một vòng lặp thật. /loop cho Claude một nhịp tim. Nó chạy nhiệm vụ của bạn lặp đi lặp lại, duy trì context của phiên giữa các lần lặp.

```plaintext
/goal all tests pass and coverage is above 80%

/loop every 10 minutes, check test results.
If any test fails, read the error, fix it,
and re-run. If coverage is below 80%, find
untested functions and add tests.
```

> Bản dịch:
>
> /goal mọi test đều pass và độ phủ trên 80%
>
> /loop mỗi 10 phút, kiểm tra kết quả test.
> Nếu bất kỳ test nào thất bại, đọc lỗi, sửa nó, và chạy lại. Nếu độ phủ dưới 80%, tìm các hàm chưa được test và thêm test.

/goal định nghĩa khi nào dừng. /loop định nghĩa nhịp. Cùng nhau chúng tạo ra một agent tự chủ làm việc cho đến khi công việc xong.

```plaintext
/loop every 5 minutes, check my open PR.
If CI is red, pull the failing job log,
diagnose, fix the issue, and push.
If new review comments arrived, address
each one and resolve the thread.
If everything is green, say so in one line.
```

> Bản dịch:
>
> /loop mỗi 5 phút, kiểm tra PR đang mở của tôi.
> Nếu CI đỏ, kéo log của job thất bại, chẩn đoán, sửa vấn đề, và push.
> Nếu có bình luận review mới, xử lý từng cái và đóng thread.
> Nếu mọi thứ đều xanh, nói điều đó trong một dòng.

> 4.7 - Nâng lên Routines để chạy 24/7

/loop chết khi bạn đóng terminal. Routines chạy trên cloud trên hạ tầng của Anthropic, ngay cả khi laptop của bạn tắt.

```plaintext
Every Monday at 9am:
Scan all PRs merged in the past 7 days.
For each PR, check if documentation files
reference modified functions or APIs.
If docs are outdated, open a PR with fixes.
If everything is current, report "no drift".
```

> Bản dịch:
>
> Mỗi thứ Hai lúc 9 giờ sáng:
> Quét mọi PR đã merge trong 7 ngày qua.
> Với mỗi PR, kiểm tra xem các file tài liệu có tham chiếu đến các hàm hoặc API đã sửa không.
> Nếu tài liệu đã lỗi thời, mở một PR với bản sửa.
> Nếu mọi thứ đều cập nhật, báo cáo "không có độ lệch".

Ba loại kích hoạt: lịch trình (cron), gọi API (webhook), sự kiện GitHub (PR được mở, push lên main). Thiết lập tại claude.ai/code/routines hoặc dùng /schedule trong CLI.

> 4.8 - Mở rộng quy mô bằng Dynamic Workflows

Khi một agent là chưa đủ. Claude tự viết script điều phối của mình, toả ra hàng chục đến hàng trăm subagent song song, kiểm tra chéo kết quả, và đưa ra một đầu ra đã được xác minh.

```plaintext
Audit every API route in /src/routes/ for
missing input validation.
Spawn one agent per route file.
Each agent: check for Zod schema, report
any missing validation.
Cross-check findings with an adversarial
reviewer before reporting.
Output: one markdown report with file,
line number, and severity.
```

> Bản dịch:
>
> Kiểm tra mọi API route trong /src/routes/ xem có thiếu validate đầu vào không.
> Tạo một agent cho mỗi file route.
> Mỗi agent: kiểm tra Zod schema, báo cáo bất kỳ validate nào bị thiếu.
> Kiểm tra chéo các phát hiện với một reviewer đối kháng trước khi báo cáo.
> Đầu ra: một báo cáo markdown với file, số dòng, và mức độ nghiêm trọng.

Nhận định then chốt: việc điều phối nằm trong code, không nằm trong context window của mô hình. Không token nào tốn cho việc phối hợp. Mọi token đều dành cho công việc thật. Đây là context engineering ở mức cực đoan nhất: mọi token trong window của mọi subagent đều đang làm việc, không phải đang phối hợp.

---

## Phần 5 | Phần thành thật

### Những gì context engineering không sửa được

- Nhiều context hơn không phải lúc nào cũng là context tốt hơn. Qua một điểm nào đó, nhiễu nhấn chìm tín hiệu. Một CLAUDE.md 200 dòng mà mỗi dòng đều xứng đáng sẽ thắng một bãi đổ 2,000 dòng.

- Mô hình vẫn ảo giác bên trong context hoàn hảo. Context giảm sai lầm. Nó không loại bỏ chúng. Bộ xác minh không phải tuỳ chọn.

- Đây là một kỹ năng mới mà hầu hết các đội chưa có. Không phải viết prompt. Không phải kỹ thuật phần mềm. Mà là suy nghĩ về những gì mô hình cần nhìn thấy, không phải những gì bạn muốn nói.

> Context window là chương trình của bạn. Nhưng bạn vẫn là lập trình viên.

---

## Kết luận:

> Prompt engineering giúp bạn 10% đầu tiên. Context engineering giúp bạn 90% tiếp theo

Hầu hết mọi người sẽ tiếp tục viết các prompt một dòng. Họ sẽ tiếp tục sao chép file thủ công vào các cửa sổ chat. Họ sẽ tiếp tục tự hỏi vì sao mô hình "không hiểu" dự án của họ.

Những người xây dựng hiểu được sự dịch chuyển sẽ nhìn thấy rõ ràng: context window là chương trình. Mô hình là trình thông dịch. Vòng lặp là hệ thống tự động lấp đầy context, xác minh đầu ra, học từ kết quả, và sắc bén hơn sau mỗi lần chạy.

Karpathy cho chúng ta khung lý thuyết. Cherny cho chúng ta công cụ. Phần còn lại là kỹ thuật.

Thiết kế context. Xây dựng vòng lặp. Để hệ thống làm việc viết prompt.
