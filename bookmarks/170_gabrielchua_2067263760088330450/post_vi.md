# Các vòng lặp bên trong và bên ngoài của tự động hóa Codex

- **Tác giả:** Gabriel Chua (@gabrielchua)
- **Thời gian:** 2026-06-17 22:05:21 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/gabrielchua/status/2067262326043287852
- **Loại:** quote-article

> Bài viết được @gabrielchua chia sẻ (quote) ngày 2026-06-17 22:11:02 (Asia/Saigon): https://x.com/gabrielchua/status/2067263760088330450

![Ảnh bìa](image_01.jpg)

Mỗi hai giờ, Codex chuẩn bị các email trả lời để tôi xem xét.

Hầu hết các bản nháp đều tốt. Thế nhưng tôi vẫn thay đổi chúng.

Tôi có thể thêm một quyết định từ một thread cũ hơn hoặc một cuộc trò chuyện trực tiếp, làm mềm giọng điệu vì tôi biết người gửi, hoặc loại bỏ một cam kết mà tôi chưa sẵn sàng đưa ra. Bản nháp có thể được viết tốt mà vẫn cảm thấy chung chung. Cảm giác chung chung đó thường được gọi là "AI slop", nhưng trong những trường hợp như thế này, vấn đề không phải là trí tuệ. Đó là ngữ cảnh bị thiếu.

Không ai làm gì sai cả. Codex làm việc từ thông tin nó có, trong khi các chỉnh sửa của tôi cung cấp ngữ cảnh mà nó không có. Điều thú vị là những chỉnh sửa đó cũng chứa ngữ cảnh. Chúng tiết lộ điều gì quan trọng trong tình huống này: điều tôi giữ lại, điều tôi thay đổi, điều tôi bác bỏ, và điều tôi không thoải mái khi gửi.

Hầu hết các tự động hóa không lưu giữ ngữ cảnh đó. Lần chạy tiếp theo bắt đầu từ cùng một bức tranh không đầy đủ.

Tôi thấy hữu ích khi nghĩ về ngữ cảnh theo hai loại.

Thứ nhất, có ngữ cảnh cần thiết trước khi công việc bắt đầu: lịch sử, sự kiện, ràng buộc, các mối quan hệ, và các quyết định trước đó.

Thứ hai, có ngữ cảnh được tiết lộ sau công việc: điều một người giữ lại, thay đổi, bác bỏ, gửi, hoặc để chờ trong quá trình xem xét.

Điều đó cho chúng ta hai vòng lặp. Vòng lặp bên trong mang ngữ cảnh phù hợp đến nhiệm vụ và tạo ra một bản nháp. Vòng lặp bên ngoài học từ quá trình xem xét và làm cho ngữ cảnh đó khả dụng vào lần tiếp theo công việc chạy.

## Vòng lặp bên trong mang ngữ cảnh đến công việc

Đối với email, vòng lặp bên trong quyết định liệu một tin nhắn có cần trả lời hay không, tìm ngữ cảnh liên quan, soạn một phản hồi, kiểm tra các khẳng định của nó, và tạo một bản nháp để xem xét.

Quy trình làm việc có thể được cố định trong một workflow được viết bằng mã hoặc được xây dựng bằng một trình xây dựng workflow: lấy các tin nhắn, lọc nhiễu, phân loại, soạn thảo, và kiểm tra kết quả. Hoặc Codex có thể quyết định các bước cần thực hiện từ một prompt đơn giản như “Create drafts every morning at 9am for emails I need to reply”, và nó sẽ kiểm tra các thread mới, khôi phục lịch sử liên quan, nghiên cứu những gì còn thiếu, chuẩn bị các trả lời, và nêu ra bất cứ điều gì không rõ ràng.
[Dịch prompt: “Tạo bản nháp mỗi sáng lúc 9 giờ cho các email tôi cần trả lời”.]

Cả hai cách tiếp cận đều có thể hiệu quả. Phần quan trọng là việc truy xuất là một phần của việc viết.

Một trả lời có thể phụ thuộc vào một email tương tự, một quyết định từ sáu tháng trước, trạng thái hiện tại trong một trình theo dõi dự án, hoặc một sự kiện từ một nguồn đã được phê duyệt. Codex có thể thu thập ngữ cảnh đó hoặc yêu cầu một subagent nghiên cứu một câu hỏi cụ thể. Mục tiêu không phải là truy xuất mọi thứ, mà là tìm tập hợp thông tin nhỏ nhất làm cho trả lời chính xác và cụ thể.

Tôi giữ hành động có thể đảo ngược: tạo bản nháp, không bao giờ gửi nó. Trước khi tôi chỉnh sửa, vòng lặp bên trong lưu trả lời được đề xuất, các nguồn của nó, và các phiên bản của prompt cùng hướng dẫn viết của nó. Không có hồ sơ đó, quá trình xem xét là một giai thoại. Với nó, quá trình xem xét trở thành bằng chứng.

