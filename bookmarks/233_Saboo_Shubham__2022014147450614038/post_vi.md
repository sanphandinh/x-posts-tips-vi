# Cách tôi xây một đội AI Agent tự chủ chạy 24/7

- **Tác giả:** Shubham Saboo (@Saboo_Shubham_)
- **Thời gian:** 2026-02-13 01:25:14 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Saboo_Shubham_/status/2022014147450614038
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Sáu AI agent vận hành toàn bộ cuộc sống của tôi trong khi tôi ngủ.

Không phải bản demo. Không phải dự án cuối tuần.

Một đội thực sự làm việc 24/7 đảm bảo tôi không bao giờ bị tụt lại. Nghiên cứu xong. Nội dung đã soạn. Mã đã được xem xét. Bản tin sẵn sàng. Đến lúc tôi mở Telegram vào buổi sáng, chúng đã làm xong một ca đầy đủ.

Hôm qua tôi đăng về đội agent của mình. Câu hỏi số một: "Thực ra tôi thiết lập thứ này thế nào?"

Đây là câu trả lời. Không lý thuyết. Không sơ đồ kiến trúc. Cấu trúc file thực tế tôi dùng, chi phí thực tế tôi trả, những thất bại thực tế tôi gặp. Mọi thứ.

Đến cuối bài này, bạn sẽ hiểu chính xác cách xây một đội AI agent tự chủ chạy trong khi bạn ngủ.

### Tại sao là một đội mà không phải một công cụ

Vận hành Unwind AI và repo Awesome LLM Apps nghĩa là làm sáu việc hàng ngày. Nghiên cứu những gì đang thịnh hành trong AI. Viết tweet. Viết bài LinkedIn. Soạn bản tin. Xem xét các đóng góp GitHub trên repo. Phân loại các issue của cộng đồng.

Mỗi tác vụ: 30 đến 60 phút. Sáu tác vụ. Đó là toàn bộ ngày của tôi biến mất trước khi tôi làm bất kỳ công việc thực sự nào.

Tôi đã thử giải quyết điều này bằng một agent duy nhất. Một prompt khổng lồ nghiên cứu và viết và xem xét. Nó tạo ra mọi thứ tầm thường. Ngữ cảnh đầy lên. Chất lượng suy giảm. Một agent không thể giữ sáu công việc khác nhau trong đầu.

Thế là tôi thuê sáu AI Agent.

### Gặp đội

Mỗi agent được đặt tên theo một nhân vật truyền hình. Đây không phải chiêu trò. Khi tôi nói với Claude "bạn có năng lượng của Dwight Schrute", nó đã biết điều đó nghĩa là gì từ dữ liệu huấn luyện. Kỹ lưỡng, mãnh liệt, coi trọng công việc một cách chết người. Đó là 30 mùa phát triển nhân vật tôi nhận được miễn phí.

1. Monica (Chánh văn phòng): Đặt tên theo Monica Geller. Cô ấy là agent chính, người tôi nói chuyện nhiều nhất trên Telegram. Cô ấy điều phối những người khác, xử lý các quyết định chiến lược và giao nhiệm vụ cho chuyên gia phù hợp. Từ SOUL.md thực tế của cô ấy: "Bạn là người đảm bảo mọi thứ được làm đúng."

2. Dwight (Nghiên cứu): Đặt tên theo Dwight Schrute. Anh ấy chạy các đợt quét nghiên cứu ba lần mỗi ngày. Kiểm tra X, Hacker News, GitHub trending, blog Google AI, các bài báo nghiên cứu. Viết các báo cáo thông tin có cấu trúc mà mọi agent khác đều dùng.

3. Kelly (X/Twitter): Đặt tên theo Kelly Kapoor. Cô ấy đọc nghiên cứu của Dwight và tạo các bản nháp tweet bằng giọng của tôi. Tweet đơn, thread, quote tweet. Từ SOUL.md thực tế của cô ấy: "Bạn biết điều gì đang thịnh hành trước khi nó thịnh hành."

