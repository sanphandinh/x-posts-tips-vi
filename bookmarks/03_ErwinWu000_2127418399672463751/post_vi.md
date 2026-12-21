# Cách xây dựng một Multi-Agent Orchestrator từ đầu

- **Tác giả:** Erwin (@ErwinWu000)
- **Thời gian:** 2026-11-30 22:04:06 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/ErwinWu000/status/2127418399672463751
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Gần đây tôi đang mổ xẻ kiến trúc của các công cụ điều phối multi-agent (multi-agent orchestration) như T3 Code và Orca.

Chạy các model từ nhiều nhà cung cấp khác nhau cạnh nhau, với tư cách người dùng, cảm giác rất sướng. Nhưng một khi bạn đặt Claude Code và Codex ngồi cùng một bàn, những phần khó gần như chẳng liên quan gì đến prompting cả. Chúng là những bài toán kỹ thuật hệ thống rất cụ thể.

Vì vậy tôi đi ngược lại từ một câu hỏi đơn giản:

Nếu phải xây một công cụ điều phối multi-agent từ đầu, tôi sẽ cần những module nào từ dưới lên trên, và những đánh đổi kỹ thuật thật sự ở mỗi lớp là gì?

Bỏ qua code boilerplate. Đây là kiến trúc từ những nguyên lý đầu tiên, được xây quanh các mục tiêu và đánh đổi.

---

## Công cụ điều phối (Orchestration Tools) so với Agent Harnesses

Trước khi nói về kiến trúc, chúng ta cần tách hai khái niệm thường xuyên bị trộn lẫn: Agent Harnesses & Orchestration Tools.

Các công cụ chính thức như Claude Code và Codex là agent harness gốc (native). Chúng cung cấp môi trường thực thi (chuỗi công cụ, định dạng prompt, và các vòng lặp agentic) bao quanh một model.

Để khai thác tối đa một model, harness gốc của nó thường là lựa chọn tốt nhất, vì model đã được post-train chuyên biệt cho đúng vòng lặp và định dạng công cụ đó.

Nhưng khoan, các harness như OpenCode và DeepSeek Harness cũng có thể kết nối tới nhiều nhà cung cấp model để các model khác nhau dùng chung một workspace. Điều đó vẫn diễn ra bên trong một harness duy nhất, nơi mọi model dùng chung một bộ công cụ.

Các công cụ như T3 Code và Orca nằm ở một lớp phía trên. Chúng là công cụ điều phối (orchestration tools). Chúng không cố thay thế Claude Code hay Codex ở bên dưới. Chúng bao bọc những harness cô lập, không biết gì về nhau đó và biến chúng thành một đội. Chạy nhiều model trong một harness thì tương đối đơn giản. Một công cụ điều phối tồn tại để giải quyết bài toán cộng tác xuyên harness (cross-harness collaboration).

![](image_02.jpg)

Ngay khi bạn đặt các harness từ những nhà cung cấp khác nhau ngồi cùng một bàn, bốn bài toán kỹ thuật gắn chặt với nhau sẽ xuất hiện theo thứ tự:

1. Tiêm năng lực (Capability injection): Làm sao một model ở bên dưới biết nó đang chạy bên trong một orchestrator và có thể triệu gọi các agent khác?

1. Giao tiếp giữa các agent (Inter-agent communication): Hai agent không có đường ống trực tiếp với nhau, vậy tin nhắn và nhiệm vụ di chuyển thế nào?

1. Trạng thái & khả năng chịu lỗi (State & fault tolerance): Khi những vụ crash không lường trước xảy ra, làm sao giữ trạng thái toàn cục nguyên vẹn?

1. Bàn giao ngữ cảnh (Context handoff): Mỗi harness sở hữu session cô lập của riêng nó, làm sao chuyển model mà không mất lịch sử hội thoại và prompt cache?

---

## Bước một: Cho model biết nó sống bên trong một Orchestrator

Việc đầu tiên của một orchestrator không phải là lập lịch. Đó là dạy cho model bên dưới hai điều:

- Bạn đang chạy bên trong môi trường host của tôi,

- Bạn có khả năng triệu gọi các agent khác.

Ngày nay, có hai cách chính để làm điều này: MCP và CLI + Skill.

- MCP (ví dụ: T3 Code): Orchestrator dựng lên một MCP server, đăng ký các hành động như delegate_task thành các công cụ tiêu chuẩn, và tiêm JSON schema của chúng trực tiếp vào tham số tools gốc của API model.

