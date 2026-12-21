# Hướng tới các harness agent cấp tổ chức

- **Tác giả:** Lance Martin (@RLanceMartin)
- **Thời gian:** 2026-06-27 01:14:31 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/RLanceMartin/status/2070571422913876182
- **Loại:** quote-article

> Bài viết được @Saboo_Shubham_ chia sẻ (quote) ngày 2026-06-28 07:46:58 (Asia/Saigon): https://x.com/Saboo_Shubham_/status/2071032573120434589

![Ảnh bìa](image_01.jpg)

Claude Tag đã tăng trưởng [nhanh chóng](https://www.anthropic.com/news/introducing-claude-tag) tại Anthropic. Tôi muốn chia sẻ một số lý do cho điều này và những thay đổi về hành vi mà tôi đã thấy với trải nghiệm người dùng (UX) agent này.

---

Từ một người chơi sang nhiều người chơi

Khi tôi gia nhập Anthropic, gần như mọi người đều có harness Claude Code riêng của mình với các connector cá nhân. Danh tính của agent gắn liền với từng cá nhân.

Trong vài tháng qua, Claude Tag đã giới thiệu một [harness agent cấp tổ chức](https://x.com/karpath[y/status](https://claude.com/blog/agent-identity-access-model)/2069822834160124091), mang lại cho Claude danh tính, các connector và kỹ năng riêng của nó trong Slack.

Tôi thấy điều này mang lại một số lợi ích.

Đầu tiên, tôi nghĩ nó giúp san bằng sân chơi đóng góp. Ví dụ, nhân viên mới có quyền truy cập ngay lập tức vào cùng một harness như mọi người khác, điều này giúp mọi người hòa nhập nhanh hơn.

Thứ hai, một harness có quyền truy cập vào ngữ cảnh dùng chung, chẳng hạn như các kênh công khai trong các ranh giới bảo mật đã xác định, có những [lợi ích](https://claude.com/blog/building-effective-human-agent-teams) như giảm trùng lặp công việc và phổ biến các thực hành tốt nhất.

![](image_02.jpg)

Cuối cùng, các harness cấp tổ chức mở ra các loại phối hợp công việc [nhiều người chơi](https://claude.com/blog/building-effective-human-agent-teams) khác nhau. Claude làm việc “ngay trong luồng” cùng các nhóm về những vấn đề như:

- Các sự cố được đăng lên một kênh Slack và @Claude giúp điều tra nguyên nhân gốc rễ cùng nhiều kỹ sư trong một thread dùng chung

- @Claude được gắn thẻ trong một thread thảo luận dài để viết bản phân tích sau sự cố (postmortem) kèm dòng thời gian và các hành động.

Từ đồng bộ sang bất đồng bộ

Giống như nhiều người, tôi đã từng xây dựng các Slackbot trước đây. Khi Claude chỉ có thể xử lý một lượng công việc tự chủ hạn chế, tôi cần điều hướng bot bằng các lần kiểm tra, nhắc nhở và phê duyệt thường xuyên.

Trước đây, năng lực của mô hình không hỗ trợ một UX agent bất đồng bộ mượt mà và tôi thường thấy mình quay lại với Claude Code trong CLI.

Một cách để nghĩ về các bề mặt sản phẩm theo thời gian: [Claude là một nguồn sáng](https://cheekypint.substack.com/p/a-cheeky-pint-with-anthropic-ceo) và sản phẩm là ống kính tập trung nó. Khi Claude trở nên có năng lực hơn, ống kính sản phẩm phù hợp sẽ thay đổi.

![](image_03.jpg)

Với độ dài nhiệm vụ của Claude tăng gấp đôi mỗi [bốn tháng](https://www.anthropic.com/institute/recursive-self-improvement), Claude Tag đã trở thành một bề mặt sản phẩm ngày càng hấp dẫn.

Tất nhiên, điều này là do năng lực của mô hình. Nhưng những cải tiến về bảo mật cũng giúp có thể tin tưởng việc giao việc bất đồng bộ.

Claude trở nên [chống chịu tốt hơn với prompt injection](https://www-[cdn.anthr](https://www.anthropic.com/engineering/claude-code-auto-[mode)opic.com/](https://claude.com/blog/agent-identity-access-model)0f0c97ad20d8005706296bd92aa1c27c6b2f4f61/Claude%20Opus%204.8%20System%20Card.pdf)), các bộ phân loại (auto-mode) có thể xem xét các hành động, và Claude Tag đã phát triển một mô hình bảo mật mạnh.

Công việc bất đồng bộ trong Claude Tag cũng kết hợp tốt với các nguyên thủy (primitive) mới, như goal, cho phép Claude chạy, đo lường so với mục tiêu, và tự sửa sai:

- "Find opportunities to improve latency, check results, and profile."
  [Dịch: "Tìm các cơ hội để cải thiện độ trễ, kiểm tra kết quả, và phân tích hiệu năng (profile)."]

- "Migrate framework X→Y across the code. Verify each migration e2e."
  [Dịch: "Chuyển framework X→Y trong toàn bộ mã nguồn. Xác minh từng lần chuyển đổi từ đầu đến cuối (e2e)."]

Công việc dài hạn cũng kết hợp tốt với sự chuyển dịch sang HTML như một bề mặt giao tiếp cho Claude, điều mà @trq212 đã viết về [ở đây](https://x.com/trq212/status/2052809885763747935?s=20).

Tôi thường để Claude truyền đạt một khối lượng lớn công việc thực nghiệm hoặc khoa học dữ liệu bằng một dashboard HTML tùy chỉnh và các hình trực quan hóa.

Từ phản ứng sang chủ động

Một UX bất đồng bộ thường cần Claude tìm đến bạn: nếu Claude chạy trong sáu giờ và bị kẹt, tôi muốn một cảnh báo chủ động.

Nhưng sở thích về tính chủ động phụ thuộc vào từng nhiệm vụ hoặc từng người dùng. Claude Tag làm cho điều này có thể điều hướng cao độ với bộ nhớ theo kênh.

Bộ nhớ là một yếu tố mở khóa quan trọng cho UX này, vì nó cho phép Claude ghi lại và ghi nhớ sở thích của bạn về tính chủ động.

@trq212 nhắc đến một số ví dụ [ở đây](https://x.com/ClaudeDevs/status/2070235730295865661?s=20): hãy cho Claude Tag các sở thích phản hồi riêng theo kênh (ví dụ: luôn phản hồi, phản hồi với một loại yêu cầu cụ thể) hoặc chỉ cần cho nó biết các yếu tố kích hoạt cụ thể (ví dụ: một lịch trình hoặc theo sự kiện).

![](image_04.jpg)

Có một vài nơi tôi sử dụng điều này:

- Giám sát thực nghiệm: @Claude giám sát một thực nghiệm chạy dài và chủ động giúp giữ cho nó tiếp tục chạy.

- Tìm kiếm chủ động: @claude chủ động tìm kiếm các kênh để tôi hiểu công việc trước đó và các thực hành tốt nhất trước khi bắt đầu một nhiệm vụ.

- Người theo dõi kênh: Tôi sẽ bảo @Claude "ping me if < some condition is met >”. Claude sẽ @-mention tôi trong những điều kiện này.
  [Dịch: "nhắn cho tôi nếu < một điều kiện nào đó được thỏa mãn >".]

---

Claude Tag nên được coi là một harness agent cấp tổ chức, với Slack chỉ là bề mặt đầu tiên trong số một vài bề mặt.

Nó được tạo điều kiện bởi sự kết hợp của các yếu tố, bao gồm năng lực của Claude đối với các nhiệm vụ dài hạn và nhiều cải tiến liên quan đến bảo mật khác nhau.

Nó cũng mở khóa một số mẫu tương tác mới như việc sử dụng Claude theo kiểu nhiều người chơi, bất đồng bộ và chủ động.

Cuối cùng, nó bổ trợ cho các bề mặt khác của Claude Code, chẳng hạn như CLI. Tôi thường dùng Claude Tag để khởi đầu công việc, nhưng theo dõi tiếp trong CLI đối với một số nhiệm vụ nhất định đòi hỏi UX thực hành trực tiếp hơn.

Để tìm hiểu thêm, hãy xem các tài nguyên này:

- Xem [bài viết](https://www.anthropic.com/news/introducing-claude-tag) này để có cái nhìn tổng quan về các khả năng của Claude Tag

- Xem [bài viết](https://claude.com/blog/agent-identity-access-model) này về danh tính agent trong Claude Tag

- Xem [bài viết](https://claude.com/blog/building-effective-human-agent-teams) này về phối hợp nhiều người chơi với Claude Tag

- Xem các video với @trq212 [ở đây](https://x.com/ClaudeDevs/status/2070235730295865661?s=20) và @lydiahallie ở đây
