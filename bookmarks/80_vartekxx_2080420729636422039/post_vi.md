# Boris Cherny vừa thả PDF 7 trang về Graph Engineering — 4 prompt Claude thay 4 model ML

- **Tác giả:** vartekx (@vartekxx)
- **Thời gian:** 2026-07-24 05:32:08 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/vartekxx/status/2080420729636422039
- **ID:** 2080420729636422039
- **Tương tác (lúc tải):** likes: 1,064, reposts: 162, replies: 41, quotes: 8, bookmarks: 2,507, impressions: 221,023
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 80/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Bài gốc tiếng Anh; X Article được quote cũng tiếng Anh. Bài bọc nói về Graph Engineering / PDF 7 trang, trong khi article được quote mang tiêu đề Context Engineering; dịch nguyên như nguồn, không hòa hai bài thành một. Mọi khối code/prompt không nằm trong `plain_text` được chép theo thứ tự API, nguyên văn, kèm bản dịch tiếng Việt ngay dưới, không suy diễn chỗ gắn vào bài. Các số liệu (0,637/0,488, cải thiện 2–3 lần, độ chính xác 1,00, dưới 10 đô / 10 nghìn tài liệu) là lời của các tác giả, dịch nguyên, không xác minh.


## Nội dung bài (bản dịch đầy đủ)

Boris Cherny vừa thả một PDF 7 trang về Graph Engineering — cách 4 prompt Claude thay 4 model ML đã được train

Cú twist: bộ nhớ của agent bạn chết cùng cửa sổ ngữ cảnh. Một knowledge graph làm nó vĩnh viễn — và giờ bạn xây trên

đây là 4 prompt, từng bước:

prompt 1 → trích xuất - Haiku kéo thực thể + quan hệ - một lời gọi mỗi tài liệu - không NER, không dữ liệu đã gán nhãn

prompt 2 → phân giải - Sonnet gộp các bản trùng mà so chuỗi không bao giờ bắt được - hai tên khác, cùng một người

prompt 3 → tóm tắt - Sonnet dựng hồ sơ từ nhiều nguồn - những sự thật chưa từng xuất hiện trong cùng một tài liệu

prompt 4 → truy vấn - đưa đồ thị cho Sonnet - mọi câu trả lời trích một cạnh cụ thể - không ảo giác

cách nối cái này vào agent hôm nay:

bước 1 → bộ nhớ dùng chung cho các đội đa agent - các thợ đọc/ghi một đồ thị - ngữ cảnh của người điều phối được giữ sạch

bước 2 → tầng grounding cho các vòng eval - người đánh giá kiểm sự thật đối với các cạnh đồ thị, không phải vibe

kết quả: một schema Pydantic thay hàng tuần train ML mỗi miền - độ chính xác 1,00 - 10 nghìn tài liệu tốn dưới 10 đô

PDF 7 trang này là thứ tới sau loop engineering

hãy lưu bài này, rồi đọc article ở dưới ↓

## Bài được quote

- **Tác giả:** vartekx (@vartekxx)
- **Thời gian:** 2026-07-08 21:32:50 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/vartekxx/status/2074864291568664646
- **ID:** 2074864291568664646
- **Loại:** X Article
- **Tiêu đề gốc:** Context Engineering: the Karpathy-Cherny method that replaced prompting
- **Tiêu đề dịch:** Context Engineering: phương pháp Karpathy-Cherny đã thay thế prompting

### Nội dung X Article được quote (bản dịch đầy đủ)

Prompt engineering là một chỉ dẫn. Context engineering là cả hệ điều hành.

Cùng một model có thể đạt 0,637 hoặc 0,488 trên cùng một benchmark.
Cùng trọng số. Cùng câu hỏi. Khác biệt duy nhất là còn gì khác trong cửa sổ ngữ cảnh khi model trả lời.
Khoảng đó không phải sai số làm tròn. Đó là khác biệt giữa một công cụ hữu ích và một autocomplete đắt.
Mọi người đang cãi model nào tốt nhất. GPT đối Claude đối Gemini. Benchmark, bảng xếp hạng, bảng giá. Trong lúc đó những người thực sự đang ship bằng AI đã thôi quan tâm tới model từ nhiều tháng.
Họ đang kỹ thuật hóa ngữ cảnh.
Context engineering là kỹ năng đã thay prompt engineering năm 2025. Và năm 2026, hai người biến nó thành một hệ thống: Andrej Karpathy định nghĩa khung. Boris Cherny xây các công cụ.
Bài này sẽ giải thích:
1 - context engineering thực ra là gì và vì sao prompt của bạn chiếm chưa tới 5% thứ quan trọng
2 - khung của Karpathy: cửa sổ ngữ cảnh CHÍNH LÀ chương trình của bạn
3 - khung của Cherny: thôi prompt, hãy bắt đầu thiết kế loop
4 - cách tự xây trên Claude Code, với các prompt copy-dán
5 - phần thẳng: cái này không sửa được gì
Hãy lưu bài này.

