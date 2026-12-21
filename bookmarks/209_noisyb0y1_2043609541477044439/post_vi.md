# Kỹ sư Google tự động hóa 80% công việc của mình bằng Claude Code. Đây là hệ thống chính xác anh ấy đã xây dựng.

- **Tác giả:** Noisy (@noisyb0y1)
- **Thời gian:** 2026-04-13 15:37:37 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/noisyb0y1/status/2043609541477044439
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Một kỹ sư Google với 11 năm kinh nghiệm đã tự động hóa 80% công việc của mình bằng Claude Code và một ứng dụng dotnet đơn giản.

Giờ anh ấy làm việc 2-3 giờ mỗi ngày thay vì 8 giờ và thư giãn phần thời gian còn lại trong khi hệ thống tự vận hành, tạo ra $28.000 thu nhập thụ động.

Đây là điều anh ấy biết mà bạn không biết.

### Phần 1 - CLAUDE.md theo các quy tắc của Karpathy

Andrej Karpathy - một trong những nhà nghiên cứu AI có ảnh hưởng nhất thế giới - đã ghi lại những sai lầm phổ biến nhất LLM mắc phải khi viết mã: thiết kế quá mức cần thiết, bỏ qua các mẫu hiện có, thêm các dependency không ai yêu cầu.

![](image_02.jpg)

Ai đó đã lấy những quan sát này và biến chúng thành một file CLAUDE.md duy nhất.

Kết quả - 15.000 sao trên GitHub trong một tuần, có thể nói 15k người đã thay đổi cuộc đời mình

Ý tưởng rất đơn giản: nếu các sai lầm có thể dự đoán được — chúng có thể được ngăn chặn bằng các chỉ dẫn đúng. Một file markdown trong repo cung cấp cho Claude Code một bộ quy tắc hành vi có cấu trúc cho toàn bộ dự án.

Bốn nguyên tắc bên trong:

```plaintext
Think Before Coding    → stops wrong assumptions and missed tradeoffs
Simplicity First       → stops over-engineering and bloated abstractions
Surgical Changes       → stops touching code nobody asked to touch
Goal-Driven Execution  → tests first, verified success criteria
```

Bản dịch: Nghĩ trước khi viết mã → ngăn các giả định sai và các đánh đổi bị bỏ sót; Đơn giản trước tiên → ngăn thiết kế quá mức và các trừu tượng phình to; Thay đổi chính xác như phẫu thuật → ngăn việc động vào mã không ai yêu cầu động vào; Thực thi hướng mục tiêu → kiểm thử trước, tiêu chí thành công được xác minh.

Không framework. Không công cụ phức tạp. Một file thay đổi hành vi của Claude ở cấp dự án.

Khác biệt thực tế:

```plaintext
Without CLAUDE.md:           Claude breaks conventions in ~40% of cases
With Karpathy CLAUDE.md:     violations drop to ~3%
Setup time:                  5 minutes
```

Bản dịch: Không có CLAUDE.md: Claude phá vỡ quy ước trong ~40% trường hợp; Với CLAUDE.md của Karpathy: vi phạm giảm xuống ~3%; Thời gian thiết lập: 5 phút.

Lệnh tự động tạo CLAUDE.md của riêng bạn:

```python
claude -p "Read the entire project and create a CLAUDE.md based on:
Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven Execution.
Adapt to the real architecture you see." --allowedTools Bash,Write,Read
```

Bản dịch prompt: "Đọc toàn bộ dự án và tạo một CLAUDE.md dựa trên: Nghĩ trước khi viết mã, Đơn giản trước tiên, Thay đổi chính xác như phẫu thuật, Thực thi hướng mục tiêu. Thích ứng với kiến trúc thực tế bạn nhìn thấy."

Thay thế: Claude thiết kế quá mức các nhiệm vụ đơn giản, thêm các dependency không ai yêu cầu và động vào những file nó không nên động.

### Phần 2 - Everything Claude Code: một đội kỹ thuật đầy đủ trong một repo

> github.com/affaan-m/everything-claude-code ( 153,000+ stars )

Đây không chỉ là một bộ sưu tập prompt. Đây là một hệ điều hành AI hoàn chỉnh để xây dựng sản phẩm.

![](image_03.jpg)

```plaintext
30+ specialized agents:
planner.md           → feature planning
architect.md         → system decisions
tdd-guide.md         → test-driven development
code-reviewer.md     → quality and security review
security-reviewer.md → vulnerability analysis
loop-operator.md     → autonomous loop execution
```

Bản dịch: Hơn 30 agent chuyên biệt: planner.md → lập kế hoạch tính năng; architect.md → quyết định hệ thống; tdd-guide.md → phát triển hướng kiểm thử; code-reviewer.md → rà soát chất lượng và bảo mật; security-reviewer.md → phân tích lỗ hổng; loop-operator.md → thực thi vòng lặp tự động.

