# Cách xây một bộ điều phối multi-agent từ đầu

- **Tác giả:** Erwin (@ErwinWu000)
- **Thời gian:** 2026-11-30 22:04:06 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/ErwinWu000/status/2127418399672463751
- **ID:** 2127418399672463751
- **Tương tác (lúc tải):** likes: 2,464, reposts: 343, replies: 84, quotes: 55, bookmarks: 6,136, impressions: 471,300
- **Loại:** X Article
- **Tiêu đề gốc:** How to Build a Multi-Agent Orchestrator from Scratch
- **Tiêu đề dịch:** Cách xây một bộ điều phối multi-agent từ đầu
- **Bookmark #:** 03/99
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh. Giữ nguyên tên riêng (T3 Code, Orca, Paseo, MCP, CLI, Skill, Transactional Outbox, AppThread, ProviderThread, v.v.). Bảng so sánh MCP vs CLI do API trả riêng (trường `code` trống, dùng `content`), đã chép nguyên và kèm bản dịch tiếng Việt. Bản gốc có vài chỗ viết không chuẩn (necessarity, a API field); dịch theo nghĩa trong ngữ cảnh, không sửa thành bài mới.


## Text đi kèm bài post

Maybe you find T3, Orca, and Paseo useful, but have you ever think about how they actually work? 

Most people don't even understand the difference between a harness and orchestration tools, but I plan to teach you build your own productivity from scratch. https://t.co/exkPDk1QMO

## Nội dung bài (bản dịch đầy đủ)

Dạo này tôi đang mổ xẻ kiến trúc các công cụ điều phối multi-agent như T3 Code và Orca.
Với người dùng, chạy các model từ nhiều nhà cung cấp cạnh nhau thì rất đã. Nhưng một khi đặt Claude Code và Codex lên cùng một bàn, những phần khó gần như chẳng liên quan gì tới prompting. Đó là những bài toán kỹ thuật hệ thống cụ thể.
Vì vậy tôi làm ngược từ một câu hỏi giản:
Nếu tự xây một công cụ điều phối multi-agent từ đầu, tôi cần những module nào từ dưới lên trên, và đánh đổi kỹ thuật thật sự ở mỗi tầng là gì?
Bỏ qua mã boilerplate. Đây là kiến trúc từ nguyên lý đầu, dựng quanh mục tiêu và các đánh đổi.

Công cụ điều phối (orchestration) và harness của agent
Trước khi nói về kiến trúc, cần tách hai khái niệm vốn luôn bị đánh đồng: Agent Harness và công cụ orchestration.
Các công cụ chính thức như Claude Code và Codex là harness gốc của agent. Chúng cung cấp môi trường thực thi—chuỗi tool, định dạng prompt, và vòng lặp agentic—quanh một model. Để lấy được nhiều nhất từ một model, harness gốc của nó thường là lựa chọn tốt nhất, vì model được post-train cụ thể trên đúng vòng lặp và định dạng tool đó.
Những công cụ như T3 Code và Orca nằm một tầng phía trên. Chúng là công cụ orchestration. Chúng không tìm cách thay Claude Code hay Codex ở bên dưới. Chúng bọc những harness cô lập, không hay biết về nhau, rồi biến chúng thành một đội.
Nhưng khoan, các harness như Codex và DeepSeek Harness cũng cắm được nhiều nhà cung cấp model để các model khác nhau dùng chung một workspace. Việc đó vẫn xảy ra bên trong một harness duy nhất—mọi model chia cùng một bộ tool. Chạy nhiều model trong một harness tương đối thẳng. Công cụ orchestration tồn tại để giải quyết cộng tác xuyên harness.

Khoảnh khắc bạn đặt các harness từ những nhà cung cấp khác nhau lên cùng một bàn, bốn bài toán kỹ thuật gắn chặt với nhau xuất hiện theo thứ tự:
Bơm năng lực (capability injection): Làm sao model bên dưới biết nó đang chạy trong một orchestrator và có thể triệu tập các agent khác?
Giao tiếp giữa các agent: Hai agent không có đường ống trực tiếp, làm sao tin nhắn và task được chuyển?
Trạng thái và chịu lỗi: Khi sự cố không đoán trước xảy ra, làm sao giữ nguyên trạng thái toàn cục?
Bàn giao ngữ cảnh (context handoff): Mỗi harness sở hữu session cô lập của riêng nó, làm sao đổi model mà không mất lịch sử hội thoại và prompt cache?

