# Điều phối đa agent thực tế trong Codex

- **Tác giả:** eric provencher (@pvncher)
- **Thời gian:** 2026-07-25 00:30:50 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/pvncher/status/2080707291603407077
- **Loại:** quote-article

> Bài viết được @badlogicgames chia sẻ (quote) ngày 2026-08-17 23:01:51 (Asia/Saigon): https://x.com/badlogicgames/status/2089382207357931584

![Ảnh bìa](image_01.jpg)

GPT-5.6 Sol trở nên đặc biệt thú vị khi nó có một đội để làm việc cùng. Các công cụ Multi-Agent V2 mới của Codex cho Sol và Terra một cách tự nhiên để giao việc, chia sẻ cập nhật và phối hợp qua các nhiệm vụ phức tạp.

Ultra khiến việc phối hợp agent thành mặc định và tốt nhất nên dành cho công việc có rủi ro cao, nơi sự mơ hồ hoặc ngữ cảnh phân tán biện minh cho chiều sâu bổ sung.

Với các nhiệm vụ khác, một prompt ngắn hoặc một skill có thể khuyến khích hành vi hợp tác tương tự từ Sol Medium, khi nó vẫn ở trong cuộc trò chuyện với bạn trong lúc tổ chức công việc phía sau hậu trường. Với cú hích đúng, Sol có thể biến các yêu cầu rộng thành các nhiệm vụ tập trung, đưa các agent khác vào, và quyết định khi nào một vấn đề cần suy luận sâu hơn.

### Khớp mức suy luận với công việc

Mặc dù có thể để Sol giao việc cho một mô hình khác như Terra, thiết lập đơn giản nhất giữ một họ mô hình và chỉ điều chỉnh mức nỗ lực suy luận, với các vai trò chuyên trách như sau:

- Scout — GPT-5.6 Sol Light. Trả lời các câu hỏi hẹp, chỉ đọc: định vị file, truy vết một đường code, hoặc tìm các test liên quan.

- Worker — GPT-5.6 Sol Medium. Triển khai các thay đổi có phạm vi rõ, chạy kiểm tra, hoặc xử lý công việc hỗ trợ.

- Smart worker — GPT-5.6 Sol High. Đảm nhận việc triển khai khó, giải quyết sự mơ hồ, hoặc phối hợp trợ giúp khi hữu ích.

Hãy coi các vai trò này là mặc định hữu ích. Sol Light giữ được khả năng phán đoán để tìm ngữ cảnh hữu ích mà không tốn nhiều suy luận cho việc khám phá.

### Để đội tự phối hợp

Điều phối viên đóng vai người giao việc chính: nó phân công công việc thực chất, tránh điều tra trùng lặp, và theo dõi mỗi agent đang làm gì. Các scout có thể điều tra song song, trong khi các worker có thể chia sẻ việc triển khai khi trách nhiệm rõ ràng.

Các agent cũng có thể nhắn tin trực tiếp cho nhau qua một hệ thống nhắn tin chung với các hộp thư riêng. Khi một scout phát hiện điều một worker cần, nó có thể nhận ra sự phụ thuộc và chuyển phát hiện của mình mà không cần chờ điều phối viên chuyển tiếp.

Mức đồng thời có thể cấu hình theo từng thread và mặc định là bốn agent, bao gồm điều phối viên. Trong ngân sách đó, một smart worker có thể phối hợp một scout và một worker khác, hoặc điều phối viên có thể gửi ba scout đi điều tra các câu hỏi riêng biệt.

### Chọn ngữ cảnh agent thừa hưởng

Fork lịch sử trò chuyện giúp agent hiểu mục tiêu rộng hơn và các quyết định trước đó. Bắt đầu với fork_turns: "none" thay vào đó cho agent một nhiệm vụ mới, tập trung. Agent với ngữ cảnh mới vẫn có thể nhận ra khi đồng đội cần thông tin và liên hệ với họ một cách độc lập.

Agent thừa hưởng ngữ cảnh của cha cũng có thể thấy các chỉ thị điều phối của cha. Khi một agent nên vẫn là lá (leaf), hãy cho nó một ranh giới ngắn:

> Complete this assignment directly. Do not spawn other agents; your parent's delegation instructions apply only to your parent.
>
> [Bản dịch: Hoàn thành trực tiếp nhiệm vụ này. Không tạo thêm agent khác; chỉ thị giao việc của cha bạn chỉ áp dụng cho cha bạn.]

Agent với ngữ cảnh mới sẽ không thừa hưởng các ranh giới công cụ hoặc an toàn riêng của nhiệm vụ, vì vậy hãy đưa mọi hạn chế thiết yếu trực tiếp vào nhiệm vụ của chúng.

### Ghi lại mẫu này trong một skill

Một skill thực tế có thể cho điều phối viên vài chỉ thị thường trực:

> Stay available to the user while delegating substantive work. Send focused, read-only scouts out in parallel with reasoning_effort: "low" and fork_turns: "none". Use reasoning_effort: "medium" for routine implementation and reasoning_effort: "high" for harder problems. Give each agent clear ownership, avoid overlapping assignments, and tell leaf workers not to delegate. Bring the results together and keep approvals with the user.
>
> [Bản dịch: Hãy luôn sẵn sàng với người dùng trong khi giao công việc thực chất. Gửi các scout tập trung, chỉ đọc ra song song với reasoning_effort: "low" và fork_turns: "none". Dùng reasoning_effort: "medium" cho việc triển khai thường quy và reasoning_effort: "high" cho các vấn đề khó hơn. Cho mỗi agent quyền sở hữu rõ ràng, tránh nhiệm vụ chồng chéo, và bảo các worker lá không giao việc tiếp. Tổng hợp kết quả lại và giữ quyền phê duyệt ở người dùng.]

### Thử nghiệm với các núm điều chỉnh

Bắt đầu với các mặc định này, rồi thử nghiệm với mức nỗ lực suy luận, việc thừa hưởng ngữ cảnh, quyền giao việc, và cách các agent hợp tác. Mục tiêu là hiểu cài đặt nào giúp một đội đẩy công việc tiến lên mà không tốn nhiều suy luận hơn nhiệm vụ đòi hỏi.