Phần 1 | Cuộc tiến hóa hầu hết người bỏ lỡ
Có một dòng thời gian mà hầu hết user AI chưa để ý. Ba lần đổi mô thức trong bốn năm:

Prompt engineering là viết một chỉ dẫn tốt. Bạn mài câu hoàn hảo, bấm enter, và hy vọng điều tốt nhất.
Context engineering là thiết kế mọi thứ model thấy: file nào, lịch sử nào, kết quả tool nào, quy tắc nào. Prompt là một thành phần. Ngữ cảnh là cả hệ điều hành.
Loop engineering là thiết kế hệ thống làm context engineering hộ bạn, tự động, lặp lại, trong khi bạn ngủ.
Mỗi tầng không thay tầng trước. Nó xây lên trên. Một prompt cẩu thả trong một loop hoàn hảo vẫn cho ra việc cẩu thả nhanh hơn. Nhưng đòn bẩy đã chuyển. Và hầu hết người chưa để ý.

Phần 2 | Karpathy
Cửa sổ ngữ cảnh CHÍNH LÀ chương trình của bạn

Tháng 4 năm 2026, Andrej Karpathy có một bài nói tại Sequoia AI Ascent đã định hình lại cách cả ngành nghĩ về AI.
Khung của ông: Software 3.0.
Software 1.0: con người viết code tường minh
Software 2.0: con người train mạng nơ-ron bằng dữ liệu
Software 3.0: con người lập trình model qua ngữ cảnh
Phần quan trọng không phải “viết prompt tốt hơn.” Phần quan trọng là cửa sổ ngữ cảnh trở thành bề mặt lập trình mới. Bạn không còn viết các chỉ dẫn tất định. Bạn đưa ngữ cảnh cho một trình thông dịch thông minh có thể đọc, suy luận, gọi tool, kiểm môi trường, và thích nghi.
“Context engineering là nghệ thuật và khoa học tinh tế của việc lấp cửa sổ ngữ cảnh bằng đúng thông tin vừa phải cho bước kế.” — Andrej Karpathy
Hãy nghĩ LLM như một hệ điều hành mới. Model là CPU. Cửa sổ ngữ cảnh là RAM. Và cũng như một OS quyết cái gì vừa vào RAM của CPU, context engineering quyết cái gì vừa vào bộ nhớ làm việc của model.
Khác biệt giữa một agent tốt và một agent xấu không phải ở model. Mà ở thứ nằm trong cửa sổ ngữ cảnh khi model chạy.

Bốn thao tác của context engineering
Karpathy và cộng đồng nghiên cứu đáp xuống bốn thao tác cốt lõi. Mọi việc bạn làm với ngữ cảnh rơi vào một trong những cái này:
Write (Ghi) - lưu ngữ cảnh ra ngoài cửa sổ. CLAUDE.md, skill, file trạng thái. Những thứ agent có thể đọc lại sau thay vì giữ trong bộ nhớ.
Select (Chọn) - chỉ lấy cái liên quan ngay lúc này. Không phải mọi thứ. Không phải các khúc ngẫu nhiên. Đúng 5 tài liệu trong 50.000.
Compress (Nén) - tóm tắt thông tin cũ để tiết kiệm token. Khi lịch sử dài quá, hãy làm gọn. Kết quả tool tươi luôn được ưu tiên hơn cuộc hội thoại cũ.
Isolate (Tách) - cho các tác vụ con ngữ cảnh sạch của riêng chúng. Đây là “tường lửa ngữ cảnh” Boris Cherny phát minh. Mỗi subagent nhận một cửa sổ mới. Chỉ đầu ra có cấu trúc chảy trở lại.
Một vấn đề thật gọi là “context rot” xảy ra khi bạn bỏ các thao tác này. Khi cuộc hội thoại lớn lên, các token không liên quan chồng lên, tỷ lệ tín hiệu-trên-nhiễu giảm, và model bắt đầu quyết tệ hơn. Cửa sổ không nhỏ đi. Nó bị lộn xộn.
Cùng một model có thể đạt 0,637 hoặc 0,488 trên MMLU tùy chỉ vào cách bạn cấu trúc ngữ cảnh. Cùng model. Cùng câu hỏi. Ngữ cảnh khác. Kết quả khác.