Bước một: Để model biết nó đang sống trong một orchestrator
Việc đầu tiên của một orchestrator không phải lập lịch. Mà là dạy model bên dưới hai điều:
Bạn đang chạy trong môi trường host của tôi,
Bạn có khả năng triệu tập các agent khác.
Hiện có hai cách chính để làm điều này: MCP và CLI + Skill.
MCP (ví dụ T3 Code): Orchestrator dựng một MCP server, đăng ký các hành động như delegate_task thành tool chuẩn, và tiêm schema JSON của chúng thẳng vào tham số tools gốc của API model.
CLI + Skill (ví dụ Orca): System prompt chỉ model tới một cẩm nang Skill. Khi cần cộng tác, model đọc cẩm nang và chạy lệnh CLI của orchestrator trong terminal.

Mỗi cách đi kèm đánh đổi rõ:
Độ tin cậy và tuân thủ: MCP thắng. Kiểu tham số và các trường bắt buộc đi trên giao thức gọi tool gốc của model, được chống lưng bởi constrained decoding. Lỗi hiếm. Với CLI, model tự ghép chuỗi shell—nhớ sai cờ, lỗi ngoặc kép, và bỏ qua cẩm nang Skill để đoán lệnh từ trí nhớ, tất cả đều xảy ra.
Ghép workflow phức tạp: CLI thắng. Trong một lần gọi Bash, model có thể xâu lệnh điều phối thẳng vào một pipeline Unix. Nó có thể chạy git diff, parse bằng jq, rồi vòng for trên đầu ra để tỏa ra ba sub-task cùng lúc. MCP không làm được vậy. Mỗi lời gọi tool là một vòng khứ hồi cô lập.
Chi phí tích hợp: CLI gần như không ma sát. Chỉ cần agent chạy được terminal (điều thiết yếu với coding agent), nó tham gia orchestrator ngay. Ngược lại, hỗ trợ MCP ở một số agent vẫn cần plugin thêm hoặc nối tay.
Phụ phí ngữ cảnh: CLI + Skill gọn hơn nhiều. MCP nạp toàn bộ schema JSON của mọi tool đã đăng ký vào context từ đầu, đóng thuế token cả những lượt không có điều phối nào xảy ra. CLI + Skill nạp theo nhu cầu.

*(Bảng so sánh các chiều trên được API trả riêng, không nằm trong plain_text; xem mục “Khối code / prompt” cuối bài.)*

Bài toán cốt lõi: Các agent nói với nhau bằng cách nào?
Một khi model gọi được orchestrator, bài toán kiến trúc thật sự mới bắt đầu:
Khi Agent A muốn Agent B làm một task hoặc trả lời một câu hỏi, tin nhắn đó thực sự được chuyển thế nào?
Agent không bao giờ nói trực tiếp với nhau. Orchestrator luôn là người ở giữa. Cách bạn thiết kế tầng giữa đó tách thành hai mô hình giao tiếp rất khác: cây thực thi RPC, và hàng đợi mailbox bền vững.

1. Phong cách T3 Code: cây thực thi RPC
Mô hình RPC cảm giác đúng như gọi hàm bất đồng bộ.
Một agent điều phối gọi tool ủy thác, đẻ ra một sub-worker, nhận về một thread handle, rồi làm việc khác trong lúc chờ bất đồng bộ worker xong và trả kết quả.
Mặt được là sự giản. Orchestrator gần như không cần quản lý trạng thái runtime trung gian.
Vết nứt lộ ra ngay khi cộng tác không còn tầm thường. Giả sử một worker backend đang viết code được nửa chừng và không biết một trường API trong spec. Trong mô hình RPC thuần, sub-agent đó chỉ tồn tại trong handle lời gọi hiện tại. Nó không thể tạm dừng tại chỗ để chờ làm rõ. Lựa chọn duy nhất là kết thúc sớm lần ủy thác và trả câu hỏi như một kết quả dở về cho coordinator. Coordinator rồi tìm ra câu trả lời và phát một lần ủy thác RPC hoàn toàn mới với ngữ cảnh bổ sung.

Điều đó tạo ra hai nút thắt ngay:
Coordinator biến thành trạm chuyển tin, đẻ ra các lần ủy thác lại manh mún, làm phình context của luồng chính.
Các worker không nói được với nhau. Nếu Worker A cần một tên trường từ Worker B, câu hỏi phải đi qua coordinator. Trần của cả đội bị một nút thắt duy nhất khống chế.

