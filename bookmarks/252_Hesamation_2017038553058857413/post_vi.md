# ai cũng nói về Clawdbot, nhưng đây là cách nó hoạt động

- **Tác giả:** ℏεsam (@Hesamation)
- **Thời gian:** 2026-01-30 07:54:00 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Hesamation/status/2017038553058857413
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Tôi đã xem bên trong kiến trúc của Clawdbot (hay còn gọi là Moltbot) và cách nó xử lý việc thực thi agent, sử dụng công cụ, trình duyệt, v.v. Có nhiều bài học để các kỹ sư AI học hỏi.

Học cách Clawd hoạt động bên dưới giúp hiểu rõ hơn về hệ thống và khả năng của nó, và quan trọng nhất là nó GIỎI ở điểm nào và DỞ ở điểm nào.

Điều này bắt đầu từ sự tò mò cá nhân về cách Clawd xử lý bộ nhớ của nó và mức độ đáng tin cậy của nó.

Trong bài viết này, tôi sẽ đi qua bề mặt cách Clawd hoạt động.

## Clawd là gì về mặt KỸ THUẬT

Vậy là mọi người đều biết Clawd là một trợ lý cá nhân bạn có thể chạy cục bộ hoặc thông qua các API model và truy cập dễ dàng như trên điện thoại của bạn. Nhưng nó thực sự là gì?

Về cốt lõi, Clawdbot là một ứng dụng CLI bằng Typescript.

Nó không phải Python, Next.js, hay một ứng dụng web.

Nó là một tiến trình mà
> chạy trên máy của bạn và phơi bày một máy chủ gateway để xử lý mọi kết nối kênh (telegram, whatsapp, slack, v.v.)
> thực hiện các lời gọi tới các API LLM (Anthropic, OpenAI, cục bộ, v.v.)
> thực thi các công cụ cục bộ,
> và làm bất cứ điều gì bạn muốn trên máy tính của bạn.

## Kiến trúc

Để giải thích kiến trúc đơn giản hơn, đây là một ví dụ về điều gì xảy ra khi bạn nhắn tin cho Clawd cho đến khi bạn nhận được đầu ra.

![](image_02.jpg)

Đây là điều xảy ra khi bạn prompt Clawd trên một ứng dụng nhắn tin:

### 1. Channel Adapter

Một Channel Adapter nhận tin nhắn của bạn và xử lý nó (chuẩn hóa, trích xuất tệp đính kèm). Các ứng dụng nhắn tin và luồng đầu vào khác nhau có adapter riêng của chúng.

### 2. Gateway Server

Gateway Server, vốn là bộ điều phối tác vụ/phiên, nhận tin nhắn của bạn và chuyển nó đến đúng phiên. Đây là trái tim của Clawd. Nó xử lý nhiều yêu cầu chồng chéo.

Để tuần tự hóa các thao tác, Clawd sử dụng một hàng đợi lệnh dựa trên lane. Một phiên có lane riêng của nó, và các tác vụ rủi ro thấp có thể song song hóa có thể chạy trong các lane song song (cron job).

Điều này trái ngược với việc dùng mớ spaghetti async/await. Song song hóa quá mức gây hại cho độ tin cậy và tạo ra một bầy ác mộng gỡ lỗi khổng lồ.

> Mặc định là Tuần tự, hãy Song song một cách tường minh

Nếu bạn đã làm việc với agent, bạn đã nhận ra điều này ở một mức độ nào đó. Đây cũng là insight từ bài blog [Don’t Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) của Cognition.

Một thiết lập async đơn giản cho mỗi agent sẽ để lại cho bạn một đống rác đan xen lẫn nhau. Log sẽ không đọc được, và nếu chúng chia sẻ trạng thái, race condition sẽ là một nỗi sợ thường trực bạn phải tính đến khi phát triển.

Lane là một lớp trừu tượng trên hàng đợi, với tuần tự hóa là kiến trúc mặc định thay vì một ý nghĩ đến sau. Là một nhà phát triển, bạn viết code thủ công, và hàng đợi xử lý các race condition cho bạn.

Mô hình tư duy chuyển từ "tôi cần khóa cái gì?" sang "cái gì an toàn để song song hóa?"

### 3. Agent Runner