Phần 3 | Cherny
Thôi prompt. Hãy bắt đầu thiết kế loop.

Boris Cherny xây Claude Code. Ông chạy nó mỗi ngày. Và tháng 6 năm 2026, ông nói một điều lan khắp cả cộng đồng developer:
“Tôi không còn prompt Claude nữa. Tôi có các loop đang chạy, chúng prompt Claude và tìm ra phải làm gì. Việc của tôi là viết loop.” — Boris Cherny, người tạo Claude Code
Đó không phải marketing. Cherny chạy các loop liên tục trong công việc của chính ông: một agent săn các cải thiện kiến trúc, một cái khác thống nhất các trừu tượng bị trùng, cả hai nộp PR vô hạn. Loop mới chịu prompt. Ông thiết kế hệ thống.
Loop Engineering nối với Context Engineering thế nào
Hầu hết bài viết đóng khung loop như “tầng tiếp” sau context engineering. Khung đó ngược. Một loop không có context engineering tốt chỉ là cách đắt để sinh rác trên autopilot. Context engineering là công thức. Loop là căn bếp nấu nó lặp lại.
Mỗi chu kỳ của một loop làm cùng bốn thao tác Karpathy đã mô tả:
Write: loop lưu trạng thái ra đĩa sau mỗi lần chạy (cái gì chạy, cái gì thất bại, cái gì tiếp)
Select: ở chu kỳ sau, loop chỉ nạp trạng thái liên quan, không phải toàn bộ lịch sử
Compress: các lần chạy cũ được tóm tắt. Kết quả tươi được ưu tiên.
Isolate: các subagent chịu các tác vụ con trong cửa sổ ngữ cảnh riêng. Loop chính được giữ sạch.
Nếu bốn thao tác đó kém, loop làm chúng kém nhanh hơn. Nếu chúng tốt, loop làm chúng tốt mãi. Context engineering là nền. Loop là động cơ chạy nó.
Đó là vì sao bài này dạy context engineering trước rồi mới tới loop. Làm đúng ngữ cảnh. Rồi hãy tự động hóa nó.

Năm khối xây của Cherny cho một loop chạy được
Mọi loop chạy được, dù bạn xây trong Claude Code, Codex, hay script bash, đều được lắp từ năm mảnh:
Automation - nhịp tim. `/loop` cho nhịp, `/goal` cho điều kiện dừng.
Skill - kiến thức dự án trong một file markdown. Viết một lần, mọi lần chạy đều đọc.
Sub-agents - tách người làm khỏi người kiểm. Một cái viết, cái khác xác minh.
Connectors - để loop hành động trong môi trường thật của bạn. Mở PR, ping Slack, cập nhật ticket.
Verifier - cái cổng. Test, kiểm kiểu, bản dựng tự từ chối việc xấu.
Cherny chia một số liệu: chỉ cần đưa Claude các phương pháp xác minh hiệu quả thường cải thiện chất lượng đầu ra cuối 2–3 lần.
Không có verifier, bạn không có một loop. Bạn có agent đồng ý với chính nó hết lần này đến lần khác.

Phần 4 | Tự xây
Context Engineering trên Claude Code: từng bước

Lý thuyết hết. Đây là cách xây. Mọi prompt dưới đây đều copy-dán được.
(Các khối prompt/code không nằm trong `plain_text`; API trả chúng riêng, được chép nguyên ở mục khối code phía dưới, theo đúng thứ tự API, không suy diễn chỗ gắn vào bài.)
4.1 - Dựng tầng ngữ cảnh (CLAUDE.md)
CLAUDE.md là tầng ngữ cảnh bền. Nó được nạp mỗi lần bắt đầu phiên. Không có nó, mọi phiên bắt đầu từ không và agent dựng lại các quy ước của bạn.