- CLI + Skill (ví dụ: Orca): System prompt chỉ model tới một bản hướng dẫn Skill. Khi cần cộng tác, model đọc hướng dẫn và chạy các lệnh CLI của orchestrator trong terminal.

![](image_03.jpg)

Mỗi cách đi kèm những đánh đổi rõ ràng:

- Độ tin cậy & mức tuân thủ: MCP thắng. Kiểu tham số và các trường bắt buộc đi theo giao thức gọi công cụ gốc của model, được chống lưng bởi constrained decoding. Lỗi rất hiếm. Với CLI, model tự tay nặn các chuỗi shell. Nhớ sai flag, lỗi quoting, và bỏ qua hướng dẫn Skill để đoán lệnh từ trí nhớ đều xảy ra.

- Kết hợp workflow phức tạp: CLI thắng. Trong một lần gọi Bash duy nhất, model có thể nối các lệnh điều phối thẳng vào một Unix pipeline. Nó có thể chạy git diff, parse bằng jq, và lặp qua output bằng for để phân tán ba nhiệm vụ con cùng lúc. MCP không làm được vậy. Mỗi lần gọi công cụ là một vòng đi-về cô lập.

- Chi phí tích hợp: CLI gần như không có ma sát. Miễn là một agent chạy được terminal (điều cần thiết với coding agent), nó có thể tham gia orchestrator ngay lập tức. Ngược lại, việc hỗ trợ MCP ở một số agent vẫn cần plugin bổ sung hoặc đấu nối thủ công.

- Chi phí ngữ cảnh: CLI + Skill nhẹ hơn nhiều. MCP nạp toàn bộ JSON schema của mọi công cụ đã đăng ký vào context ngay từ đầu, trả "thuế token" ngay cả ở những lượt không có điều phối nào xảy ra. CLI + Skill nạp theo nhu cầu.

| Khía cạnh | MCP (ví dụ: T3 Code) | CLI + Skill (ví dụ: Orca) |
| :--- | :--- | :--- |
| **Độ tin cậy khi gọi** | Cao | Trung bình |
| **Kết hợp workflow** | Yếu | Mạnh |
| **Chi phí tích hợp** | Trung bình | Rất thấp |
| **Chi phí ngữ cảnh** | Cao hơn | Thấp |

---

## Bài toán cốt lõi: Các agent nói chuyện với nhau thế nào?

Một khi model có thể gọi orchestrator, bài toán kiến trúc thật sự mới bắt đầu:

Khi Agent A muốn Agent B làm một nhiệm vụ hoặc trả lời một câu hỏi, tin nhắn đó thực sự được chuyển đi thế nào?

Các agent không bao giờ nói chuyện trực tiếp. Orchestrator luôn là người trung gian. Cách bạn thiết kế lớp giữa đó chia thành hai mô hình giao tiếp rất khác nhau: Cây thực thi RPC (RPC Execution Trees — ủy quyền request/response gắn với một coordinator) và Hàng đợi mailbox bền vững (Persistent Mailbox Queues — một thiết kế theo Actor model với các agent sống lâu, có địa chỉ để gửi tới).

1. Phong cách T3 Code: Cây thực thi RPC

Mô hình RPC cảm giác giống hệt gọi hàm async.

Một agent coordinator gọi một công cụ ủy quyền, sinh ra một worker con, nhận về một thread handle, và chuyển sang việc khác trong lúc chờ bất đồng bộ worker hoàn thành và trả output về.

Ưu điểm là sự đơn giản. Orchestrator gần như không cần quản lý trạng thái runtime trung gian.

Các vết nứt xuất hiện ngay khi việc cộng tác trở nên không còn đơn giản. Giả sử một worker backend đang viết code dở chừng và không biết một trường API trong spec. Vì mô hình RPC thuần túy được xây quanh giá trị trả về của request/response, agent con phải dừng lại và đưa câu hỏi ngược lên coordinator như một kết quả từng phần. Ngay cả khi orchestrator hỗ trợ tiếp tục cùng thread handle đó sau này, mỗi lượt qua lại vẫn phải nảy qua coordinator như một vòng đi-về mới.

![](image_04.jpg)

Điều đó tạo ra hai nút thắt tức thì:

- Coordinator biến thành một trạm chuyển tiếp tin nhắn, quản lý các chu trình resume vụn vặt hoặc các lần ủy quyền lại làm phình context của thread chính.

- Các worker agent không thể nói chuyện với nhau. Nếu Worker A cần một tên trường từ Worker B, câu hỏi phải được chuyển qua coordinator. Trần năng lực của cả đội bị giới hạn bởi một nút thắt duy nhất.

2. Phong cách Orca: Hàng đợi mailbox bền vững

Mô hình Mailbox mượn từ Actor Model ở chỗ mỗi agent đang hoạt động là một thực thể thật, bền vững, với địa chỉ inbox của riêng nó.

Lấy chính worker bị kẹt đó làm ví dụ. Thay vì phá đi làm lại từ đầu, nó gửi một tin nhắn tới đúng đồng đội cần thiết và treo tại chỗ (suspend). Công cụ điều phối chặn tin nhắn lại và kiểm tra trạng thái của người nhận. Nếu người nhận đang bận chạy công cụ, tin nhắn chờ trong hàng đợi cho đến khi lượt đó kết thúc. Khi câu trả lời đến, công cụ điều phối đánh thức worker đang treo ngay tại chỗ nó đã dừng.

Điều này thoát khỏi kiểu thực thi phù du, gọi-xong-vứt đi. Bạn có được nhắn tin async hai chiều thật sự và giao tiếp peer-to-peer trực tiếp giữa các worker mà không làm phiền coordinator. Đánh đổi là sức nặng kỹ thuật: công cụ điều phối giờ phải sở hữu việc định tuyến, xếp hàng đợi, treo và quản lý vòng đời đánh thức.

![](image_05.jpg)

Điều thú vị là, ngay cả các orchestrator bên thứ ba, các harness gốc hàng đầu cũng đang hội tụ về mẫu Mailbox trong cộng tác nhiều lượt của chúng. Khác biệt chính là mailbox sống ở đâu:

- File JSON cục bộ: Agent Teams của Claude Code cấp cho mỗi đồng đội một file inbox JSON cục bộ.

- Hàng đợi trong bộ nhớ: Codex Multi-Agent V2 duy trì các hàng đợi trong bộ nhớ tiến trình.

- Cơ sở dữ liệu bên ngoài: Orca lưu bền vững các mailbox trong SQLite để hỗ trợ tính bền vững và các trigger theo phụ thuộc.

---

### Lưu bền trạng thái & khả năng chịu lỗi

Bên dưới giao diện và nhắn tin là quản lý trạng thái và khôi phục sau crash.

Bỏ hết buzzword đi thì nền tảng rất đơn giản: tất cả các công cụ này đều lưu bền trạng thái runtime trong một cơ sở dữ liệu bên ngoài hoặc các file JSON phối hợp với lock. Điểm khác nhau là mỗi mẫu bảo vệ chống lại giai đoạn nào trong vòng đời lỗi. Đó là điều phối đáng tin cậy trước khi thực thi so với cô lập ghi cũ (stale-write) sau khi thực thi.

Trước khi điều phối, T3 Code tập trung vào chuyển giao đáng tin cậy. Nó được xây như một mặt phẳng điều khiển đồng bộ nhiều client, nên tính nhất quán trạng thái giữa các client là ưu tiên hàng đầu. Orchestrator phải vừa cập nhật trạng thái cơ sở dữ liệu, vừa sinh các tiến trình agent cục bộ hoặc từ xa. Nếu app crash ngay sau khi đánh dấu một nhiệm vụ là đang chạy trong DB mà trước khi tiến trình thực sự khởi động, bạn sẽ có một nhiệm vụ zombie khi khởi động lại.

T3 Code giải quyết điều này bằng mẫu Transactional Outbox. Các cập nhật trạng thái và các lệnh điều phối đang chờ được commit trong cùng một transaction cơ sở dữ liệu, và một vòng lặp nền quét và thực thi chúng, giữ mọi client đã kết nối đồng bộ chặt chẽ ngay cả sau khi mất kết nối hoặc crash.

![](image_06.jpg)

Sau khi điều phối, Orca tập trung vào lập lịch worktree đa terminal song song để cô lập các worker cũ. Giả sử một nhiệm vụ được giao cho Worker A, Worker A treo, và coordinator hết thời gian chờ rồi giao lại nhiệm vụ cho Worker B. Vài phút sau, Worker A sống dậy từ cõi chết và ghi đè lên output mới của Worker B.

