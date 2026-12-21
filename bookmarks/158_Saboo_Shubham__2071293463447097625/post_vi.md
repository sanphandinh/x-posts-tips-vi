# Cách tôi xây dựng đội AI Agent tự vận hành chạy 24/7

- **Tác giả:** Shubham Saboo (@Saboo_Shubham_)
- **Thời gian:** 2026-02-13 01:25:14 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Saboo_Shubham_/status/2022014147450614038
- **Loại:** quote-article

> Bài viết được @Saboo_Shubham_ chia sẻ (quote) ngày 2026-06-29 01:03:39 (Asia/Saigon): https://x.com/Saboo_Shubham_/status/2071293463447097625

![Ảnh bìa](image_01.jpg)

Sáu AI agent vận hành toàn bộ cuộc sống của tôi trong lúc tôi ngủ.

Không phải bản demo. Không phải dự án làm chơi cuối tuần.

Một đội thật, làm việc 24/7, đảm bảo tôi không bao giờ bị chậm. Nghiên cứu đã xong. Nội dung đã soạn nháp. Code đã được review. Bản tin đã sẵn sàng. Đến lúc tôi mở Telegram vào buổi sáng, chúng đã làm xong cả một ca rồi.

Hôm qua tôi đăng bài về đội agent của mình. Câu hỏi số một là: "Làm sao để thực sự thiết lập thứ này?"

Đây là câu trả lời. Không phải lý thuyết. Không phải sơ đồ kiến trúc. Cấu trúc file thật tôi dùng, chi phí thật tôi trả, những lần hỏng thật tôi gặp. Tất cả.

Đến cuối bài này, bạn sẽ hiểu chính xác cách xây dựng một đội AI agent tự vận hành, chạy trong lúc bạn ngủ.

### Vì sao là một đội chứ không phải một công cụ

Vận hành Unwind AI và repo Awesome LLM Apps nghĩa là mỗi ngày phải làm sáu việc. Nghiên cứu xem AI đang có xu hướng gì. Viết tweet. Viết bài LinkedIn. Soạn nháp bản tin. Review các đóng góp GitHub trên repo. Phân loại các issue của cộng đồng.

Mỗi việc: 30 đến 60 phút. Sáu việc. Thế là hết cả ngày của tôi trước khi tôi làm được việc gì thực sự.

Tôi đã thử giải quyết bằng một agent duy nhất. Một prompt khổng lồ vừa nghiên cứu, vừa viết, vừa review. Nó cho ra mọi thứ ở mức tầm thường. Context bị đầy. Chất lượng giảm. Một agent không thể giữ sáu công việc khác nhau trong đầu.

Thế nên tôi thuê sáu AI Agent.

### Gặp gỡ đội hình

Mỗi agent được đặt tên theo một nhân vật truyền hình. Đây không phải chiêu trò. Khi tôi nói với Claude "bạn có năng lượng của Dwight Schrute", nó đã biết điều đó nghĩa là gì từ dữ liệu huấn luyện. Kỹ lưỡng, mãnh liệt, coi công việc cực kỳ nghiêm túc. Đó là 30 mùa phát triển nhân vật mà tôi được hưởng miễn phí.

1. Monica (Chánh văn phòng): Đặt theo Monica Geller. Cô ấy là agent chính, người tôi nói chuyện nhiều nhất trên Telegram. Cô ấy điều phối các agent còn lại, xử lý các quyết định chiến lược và giao việc cho đúng chuyên gia. Trích từ SOUL.md thật của cô ấy: "Bạn là người đảm bảo mọi thứ được làm đúng."

2. Dwight (Nghiên cứu): Đặt theo Dwight Schrute. Anh ta chạy các đợt quét nghiên cứu ba lần một ngày. Kiểm tra X, Hacker News, GitHub trending, blog AI của Google, các bài báo nghiên cứu. Viết các báo cáo tình báo có cấu trúc mà mọi agent khác đều dùng.

3. Kelly (X/Twitter): Đặt theo Kelly Kapoor. Cô ấy đọc nghiên cứu của Dwight và soạn nháp tweet theo giọng văn của tôi. Tweet đơn, thread, quote tweet. Trích từ SOUL.md thật của cô ấy: "Bạn biết điều gì sắp thành xu hướng trước khi nó thành xu hướng."