```plaintext
180+ skills:
TDD, security, research, content — all already written
```

Bản dịch: Hơn 180 kỹ năng: TDD, bảo mật, nghiên cứu, nội dung — tất cả đã được viết sẵn.

```plaintext
AgentShield built in:
1,282 security tests right in the config
productivity AND protection at the same time
```

Bản dịch: AgentShield tích hợp sẵn: 1.282 bài kiểm thử bảo mật ngay trong cấu hình; năng suất VÀ bảo vệ cùng một lúc.

Hoạt động trên Claude, Codex, Cursor, OpenCode, Gemini - một hệ thống ở mọi nơi.

Cách cài đặt:

```python
/plugin marketplace add affaan-m/everything-claude-code

```

Hoặc thủ công - sao chép các thành phần bạn cần vào .claude/ của dự án. Đừng tải mọi thứ cùng một lúc - 27 agent và 64 kỹ năng trong ngữ cảnh đồng thời sẽ đốt hết giới hạn của bạn nhanh hơn bạn gõ prompt đầu tiên. Chỉ lấy những gì bạn thực sự cần.

Khác biệt thực tế:

```plaintext
Before:  you chat with AI
After:   you manage a team of AI engineers on autopilot
```

Bản dịch: Trước: bạn trò chuyện với AI; Sau: bạn quản lý một đội kỹ sư AI ở chế độ tự động.

Thay thế: nhiều tuần thiết lập hệ thống agent của riêng bạn, các công cụ riêng cho lập kế hoạch/rà soát/bảo mật, $200-500/tháng cho các dịch vụ AI chuyên biệt.

### Phần 3 - Vụ bê bối ẩn: Claude Code v2.1.100 đang âm thầm đánh cắp token của bạn

Ai đó đã thiết lập một proxy HTTP để chặn các yêu cầu API đầy đủ trên 4 phiên bản Claude Code khác nhau.

Đây là điều họ phát hiện:

```plaintext
v2.1.98:   169,514 bytes request → 49,726 tokens charged
v2.1.100:  168,536 bytes request → 69,922 tokens charged
difference: -978 bytes but +20,196 tokens
```

Bản dịch: v2.1.98: yêu cầu 169.514 byte → tính phí 49.726 token; v2.1.100: yêu cầu 168.536 byte → tính phí 69.922 token; chênh lệch: -978 byte nhưng +20.196 token.

v2.1.100 gửi ÍT byte hơn nhưng tính phí nhiều hơn 20.000 token. Sự thổi phồng hoàn toàn ở phía máy chủ - bạn không thể thấy nó và không thể xác minh nó qua /context.

![](image_04.jpg)

Vì sao điều này quan trọng ngoài việc thanh toán:

```plaintext
Those 20,000 tokens go into Claude's actual context window.
Which means:

→ your CLAUDE.md instructions get diluted by 20K tokens of hidden content
→ quality degrades faster in long sessions
→ when Claude ignores your rules — you can't figure out why
→ Claude Max limits burn 40% faster than they should
```

Bản dịch: 20.000 token đó đi vào cửa sổ ngữ cảnh thực tế của Claude. Điều đó có nghĩa là: → các chỉ dẫn CLAUDE.md của bạn bị pha loãng bởi 20K token nội dung ẩn; → chất lượng suy giảm nhanh hơn trong các phiên dài; → khi Claude bỏ qua quy tắc của bạn — bạn không thể tìm ra lý do; → giới hạn Claude Max bị đốt nhanh hơn 40% so với mức nên có.

Cách sửa mất 30 giây:

```python
npx claude-code@2.1.98

```

Giải pháp tạm thời cho đến khi Anthropic chính thức sửa vấn đề. Nhưng sự khác biệt trong các phiên làm việc thấy rõ ngay lập tức.

Thay thế: việc đoán vì sao Claude đột nhiên ngừng tuân theo chỉ dẫn của bạn.

Nghiên cứu điển hình: tự động hóa hoàn toàn trông như thế nào

Một kỹ sư với 11 năm kinh nghiệm đã xây dựng một hệ thống ba phần:

```plaintext
STEP 1 — Classification:
dotnet app calls GitLab API every 15 minutes
→ Claude reads the issue and decides if it's ready for development
→ if not — posts a draft response on GitLab for review

STEP 2 — Execution:
if issue is ready → subagent starts working
→ pushes to a new branch
→ creates PR for review

STEP 3 — PR workflow:
→ checks if there's a PR for the issue
→ checks for new comments
→ implements comments from PR
```