2. Phong cách Orca: hàng đợi mailbox bền vững
Mô hình Mailbox đứng ở một chỗ khác: mỗi agent đang hoạt động là một thực thể bền vững, có địa chỉ hộp thư riêng.
Lấy đúng worker bị kẹt ở trên làm ví dụ. Thay vì phá đi làm lại, nó gửi một tin nhắn nhắm tới đồng đội đúng và treo tại chỗ. Công cụ điều phối chặn tin và kiểm tra trạng thái người nhận. Nếu người nhận đang bận chạy tool, tin chờ trong hàng đợi tới khi lượt đó kết thúc. Khi thư trả lời tới, công cụ điều phối đánh thức worker đang treo đúng chỗ nó dừng.
Cách này thoát khỏi kiểu thực thi phù du, gọi-rồi-vứt. Bạn có nhắn tin bất đồng bộ hai chiều thật sự, và giao tiếp ngang hàng trực tiếp giữa các worker mà không làm phiền coordinator. Đánh đổi là khối lượng kỹ thuật: công cụ điều phối lúc này sở hữu định tuyến, xếp hàng, treo, và vòng đời đánh thức.

Thú vị là, ngay cả các orchestrator bên thứ ba lẫn harness gốc của các model frontier cũng đang hội tụ về pattern Mailbox trong cộng tác nhiều lượt. Khác biệt chính là mailbox sống ở đâu:
File JSON local: Agent Teams của Claude Code cho mỗi đồng đội một file inbox JSON local.
Hàng đợi trong bộ nhớ: Codex Multi-Agent V2 giữ hàng đợi trong bộ nhớ tiến trình.
Cơ sở dữ liệu bên ngoài: Orca lưu mailbox trong SQLite để hỗ trợ độ bền và trigger phụ thuộc.

Lưu trạng thái bền vững và chịu lỗi
Dưới giao diện và nhắn tin là quản lý trạng thái và phục hồi sự cố.
Gột hết từ thông dụng thì nền tảng rất giản: tất cả các công cụ này lưu trạng thái runtime trong một cơ sở dữ liệu bên ngoài hoặc các file JSON phối hợp với khóa. Thứ tạo ra cơ chế khác nhau là kiểu thất bại chính mà mỗi sản phẩm quan tâm nhất.
T3 Code được xây như một control plane đồng bộ nhiều client, nên tính nhất quán trạng thái giữa các client đứng trước. Orchestrator vừa phải cập nhật trạng thái trong database, vừa phải đẻ tiến trình agent local hoặc remote. Nếu app sập ngay sau khi đánh dấu task đang chạy trong DB, trước khi tiến trình thật sự khởi động, lúc restart bạn có một task zombie.
T3 Code giải bằng pattern Transactional Outbox: cập nhật trạng thái và các lệnh điều phối đang chờ được commit trong cùng một giao dịch database, rồi một vòng lặp nền quét và thực thi chúng, giữ mọi client đang kết nối đồng bộ chặt kể cả sau khi mất kết nối hay sập.

Orca tập trung vào lập lịch worktree song song trên nhiều terminal, nơi kiểu thất bại đáng sợ nhất là worker cũ kỹ, “stale”. Giả sử một task giao cho Worker A, Worker A treo, coordinator hết giờ chờ và gán lại task cho Worker B. Vài phút sau, Worker A sống lại từ cõi chết và ghi đè lên đầu ra mới của Worker B.
Để bịt lỗ đó, Orca tách Task logic khỏi mỗi lần Dispatch cụ thể. Mỗi lần gán lại đúc một Dispatch ID mới. Khi một worker cũ báo về với ID đã hết hạn, orchestrator bỏ mặc tin đó.

Hai pattern này không loại trừ nhau. Một công cụ orchestration hoàn toàn có thể kết hợp cả hai. Kiến trúc lưu trạng thái chỉ phản chiếu những kiểu thất bại mà sản phẩm của bạn không được phép chịu.

Bàn giao ngữ cảnh khi đổi model
Một thiết kế cuối cùng đáng học là Context Handoff của T3 Code.
Nếu bạn dùng công cụ orchestration hằng ngày, bạn biết workflow này
Trong một luồng, lượt 1–3 bạn dùng Codex để dựng phần triển khai 👉 lượt 4–5 bạn chuyển sang Claude Code để thiết kế một lần refactor 👉 lượt 6 bạn chuyển lại Codex để áp các thay đổi.
Cách ngây thơ ở lượt 6 là mở một session Codex mới và phát lại lượt 1–5 từ đầu. Điều đó đau ở hai chỗ:
Prompt cache của Codex từ lượt 1–3 bị vô hiệu hoàn toàn, nên bạn trả lại toàn bộ chi phí token.
Tệ hơn, mọi nội dung file mà Codex đã xem qua tool call trong lượt 1–3 đều mất. Nó phải đọc lại codebase từ đầu.