Để bịt lỗ hổng đó, Orca tách Task logic khỏi mỗi lần thử Dispatch cụ thể. Mỗi lần giao lại đều đúc ra một Dispatch ID mới. Khi một worker cũ báo cáo trở lại với một ID đã hết hạn, orchestrator vứt nó đi luôn.

Hai mẫu này không phải là những lựa chọn thay thế cạnh tranh nhau, và một orchestrator production thường cần cả hai. Chính các lần thử lại của Outbox có thể tạo ra các lần điều phối trùng lặp, nên việc rào chắn (fencing) bằng Dispatch ID là tuyến phòng thủ thứ hai tự nhiên.

---

### Bàn giao ngữ cảnh khi chuyển model

Một thiết kế cuối cùng đáng nghiên cứu là Context Handoff của T3 Code.

Nếu bạn dùng các công cụ điều phối hằng ngày, bạn biết workflow này

Trong một thread duy nhất, bạn dùng Codex cho các lượt 1–3 để xây phần triển khai 👉ở các lượt 4–5 bạn chuyển sang Claude Code để thiết kế một đợt refactor👉ở lượt 6 bạn chuyển lại về Codex để áp dụng các thay đổi.

Cách ngây thơ ở lượt 6 là mở một session Codex mới và phát lại các lượt 1–5 từ đầu. Điều đó gây hại theo hai cách:

1. Prompt cache của Codex từ các lượt 1–3 bị vô hiệu hoàn toàn, nên bạn phải trả lại toàn bộ chi phí token.

1. Tệ hơn, mọi nội dung file mà Codex đã kiểm tra qua các lần gọi công cụ trong các lượt 1–3 đều biến mất. Nó phải đọc lại codebase từ đầu.

![](image_07.jpg)

T3 Code giải quyết điều này bằng cách tách một cuộc hội thoại thành hai lớp:

- AppThread (sổ cái hướng tới người dùng) ghi lại toàn bộ cuộc hội thoại từ lượt 1 đến lượt 6.

- ProviderThread (bảng ánh xạ engine) theo dõi session ID gốc của mỗi harness bên dưới (Codex, Claude Code, v.v.) cùng với một con trỏ đánh dấu lượt cuối cùng đã đồng bộ vào session đó.

Khi bạn chuyển lại về Codex ở lượt 6, công cụ điều phối kiểm tra bảng, thấy session gốc của Codex đã đồng bộ đến lượt 3, và nhận ra nó chỉ thiếu các lượt 4 và 5. Vì vậy nó tái sử dụng session gốc ban đầu của Codex và chỉ nối thêm hai lượt còn thiếu dưới dạng delta. Nếu bạn chuyển lại về Claude Code ở lượt 7, điều tương tự y hệt sẽ xảy ra.

> Lưu ý: hãy nhớ TTL của prompt cache (thường từ vài phút đến một giờ tùy nhà cung cấp).

---

### Ghép tất cả lại với nhau

Xếp chồng bốn lớp này lên nhau và bạn có toàn bộ bộ khung của một công cụ điều phối multi-agent:

- Tiêm năng lực: MCP cho mức tuân thủ công cụ chặt chẽ so với CLI + Skill cho sự linh hoạt của pipeline và chi phí ngữ cảnh thấp.

- Giao tiếp: Cây thực thi RPC cho sự đơn giản so với hàng đợi Mailbox bền vững cho cộng tác peer-to-peer async thật sự.

- Trạng thái & khả năng chịu lỗi: Transactional Outbox để sống sót qua crash, và tách Task/Dispatch để rào chắn các worker cũ.

- Bàn giao ngữ cảnh: Theo dõi thread hai lớp với đồng bộ delta để bảo toàn cache và bộ nhớ công cụ của mỗi harness.

Trong bài viết tiếp theo, chúng ta sẽ khám phá các khía cạnh khác của công cụ điều phối:

- Làm sao bạn điều khiển harness ở cấp thấp hơn?

- Làm sao tránh xung đột khi nhiều agent đang làm việc?

- Làm sao quản lý quyền làm việc của các agent khác nhau?

Sau bài viết tiếp theo, bạn sẽ có mọi thứ cần thiết để xây một orchestrator đơn giản từ đầu. Hãy theo dõi nếu bạn không muốn bỏ lỡ Phần 2.