Bản dịch: BƯỚC 1 — Phân loại: ứng dụng dotnet gọi API GitLab mỗi 15 phút → Claude đọc issue và quyết định xem nó đã sẵn sàng để phát triển chưa → nếu chưa — đăng một phản hồi nháp trên GitLab để rà soát. BƯỚC 2 — Thực thi: nếu issue đã sẵn sàng → subagent bắt đầu làm việc → đẩy lên một nhánh mới → tạo PR để rà soát. BƯỚC 3 — Quy trình PR: → kiểm tra xem đã có PR cho issue chưa → kiểm tra các bình luận mới → triển khai các bình luận từ PR.

Kết quả sau một tuần:

```plaintext
Before:  8 hours of coding per day
After:   2-3 hours of review and testing

Code quality:    the same — he reviews everything
Status in Teams: online — mouse moves every minute automatically
Rest of the day: free
```

Bản dịch: Trước: 8 giờ viết mã mỗi ngày; Sau: 2-3 giờ rà soát và kiểm thử. Chất lượng mã: như cũ — anh ấy rà soát mọi thứ. Trạng thái trong Teams: trực tuyến — chuột tự động di chuyển mỗi phút. Phần còn lại của ngày: rảnh rỗi.

Đây không phải phép thuật. Đó là CLAUDE.md + các agent đúng + một chu trình 15 phút.

Danh sách kiểm tra đầy đủ

```plaintext
STEP 1 — Karpathy CLAUDE.md (5 minutes):
claude -p "Create a CLAUDE.md based on Karpathy's principles for this project"
--allowedTools Bash,Write,Read

STEP 2 — Everything Claude Code (10 minutes):
/plugin marketplace add affaan-m/everything-claude-code
Install only the agents you need — not all at once

STEP 3 — Token fix (30 seconds):
npx claude-code@2.1.98
```

Bản dịch: BƯỚC 1 — CLAUDE.md của Karpathy (5 phút): claude -p "Tạo một CLAUDE.md dựa trên các nguyên tắc của Karpathy cho dự án này" --allowedTools Bash,Write,Read. BƯỚC 2 — Everything Claude Code (10 phút): /plugin marketplace add affaan-m/everything-claude-code; chỉ cài đặt các agent bạn cần — không phải tất cả cùng một lúc. BƯỚC 3 — Sửa token (30 giây): npx claude-code@2.1.98.

Điều bạn nhận được sau khi đọc bài này

```plaintext
Before:  Claude breaks conventions in 40% of cases
After:   violations drop to 3% with Karpathy CLAUDE.md

Before:  you spend weeks setting up agents
After:   27 agents ready to work out of the box

Before:  Claude Max burns out in 2-3 hours
After:   downgrade to v2.1.98 gives 40% of limits back

Before:  8 hours of coding per day
After:   2-3 hours of review while the system runs itself

Setup time:         15-20 minutes
Saved per day:      5-6 hours
Saved per month:    100-120 hours
```

Bản dịch: Trước: Claude phá vỡ quy ước trong 40% trường hợp; Sau: vi phạm giảm xuống 3% với CLAUDE.md của Karpathy. Trước: bạn mất nhiều tuần thiết lập agent; Sau: 27 agent sẵn sàng làm việc ngay khi mở hộp. Trước: Claude Max cạn kiệt trong 2-3 giờ; Sau: hạ cấp xuống v2.1.98 trả lại 40% giới hạn. Trước: 8 giờ viết mã mỗi ngày; Sau: 2-3 giờ rà soát trong khi hệ thống tự vận hành. Thời gian thiết lập: 15-20 phút; Tiết kiệm mỗi ngày: 5-6 giờ; Tiết kiệm mỗi tháng: 100-120 giờ.

> Nếu thời gian của bạn đáng giá $30/giờ - đó là $3.000-3.600/tháng bạn đang không nhìn thấy ngay lúc này.
> Nếu $100/giờ - đó là $10.000-12.000/tháng trôi đi vô ích trong khi bạn tự tay viết mã mà Claude có thể tự viết.

Hầu hết các lập trình viên sẽ không bao giờ đạt đến cấp độ này - không phải vì họ không thể, mà vì họ nghĩ nó phức tạp. Thực tế giữa bạn và tự động hóa hoàn toàn là ba lệnh và một file.

Kỹ sư tôi mô tả ở đầu bài không phải thiên tài hay một senior từ Google. Anh ấy chỉ dành một buổi tối cho việc thiết lập đúng và giờ hệ thống của anh ấy làm việc trong khi anh ấy sống cuộc đời của mình.

Bạn có thể làm điều tương tự tối nay. Trong khi người khác tranh luận liệu AI có thay thế lập trình viên hay không - những người đã thiết lập hệ thống chỉ việc nhận lương và thư giãn.

Lựa chọn thật rõ ràng.

Bạn xây dựng cuộc đời của chính mình - vì vậy hãy chọn con đường đúng.
/ Nếu bài này hữu ích - hãy theo dõi /