Claude dựng một bản nền từ codebase của bạn. Rồi hãy biên tập nó:

Giữ dưới 200 dòng. Claude chú ý đáng tin khoảng 150 chỉ dẫn. Mỗi dòng phải được kiếm.
4.2 - Viết spec, không phải prompt
Một prompt là một ước. Một spec là một lệnh. Phiên bản context engineering của “viết một prompt tốt” là “thiết kế toàn bộ đầu vào model cần để tạo ra đúng đầu ra.”


4.3 - Tách ngữ cảnh bằng subagent
Đây là “tường lửa ngữ cảnh” của Cherny. Mỗi subagent nhận cửa sổ ngữ cảnh sạch của riêng nó. Agent chính được giữ tập trung.

Không có subagent, một agent đơn trên một tác vụ phức tạp lấp ngữ cảnh cho tới khi chết đuối. Subagent giữ mỗi tác vụ con có phạm vi và sạch.
4.4 - Thêm xác minh (cái cổng)
CLAUDE.md mang tính tư vấn, được tuân khoảng 70%. Hook thì tất định, được thi hành 100%. Với bất cứ thứ gì không thương lượng được, hãy dùng hook.

Hook Stop đó chính là cổng verifier. Claude không thể kết thúc cho tới khi test đạt. Không cần người. Đây là mảnh biến một prompt thành một loop.
4.5 - Xây vòng ngữ cảnh tự cải thiện
Đây là chỗ Karpathy và Cherny gặp nhau. Ngữ cảnh agent thấy phải tốt hơn mỗi lần chạy, không reset về không.

Mỗi lần chạy viết các bài học mới. Lần chạy sau đọc chúng. Ngữ cảnh cộng dồn. Đây là Karpathy Loop được áp vào chính ngữ cảnh.

4.6 - Tự động hóa bằng /loop
Giờ hãy biến nó thành một loop thật. `/loop` cho Claude một nhịp tim. Nó chạy tác vụ của bạn lặp lại, giữ ngữ cảnh phiên giữa các vòng.

`/goal` định khi nào dừng. `/loop` định nhịp. Cùng nhau chúng tạo một agent tự chủ làm việc cho tới khi việc xong.

4.7 - Nâng lên Routines cho 24/7
`/loop` chết khi bạn đóng terminal. Routines chạy trên mây, trên hạ tầng của Anthropic, kể cả khi laptop bạn tắt.

Ba loại kích: lịch (cron), lời gọi API (webhook), sự kiện GitHub (PR được mở, push lên main). Dựng tại claude.ai/code/routines hoặc dùng `/schedule` trong CLI.
4.8 - Scale bằng Dynamic Workflows
Khi một agent không đủ. Claude viết script điều phối của chính nó, tỏa ra hàng chục đến hàng trăm subagent song song, đối chiếu kết quả, và giao một đầu ra đã được xác minh.

Điểm then chốt: phần điều phối sống trong code, không trong cửa sổ ngữ cảnh của model. Không token nào bị tiêu cho việc phối hợp. Mọi token đi vào việc thật. Đây là context engineering ở mức cùng: mỗi token trong cửa sổ của mỗi subagent đều đang làm việc, không phải đang điều phối.

Phần 5 | Phần thẳng
Context engineering không sửa được gì
Nhiều ngữ cảnh không phải lúc nào cũng là ngữ cảnh tốt hơn. Qua một điểm, nhiễu dìm tín hiệu. Một CLAUDE.md 200 dòng mà mỗi dòng đều được kiếm thắng một đống 2.000 dòng.
Model vẫn ảo giác trong ngữ cảnh hoàn hảo. Ngữ cảnh giảm sai. Nó không triệt tiêu chúng. Verifier không phải tùy chọn.
Đây là một kỹ năng mới hầu hết team chưa có. Không phải viết prompt. Không phải kỹ thuật phần mềm. Mà là nghĩ về thứ model cần thấy, không phải thứ bạn muốn nói.
Cửa sổ ngữ cảnh là chương trình của bạn. Nhưng bạn vẫn là lập trình viên.