Đây là nơi AI thực sự xuất hiện. Nó tìm ra model nào sẽ dùng, chọn API key (nếu không cái nào hoạt động, nó đánh dấu profile đang trong thời gian cooldown và thử cái tiếp theo), và chuyển sang một model khác nếu model chính thất bại.

Agent runner lắp ráp system prompt một cách động với các công cụ, skill, bộ nhớ sẵn có, rồi thêm lịch sử phiên (từ một tệp `.jsonl`).

Cái này tiếp theo được chuyển đến bộ bảo vệ cửa sổ ngữ cảnh và đảm bảo xem có đủ không gian ngữ cảnh hay không. Nếu ngữ cảnh gần đầy, nó hoặc nén phiên (tóm tắt ngữ cảnh) hoặc thất bại một cách nhẹ nhàng.

### 4. LỜI GỌI API LLM

Bản thân lời gọi LLM truyền phát các phản hồi và giữ một lớp trừu tượng trên các nhà cung cấp khác nhau. Nó cũng có thể yêu cầu suy nghĩ mở rộng nếu model hỗ trợ.

### 5. Vòng lặp Agentic

Nếu LLM trả về một phản hồi gọi công cụ, Clawd thực thi nó cục bộ và thêm kết quả vào cuộc trò chuyện. Điều này được lặp lại cho đến khi LLM phản hồi bằng văn bản cuối cùng hoặc đạt số lượt tối đa (mặc định ~20).

Đây cũng là nơi điều kỳ diệu xảy ra:

> Computer Use

Mà tôi sẽ nói đến.

### 6. Đường phản hồi

Khá tiêu chuẩn. Các phản hồi quay lại với bạn thông qua kênh. Phiên cũng được lưu trữ thông qua một jsonl cơ bản với mỗi dòng là một đối tượng json của tin nhắn người dùng, các lời gọi công cụ, kết quả, phản hồi, v.v. Đây là cách Clawd ghi nhớ (bộ nhớ dựa trên phiên).

---

Điều này bao quát kiến trúc cơ bản.

Giờ hãy nhảy vào một số thành phần quan trọng hơn.

## Cách Clawd ghi nhớ

Không có một hệ thống bộ nhớ đúng đắn, một trợ lý AI chỉ tốt như một con cá vàng. Clawd xử lý điều này thông qua hai hệ thống:

1. Bản ghi phiên trong JSONL như đã đề cập.

1. Các tệp bộ nhớ dạng markdown trong `MEMORY[.]md` hoặc thư mục `memory/`.

Để tìm kiếm, nó sử dụng kết hợp tìm kiếm vector và khớp từ khóa. Điều này nắm bắt điều tốt nhất của cả hai thế giới.

Vậy tìm kiếm "authentication bug" tìm thấy cả các tài liệu đề cập đến "auth issues" (ngữ nghĩa) và cụm từ chính xác (khớp từ khóa).

Đối với tìm kiếm vector, SQLite được sử dụng và đối với tìm kiếm từ khóa là FTS5, vốn cũng là một tiện ích mở rộng của SQLite. Nhà cung cấp embedding có thể cấu hình được.

Nó cũng hưởng lợi từ Smart Synching, vốn kích hoạt khi trình theo dõi tệp kích hoạt trên các thay đổi tệp.

Markdown này được chính agent tạo ra bằng một công cụ tệp 'write' tiêu chuẩn. Không có API ghi bộ nhớ đặc biệt nào. Agent chỉ đơn giản ghi vào `memory/*.md`.

Khi một cuộc trò chuyện mới bắt đầu, một hook lấy cuộc trò chuyện trước đó, và ghi một bản tóm tắt bằng markdown.

Hệ thống bộ nhớ của Clawd đơn giản đến ngạc nhiên và rất giống với những gì chúng tôi đã triển khai trong @CamelAIOrg dưới dạng bộ nhớ workflow. Không hợp nhất bộ nhớ, không nén bộ nhớ hàng tháng/hàng tuần.

Sự đơn giản này có thể là một lợi thế hoặc một cạm bẫy tùy thuộc vào góc nhìn của bạn, nhưng tôi luôn ủng hộ sự đơn giản có thể giải thích được hơn là mớ spaghetti phức tạp.

Bộ nhớ tồn tại mãi mãi và các ký ức cũ về cơ bản có trọng số bằng nhau, vì vậy chúng ta có thể nói không có đường cong lãng quên.

