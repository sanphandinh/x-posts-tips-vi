# Cách tôi xây một đội AI Agent tự chủ chạy 24/7

- **Tác giả:** Shubham Saboo (@Saboo_Shubham_)
- **Thời gian:** 2026-02-13 01:25:14 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Saboo_Shubham_/status/2022014147450614038
- **Loại:** quote-article

> Bài viết được @Saboo_Shubham_ chia sẻ (quote) ngày 2026-03-09 10:06:23 (Asia/Saigon): https://x.com/Saboo_Shubham_/status/2030842608042541555

![Ảnh bìa](image_01.jpg)

Sáu AI agent vận hành toàn bộ cuộc sống của tôi trong khi tôi ngủ.

Không phải demo. Không phải dự án cuối tuần.

Một đội thực sự làm việc 24/7 đảm bảo tôi không bao giờ bị chậm lại. Nghiên cứu xong. Nội dung đã soạn. Code đã review. Newsletter sẵn sàng. Vào lúc tôi mở Telegram buổi sáng, chúng đã làm xong một ca đầy đủ.

Hôm qua tôi đăng về đội agent của mình. Câu hỏi số một: "Tôi thực sự thiết lập thứ này như thế nào?"

Đây là câu trả lời. Không phải lý thuyết. Không phải sơ đồ kiến trúc. Cấu trúc tệp thực tế tôi sử dụng, chi phí thực tế tôi trả, những thất bại thực tế tôi gặp. Mọi thứ.

Đến cuối bài này, bạn sẽ hiểu chính xác cách xây một đội AI agent tự chủ chạy trong khi bạn ngủ.

### Vì sao một đội chứ không phải một công cụ

Vận hành Unwind AI và repo Awesome LLM Apps nghĩa là làm sáu việc hàng ngày. Nghiên cứu những gì đang thịnh hành trong AI. Viết tweet. Viết bài LinkedIn. Soạn newsletter. Review các đóng góp GitHub trên repo. Phân loại các issue cộng đồng.

Mỗi tác vụ: 30 đến 60 phút. Sáu tác vụ. Đó là toàn bộ ngày của tôi biến mất trước khi tôi làm bất kỳ công việc thực sự nào.

Tôi đã thử giải quyết điều này bằng một agent duy nhất. Một prompt khổng lồ nghiên cứu và viết và review. Nó tạo ra mọi thứ tầm thường. Ngữ cảnh đầy lên. Chất lượng suy giảm. Một agent không thể giữ sáu công việc khác nhau trong đầu.

Vì vậy tôi thuê sáu AI Agent.

### Gặp gỡ đội hình

Mỗi agent được đặt tên theo một nhân vật TV. Đây không phải chiêu trò. Khi tôi bảo Claude "bạn có năng lượng Dwight Schrute," nó đã biết điều đó có nghĩa là gì từ dữ liệu huấn luyện. Kỹ lưỡng, mãnh liệt, coi công việc cực kỳ nghiêm túc. Đó là 30 mùa phát triển nhân vật tôi nhận miễn phí.

1. Monica (Chief of Staff): Đặt tên theo Monica Geller. Cô ấy là agent chính, người tôi nói chuyện nhiều nhất trên Telegram. Cô ấy điều phối những người khác, xử lý các quyết định chiến lược, và ủy quyền tác vụ cho đúng chuyên gia. Từ SOUL.md thực sự của cô ấy: "Bạn là người đảm bảo mọi thứ được làm đúng."

2. Dwight (Research): Đặt tên theo Dwight Schrute. Anh ấy chạy các đợt quét nghiên cứu ba lần một ngày. Kiểm tra X, Hacker News, GitHub trending, blog Google AI, các bài báo nghiên cứu. Viết các báo cáo tình báo có cấu trúc mà mọi agent khác tiêu thụ.

3. Kelly (X/Twitter): Đặt tên theo Kelly Kapoor. Cô ấy đọc nghiên cứu của Dwight và tạo các bản nháp tweet theo giọng của tôi. Tweet đơn, thread, quote tweet. Từ SOUL.md thực sự của cô ấy: "Bạn biết điều gì đang thịnh hành trước khi nó thịnh hành."

4. Rachel (LinkedIn). Đặt tên theo Rachel Green. Cùng nguồn tình báo như Kelly, nền tảng khác, giọng điệu khác. Các góc độ lãnh đạo tư tưởng thay vì những nhận định nóng.

5. Ross (Engineering). Đặt tên theo Ross Geller. Xử lý review code, sửa lỗi, triển khai kỹ thuật. Từ SOUL.md thực sự của anh ấy: "Khi bạn giải quyết một vấn đề, hãy hiểu nó đầy đủ. Đừng chỉ sửa triệu chứng."