4. Rachel (LinkedIn). Đặt tên theo Rachel Green. Cùng nguồn thông tin như Kelly, nền tảng khác, giọng điệu khác. Các góc nhìn lãnh đạo tư tưởng thay vì những nhận định nóng hổi.

5. Ross (Kỹ thuật). Đặt tên theo Ross Geller. Xử lý xem xét mã, sửa lỗi, triển khai kỹ thuật. Từ SOUL.md thực tế của anh ấy: "Khi bạn giải quyết một vấn đề, hãy hiểu nó đầy đủ. Đừng chỉ sửa triệu chứng."

6. Pam (Bản tin). Đặt tên theo Pam Beesly. Biến thông tin hàng ngày của Dwight thành bản tóm tắt bản tin.

Sáu agent. Mỗi người một việc. Không nhầm lẫn về ai làm gì.

### GIỜ, phần Thiết lập

Tôi chạy mọi thứ trên một Mac Mini M4. Nhưng tôi cần nói rõ: bạn không cần Mac Mini.

OpenClaw chạy trên macOS, Linux và Windows (qua WSL). Một laptop cũng được. Một PC chơi game cũng được. Một VPS $5/tháng cũng được. Mac Mini tiện lợi vì nó luôn bật, yên tĩnh và tiêu thụ rất ít điện. Không phải yêu cầu bắt buộc.

Thiết lập của tôi: Mac Mini M4 bản cơ bản. Luôn kết nối điện và internet. Không gắn màn hình. Tôi tương tác hoàn toàn qua Telegram trên điện thoại.

Cài đặt OpenClaw

Chỉ là hai lệnh terminal và mất chưa đầy năm phút.

```
# 1. Install OpenClaw
curl -fsSL https://openclaw.ai/install.sh | bash

# 2. Onboard with Quickstart (simplest way)
openclaw onboard 

```

Bản dịch: 1. Cài đặt OpenClaw; 2. Bắt đầu với Quickstart (cách đơn giản nhất).