## Vòng lặp bên ngoài khôi phục ngữ cảnh từ quá trình xem xét

Vòng lặp bên ngoài bắt đầu sau khi tôi xem xét bản nháp. Nó đã được gửi không thay đổi, được chỉnh sửa và gửi, bị xóa, hay bị để chờ?

Những kết quả đó có ý nghĩa khác nhau. Một lần gửi không thay đổi gợi ý bản nháp đã hiệu quả. Một lần gửi đã chỉnh sửa cho một cặp trước-và-sau. Một bản nháp bị xóa khó đọc hơn: có lẽ nó đã lệch, hoặc có lẽ không cần trả lời. Một bản nháp đang chờ cho chúng ta biết rất ít.

Ngay cả email đã gửi cũng chỉ ghi lại điều tôi đã chấp nhận, không phải liệu trả lời có hiệu quả hay không. Kết quả thực sự có thể xuất hiện trong phản hồi hoặc công việc tiếp theo. Tuy vậy, quá trình xem xét bổ sung bằng chứng không có sẵn khi bản nháp được viết.

Sự khác biệt giữa bản nháp và phiên bản đã gửi là bằng chứng. Nó không tự động là một bài học, và nó không nên tự động trở thành một thay đổi prompt.

Một phần mở đầu ngắn hơn có thể cho thấy một sở thích viết. Một sự kiện được thêm vào có thể tiết lộ rằng vòng lặp bên trong đã tìm kiếm sai nơi. Một cam kết bị loại bỏ có thể chỉ ra một kiểm tra mà workflow cần. Một đoạn văn được viết lại có thể phản ánh phán đoán nên vẫn thuộc về con người.

Một diff có thể cho thấy điều gì đã thay đổi. Hiểu ý nghĩa của nó là công việc thực sự của vòng lặp bên ngoài.

## Vòng lặp bên ngoài cải thiện vòng lặp bên trong

Vòng lặp bên ngoài tồn tại để làm cho lần chạy vòng lặp bên trong tiếp theo tốt hơn.

Nó xem xét điều gì đã thay đổi giữa bản nháp của Codex và phiên bản tôi đã gửi, rồi hỏi: điều gì sẽ giúp Codex đến gần hơn ngay lần đầu tiên?

Câu trả lời có thể là hướng dẫn viết tốt hơn, một nguồn khác, một bước tìm kiếm mới, một kiểm tra đối với các cam kết không có căn cứ, hoặc một lần bàn giao sớm hơn cho tôi. Không phải mọi chỉnh sửa đều trở thành một quy tắc. Vòng lặp bên ngoài tìm kiếm các mẫu, đề xuất thay đổi hữu ích nhỏ nhất, và tôi quyết định điều gì sẽ giữ lại.

Trong thực tế, tôi sẽ giữ những bài học đã được phê duyệt này trong một tệp markdown đơn giản. Vòng lặp bên ngoài đề xuất các cập nhật cho tệp đó; tự động hóa bên trong đọc nó trước khi soạn email tiếp theo.

Đó là cách quá trình xem xét cải thiện vòng lặp bên trong: điều tôi sửa hôm nay trở thành ngữ cảnh hữu ích cho lần chạy ngày mai.

## Hai vòng lặp, hai đồng hồ

![](image_02.jpg)

Các vòng lặp chạy ở tốc độ khác nhau. Vòng lặp bên trong giúp ích nhanh chóng, có lẽ mỗi hai giờ. Vòng lặp bên ngoài chờ đủ ví dụ, chạy vào cuối ngày, sau mười bản nháp đã xem xét, hoặc hàng tuần khi các ví dụ thưa thớt.

Chạy vòng lặp bên ngoài quá thường xuyên và nó có thể học từ một trường hợp bất thường. Không bao giờ chạy nó và những sửa chữa hữu ích biến mất cùng bản nháp tiếp theo.

Cùng một mẫu áp dụng cho các bộ slide (deck), báo cáo, bản tóm tắt, và phân loại issue. Trong mỗi trường hợp, công việc cải thiện khi workflow có thể sử dụng cả hai loại ngữ cảnh: điều đã biết trước bản nháp đầu tiên và điều quá trình xem xét tiết lộ sau đó.

Các mô hình đã có năng lực rồi. Cơ hội là xây dựng các workflow không bắt chúng khám phá lại cùng một ngữ cảnh trong mỗi lần chạy.

Vòng lặp bên trong mang ngữ cảnh phù hợp đến công việc. Vòng lặp bên ngoài lưu giữ ngữ cảnh được tiết lộ bởi công việc.