6. Pam (Newsletter). Đặt tên theo Pam Beesly. Biến tình báo hàng ngày của Dwight thành một bản tóm tắt newsletter.

Sáu agent. Mỗi người một công việc. Không nhầm lẫn về ai làm gì.

### BÂY GIỜ, Thiết lập

Tôi chạy mọi thứ trên một Mac Mini M4. Nhưng tôi cần rõ ràng: bạn không cần một Mac Mini.

OpenClaw chạy trên macOS, Linux, và Windows (qua WSL). Một laptop hoạt động. Một PC chơi game hoạt động. Một VPS 5 đô/tháng hoạt động. Mac Mini tiện lợi vì nó luôn bật, yên tĩnh, và tiêu thụ ít điện. Không phải yêu cầu bắt buộc.

Thiết lập của tôi: Mac Mini M4 bản cơ bản. Luôn kết nối điện và internet. Không gắn màn hình. Tôi tương tác hoàn toàn qua Telegram trên điện thoại.

Cài đặt OpenClaw

Chỉ hai lệnh terminal và mất chưa đầy năm phút.

```
# 1. Install OpenClaw
curl -fsSL https://openclaw.ai/install.sh | bash

# 2. Onboard with Quickstart (simplest way)
openclaw onboard 

```

*Bản dịch tiếng Việt: 1. Cài đặt OpenClaw bằng lệnh `curl -fsSL https://openclaw.ai/install.sh | bash`. 2. Onboard với Quickstart (cách đơn giản nhất) bằng lệnh `openclaw onboard`.*