Kết luận:
Prompt engineering cho bạn 10% đầu. Context engineering cho bạn 90% còn lại
Hầu hết người sẽ vẫn viết các prompt một dòng. Họ sẽ vẫn thủ công copy file vào cửa sổ chat. Họ sẽ vẫn tự hỏi vì sao model “không hiểu” dự án của họ.
Những người xây hiểu sự chuyển này sẽ thấy rõ: cửa sổ ngữ cảnh là chương trình. Model là trình thông dịch. Loop là hệ thống tự lấp ngữ cảnh, xác minh đầu ra, học từ kết quả, và sắc hơn mỗi lần chạy.
Karpathy cho chúng ta khung. Cherny cho chúng ta công cụ. Phần còn lại là kỹ thuật.
Hãy thiết kế ngữ cảnh. Xây loop. Để hệ thống chịu việc prompt.

### Khối code / prompt của article được quote (`article.entities.code`, không nằm trong `plain_text`)

Các khối dưới đây do API trả riêng; chúng không xuất hiện trong `plain_text`, nên được chép nguyên văn theo thứ tự API trả về, không suy diễn vị trí trong bài. Mỗi khối giữ nguyên, kèm bản dịch tiếng Việt ngay dưới.

#### Khối 1 (language: bash)

*Lệnh giữ nguyên.*

```bash
claude /init
```

Bản dịch tiếng Việt:

```bash
claude /init
```

#### Khối 2 (language: markdown)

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

Bản dịch tiếng Việt:

```markdown
# learnings.md - được nạp mỗi phiên

2026-07-01: Payment API kỳ vọng idempotency key
  trong header, không phải trong body. Đã thêm vào CLAUDE.md.

2026-07-03: Auth middleware kỳ vọng token trong
  x-auth-token, không phải Authorization. Ba subagent
  đụng đúng cái này độc lập. Giờ là quy tắc cứng.

2026-07-05: Bộ test chạy đủ mất 45 giây.
  Dùng --filter khi lặp, bộ đầy đủ chỉ lúc
  commit cuối.
```

#### Khối 3 (language: plaintext)

```plaintext
Every Monday at 9am:
Scan all PRs merged in the past 7 days.
For each PR, check if documentation files
reference modified functions or APIs.
If docs are outdated, open a PR with fixes.
If everything is current, report "no drift".
```

Bản dịch tiếng Việt:

```plaintext
Mỗi thứ Hai lúc 9 giờ sáng:
Quét mọi PR đã merge trong 7 ngày qua.
Với mỗi PR, kiểm các file tài liệu có
tham chiếu hàm hoặc API đã sửa không.
Nếu tài liệu cũ, mở một PR kèm bản sửa.
Nếu mọi thứ còn hiện hành, báo "no drift".
```

#### Khối 4 (language: plaintext)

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

Bản dịch tiếng Việt:

```plaintext
✅ spec tốt:

# Task: Chuyển auth từ session cookie sang JWT

GOAL: Thay auth dựa trên session bằng token JWT
      xuyên cả 23 API route trong /src/routes/

SCOPE:
- IN: /src/routes/, /src/middleware/auth.ts
- OUT: /src/routes/webhooks/ (để nguyên, không đụng)

OUTPUT:
- Các file route đã sửa với kiểm JWT
- File mới /src/middleware/jwt.ts
- Test đã cập nhật cho mọi route đã đổi

ON CONFLICT: đánh dấu file, đừng tự giải thầm
STOP CONDITION: mọi test xanh, không lỗi kiểu
```

#### Khối 5 (language: plaintext)

```plaintext
/loop every 5 minutes, check my open PR.
If CI is red, pull the failing job log,
diagnose, fix the issue, and push.
If new review comments arrived, address
each one and resolve the thread.
If everything is green, say so in one line.
```

Bản dịch tiếng Việt:

```plaintext
/loop mỗi 5 phút, kiểm PR đang mở của tôi.
Nếu CI đỏ, kéo log job thất bại,
chẩn đoán, sửa vấn đề, và push.
Nếu có comment review mới, xử
từng cái và đóng thread.
Nếu mọi thứ xanh, nói vậy trong một dòng.
```

#### Khối 6 (language: markdown)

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

Bản dịch tiếng Việt:

```markdown
# Project: e-commerce-api
# Stack: Node.js, TypeScript, PostgreSQL, Prisma

Lệnh test: bun test
Lệnh lint: bun run lint

# Quy tắc
- Phong cách hàm, không class
- Xử lý lỗi rõ, không catch im lặng
- Mọi API route đều cần kiểm Zod
- Route thanh toán cần idempotency key
- Không bao giờ dùng kiểu `any`
- Luôn chạy test trước khi commit
```