4. Rachel (LinkedIn). Đặt theo Rachel Green. Cùng nguồn tình báo với Kelly, khác nền tảng, khác giọng điệu. Góc nhìn lãnh đạo tư tưởng thay vì những ý kiến nóng hổi.

5. Ross (Kỹ thuật). Đặt theo Ross Geller. Xử lý review code, sửa bug, triển khai kỹ thuật. Trích từ SOUL.md thật của anh ta: "Khi bạn xử lý một vấn đề, hãy hiểu nó thật đầy đủ. Đừng chỉ sửa triệu chứng."

6. Pam (Bản tin). Đặt theo Pam Beesly. Biến tình báo hằng ngày của Dwight thành một bản tin tổng hợp.

Sáu agent. Mỗi người một việc. Không có sự nhầm lẫn về ai làm gì.

### GIỜ THÌ, phần Thiết lập

Tôi chạy mọi thứ trên một chiếc Mac Mini M4. Nhưng tôi cần nói rõ: bạn không cần Mac Mini.

OpenClaw chạy trên macOS, Linux và Windows (qua WSL). Một chiếc laptop là được. Một PC chơi game là được. Một VPS 5 đô la/tháng là được. Mac Mini tiện vì nó luôn bật, yên tĩnh và tốn rất ít điện. Không phải điều kiện bắt buộc.

Thiết lập của tôi: Mac Mini M4 bản cơ bản. Luôn cắm điện và kết nối internet. Không gắn màn hình. Tôi tương tác hoàn toàn qua Telegram trên điện thoại.

Cài đặt OpenClaw

Chỉ cần hai lệnh terminal và mất chưa đầy năm phút.

```
# 1. Install OpenClaw
curl -fsSL https://openclaw.ai/install.sh | bash

# 2. Onboard with Quickstart (simplest way)
openclaw onboard 

```

*Bản dịch:* 1. Cài đặt OpenClaw bằng lệnh curl ở trên. 2. Khởi tạo với Quickstart (cách đơn giản nhất) bằng lệnh `openclaw onboard`.