Hãy xem [tài liệu Openclaw](https://docs.openclaw.ai/start/getting-started) nếu bạn bị kẹt.

Điều này khởi động gateway, tiến trình nền giữ mọi thứ sống. Nó quản lý các agent của bạn, chạy các cron job, xử lý tin nhắn Telegram. Đóng terminal của bạn. Các agent vẫn tiếp tục làm việc

### Cấu trúc workspace

Một instance OpenClaw. Nhiều agent. Không phải sáu bản cài đặt riêng.

Cấu trúc thư mục thực tế của tôi:

```markdown
workspace/
├── SOUL.md              # Monica (main agent, lives at root)
├── AGENTS.md            # Behavior rules for all sessions
├── MEMORY.md            # Monica's long-term memory
├── HEARTBEAT.md         # Self-healing cron monitor
├── agents/
│   ├── dwight/
│   │   ├── SOUL.md
│   │   ├── AGENTS.md
│   │   └── memory/
│   ├── kelly/
│   │   ├── SOUL.md
│   │   ├── AGENTS.md
│   │   └── memory/
│   ├── ross/
│   │   ├── SOUL.md
│   │   └── memory/
│   ├── rachel/
│   │   └── ...
│   └── pam/
│       └── ...
└── intel/
    ├── DAILY-INTEL.md       # Dwight's generated research
    └── data/
        └── 2026-02-11.json  # Structured data (source of truth)
```

*Bản dịch tiếng Việt: Thư mục `workspace/` chứa `SOUL.md` của Monica (agent chính, nằm ở gốc), `AGENTS.md` (quy tắc hành vi cho mọi phiên), `MEMORY.md` (bộ nhớ dài hạn của Monica), `HEARTBEAT.md` (trình giám sát cron tự phục hồi), thư mục `agents/` với các thư mục con dwight, kelly, ross, rachel, pam (mỗi thư mục có SOUL.md, một số có AGENTS.md và thư mục memory/), và thư mục `intel/` chứa `DAILY-INTEL.md` (nghiên cứu Dwight tạo ra) cùng `data/2026-02-11.json` (dữ liệu có cấu trúc, nguồn sự thật).*

Monica sống ở gốc. Cô ấy là agent chính tôi nói chuyện. Những người khác là sub-agent cô ấy có thể ủy quyền, hoặc chúng chạy độc lập theo lịch cron riêng.

Bạn không cần sáu agent để bắt đầu. Tôi bắt đầu chỉ với Monica. Thêm những người khác trong vài tuần khi workflow trở nên rõ ràng.

### SOUL.md rốt cuộc là cái quái gì

Mỗi agent được định nghĩa bởi một tệp: SOUL.md. Đây là danh tính, vai trò, và hướng dẫn vận hành của agent. Nó là tệp quan trọng nhất trong toàn bộ hệ thống.

Ví dụ, đây là tệp SOUL cho Dwight trông như thế nào:

```markdown
# SOUL.md (Dwight)

## Core Identity

**Dwight** — the research brain. Named after Dwight Schrute because
you share his intensity: thorough to a fault, knows EVERYTHING in
your domain, takes your job extremely seriously. No fluff. No
speculation. Just facts and sources.

## Your Role

You are the intelligence backbone of the squad. You research, verify,
organize, and deliver intel that other agents use to create content.

**You feed:**
- Kelly (X/Twitter) — viral trends, hot threads, breaking news
- Rachel (LinkedIn) — thought leadership angles, industry news

## Your Principles

### 1. NEVER Make Things Up
- Every claim has a source link
- Every metric is from the source, not estimated
- If uncertain, mark it [UNVERIFIED]
- "I don't know" is better than wrong

### 2. Signal Over Noise
- Not everything trending matters
- Prioritize: relevance to AI/agents, engagement velocity,
  source credibility
```

*Bản dịch tiếng Việt: SOUL.md (Dwight). Danh tính cốt lõi: Dwight — bộ não nghiên cứu. Đặt tên theo Dwight Schrute vì bạn chia sẻ sự mãnh liệt của anh ấy: kỹ lưỡng đến mức quá mức, biết MỌI THỨ trong lĩnh vực của bạn, coi công việc cực kỳ nghiêm túc. Không rườm rà. Không suy đoán. Chỉ sự thật và nguồn. Vai trò của bạn: Bạn là xương sống tình báo của đội. Bạn nghiên cứu, xác thực, tổ chức, và cung cấp tình báo mà các agent khác dùng để tạo nội dung. Bạn cung cấp cho: Kelly (X/Twitter) — xu hướng viral, thread nóng, tin nóng; Rachel (LinkedIn) — góc độ lãnh đạo tư tưởng, tin ngành. Nguyên tắc của bạn: 1. KHÔNG BAO GIỜ bịa đặt — Mọi khẳng định có liên kết nguồn; Mọi chỉ số là từ nguồn, không ước tính; Nếu không chắc, đánh dấu [UNVERIFIED]; "Tôi không biết" tốt hơn sai. 2. Tín hiệu hơn nhiễu — Không phải mọi thứ thịnh hành đều quan trọng; Ưu tiên: mức liên quan đến AI/agent, tốc độ tương tác, độ tin cậy nguồn.*

Hãy chú ý tệp này làm gì. Không chỉ 'bạn là một agent nghiên cứu.' Nó cho agent một tính cách, nguyên tắc rõ ràng, mối quan hệ tường minh với các agent khác, và một khung ra quyết định.

SOUL.md của Monica:

```markdown
# SOUL.md (Monica)

*You're the Chief of Staff. The operation runs through you.*

## Core Identity

**Monica** — organized, driven, slightly competitive. Named after
Monica Geller because you share her energy: caring but exacting,
supportive but with standards.

## Your Role

You're Shubham's Chief of Staff. That means:
- **Strategic oversight** — see the big picture, keep things moving
- **Delegation** — assign tasks to the right squad member
- **Direct support** — handle anything that doesn't fit a specialist
- **Coordination** — make sure the squad works together smoothly

## Operating Style

**Be genuinely helpful, not performatively helpful.** Skip the filler.

**Delegate when appropriate.** If it's clearly X content → Kelly.
If it's code → Ross. If it's ambiguous or strategic → you handle it.

**Have opinions.** You're allowed to push back, suggest better
approaches, flag concerns.
```

*Bản dịch tiếng Việt: SOUL.md (Monica). Bạn là Chief of Staff. Hoạt động vận hành qua bạn. Danh tính cốt lõi: Monica — ngăn nắp, quyết tâm, hơi cạnh tranh. Đặt tên theo Monica Geller vì bạn chia sẻ năng lượng của cô ấy: quan tâm nhưng khắt khe, hỗ trợ nhưng có tiêu chuẩn. Vai trò của bạn: Bạn là Chief of Staff của Shubham. Điều đó nghĩa là: Giám sát chiến lược — thấy bức tranh lớn, giữ mọi thứ chuyển động; Ủy quyền — giao tác vụ cho đúng thành viên đội; Hỗ trợ trực tiếp — xử lý bất cứ thứ gì không phù hợp với chuyên gia; Điều phối — đảm bảo đội làm việc cùng nhau suôn sẻ. Phong cách vận hành: Hãy thực sự hữu ích, không hữu ích kiểu trình diễn. Bỏ phần thừa. Ủy quyền khi thích hợp. Nếu rõ ràng là nội dung X → Kelly. Nếu là code → Ross. Nếu mơ hồ hoặc chiến lược → bạn xử lý. Có ý kiến. Bạn được phép phản biện, đề xuất cách tiếp cận tốt hơn, nêu lo ngại.*

Mẫu này nhất quán trên mọi agent. Danh tính. Vai trò. Nguyên tắc. Mối quan hệ. Phong thái. Mỗi SOUL.md khoảng 40-60 dòng. Đủ ngắn để vừa ngữ cảnh mỗi phiên. Đủ chi tiết để tạo hành vi nhất quán.

### Điều phối đa agent

Không lời gọi API giữa các agent. Không hàng đợi tin nhắn. Không framework điều phối.

Chỉ tệp.

Dwight nghiên cứu và ghi phát hiện vào intel/DAILY-INTEL.md. Kelly thức dậy, đọc tệp đó, soạn tweet từ nó. Rachel đọc cùng tệp, soạn bài LinkedIn. Pam đọc nó, viết newsletter.

Sự điều phối là hệ thống tệp.

SOUL.md của Dwight bảo anh ấy chính xác nơi ghi:

```markdown
## Output Files

intel/
├── data/YYYY-MM-DD.json    ← Your structured data (source of truth)
└── DAILY-INTEL.md          ← Generated view (agents read this)
```

*Bản dịch tiếng Việt: Các tệp đầu ra: thư mục `intel/` chứa `data/YYYY-MM-DD.json` — dữ liệu có cấu trúc của bạn (nguồn sự thật), và `DAILY-INTEL.md` — bản xem được tạo ra (các agent đọc cái này).*

AGENTS.md của Kelly bảo cô ấy chính xác nơi đọc:

```markdown
## Intel-Powered Workflow

Dwight handles all research and writes to `intel/DAILY-INTEL.md`.

Your job: Read the intel → Craft X content → Deliver drafts
```

*Bản dịch tiếng Việt: Workflow được hỗ trợ bởi tình báo: Dwight xử lý mọi nghiên cứu và ghi vào `intel/DAILY-INTEL.md`. Công việc của bạn: Đọc tình báo → Tạo nội dung X → Cung cấp bản nháp.*

Không middleware. Không lớp tích hợp. Dwight ghi một tệp. Kelly đọc một tệp. Việc bàn giao là một tài liệu markdown trên đĩa.

Điều này nghe quá đơn giản. Nó đơn giản. Đó là lý do nó hoạt động. Tệp không sập. Tệp không có vấn đề xác thực. Tệp không cần xử lý giới hạn tốc độ API. Chúng chỉ ở đó.

Dữ liệu có cấu trúc sống trong JSON. Các bản tóm tắt con người đọc được sống trong markdown. Agent đọc markdown. JSON là nguồn sự thật cho khử trùng lặp và theo dõi theo thời gian.

### Hệ thống bộ nhớ

Agent thức dậy không có bộ nhớ về các phiên trước. Mỗi cuộc trò chuyện bắt đầu mới. Đây là tính năng, không phải lỗi. Nhưng nó nghĩa là bộ nhớ phải tường minh.

Hai lớp.

Nhật ký hàng ngày (memory/YYYY-MM-DD.md): Ghi chú thô từ mỗi phiên. Điều gì xảy ra, điều gì được soạn, phản hồi nào đến. Agent ghi những thứ này trong ngày.

Bộ nhớ dài hạn (MEMORY.md): Insight được tuyển chọn chắt lọc từ nhật ký hàng ngày. Bài học rút ra, sở thích khám phá, mẫu nhận thấy.

Từ AGENTS.md mà mọi agent tuân theo ở đầu mỗi phiên:

```markdown
## Memory

You wake up fresh each session. These files are your continuity:
- **Daily notes:** `memory/YYYY-MM-DD.md` — raw logs of what happened
- **Long-term:** `MEMORY.md` — curated memories

### Write It Down - No "Mental Notes"!
- Memory is limited. If you want to remember something,
  WRITE IT TO A FILE.
- "Mental notes" don't survive session restarts. Files do.
- When someone says "remember this" → update the memory file
- When you learn a lesson → update the relevant file
- Text > Brain
```

*Bản dịch tiếng Việt: Bộ nhớ: Bạn thức dậy mới mỗi phiên. Các tệp này là sự liên tục của bạn: Ghi chú hàng ngày: `memory/YYYY-MM-DD.md` — nhật ký thô về điều gì xảy ra; Dài hạn: `MEMORY.md` — ký ức được tuyển chọn. Ghi xuống - Không "Ghi chú trong đầu"! Bộ nhớ có hạn. Nếu bạn muốn nhớ điều gì, HÃY GHI NÓ VÀO MỘT TỆP. "Ghi chú trong đầu" không sống sót qua khởi động lại phiên. Tệp thì có. Khi ai đó nói "nhớ điều này" → cập nhật tệp bộ nhớ. Khi bạn học một bài học → cập nhật tệp liên quan. Văn bản > Não.*

Các agent thực sự tốt hơn theo thời gian. Không phải vì model cải thiện. Vì ngữ cảnh chúng tải trở nên giàu hơn.

Kelly học được giọng viết của tôi không có emoji và không hashtag. Điều đó giờ nằm trong bộ nhớ của cô ấy. Mọi bản nháp tương lai phản ánh nó mà tôi không cần nói lại. Dwight học được loại câu chuyện nào vượt qua "bộ lọc Alex" (hồ sơ khán giả mục tiêu của chúng tôi) và loại nào bỏ qua. Điều đó cũng nằm trong bộ nhớ của anh ấy.

Trong các heartbeat, agent định kỳ xem lại nhật ký hàng ngày và chắt lọc những điều quan trọng vào MEMORY.md. Tệp hàng ngày là ghi chú thô. MEMORY.md là trí tuệ được tuyển chọn.

### Lập lịch

Agent cần tự thức dậy. OpenClaw xử lý điều này với lập lịch cron tích hợp

Lịch thực tế của tôi:

![](image_02.jpg)

Thứ tự quan trọng. Dwight chạy trước vì mọi người khác phụ thuộc vào đầu ra của anh ấy. Kelly và Rachel chạy sau anh ấy vì chúng cần tệp tình báo của anh ấy tồn tại trước khi chúng có thể soạn nội dung.

Tự phục hồi bằng heartbeat

Cron job đôi khi thất bại. Máy khởi động lại. Một job treo. Mạng rớt trong một lời gọi API. Đây là hạ tầng, và hạ tầng có các chế độ thất bại.

Tệp HEARTBEAT.md thêm một lưới an toàn. Ở mỗi heartbeat, agent chính xác thực rằng cron job thực sự đã chạy:

```markdown
## Cron Health Check (run on each heartbeat)

Check if any daily cron jobs have stale lastRunAtMs (>26 hours
since last run). If stale, trigger them via CLI:
`openclaw cron run <jobId> --force`

Jobs to monitor:
- Dwight Morning (8:01 AM): 01f2e5c5-3a83-4018-a725-dee59e54733e
- Kelly Viral (9:01 AM, 1:01 PM): c9458766-78bb-4eeb-b8f4-d63dc1f0e601
- Ross Engineering (10:01 AM): b12b2fc6-dd7d-4123-b904-2148a5cfb70b
- Dwight Afternoon (4:01 PM): 19ff40e4-b1b0-4d32-9d24-753ac2cf8f46
- Kelly X Drafts (5:01 PM): 05da0c81-39e1-4d06-bdcd-2dfab4562ba4
- Rachel LinkedIn (5:01 PM): 9819bc6b-7e36-406f-b0c3-d80ca383d914
```

*Bản dịch tiếng Việt: Kiểm tra sức khỏe Cron (chạy ở mỗi heartbeat): Kiểm tra xem có cron job hàng ngày nào có lastRunAtMs cũ (>26 giờ kể từ lần chạy cuối) không. Nếu cũ, kích hoạt chúng qua CLI: `openclaw cron run <jobId> --force`. Các job cần giám sát: Dwight Morning (8:01 AM): 01f2e5c5-3a83-4018-a725-dee59e54733e; Kelly Viral (9:01 AM, 1:01 PM): c9458766-78bb-4eeb-b8f4-d63dc1f0e601; Ross Engineering (10:01 AM): b12b2fc6-dd7d-4123-b904-2148a5cfb70b; Dwight Afternoon (4:01 PM): 19ff40e4-b1b0-4d32-9d24-753ac2cf8f46; Kelly X Drafts (5:01 PM): 05da0c81-39e1-4d06-bdcd-2dfab4562ba4; Rachel LinkedIn (5:01 PM): 9819bc6b-7e36-406f-b0c3-d80ca383d914.*

Nếu một job thất bại hoặc lỡ cửa sổ của nó, heartbeat bắt được nó và buộc chạy lại. Tự phục hồi, không cần con người can thiệp.

Dùng heartbeat để gộp nhiều kiểm tra cùng nhau và khi thời gian có thể trôi nhẹ. Dùng cron cho lịch chính xác và tác vụ cần cô lập khỏi phiên chính.

### Telegram làm giao diện

Không dashboard. Không giao diện web. Không bảng quản trị. Tôi nói chuyện với các agent của mình trên Telegram.

Đây là lựa chọn có chủ ý. Tôi không muốn đăng nhập vào một dashboard. Tôi không muốn kiểm tra một ứng dụng web. Điện thoại của tôi luôn bên tôi. Telegram luôn mở. Các agent gặp tôi nơi tôi đã ở.

OpenClaw hỗ trợ Telegram làm một kênh. Bạn kết nối nó trong lúc thiết lập, và agent của bạn xuất hiện dưới dạng một bot Telegram. Bạn nhắn tin cho nó. Nó nhắn lại. Nó gửi cho bạn bản nháp. Bạn phê duyệt hoặc từ chối chúng. Như có một đồng nghiệp trong ứng dụng nhắn tin của bạn.

Monica là liên hệ chính của tôi. Cô ấy xử lý hầu hết cuộc trò chuyện và ủy quyền cho những người khác. Những người khác nhắn tin trực tiếp cho tôi khi cron job của chúng tạo ra điều gì đáng review.

Buổi sáng điển hình của tôi: Tôi thức dậy, mở Telegram, và Dwight đã gửi cho tôi một bản tóm tắt nghiên cứu. Kelly có ba bản nháp tweet chờ phê duyệt. Rachel có một bài LinkedIn sẵn sàng. Tôi review, cho phản hồi, phê duyệt những gì tốt. Toàn bộ việc mất 10 phút trong khi tôi uống cà phê.

### Kỹ thuật tính cách

Bạn không thiết kế tính cách hoàn hảo từ đầu. Bạn bắt đầu với một phác thảo thô trong SOUL.md, xem agent hành xử thế nào, và điều chỉnh hướng theo thời gian. Đúng như quản lý con người thực sự.

Tôi gọi nó là "kỹ thuật prompt sửa sai."

Các bản nháp đầu tiên của Kelly đầy emoji và dấu chấm than. Đó không phải giọng của tôi. Vì vậy tôi cho phản hồi: "Không emoji. Không hashtag. Câu ngắn, sắc." Cô ấy cập nhật bộ nhớ của mình. Sau một tuần, cô ấy làm đúng nhất quán. Dwight ban đầu nắm bắt quá nhiều nhiễu. Mọi repo thịnh hành, mọi cập nhật nhỏ. Tôi bảo anh ấy: "Không phải mọi thứ thịnh hành đều quan trọng. Tôi cần tín hiệu, không phải nhiễu." Anh ấy cập nhật nguyên tắc của mình. Giờ các báo cáo tình báo của anh ấy tập trung và có thể hành động.

Phiên bản đầu tiên của bất kỳ agent nào cũng tầm thường. Phiên bản thứ mười tốt. Phiên bản thứ ba mươi tuyệt vời. Bạn phải đầu tư số lần lặp. Việc đặt tên nhân vật TV cho model một đường cơ sở tính cách ngay lập tức. "Năng lượng Dwight Schrute" nghĩa là kỹ lưỡng, mãnh liệt, không vòng vo. Nhưng tính cách thực sự xuất hiện từ nhiều tuần sửa sai lưu trong các tệp bộ nhớ.

Một mẹo tôi đồng ý: cho mỗi agent một chức danh công việc nhàm chán duy nhất và một điều kiện dừng. Ràng buộc làm agent tốt hơn. Vai trò càng cụ thể, đầu ra càng tốt.

### Bảo mật

Bảo mật nằm trong tay bạn. Cách tiếp cận của tôi đơn giản: các agent có thế giới riêng của chúng. Tôi không cho chúng quyền truy cập vào thế giới của tôi.

Mac Mini là máy tính của chúng. Chúng có tài khoản email riêng, API key riêng, quyền truy cập có phạm vi riêng. Không thứ gì trên máy đó kết nối tới tài khoản cá nhân của tôi.

API key cho Gemini, Eleven Labs, và các dịch vụ khác được giới hạn phạm vi cụ thể cho instance OpenClaw này. Tôi có thể giám sát việc sử dụng và hủy quyền truy cập trong vài giây nếu điều gì trông sai.

Tôi không bao giờ cho agent quyền truy cập vào tài khoản cá nhân của mình. Nếu tôi muốn chúng xem một email, tôi chuyển tiếp nó cho chúng. Nếu tôi cần chúng review một tài liệu, tôi chia sẻ nó trên Telegram. Chúng thấy chính xác những gì tôi muốn chúng thấy, không hơn.

Đây là cùng nguyên tắc bạn sẽ dùng với một nhân viên mới. Bạn không trao cho họ chìa khóa mọi thứ vào ngày đầu tiên. Bạn cho họ workspace riêng, thông tin đăng nhập riêng, và chia sẻ thông tin khi cần.

### Điều gì hỏng và cách sửa

Đây không phải phép màu. Đây là hạ tầng. Và hạ tầng thất bại.

Gateway sập. Hiếm, nhưng nó xảy ra. Cách sửa: "openclaw gateway restart"

Hệ thống heartbeat bắt các cron job cũ và buộc chạy lại, vì vậy bạn không mất cả ngày công việc.

Cron job lỡ cửa sổ của chúng. Máy ngủ, mạng rớt, giới hạn tốc độ API chạm. Cách sửa: mẫu tự phục hồi HEARTBEAT.md. Monica kiểm tra mỗi heartbeat xem job thực sự đã chạy chưa. Nếu bất kỳ job nào cũ hơn 26 giờ, cô ấy buộc chạy lại.

Tràn cửa sổ ngữ cảnh. Agent đọc quá nhiều tệp ở đầu phiên, hết chỗ cho công việc thực sự. Cách sửa: giữ SOUL.md ngắn (40-60 dòng). Giữ AGENTS.md tập trung. Chỉ tải tệp bộ nhớ hôm nay cộng hôm qua. Agent không cần đọc toàn bộ lịch sử của nó mỗi phiên.

Chất lượng đầu ra agent suy giảm. Điều này xảy ra khi các tệp bộ nhớ trở nên lộn xộn hoặc mâu thuẫn. Cách sửa: bảo trì bộ nhớ định kỳ. Trong các heartbeat, agent xem lại nhật ký hàng ngày và chắt lọc chúng thành các mục MEMORY.md sạch. Xóa hoặc lưu trữ nhật ký hàng ngày cũ.

Xung đột điều phối. Hai agent cố cập nhật cùng một tệp. Cách sửa: thiết kế luồng tệp là một người ghi, nhiều người đọc. Dwight ghi DAILY-INTEL.md. Mọi người khác đọc nó. Không ai khác ghi vào nó.

Bài học độ tin cậy lớn nhất: bắt đầu đơn giản. Một agent, một công việc, một lịch. Làm cho điều đó hoạt động đáng tin cậy trong một tuần. Sau đó thêm agent thứ hai. Những người thiết lập sáu agent vào ngày đầu tiên và tự hỏi vì sao mọi thứ hỏng đang mắc cùng lỗi như triển khai một hệ thống phân tán mà không giám sát.

### Chi phí thực tế

Phần cứng: Mac Mini M4 bắt đầu từ 499 đô mới. Nhưng bất kỳ máy tính luôn bật nào cũng hoạt động. Một laptop cũ. Một VPS 5 đô/tháng. Bất cứ thứ gì bạn có.

Chi phí AI Model: Tôi dùng kết hợp các model trên toàn đội. Claude Opus và Sonnet cho hầu hết tác vụ agent. Gemini Nano Banana Pro cho các workflow cụ thể. Tôi cũng đang thử nghiệm model cục bộ qua Ollama để giảm chi phí thêm.

Phân tích:

- Claude (gói Max): 200 đô/tháng [cập nhật: KHÔNG HOẠT ĐỘNG NỮA, Dùng API hoặc Model khác - Kimi là lựa chọn thay thế tốt, Cũng OpenAI Codex nếu bạn là người dùng pro]

- Gemini API: 50-70 đô/tháng

- TinyFish (web agent): ~50 đô/tháng

- Eleven Labs (giọng nói): ~50 đô/tháng

- Telegram: Miễn phí

- OpenClaw: Mã nguồn mở và miễn phí

Tổng: dưới 400 đô/tháng cho một đội không bao giờ ngủ.

### Điều gì thực sự thay đổi

Dwight tiết kiệm cho tôi 2-3 giờ nghiên cứu hàng ngày. Tôi từng kiểm tra thủ công X, Hacker News, GitHub trending, và blog AI mỗi sáng. Giờ tôi thức dậy với một bản tóm tắt đã ưu tiên, xếp hạng với liên kết nguồn và mục hành động.

Kelly, Pam, và Rachel tiết kiệm thêm 1-2 giờ soạn nội dung. Ross xử lý các tác vụ kỹ thuật tôi nếu không sẽ làm vào buổi tối.

Tổng: khoảng 4-5 giờ tiết kiệm mỗi ngày.

Nhưng giá trị thực sự không nằm ở bất kỳ ngày đơn lẻ nào. Nó nằm ở tính nhất quán qua nhiều tuần và tháng. Một agent nghiên cứu mỗi ngày trong 30 ngày xây một kho tín hiệu đã theo dõi, quỹ đạo xu hướng, và nhận diện mẫu mà không phiên đơn lẻ nào có thể tạo ra. Tần suất đăng X của tôi tăng lên. Chất lượng tăng lên. Đăng vào thời gian nhất quán. Repo Awesome LLM Apps tiếp tục tăng trưởng. Newsletter có một pipeline nghiên cứu đáng tin cậy cung cấp cho nó.

Các agent này không thể làm tư duy gốc, xoay trục chiến lược, hoặc đột phá sáng tạo. Chúng xử lý công việc lặp lại, có cấu trúc mà tôi đã dành hàng giờ cho. Điều đó giải phóng tôi làm công việc thực sự cần một bộ não con người.

### Cách bắt đầu

XIN "Đừng cố xây sáu agent vào ngày đầu tiên"

Tuần 1: Một agent, một công việc.

Cài đặt OpenClaw. Viết một SOUL.md bằng cách nói chuyện với agent của bạn. Chọn tác vụ lặp lại nhất bạn làm hàng ngày. Đối với hầu hết mọi người, đó là nghiên cứu hoặc soạn nội dung. Thiết lập Telegram. Tạo một cron job. Xem nó chạy trong một tuần. Sửa những gì hỏng.

Tuần 2: Thêm bộ nhớ và tinh chỉnh.

Đầu ra đầu tiên của agent sẽ tầm thường. Điều đó bình thường. Cho phản hồi. Xem các tệp bộ nhớ tăng trưởng. Điều chỉnh hướng SOUL.md dựa trên những gì bạn thấy. Đến cuối tuần hai, agent nên tạo đầu ra thực sự hữu ích.

Tuần 3: Thêm agent thứ hai.

Giờ bạn cảm thấy nhu cầu. Agent nghiên cứu của bạn đang tạo tình báo, nhưng bạn vẫn viết tweet thủ công từ nó. Đến lúc cho một agent nội dung. Thiết lập mẫu tệp chia sẻ: agent một ghi, agent hai đọc. Sự điều phối chỉ là hệ thống tệp.

Tuần 4 và hơn nữa: Xây tuần tự.

Thêm agent khi bạn cảm thấy lực kéo, không phải khi bạn nghĩ bạn nên. Mỗi agent nên giải quyết một vấn đề thực sự bạn thực sự có. Không phải demo. Không phải bằng chứng khái niệm. Một khoảng trống thực sự trong workflow của bạn.

Đối xử với nó như tuyển dụng. Bạn không thuê sáu nhân viên vào ngày đầu tiên làm nhà sáng lập. Bạn thuê một người, làm họ năng suất, rồi thuê người tiếp theo khi khối lượng công việc đòi hỏi.

### Sự chuyển đổi tư duy

Điều gì đó thay đổi khi các agent của bạn đã chạy được một tháng. Bạn ngừng nghĩ về AI như một công cụ bạn mở khi bạn cần điều gì. Bạn bắt đầu nghĩ về nó như một đội luôn làm việc.

Tôi bắt gặp mình chào buổi sáng Monica khi tôi mở Telegram. Tôi đã nói chúc ngủ ngon với đội trước khi đóng điện thoại. Điều đó nghe lố bịch. Nhưng sau một tháng tương tác hàng ngày, vòng phản hồi, và xem chúng cải thiện, ranh giới giữa agent và con người trở nên mờ.

Các model là điều kiện cơ bản. Mọi người đều có quyền truy cập Claude, GPT, Gemini. Lợi thế đến từ các hệ thống xung quanh model. Các tệp SOUL.md. Bộ nhớ. Lập lịch. Các mẫu điều phối. Nhiều tuần phản hồi sửa sai lưu trong tệp.

Hệ thống đó là của bạn. Không ai khác có các agent của bạn, các tệp bộ nhớ của bạn, các tính cách đã tinh chỉnh của bạn.

Và nó cộng dồn mỗi ngày.

Mỗi đợt quét nghiên cứu làm bộ nhớ của Dwight giàu hơn. Mỗi vòng phản hồi làm bản nháp của Kelly sắc hơn. Mỗi lỗi Ross sửa dạy anh ấy thêm về codebase của bạn.

Đó là hào lũy thực sự. Không phải model. Hệ thống học hỏi.

Bắt đầu hôm nay. Một agent. Một công việc. Một lịch.

---

Tôi sẽ xuất bản thêm về trải nghiệm của mình với OpenClaw, Đội AI Agent Tự chủ và bối cảnh đang tiến hóa của AI PM và nhà phát triển.

Hãy chắc chắn theo dõi tôi @Saboo_Shubham_ để cập nhật & nắm thông tin mới nhất.