#### Khối 7 (language: plaintext)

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

Bản dịch tiếng Việt:

```plaintext
Kiểm toán mọi API route trong /src/routes/ xem
thiếu kiểm đầu vào không.
Sinh một agent cho mỗi file route.
Mỗi agent: kiểm schema Zod, báo
mọi kiểm còn thiếu.
Đối chiếu phát hiện với một reviewer
đối kháng trước khi báo.
Đầu ra: một báo cáo markdown với file,
số dòng, và mức nghiêm trọng.
```

#### Khối 8 (language: plaintext)

```plaintext
Break this migration into subtasks.
Spawn a subagent for each route file.
Each subagent: migrate the route, update
its tests, verify tests pass.
Report only failures back to me.
```

Bản dịch tiếng Việt:

```plaintext
Tách lần migration này thành các tác vụ con.
Sinh một subagent cho mỗi file route.
Mỗi subagent: chuyển route, cập nhật
test của nó, xác minh test đạt.
Chỉ báo các thất bại về cho tôi.
```

#### Khối 9 (language: plaintext)

```plaintext
/goal all tests pass and coverage is above 80%

/loop every 10 minutes, check test results.
If any test fails, read the error, fix it,
and re-run. If coverage is below 80%, find
untested functions and add tests.
```

Bản dịch tiếng Việt:

```plaintext
/goal mọi test đều đạt và coverage trên 80%

/loop mỗi 10 phút, kiểm kết quả test.
Nếu bất kỳ test nào thất bại, đọc lỗi, sửa,
và chạy lại. Nếu coverage dưới 80%, tìm
các hàm chưa được test và thêm test.
```

#### Khối 10 (language: json)

*JSON hook giữ nguyên cấu trúc; chỉ dịch chuỗi `prompt` trong bản VI.*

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

Bản dịch tiếng Việt:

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
            "prompt": "Chạy bộ test đầy đủ. Nếu test nào thất bại, hãy sửa. Đừng dừng cho tới khi mọi test đều đạt."
          }
        ]
      }
    ]
  }
}
```

#### Khối 11 (language: plaintext)

```plaintext
❌ bad prompt:

Refactor the auth system
```

Bản dịch tiếng Việt:

```plaintext
❌ prompt xấu:

Refactor hệ thống auth
```

#### Khối 12 (language: plaintext)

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

Bản dịch tiếng Việt:

```plaintext
Sau khi hoàn thành tác vụ:
1. Review cái gì thành công và cái gì thất bại
2. Chấm đầu ra theo các tiêu chí của spec
3. Viết 2–3 mục ngắn vào learnings.md
4. Nếu thất bại nào lặp lại một sai đã biết
   từ learnings.md, hãy leo nó lên CLAUDE.md
   như một quy tắc cứng

Giữ các mục hướng tới hành động.
Câu một dòng thì được dùng. Đoạn dày thì bị bỏ qua.
```

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 1983x793, nguồn: https://pbs.twimg.com/media/HMtEPqHWwAA7FKs?format=jpg&name=orig
- `quoted_image_02.png` — 573x253, nguồn: https://pbs.twimg.com/media/HMtK2KZW8AEKf3e?format=png&name=orig
- `quoted_image_03.png` — 571x392, nguồn: https://pbs.twimg.com/media/HMtLNpsXwAA4qBD?format=png&name=orig
- `quoted_image_04.png` — 570x333, nguồn: https://pbs.twimg.com/media/HMtML4YXgAAGBkT?format=png&name=orig
- `quoted_image_05.jpg` — 1920x1080, nguồn: https://pbs.twimg.com/media/HMtSwkNXwAAEFlJ?format=jpg&name=orig
- `quoted_image_06.png` — 598x115, nguồn: https://pbs.twimg.com/media/HMtNn6DX0AArbOd?format=png&name=orig
- `quoted_image_07.png` — 565x316, nguồn: https://pbs.twimg.com/media/HMtUNG_XsAAABiQ?format=png&name=orig
- `quoted_image_08.jpg` — 1920x800, nguồn: https://pbs.twimg.com/media/HMtR5GJX0AAVdMR?format=jpg&name=orig

## Ảnh

- `image_01.png` — 496x648, nguồn: https://pbs.twimg.com/media/HN8jlaGWAAAS7LW?format=png&name=orig