## Móng vuốt của Clawd: Cách nó sử dụng máy tính của bạn

Đây là một trong những MOAT của Clawd: bạn đưa cho nó một máy tính và để nó sử dụng. Vậy nó sử dụng máy tính như thế nào? Về cơ bản giống như những gì bạn nghĩ.

Clawd cấp cho agent quyền truy cập máy tính đáng kể với rủi ro của chính bạn. Nó sử dụng một công cụ exec để chạy các lệnh shell trên:

- sandbox: mặc định, nơi các lệnh chạy trong một container Docker

- trực tiếp trên máy chủ

- trên các thiết bị từ xa

Bên cạnh đó, Clawd cũng có các công cụ Filesystem (read, write, edit),

Công cụ Browser, vốn dựa trên Playwrite với các snapshot ngữ nghĩa,

và quản lý Process (công cụ process) cho các lệnh dài hạn chạy nền, giết các tiến trình, v.v.

### Sự an toàn (hay thiếu nó?)

Tương tự Claude Code, có một danh sách cho phép đối với các lệnh người dùng muốn phê duyệt (cho phép một lần, luôn luôn, từ chối các prompt gửi tới người dùng).

```json
// ~/.clawdbot/exec-approvals.json
{
  "agents": {
    "main": {
      "allowlist": [
        { "pattern": "/usr/bin/npm", "lastUsedAt": 1706644800 },
        { "pattern": "/opt/homebrew/bin/git", "lastUsedAt": 1706644900 }
      ]
    }
  }
}
```

*Bản dịch tiếng Việt: Tệp cấu hình phê duyệt thực thi tại `~/.clawdbot/exec-approvals.json`, trong đó agent "main" có một danh sách cho phép (allowlist) gồm mẫu lệnh `/usr/bin/npm` và `/opt/homebrew/bin/git`, mỗi mẫu kèm thời gian sử dụng gần nhất (`lastUsedAt`).*

Các lệnh an toàn (như jq, grep, cut, sort, uniq, head, tail, tr, wc) đã được phê duyệt trước.

Các cấu trúc shell nguy hiểm bị chặn theo mặc định.

```bash
# these get rejected before execution:
npm install $(cat /etc/passwd)     # command substitution
cat file > /etc/hosts              # redirection
rm -rf / || echo "failed"          # chained with ||
(sudo rm -rf /)                    # subshell
```

*Bản dịch tiếng Việt: Những lệnh này bị từ chối trước khi thực thi: `npm install $(cat /etc/passwd)` là thay thế lệnh; `cat file > /etc/hosts` là chuyển hướng; `rm -rf / || echo "failed"` là nối chuỗi bằng `||`; `(sudo rm -rf /)` là subshell.*

Sự an toàn rất giống với những gì Claude Code đã cài đặt.

Ý tưởng là có càng nhiều quyền tự chủ càng tốt theo mức người dùng cho phép.

## Browser: Snapshot ngữ nghĩa

Công cụ trình duyệt không chủ yếu sử dụng ảnh chụp màn hình, mà sử dụng snapshot ngữ nghĩa thay vào đó, vốn là một biểu diễn dựa trên văn bản của cây khả năng truy cập (ARIA) của trang.

Vậy một agent sẽ thấy:

```bash
- button "Sign In" [ref=1]
- textbox "Email" [ref=2]
- textbox "Password" [ref=3]
- link "Forgot password?" [ref=4]
- heading "Welcome back"
- list
  - listitem "Dashboard"
  - listitem "Settings"
```

*Bản dịch tiếng Việt: nút "Đăng nhập" [ref=1]; hộp văn bản "Email" [ref=2]; hộp văn bản "Mật khẩu" [ref=3]; liên kết "Quên mật khẩu?" [ref=4]; tiêu đề "Chào mừng trở lại"; danh sách gồm mục "Dashboard" và mục "Settings".*

Điều này mang lại bốn lợi thế đáng kể. Như bạn có thể đã đoán, hành động duyệt các trang web không nhất thiết là một tác vụ thị giác.

Trong khi một ảnh chụp màn hình sẽ có kích thước 5 MB, một snapshot ngữ nghĩa sẽ có ít hơn 50 KB, và một phần nhỏ chi phí token của một hình ảnh.