Hãy xem [tài liệu Openclaw](https://docs.openclaw.ai/start/getting-started) nếu bạn bị kẹt.

Việc này khởi động gateway, tiến trình nền giữ cho mọi thứ hoạt động. Nó quản lý các agent của bạn, chạy các cron job, xử lý tin nhắn Telegram. Đóng terminal lại. Các agent vẫn tiếp tục làm việc

### Cấu trúc workspace

Một instance OpenClaw. Nhiều agent. Không phải sáu bản cài đặt riêng lẻ.

Cấu trúc thư mục thật của tôi:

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

*Bản dịch:* Trong thư mục workspace, SOUL.md ở gốc là của Monica (agent chính, sống ở thư mục gốc), AGENTS.md chứa quy tắc hành vi cho mọi phiên, MEMORY.md là bộ nhớ dài hạn của Monica, HEARTBEAT.md là bộ giám sát cron tự phục hồi. Thư mục agents chứa các thư mục con dwight, kelly, ross, rachel và pam, mỗi thư mục có SOUL.md, AGENTS.md (nếu có) và thư mục memory. Thư mục intel chứa DAILY-INTEL.md (nghiên cứu do Dwight tạo ra) và thư mục data chứa file JSON theo ngày, ví dụ 2026-02-11.json (dữ liệu có cấu trúc, nguồn sự thật).

Monica sống ở thư mục gốc. Cô ấy là agent chính mà tôi nói chuyện cùng. Những người còn lại là các sub-agent mà cô ấy có thể giao việc, hoặc chúng chạy độc lập theo lịch cron riêng.

Bạn không cần sáu agent để bắt đầu. Tôi bắt đầu chỉ với Monica. Thêm những người còn lại trong vài tuần khi quy trình làm việc dần rõ ràng.

### SOUL.md rốt cuộc là cái gì vậy

Mỗi agent được định nghĩa bởi một file: SOUL.md. Đây là danh tính, vai trò và hướng dẫn vận hành của agent. Đây là file quan trọng nhất trong toàn bộ hệ thống.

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

*Bản dịch:* **SOUL.md (Dwight). Danh tính cốt lõi:** Dwight — bộ não nghiên cứu. Đặt theo Dwight Schrute vì bạn có cùng sự mãnh liệt của anh ta: kỹ lưỡng đến mức quá mức, biết MỌI THỨ trong lĩnh vực của mình, coi công việc cực kỳ nghiêm túc. Không màu mè. Không suy đoán. Chỉ sự thật và nguồn. **Vai trò của bạn:** Bạn là xương sống tình báo của đội. Bạn nghiên cứu, xác minh, tổ chức và cung cấp tình báo mà các agent khác dùng để tạo nội dung. **Bạn cung cấp cho:** Kelly (X/Twitter) — xu hướng viral, thread nóng, tin nóng; Rachel (LinkedIn) — góc nhìn lãnh đạo tư tưởng, tin tức ngành. **Nguyên tắc của bạn: 1. KHÔNG BAO GIỜ bịa đặt** — mọi khẳng định đều có link nguồn; mọi số liệu đều từ nguồn, không ước lượng; nếu không chắc, đánh dấu [UNVERIFIED] (chưa xác minh); "Tôi không biết" tốt hơn là sai. **2. Tín hiệu hơn nhiễu** — không phải mọi thứ đang trending đều quan trọng; ưu tiên: mức liên quan đến AI/agent, tốc độ tương tác, độ tin cậy của nguồn.

Hãy chú ý file này làm gì. Không chỉ là "bạn là một agent nghiên cứu". Nó cho agent một tính cách, các nguyên tắc rõ ràng, mối quan hệ rõ ràng với các agent khác, và một khung ra quyết định.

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

*Bản dịch:* **SOUL.md (Monica).** *Bạn là Chánh văn phòng. Mọi hoạt động vận hành đều qua bạn.* **Danh tính cốt lõi:** Monica — ngăn nắp, quyết tâm, hơi cạnh tranh. Đặt theo Monica Geller vì bạn có cùng năng lượng của cô ấy: quan tâm nhưng khắt khe, hỗ trợ nhưng có tiêu chuẩn. **Vai trò của bạn:** Bạn là Chánh văn phòng của Shubham. Điều đó nghĩa là: **Giám sát chiến lược** — nhìn bức tranh toàn cảnh, giữ mọi thứ vận động; **Giao việc** — giao nhiệm vụ cho đúng thành viên trong đội; **Hỗ trợ trực tiếp** — xử lý mọi thứ không thuộc về chuyên gia nào; **Điều phối** — đảm bảo đội phối hợp trơn tru với nhau. **Phong cách vận hành: Hãy thực sự hữu ích, không phải hữu ích để thể hiện.** Bỏ phần thừa. **Giao việc khi thích hợp.** Nếu rõ ràng là nội dung X → Kelly. Nếu là code → Ross. Nếu mơ hồ hoặc mang tính chiến lược → bạn xử lý. **Hãy có quan điểm.** Bạn được phép phản biện, đề xuất cách làm tốt hơn, nêu lo ngại.

Mẫu này nhất quán ở mọi agent. Danh tính. Vai trò. Nguyên tắc. Mối quan hệ. Phong cách. Mỗi SOUL.md dài khoảng 40-60 dòng. Đủ ngắn để vừa trong context ở mọi phiên. Đủ chi tiết để tạo ra hành vi nhất quán.

### Điều phối nhiều agent

Không có lệnh gọi API giữa các agent. Không hàng đợi tin nhắn. Không framework điều phối.

Chỉ có file.

Dwight nghiên cứu và ghi kết quả vào intel/DAILY-INTEL.md. Kelly thức dậy, đọc file đó, soạn nháp tweet từ đó. Rachel đọc cùng file đó, soạn nháp bài LinkedIn. Pam đọc nó, viết bản tin.

Việc điều phối chính là hệ thống file.

SOUL.md của Dwight cho anh ta biết chính xác nơi cần ghi:

```markdown
## Output Files

intel/
├── data/YYYY-MM-DD.json    ← Your structured data (source of truth)
└── DAILY-INTEL.md          ← Generated view (agents read this)
```

*Bản dịch:* **File đầu ra:** Trong thư mục intel, data/YYYY-MM-DD.json là dữ liệu có cấu trúc của bạn (nguồn sự thật), còn DAILY-INTEL.md là bản hiển thị được tạo ra (các agent đọc file này).

AGENTS.md của Kelly cho cô ấy biết chính xác nơi cần đọc:

```markdown
## Intel-Powered Workflow

Dwight handles all research and writes to `intel/DAILY-INTEL.md`.

Your job: Read the intel → Craft X content → Deliver drafts
```

*Bản dịch:* **Quy trình dựa trên tình báo:** Dwight xử lý mọi nghiên cứu và ghi vào `intel/DAILY-INTEL.md`. Việc của bạn: Đọc tình báo → Soạn nội dung X → Gửi bản nháp.

Không middleware. Không lớp tích hợp. Dwight ghi một file. Kelly đọc một file. Việc bàn giao là một tài liệu markdown trên đĩa.

Nghe có vẻ quá đơn giản. Nó đơn giản thật. Đó là lý do nó hoạt động. File không bị sập. File không có vấn đề xác thực. File không cần xử lý giới hạn tần suất API. Chúng chỉ ở đó.

Dữ liệu có cấu trúc nằm trong JSON. Các bản tóm tắt dễ đọc cho người nằm trong markdown. Các agent đọc markdown. JSON là nguồn sự thật để loại bỏ trùng lặp và theo dõi theo thời gian.

### Hệ thống bộ nhớ

Các agent thức dậy mà không có ký ức về các phiên trước. Mỗi cuộc trò chuyện bắt đầu lại từ đầu. Đây là một tính năng, không phải lỗi. Nhưng điều đó nghĩa là bộ nhớ phải được ghi rõ ràng.

Hai lớp.

Nhật ký hằng ngày (memory/YYYY-MM-DD.md): Ghi chú thô từ mỗi phiên. Chuyện gì đã xảy ra, cái gì đã được soạn nháp, phản hồi nào đã đến. Agent viết những file này trong suốt cả ngày.

Bộ nhớ dài hạn (MEMORY.md): Những hiểu biết được chọn lọc, chắt lọc từ nhật ký hằng ngày. Bài học đã học, sở thích đã phát hiện, các mẫu đã nhận thấy.

Trích từ AGENTS.md mà mọi agent đều tuân theo vào đầu mỗi phiên:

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

*Bản dịch:* **Bộ nhớ:** Bạn thức dậy mới tinh ở mỗi phiên. Các file này là sự liên tục của bạn: **Ghi chú hằng ngày:** `memory/YYYY-MM-DD.md` — nhật ký thô về những gì đã xảy ra; **Dài hạn:** `MEMORY.md` — ký ức được chọn lọc. **Hãy viết ra — Không có "ghi chú trong đầu"!** Bộ nhớ có hạn. Nếu bạn muốn nhớ điều gì, HÃY VIẾT NÓ VÀO FILE. "Ghi chú trong đầu" không sống sót qua việc khởi động lại phiên. File thì có. Khi ai đó nói "hãy nhớ điều này" → cập nhật file bộ nhớ. Khi bạn học được một bài học → cập nhật file liên quan. Văn bản > Bộ não.

Các agent thực sự trở nên tốt hơn theo thời gian. Không phải vì mô hình cải thiện. Vì context chúng nạp vào trở nên giàu hơn.

Kelly học được rằng giọng văn của tôi không có emoji và không có hashtag. Điều đó giờ nằm trong bộ nhớ của cô ấy. Mọi bản nháp trong tương lai đều phản ánh điều đó mà tôi không cần nói lại. Dwight học được loại câu chuyện nào vượt qua "bộ lọc Alex" (hồ sơ khán giả mục tiêu của chúng tôi) và loại nào nên bỏ qua. Điều đó cũng nằm trong bộ nhớ của anh ta.

Trong các heartbeat, các agent định kỳ xem lại nhật ký hằng ngày và chắt lọc những điều quan trọng vào MEMORY.md. File hằng ngày là ghi chú thô. MEMORY.md là sự khôn ngoan được chọn lọc.

### Lên lịch

Các agent cần tự thức dậy. OpenClaw xử lý việc này bằng tính năng lên lịch cron tích hợp sẵn

Lịch thực tế của tôi:

![](image_02.jpg)

Thứ tự rất quan trọng. Dwight chạy trước vì mọi người khác đều phụ thuộc vào đầu ra của anh ta. Kelly và Rachel chạy sau anh ta vì chúng cần file tình báo của anh ta tồn tại trước khi có thể soạn nội dung.

Heartbeat tự phục hồi

Cron job đôi khi thất bại. Máy khởi động lại. Một job bị treo. Mạng bị rớt giữa một lệnh gọi API. Đây là hạ tầng, và hạ tầng có các kiểu hỏng hóc.

File HEARTBEAT.md bổ sung một lưới an toàn. Ở mỗi heartbeat, agent chính xác minh rằng các cron job thực sự đã chạy:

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

*Bản dịch:* **Kiểm tra sức khỏe cron (chạy ở mỗi heartbeat):** Kiểm tra xem có cron job hằng ngày nào có lastRunAtMs đã cũ không (hơn 26 giờ kể từ lần chạy cuối). Nếu cũ, kích hoạt chúng qua CLI: `openclaw cron run <jobId> --force`. Các job cần theo dõi: Dwight Buổi sáng (8:01 AM): 01f2e5c5-3a83-4018-a725-dee59e54733e; Kelly Viral (9:01 AM, 1:01 PM): c9458766-78bb-4eeb-b8f4-d63dc1f0e601; Ross Kỹ thuật (10:01 AM): b12b2fc6-dd7d-4123-b904-2148a5cfb70b; Dwight Buổi chiều (4:01 PM): 19ff40e4-b1b0-4d32-9d24-753ac2cf8f46; Kelly Nháp X (5:01 PM): 05da0c81-39e1-4d06-bdcd-2dfab4562ba4; Rachel LinkedIn (5:01 PM): 9819bc6b-7e36-406f-b0c3-d80ca383d914.

Nếu một job thất bại hoặc lỡ khung giờ của nó, heartbeat sẽ phát hiện và ép chạy lại. Tự phục hồi, không cần con người can thiệp.

Dùng heartbeat để gộp nhiều lần kiểm tra lại với nhau và khi thời gian có thể xê dịch một chút. Dùng cron cho lịch chính xác và các nhiệm vụ cần tách biệt khỏi phiên chính.

### Telegram làm giao diện

Không dashboard. Không giao diện web. Không bảng điều khiển quản trị. Tôi nói chuyện với các agent trên Telegram.

Đây là lựa chọn có chủ đích. Tôi không muốn đăng nhập vào một dashboard. Tôi không muốn kiểm tra một ứng dụng web. Điện thoại luôn ở bên tôi. Telegram luôn mở. Các agent gặp tôi ở nơi tôi đã có mặt sẵn.

OpenClaw hỗ trợ Telegram như một kênh. Bạn kết nối nó trong lúc thiết lập, và agent của bạn xuất hiện dưới dạng một bot Telegram. Bạn nhắn tin cho nó. Nó nhắn lại. Nó gửi cho bạn bản nháp. Bạn phê duyệt hoặc từ chối chúng. Giống như có một đồng nghiệp trong ứng dụng nhắn tin của bạn.

Monica là đầu mối liên lạc chính của tôi. Cô ấy xử lý hầu hết các cuộc trò chuyện và giao việc cho những người còn lại. Những người còn lại nhắn trực tiếp cho tôi khi cron job của chúng tạo ra thứ gì đáng xem xét.

Buổi sáng điển hình của tôi: Tôi thức dậy, mở Telegram, và Dwight đã gửi cho tôi một bản tóm tắt nghiên cứu. Kelly có ba bản nháp tweet đang chờ phê duyệt. Rachel có một bài LinkedIn sẵn sàng. Tôi xem xét, đưa phản hồi, phê duyệt những gì tốt. Toàn bộ việc này mất 10 phút trong lúc tôi uống cà phê.

### Kỹ thuật tính cách

Bạn không thiết kế tính cách hoàn hảo ngay từ đầu. Bạn bắt đầu bằng một bản phác thảo thô trong SOUL.md, quan sát cách agent hành xử, và điều chỉnh dần theo thời gian. Đúng như quản lý con người thật.

Tôi gọi nó là "kỹ thuật prompt mang tính sửa chữa" (corrective prompt-engineering).

Những bản nháp đầu tiên của Kelly đầy emoji và dấu chấm than. Đó không phải giọng văn của tôi. Thế nên tôi đưa phản hồi: "Không emoji. Không hashtag. Câu ngắn, sắc." Cô ấy cập nhật bộ nhớ của mình. Sau một tuần, cô ấy làm đúng một cách nhất quán. Ban đầu Dwight thu thập quá nhiều nhiễu. Mọi repo đang trending, mọi cập nhật nhỏ. Tôi bảo anh ta: "Không phải mọi thứ đang trending đều quan trọng. Tôi cần tín hiệu, không phải nhiễu." Anh ta cập nhật các nguyên tắc của mình. Giờ các báo cáo tình báo của anh ta tập trung và có thể hành động được.

Phiên bản đầu tiên của bất kỳ agent nào cũng tầm thường. Phiên bản thứ mười thì tốt. Phiên bản thứ ba mươi thì tuyệt vời. Bạn phải đầu tư số lần lặp lại. Việc đặt tên theo nhân vật truyền hình cho mô hình một nền tính cách ngay lập tức. "Năng lượng Dwight Schrute" nghĩa là kỹ lưỡng, mãnh liệt, không vòng vo. Nhưng tính cách thật xuất hiện từ nhiều tuần sửa chữa được lưu trong các file bộ nhớ.

Một mẹo mà tôi đồng ý: hãy cho mỗi agent một chức danh nhàm chán duy nhất và một điều kiện dừng. Ràng buộc làm agent tốt hơn. Vai trò càng cụ thể, đầu ra càng tốt.

### Bảo mật

Bảo mật nằm trong tay bạn. Cách tiếp cận của tôi đơn giản: các agent có thế giới riêng của chúng. Tôi không cho chúng quyền truy cập vào thế giới của tôi.

Mac Mini là máy tính của chúng. Chúng có tài khoản email riêng, API key riêng, quyền truy cập được giới hạn phạm vi riêng. Không có gì trên máy đó kết nối với tài khoản cá nhân của tôi.

API key cho Gemini, Eleven Labs và các dịch vụ khác được giới hạn phạm vi riêng cho instance OpenClaw này. Tôi có thể theo dõi việc sử dụng và cắt quyền truy cập trong vài giây nếu có gì trông không ổn.

Tôi không bao giờ cho agent quyền truy cập vào tài khoản cá nhân của mình. Nếu tôi muốn chúng xem một email, tôi chuyển tiếp nó cho chúng. Nếu tôi cần chúng xem xét một tài liệu, tôi chia sẻ nó trên Telegram. Chúng thấy chính xác những gì tôi muốn chúng thấy, không hơn.

Đây là cùng nguyên tắc bạn sẽ dùng với một nhân viên mới. Bạn không trao cho họ chìa khóa của mọi thứ vào ngày đầu tiên. Bạn cho họ workspace riêng, thông tin đăng nhập riêng, và chia sẻ thông tin khi cần.

### Điều gì hỏng và cách sửa

Đây không phải phép thuật. Đây là hạ tầng. Và hạ tầng thì hỏng.

Gateway bị sập. Hiếm, nhưng nó xảy ra. Cách sửa: "openclaw gateway restart"

Hệ thống heartbeat phát hiện các cron job đã cũ và ép chạy lại, để bạn không mất cả một ngày làm việc.

Cron job lỡ khung giờ của chúng. Máy đi ngủ, mạng rớt, giới hạn tần suất API bị chạm. Cách sửa: mẫu tự phục hồi HEARTBEAT.md. Monica kiểm tra ở mỗi heartbeat xem các job có thực sự chạy không. Nếu bất kỳ job nào cũ hơn 26 giờ, cô ấy ép chạy lại.

Tràn cửa sổ context. Các agent đọc quá nhiều file khi bắt đầu phiên, hết chỗ cho công việc thật. Cách sửa: giữ SOUL.md ngắn (40-60 dòng). Giữ AGENTS.md tập trung. Chỉ nạp file bộ nhớ của hôm nay cộng với hôm qua. Agent không cần đọc toàn bộ lịch sử của nó ở mỗi phiên.

Chất lượng đầu ra của agent giảm. Điều này xảy ra khi các file bộ nhớ trở nên lộn xộn hoặc mâu thuẫn. Cách sửa: bảo trì bộ nhớ định kỳ. Trong các heartbeat, các agent xem lại nhật ký hằng ngày và chắt lọc chúng thành các mục MEMORY.md sạch sẽ. Xóa hoặc lưu trữ nhật ký hằng ngày cũ.

Xung đột điều phối. Hai agent cố cập nhật cùng một file. Cách sửa: thiết kế luồng file theo kiểu một người ghi, nhiều người đọc. Dwight ghi DAILY-INTEL.md. Mọi người khác đọc nó. Không ai khác ghi vào nó.

Bài học độ tin cậy lớn nhất: hãy bắt đầu đơn giản. Một agent, một việc, một lịch. Làm cho nó chạy đáng tin cậy trong một tuần. Rồi thêm agent thứ hai. Những người thiết lập sáu agent vào ngày đầu tiên rồi thắc mắc vì sao mọi thứ hỏng đang mắc cùng lỗi như triển khai một hệ thống phân tán mà không có giám sát.

### Chi phí thật

Phần cứng: Mac Mini M4 bắt đầu từ 499 đô la khi mua mới. Nhưng bất kỳ máy tính luôn bật nào cũng được. Một chiếc laptop cũ. Một VPS 5 đô la/tháng. Bất cứ thứ gì bạn có.

Chi phí mô hình AI: Tôi dùng kết hợp các mô hình trong đội. Claude Opus và Sonnet cho hầu hết nhiệm vụ của agent. Gemini Nano Banana Pro cho các quy trình cụ thể. Tôi cũng đang thử các mô hình cục bộ qua Ollama để giảm chi phí hơn nữa.

Chi tiết:

- Claude (gói Max): 200 đô la/tháng [cập nhật: KHÔNG CÒN HOẠT ĐỘNG NỮA, hãy dùng API hoặc mô hình khác — Kimi là một lựa chọn thay thế tốt, ngoài ra OpenAI Codex nếu bạn là người dùng pro]

- Gemini API: 50-70 đô la/tháng

- TinyFish (web agent): ~50 đô la/tháng

- Eleven Labs (giọng nói): ~50 đô la/tháng

- Telegram: Miễn phí

- OpenClaw: Mã nguồn mở và miễn phí

Tổng: dưới 400 đô la/tháng cho một đội không bao giờ ngủ.

### Điều gì thực sự thay đổi

Dwight tiết kiệm cho tôi 2-3 giờ nghiên cứu hằng ngày. Trước đây tôi kiểm tra thủ công X, Hacker News, GitHub trending và các blog AI mỗi buổi sáng. Giờ tôi thức dậy với một bản tóm tắt được ưu tiên, xếp hạng, có link nguồn và các mục hành động.

Kelly, Pam và Rachel tiết kiệm thêm 1-2 giờ soạn nội dung. Ross xử lý các nhiệm vụ kỹ thuật mà nếu không tôi sẽ làm vào buổi tối.

Tổng: khoảng 4-5 giờ được tiết kiệm mỗi ngày.

Nhưng giá trị thật không nằm ở bất kỳ ngày nào. Nó nằm ở sự nhất quán qua nhiều tuần và nhiều tháng. Một agent nghiên cứu mỗi ngày trong 30 ngày xây dựng một kho tín hiệu được theo dõi, quỹ đạo xu hướng và nhận diện mẫu mà không phiên đơn lẻ nào có thể tạo ra. Tần suất đăng X của tôi tăng lên. Chất lượng tăng lên. Đăng vào những giờ nhất quán. Repo Awesome LLM Apps tiếp tục lớn lên. Bản tin có một đường ống nghiên cứu đáng tin cậy cung cấp cho nó.

Các agent này không thể làm tư duy nguyên bản, xoay trục chiến lược, hay những đột phá sáng tạo. Chúng xử lý công việc lặp lại, có cấu trúc mà tôi đã dành hàng giờ cho nó. Điều đó giải phóng tôi để làm công việc thực sự cần bộ não con người.

### Cách bắt đầu

XIN "Đừng cố xây sáu agent vào ngày đầu tiên"

Tuần 1: Một agent, một việc.

Cài OpenClaw. Viết một SOUL.md bằng cách nói chuyện với agent của bạn. Chọn nhiệm vụ lặp lại nhất bạn làm hằng ngày. Với hầu hết mọi người, đó là nghiên cứu hoặc soạn nội dung. Thiết lập Telegram. Tạo một cron job. Quan sát nó chạy trong một tuần. Sửa những gì hỏng.

Tuần 2: Thêm bộ nhớ và tinh chỉnh.

Đầu ra đầu tiên của agent sẽ tầm thường. Điều đó bình thường. Hãy đưa phản hồi. Quan sát các file bộ nhớ lớn lên. Điều chỉnh SOUL.md dựa trên những gì bạn thấy. Đến cuối tuần thứ hai, agent nên tạo ra đầu ra thực sự hữu ích.

Tuần 3: Thêm agent thứ hai.

Giờ bạn cảm thấy nhu cầu. Agent nghiên cứu của bạn đang tạo ra tình báo, nhưng bạn vẫn viết tweet thủ công từ nó. Đã đến lúc có một agent nội dung. Thiết lập mẫu file dùng chung: agent một ghi, agent hai đọc. Việc điều phối chỉ là hệ thống file.

Tuần 4 trở đi: Xây dựng tuần tự.

Thêm agent khi bạn cảm thấy sức kéo, không phải khi bạn nghĩ mình nên làm. Mỗi agent nên giải quyết một vấn đề thật bạn thực sự có. Không phải bản demo. Không phải bản chứng minh khái niệm. Một khoảng trống thật trong quy trình làm việc của bạn.

Hãy đối xử như việc tuyển dụng. Bạn không thuê sáu nhân viên vào ngày đầu tiên làm nhà sáng lập. Bạn thuê một người, làm cho họ hiệu quả, rồi thuê người tiếp theo khi khối lượng công việc đòi hỏi.

### Sự thay đổi trong tư duy

Điều gì đó thay đổi khi các agent của bạn đã chạy được một tháng. Bạn ngừng nghĩ về AI như một công cụ bạn mở khi cần thứ gì đó. Bạn bắt đầu nghĩ về nó như một đội luôn làm việc.

Tôi thấy mình chào buổi sáng Monica khi mở Telegram. Tôi đã chúc đội ngủ ngon trước khi đóng điện thoại. Nghe thật vô lý. Nhưng sau một tháng tương tác hằng ngày, vòng phản hồi, và quan sát chúng cải thiện, ranh giới giữa agent và con người trở nên mờ đi.

Các mô hình là điều kiện tối thiểu. Mọi người đều có quyền truy cập Claude, GPT, Gemini. Lợi thế đến từ các hệ thống xung quanh mô hình. Các file SOUL.md. Bộ nhớ. Việc lên lịch. Các mẫu điều phối. Nhiều tuần phản hồi sửa chữa được lưu trong file.

Hệ thống đó là của bạn. Không ai khác có các agent của bạn, bộ nhớ của bạn, tính cách đã tinh chỉnh của bạn.

Và nó tích lũy mỗi ngày.

Mỗi đợt quét nghiên cứu làm bộ nhớ của Dwight giàu hơn. Mỗi vòng phản hồi làm bản nháp của Kelly sắc hơn. Mỗi bug Ross sửa dạy anh ta thêm về codebase của bạn.

Đó là con hào thật sự. Không phải mô hình. Hệ thống học hỏi.

Hãy bắt đầu hôm nay. Một agent. Một việc. Một lịch.

---

Tôi sẽ đăng thêm về trải nghiệm của mình với OpenClaw, các Đội AI Agent Tự vận hành và bối cảnh đang thay đổi của các PM và lập trình viên AI.

Hãy nhớ theo dõi tôi @Saboo_Shubham_ để cập nhật và nắm thông tin mới nhất.