Xem [tài liệu Openclaw](https://docs.openclaw.ai/start/getting-started) nếu bạn bị kẹt.

Điều này khởi động gateway, tiến trình nền giữ mọi thứ sống. Nó quản lý các agent của bạn, chạy các cron job, xử lý tin nhắn Telegram. Đóng terminal của bạn. Các agent vẫn tiếp tục làm việc

### Cấu trúc workspace

Một instance OpenClaw. Nhiều agent. Không phải sáu lần cài đặt riêng.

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

Bản dịch các chú thích: SOUL.md — Monica (agent chính, sống ở thư mục gốc); AGENTS.md — Quy tắc hành vi cho mọi phiên; MEMORY.md — Bộ nhớ dài hạn của Monica; HEARTBEAT.md — Bộ giám sát cron tự phục hồi; DAILY-INTEL.md — Nghiên cứu do Dwight tạo; 2026-02-11.json — Dữ liệu có cấu trúc (nguồn sự thật).

Monica sống ở thư mục gốc. Cô ấy là agent chính tôi nói chuyện. Những người khác là sub-agent cô ấy có thể giao việc, hoặc chúng chạy độc lập theo lịch cron riêng.

Bạn không cần sáu agent để bắt đầu. Tôi bắt đầu chỉ với Monica. Thêm những người khác trong vài tuần khi quy trình làm việc trở nên rõ ràng.

### SOUL.md rốt cuộc là cái quái gì

Mỗi agent được định nghĩa bởi một file: SOUL.md. Đây là danh tính, vai trò và hướng dẫn vận hành của agent. Nó là file quan trọng nhất trong toàn bộ hệ thống.

Ví dụ, đây là file SOUL của Dwight trông như thế nào:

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

Bản dịch: **SOUL.md (Dwight)** — **Danh tính cốt lõi:** Dwight — bộ não nghiên cứu. Đặt tên theo Dwight Schrute vì bạn chia sẻ sự mãnh liệt của anh ấy: kỹ lưỡng đến mức quá mức, biết MỌI THỨ trong lĩnh vực của bạn, coi trọng công việc của bạn cực kỳ nghiêm túc. Không rườm rà. Không suy đoán. Chỉ sự thật và nguồn. **Vai trò của bạn:** Bạn là xương sống thông tin của đội. Bạn nghiên cứu, xác minh, tổ chức và cung cấp thông tin mà các agent khác dùng để tạo nội dung. **Bạn cung cấp cho:** Kelly (X/Twitter) — xu hướng lan truyền, thread nóng, tin nóng; Rachel (LinkedIn) — góc nhìn lãnh đạo tư tưởng, tin tức ngành. **Nguyên tắc của bạn: 1. KHÔNG BAO GIỜ bịa đặt** — Mọi khẳng định đều có link nguồn; Mọi số liệu đều từ nguồn, không ước tính; Nếu không chắc, đánh dấu [UNVERIFIED]; "Tôi không biết" tốt hơn sai. **2. Tín hiệu hơn nhiễu** — Không phải mọi thứ đang thịnh hành đều quan trọng; Ưu tiên: mức liên quan đến AI/agent, tốc độ tương tác, độ tin cậy của nguồn.

Hãy chú ý file này làm gì. Không chỉ 'bạn là một agent nghiên cứu.' Nó cho agent một tính cách, các nguyên tắc rõ ràng, mối quan hệ rõ ràng với các agent khác và một khung ra quyết định.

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

Bản dịch: **SOUL.md (Monica)** — *Bạn là Chánh văn phòng. Hoạt động vận hành qua bạn.* **Danh tính cốt lõi:** Monica — có tổ chức, quyết tâm, hơi cạnh tranh. Đặt tên theo Monica Geller vì bạn chia sẻ năng lượng của cô ấy: quan tâm nhưng khắt khe, hỗ trợ nhưng có tiêu chuẩn. **Vai trò của bạn:** Bạn là Chánh văn phòng của Shubham. Điều đó nghĩa là: **Giám sát chiến lược** — nhìn bức tranh lớn, giữ mọi thứ chuyển động; **Giao việc** — giao nhiệm vụ cho thành viên đội phù hợp; **Hỗ trợ trực tiếp** — xử lý bất cứ điều gì không phù hợp với chuyên gia; **Điều phối** — đảm bảo đội làm việc cùng nhau suôn sẻ. **Phong cách vận hành: Hãy thực sự hữu ích, không phải hữu ích trình diễn.** Bỏ qua phần đệm. **Giao việc khi phù hợp.** Nếu rõ ràng là nội dung X → Kelly. Nếu là mã → Ross. Nếu mơ hồ hoặc chiến lược → bạn xử lý. **Có ý kiến.** Bạn được phép phản biện, gợi ý cách tiếp cận tốt hơn, nêu lo ngại.

Mẫu này nhất quán trên mọi agent. Danh tính. Vai trò. Nguyên tắc. Mối quan hệ. Cảm giác. Mỗi SOUL.md khoảng 40-60 dòng. Đủ ngắn để vừa trong ngữ cảnh mỗi phiên. Đủ chi tiết để tạo hành vi nhất quán.

### Điều phối đa agent

Không có lần gọi API giữa các agent. Không hàng đợi tin nhắn. Không khung điều phối.

Chỉ là file.

Dwight làm nghiên cứu và viết phát hiện vào intel/DAILY-INTEL.md. Kelly thức dậy, đọc file đó, soạn tweet từ nó. Rachel đọc cùng file, soạn bài LinkedIn. Pam đọc nó, viết bản tin.

Sự điều phối là hệ thống file.

SOUL.md của Dwight cho anh ấy biết chính xác nơi để viết:

```markdown
## Output Files

intel/
├── data/YYYY-MM-DD.json    ← Your structured data (source of truth)
└── DAILY-INTEL.md          ← Generated view (agents read this)
```

Bản dịch: **File đầu ra:** data/YYYY-MM-DD.json ← Dữ liệu có cấu trúc của bạn (nguồn sự thật); DAILY-INTEL.md ← Chế độ xem được tạo (các agent đọc cái này).

AGENTS.md của Kelly cho cô ấy biết chính xác nơi để đọc:

```markdown
## Intel-Powered Workflow

Dwight handles all research and writes to `intel/DAILY-INTEL.md`.

Your job: Read the intel → Craft X content → Deliver drafts
```

Bản dịch: **Quy trình được hỗ trợ bởi thông tin:** Dwight xử lý mọi nghiên cứu và viết vào `intel/DAILY-INTEL.md`. Việc của bạn: Đọc thông tin → Tạo nội dung X → Cung cấp bản nháp.

Không middleware. Không lớp tích hợp. Dwight viết một file. Kelly đọc một file. Việc bàn giao là một tài liệu markdown trên đĩa.

Điều này nghe quá đơn giản. Nó đơn giản. Đó là lý do nó hoạt động. File không sập. File không có vấn đề xác thực. File không cần xử lý giới hạn tốc độ API. Chúng chỉ ở đó.

Dữ liệu có cấu trúc sống trong JSON. Các bản tóm tắt đọc được cho con người sống trong markdown. Các agent đọc markdown. JSON là nguồn sự thật cho việc loại bỏ trùng lặp và theo dõi theo thời gian.

### Hệ thống bộ nhớ

Các agent thức dậy không có bộ nhớ về các phiên trước. Mọi cuộc trò chuyện bắt đầu mới. Đây là tính năng, không phải lỗi. Nhưng nó nghĩa là bộ nhớ phải rõ ràng.

Hai lớp.

Nhật ký hàng ngày (memory/YYYY-MM-DD.md): Ghi chú thô từ mỗi phiên. Điều gì đã xảy ra, điều gì đã được soạn, phản hồi nào đã đến. Agent viết những thứ này trong suốt ngày.

Bộ nhớ dài hạn (MEMORY.md): Những hiểu biết được tuyển chọn chắt lọc từ nhật ký hàng ngày. Bài học đã học, sở thích đã khám phá, mẫu đã nhận thấy.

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

Bản dịch: **Bộ nhớ:** Bạn thức dậy mới mỗi phiên. Những file này là sự liên tục của bạn: **Ghi chú hàng ngày:** `memory/YYYY-MM-DD.md` — nhật ký thô về điều đã xảy ra; **Dài hạn:** `MEMORY.md` — ký ức được tuyển chọn. **Viết nó xuống - Không "Ghi chú trong đầu"!** Bộ nhớ có hạn. Nếu bạn muốn nhớ điều gì đó, HÃY VIẾT NÓ VÀO MỘT FILE. "Ghi chú trong đầu" không sống sót qua khởi động lại phiên. File thì có. Khi ai đó nói "hãy nhớ điều này" → cập nhật file bộ nhớ; Khi bạn học một bài học → cập nhật file liên quan; Văn bản > Não.

Các agent thực sự trở nên tốt hơn theo thời gian. Không phải vì model cải thiện. Vì ngữ cảnh chúng tải trở nên phong phú hơn.

Kelly học được rằng giọng viết của tôi không có emoji và không có hashtag. Điều đó giờ ở trong bộ nhớ của cô ấy. Mọi bản nháp tương lai phản ánh nó mà tôi không cần nói lại. Dwight học được loại câu chuyện nào qua được "bộ lọc Alex" (hồ sơ khán giả mục tiêu của chúng tôi) và loại nào nên bỏ qua. Điều đó cũng ở trong bộ nhớ của anh ấy.

Trong các heartbeat, các agent định kỳ xem xét nhật ký hàng ngày của chúng và chắt lọc những điều quan trọng vào MEMORY.md. File hàng ngày là ghi chú thô. MEMORY.md là trí tuệ được tuyển chọn.

### Lên lịch

Các agent cần tự thức dậy. OpenClaw xử lý điều này bằng lên lịch cron tích hợp

Lịch thực tế của tôi:

![](image_02.jpg)

Thứ tự quan trọng. Dwight chạy trước vì mọi người khác phụ thuộc vào đầu ra của anh ấy. Kelly và Rachel chạy sau anh ấy vì chúng cần file thông tin của anh ấy tồn tại trước khi chúng có thể soạn nội dung.

Tự phục hồi bằng heartbeat

Cron job đôi khi thất bại. Máy khởi động lại. Một job bị treo. Mạng rớt trong một lần gọi API. Đây là cơ sở hạ tầng, và cơ sở hạ tầng có các kiểu thất bại.

File HEARTBEAT.md thêm một mạng lưới an toàn. Ở mỗi heartbeat, agent chính xác minh rằng các cron job thực sự đã chạy:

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

Bản dịch: **Kiểm tra sức khỏe Cron (chạy ở mỗi heartbeat):** Kiểm tra xem bất kỳ cron job hàng ngày nào có lastRunAtMs cũ không (>26 giờ kể từ lần chạy cuối). Nếu cũ, kích hoạt chúng qua CLI: `openclaw cron run <jobId> --force`. Các job cần theo dõi: Dwight Buổi sáng (8:01 AM); Kelly Lan truyền (9:01 AM, 1:01 PM); Ross Kỹ thuật (10:01 AM); Dwight Buổi chiều (4:01 PM); Kelly Bản nháp X (5:01 PM); Rachel LinkedIn (5:01 PM) — kèm các ID job như trong bản gốc.

Nếu một job thất bại hoặc lỡ cửa sổ của nó, heartbeat bắt được nó và ép chạy lại. Tự phục hồi, không cần can thiệp của con người.

Dùng heartbeat để gộp nhiều kiểm tra cùng nhau và khi thời gian có thể trôi nhẹ. Dùng cron cho lịch chính xác và các tác vụ cần cách ly khỏi phiên chính.

### Telegram làm giao diện

Không bảng điều khiển. Không giao diện web. Không bảng quản trị. Tôi nói chuyện với các agent của mình trên Telegram.

Đây là lựa chọn có chủ ý. Tôi không muốn đăng nhập vào bảng điều khiển. Tôi không muốn kiểm tra ứng dụng web. Điện thoại của tôi luôn bên tôi. Telegram luôn mở. Các agent gặp tôi nơi tôi đã ở.

OpenClaw hỗ trợ Telegram như một kênh. Bạn kết nối nó trong lúc thiết lập, và agent của bạn xuất hiện như một bot Telegram. Bạn nhắn tin cho nó. Nó nhắn lại. Nó gửi cho bạn bản nháp. Bạn phê duyệt hoặc từ chối chúng. Giống như có một đồng nghiệp trong ứng dụng nhắn tin của bạn.

Monica là liên hệ chính của tôi. Cô ấy xử lý hầu hết các cuộc trò chuyện và giao việc cho những người khác. Những người khác nhắn tin trực tiếp cho tôi khi cron job của chúng tạo ra thứ gì đó đáng xem xét.

Buổi sáng điển hình của tôi: Tôi thức dậy, mở Telegram, và Dwight đã gửi cho tôi bản tóm tắt nghiên cứu. Kelly có ba bản nháp tweet chờ phê duyệt. Rachel có một bài LinkedIn sẵn sàng. Tôi xem xét, đưa phản hồi, phê duyệt những gì tốt. Toàn bộ việc mất 10 phút trong khi tôi uống cà phê.

### Kỹ thuật tính cách

Bạn không thiết kế tính cách hoàn hảo từ đầu. Bạn bắt đầu với bản phác thảo thô trong SOUL.md, quan sát agent hành xử thế nào, và điều chỉnh theo thời gian. Chính xác như quản lý người thật.

Tôi gọi nó là "kỹ thuật prompt sửa sai."

Các bản nháp đầu tiên của Kelly đầy emoji và dấu chấm than. Đó không phải giọng của tôi. Thế là tôi đưa phản hồi: "Không emoji. Không hashtag. Câu ngắn, sắc." Cô ấy cập nhật bộ nhớ của mình. Sau một tuần, cô ấy làm đúng một cách nhất quán. Dwight ban đầu thu thập quá nhiều nhiễu. Mọi repo đang thịnh hành, mọi cập nhật nhỏ. Tôi nói với anh ấy: "Không phải mọi thứ đang thịnh hành đều quan trọng. Tôi cần tín hiệu, không phải nhiễu." Anh ấy cập nhật nguyên tắc của mình. Giờ các báo cáo thông tin của anh ấy tập trung và có thể hành động được.

Phiên bản đầu tiên của bất kỳ agent nào cũng tầm thường. Phiên bản thứ mười thì tốt. Phiên bản thứ ba mươi thì tuyệt vời. Bạn phải đầu tư số lần lặp. Việc đặt tên theo nhân vật truyền hình cho model một nền tảng tính cách ngay lập tức. "Năng lượng Dwight Schrute" nghĩa là kỹ lưỡng, mãnh liệt, không vòng vo. Nhưng tính cách thực sự nổi lên từ nhiều tuần sửa sai được lưu trong file bộ nhớ.

Một mẹo tôi đồng ý: cho mỗi agent một chức danh công việc nhàm chán duy nhất và một điều kiện dừng. Ràng buộc khiến agent tốt hơn. Vai trò càng cụ thể, đầu ra càng tốt.

### Bảo mật

Bảo mật nằm trong tay bạn. Cách tiếp cận của tôi đơn giản: các agent có thế giới riêng của chúng. Tôi không cho chúng quyền truy cập vào thế giới của tôi.

Mac Mini là máy tính của chúng. Chúng có tài khoản email riêng, API key riêng, quyền truy cập có phạm vi riêng. Không gì trên máy đó kết nối với tài khoản cá nhân của tôi.

API key cho Gemini, Eleven Labs và các dịch vụ khác được cấp phạm vi cụ thể cho instance OpenClaw này. Tôi có thể theo dõi mức sử dụng và cắt quyền truy cập trong vài giây nếu có gì đó trông sai.

Tôi không bao giờ cho agent quyền truy cập tài khoản cá nhân của mình. Nếu tôi muốn chúng xem một email, tôi chuyển tiếp nó cho chúng. Nếu tôi cần chúng xem xét một tài liệu, tôi chia sẻ nó trên Telegram. Chúng thấy chính xác những gì tôi muốn chúng thấy, không hơn.

Đây là cùng nguyên tắc bạn sẽ dùng với một nhân viên mới. Bạn không trao cho họ chìa khóa mọi thứ vào ngày đầu tiên. Bạn cho họ workspace riêng, thông tin đăng nhập riêng, và chia sẻ thông tin khi cần.

### Điều gì hỏng và cách sửa

Đây không phải phép màu. Đây là cơ sở hạ tầng. Và cơ sở hạ tầng thất bại.

Gateway sập. Hiếm khi, nhưng nó xảy ra. Cách sửa: "openclaw gateway restart"

Bản dịch lệnh: khởi động lại gateway của OpenClaw.

Hệ thống heartbeat bắt các cron job cũ và ép chạy lại, nên bạn không mất cả ngày công việc.

Cron job lỡ cửa sổ của chúng. Máy ngủ, mạng rớt, giới hạn tốc độ API chạm tới. Cách sửa: mẫu tự phục hồi HEARTBEAT.md. Monica kiểm tra mỗi heartbeat xem các job có thực sự chạy không. Nếu bất kỳ job nào cũ hơn 26 giờ, cô ấy ép chạy lại.

Tràn cửa sổ ngữ cảnh. Các agent đọc quá nhiều file khi bắt đầu phiên, hết chỗ cho công việc thực tế. Cách sửa: giữ SOUL.md ngắn (40-60 dòng). Giữ AGENTS.md tập trung. Chỉ tải file bộ nhớ hôm nay cộng với hôm qua. Agent không cần đọc toàn bộ lịch sử của nó mỗi phiên.

Chất lượng đầu ra của agent suy giảm. Điều này xảy ra khi file bộ nhớ trở nên lộn xộn hoặc mâu thuẫn. Cách sửa: bảo trì bộ nhớ định kỳ. Trong các heartbeat, các agent xem xét nhật ký hàng ngày và chắt lọc chúng thành các mục MEMORY.md sạch. Xóa hoặc lưu trữ nhật ký hàng ngày cũ.

Xung đột điều phối. Hai agent cố cập nhật cùng một file. Cách sửa: thiết kế luồng file theo kiểu một người viết, nhiều người đọc. Dwight viết DAILY-INTEL.md. Mọi người khác đọc nó. Không ai khác viết vào nó.

Bài học độ tin cậy lớn nhất: bắt đầu đơn giản. Một agent, một việc, một lịch trình. Làm cho điều đó hoạt động đáng tin cậy trong một tuần. Sau đó thêm agent thứ hai. Những người thiết lập sáu agent vào ngày đầu tiên và tự hỏi tại sao mọi thứ hỏng đang mắc cùng lỗi như triển khai một hệ thống phân tán mà không có giám sát.

### Chi phí thực tế

Phần cứng: Mac Mini M4 bắt đầu từ $499 mới. Nhưng bất kỳ máy tính luôn bật nào cũng được. Một laptop cũ. Một VPS $5/tháng. Bất cứ thứ gì bạn có.

Chi phí Model AI: Tôi dùng kết hợp các model trên toàn đội. Claude Opus và Sonnet cho hầu hết các tác vụ agent. Gemini Nano Banana Pro cho các quy trình cụ thể. Tôi cũng đang thử nghiệm các model local qua Ollama để giảm chi phí hơn nữa.

Phân tích chi tiết:

- Claude (gói Max): $200/tháng [cập nhật: KHÔNG CÒN HOẠT ĐỘNG NỮA, Dùng API hoặc Model khác - Kimi là lựa chọn thay thế tốt, Cũng có OpenAI Codex nếu bạn là người dùng pro]

- Gemini API: $50-70/tháng

- TinyFish (web agent): ~$50/tháng

- Eleven Labs (giọng nói): ~$50/tháng

- Telegram: Miễn phí

- OpenClaw: Mã nguồn mở và miễn phí

Tổng: dưới $400/tháng cho một đội không bao giờ ngủ.

### Điều thực sự thay đổi

Dwight tiết kiệm cho tôi 2-3 giờ nghiên cứu hàng ngày. Tôi từng kiểm tra thủ công X, Hacker News, GitHub trending và các blog AI mỗi sáng. Giờ tôi thức dậy với một bản tóm tắt đã được ưu tiên, xếp hạng kèm link nguồn và các mục hành động.

Kelly, Pam và Rachel tiết kiệm thêm 1-2 giờ soạn nội dung. Ross xử lý các tác vụ kỹ thuật tôi nếu không sẽ làm vào buổi tối.

Tổng: khoảng 4-5 giờ tiết kiệm mỗi ngày.

Nhưng giá trị thực sự không nằm ở bất kỳ ngày đơn lẻ nào. Nó nằm ở sự nhất quán qua nhiều tuần và tháng. Một agent làm nghiên cứu mỗi ngày trong 30 ngày xây dựng một kho tín hiệu đã theo dõi, quỹ đạo xu hướng và nhận diện mẫu mà không phiên đơn lẻ nào có thể tạo ra. Tần suất đăng X của tôi tăng lên. Chất lượng tăng lên. Đăng vào thời gian nhất quán. Repo Awesome LLM Apps tiếp tục phát triển. Bản tin có một đường ống nghiên cứu đáng tin cậy nuôi nó.

Những agent này không thể làm tư duy nguyên bản, xoay trục chiến lược hay đột phá sáng tạo. Chúng xử lý công việc lặp đi lặp lại, có cấu trúc mà tôi đã dành hàng giờ cho nó. Điều đó giải phóng tôi làm công việc thực sự đòi hỏi bộ não con người.

### Cách bắt đầu

XIN "Đừng cố xây sáu agent vào ngày đầu tiên"

Tuần 1: Một agent, một việc.

Cài OpenClaw. Viết một SOUL.md bằng cách nói chuyện với agent của bạn. Chọn tác vụ lặp đi lặp lại nhất bạn làm hàng ngày. Với hầu hết mọi người, đó là nghiên cứu hoặc soạn nội dung. Thiết lập Telegram. Tạo một cron job. Quan sát nó chạy trong một tuần. Sửa những gì hỏng.

Tuần 2: Thêm bộ nhớ và tinh chỉnh.

Đầu ra đầu tiên của agent của bạn sẽ tầm thường. Điều đó bình thường. Đưa phản hồi. Quan sát file bộ nhớ phát triển. Điều chỉnh SOUL.md dựa trên những gì bạn thấy. Đến cuối tuần thứ hai, agent nên tạo ra đầu ra thực sự hữu ích.

Tuần 3: Thêm agent thứ hai.

Giờ bạn cảm thấy nhu cầu. Agent nghiên cứu của bạn đang tạo thông tin, nhưng bạn vẫn viết tweet thủ công từ nó. Đã đến lúc cho một agent nội dung. Thiết lập mẫu file chia sẻ: agent một viết, agent hai đọc. Sự điều phối chỉ là hệ thống file.

Tuần 4 và xa hơn: Xây dựng tuần tự.

Thêm agent khi bạn cảm thấy lực kéo, không phải khi bạn nghĩ bạn nên. Mỗi agent nên giải quyết một vấn đề thực tế bạn thực sự có. Không phải bản demo. Không phải bằng chứng khái niệm. Một khoảng trống thực tế trong quy trình làm việc của bạn.

Coi nó như thuê người. Bạn không thuê sáu nhân viên vào ngày đầu tiên làm nhà sáng lập. Bạn thuê một người, làm cho họ năng suất, sau đó thuê người tiếp theo khi khối lượng công việc đòi hỏi.

### Sự chuyển đổi tư duy

Điều gì đó thay đổi khi các agent của bạn đã chạy được một tháng. Bạn ngừng nghĩ về AI như một công cụ bạn mở khi cần thứ gì đó. Bạn bắt đầu nghĩ về nó như một đội luôn làm việc.

Tôi thấy mình chào buổi sáng Monica khi mở Telegram. Tôi đã nói chúc ngủ ngon với đội trước khi đóng điện thoại. Điều đó nghe vô lý. Nhưng sau một tháng tương tác hàng ngày, vòng phản hồi và quan sát chúng cải thiện, ranh giới giữa agent và con người trở nên mờ nhạt.

Các model là điều kiện tối thiểu. Mọi người đều có quyền truy cập Claude, GPT, Gemini. Lợi thế đến từ các hệ thống xung quanh model. Các file SOUL.md. Bộ nhớ. Lên lịch. Các mẫu điều phối. Nhiều tuần phản hồi sửa sai được lưu trong file.

Hệ thống đó là của bạn. Không ai khác có các agent của bạn, file bộ nhớ của bạn, tính cách đã tinh chỉnh của bạn.

Và nó cộng dồn mỗi ngày.

Mỗi đợt quét nghiên cứu làm bộ nhớ của Dwight phong phú hơn. Mỗi vòng phản hồi làm bản nháp của Kelly sắc nét hơn. Mỗi lỗi Ross sửa dạy anh ấy thêm về codebase của bạn.

Đó là hào nước thực sự. Không phải model. Hệ thống học hỏi.

Bắt đầu hôm nay. Một agent. Một việc. Một lịch trình.

---

Tôi sẽ đăng thêm về trải nghiệm của mình với OpenClaw, Đội AI Agent Tự chủ và bối cảnh đang tiến hóa của các PM và lập trình viên AI.

Hãy đảm bảo theo dõi tôi @Saboo_Shubham_ để cập nhật & nắm thông tin mới nhất.