T3 Code giải bằng cách tách hội thoại thành hai lớp:
AppThread (sổ cái phía người dùng) ghi lại toàn bộ hội thoại từ lượt 1 tới lượt 6.
ProviderThread (bảng ánh xạ engine) theo dõi session ID gốc của từng harness bên dưới (Codex, Claude Code, v.v.) cùng một con trỏ đánh dấu lượt cuối đã đồng bộ vào session đó.
Khi bạn chuyển lại Codex ở lượt 6, công cụ điều phối kiểm tra bảng, thấy session gốc của Codex đã đồng bộ tới lượt 3, và nhận ra nó chỉ thiếu lượt 4 và 5. Vậy nó tái sử dụng đúng session Codex gốc và chỉ append hai lượt còn thiếu như một delta. Nếu bạn chuyển lại Claude Code ở lượt 7, đúng chuyện đó lại xảy ra.

Ghép tất cả lại
Chồng bốn tầng này là bạn có bộ xương đầy đủ của một công cụ điều phối multi-agent:
Bơm năng lực: MCP cho tuân thủ tool chặt, đối lại CLI + Skill cho sự linh hoạt của pipeline và phụ phí ngữ cảnh thấp.
Giao tiếp: cây thực thi RPC cho sự giản, đối lại hàng đợi Mailbox bền vững cho cộng tác ngang hàng bất đồng bộ thật sự.
Trạng thái và chịu lỗi: Transactional Outbox để sống sót khi sập; tách Task/Dispatch để rào các worker cũ.
Bàn giao ngữ cảnh: theo dõi luồng hai lớp với đồng bộ delta, để giữ cache và trí nhớ tool của từng harness.
Đào xuống dưới lớp bề mặt AI, điều phối multi-agent thu về những đánh đổi cổ điển của hệ phân tán: giao thức, hàng đợi, máy trạng thái, và tính nhất quán của cache.
Trong bài tiếp theo, chúng ta sẽ xem các khía cạnh khác của công cụ orchestration:
Làm sao điều khiển harness ở tầng thấp hơn?
Làm sao tránh xung đột khi nhiều agent đang làm việc?
Làm sao quản lý quyền làm việc của các agent khác nhau?
Tôi tin rằng sau khi đọc bài tiếp theo, bạn sẽ tự xây được một phần mềm lập lịch giản.

## Khối code / prompt (API trả về trong `article.entities.code`, không nằm trong `plain_text`)

Bảng so sánh MCP và CLI + Skill được API trả trong `content` (trường `code` trống), không nằm trong `plain_text`. Giữ nguyên bảng gốc, kèm bản dịch tiếng Việt ngay dưới.

### Khối 1

*(Trường `code` trống; dưới đây là `content` mà API trả về.)*

```
| Dimension | MCP (e.g., T3 Code) | CLI + Skill (e.g., Orca) |
| :--- | :--- | :--- |
| **Call Reliability** | High  | Medium  |
| **Workflow Composition** | Weak  | Strong  |
| **Integration Cost** | Medium  | Very low  |
| **Context Overhead** | Higher  | Low  |
```

Bản dịch tiếng Việt:

| Chiều | MCP (ví dụ T3 Code) | CLI + Skill (ví dụ Orca) |
| :--- | :--- | :--- |
| **Độ tin cậy khi gọi** | Cao | Trung bình |
| **Khả năng ghép workflow** | Yếu | Mạnh |
| **Chi phí tích hợp** | Trung bình | Rất thấp |
| **Phụ phí ngữ cảnh** | Cao hơn | Thấp |

## Ảnh

- `image_01.jpg` — cover, 2000x800, nguồn: https://pbs.twimg.com/media/HYOsD2GaQAAEDec?format=jpg&name=orig
- `image_02.jpg` — article media, 1376x768, nguồn: https://pbs.twimg.com/media/HYOydCvbcAAAdEU?format=jpg&name=orig
- `image_03.jpg` — article media, 1376x768, nguồn: https://pbs.twimg.com/media/HYOyy8Pa4AAH-uC?format=jpg&name=orig
- `image_04.jpg` — article media, 1376x768, nguồn: https://pbs.twimg.com/media/HYOy26obgAA6m78?format=jpg&name=orig
- `image_05.jpg` — article media, 1376x768, nguồn: https://pbs.twimg.com/media/HYOyhz3boAAXlfH?format=jpg&name=orig
- `image_06.jpg` — article media, 1376x768, nguồn: https://pbs.twimg.com/media/HYRGaDTbIAAHnVR?format=jpg&name=orig
- `image_07.jpg` — article media, 1376x768, nguồn: https://pbs.twimg.com/media/HYRGVJPaoAA8zux?format=jpg&name=orig
