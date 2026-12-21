# 7 Claude Skills miễn phí này biến Claude thành một kiến trúc sư n8n thực thụ

- **Tác giả:** Tom (@tomcrawshaw01)
- **Thời gian:** 2026-01-06 20:58:09 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/tomcrawshaw01/status/2008538584085594458
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Tôi đang xóa hàng loạt node n8n trong cơn bực bội thì nhận ra vấn đề không phải ở tôi.

Nếu bạn đã cài đặt máy chủ MCP của n8n, bạn biết chuyện này diễn ra thế nào.

Bạn bảo Claude xây một thứ gì đó và nó cho bạn một bản v1 khá ổn.

Cấu trúc cơ bản, các node ở đúng vị trí, logic phần lớn hợp lý.

Nhưng rồi bạn thử chạy nó, và có gì đó không hoạt động.

Thế là bạn gỡ lỗi.

Bạn đưa cho Claude lỗi, bạn giải thích chuyện gì đang xảy ra, và đôi khi nó sửa đúng ngay lần đầu.

Những lần khác thì sao? Bạn đi vòng vòng.

Claude gợi ý một thứ gì đó...

Bạn thử. Vẫn hỏng.

Claude gợi ý một thứ khác. Vẫn hỏng.

Và trước khi bạn nhận ra, bạn đã đốt một giờ và không tiến gần hơn chút nào tới giải pháp.

Đến lúc này tôi đã có một quy trình gỡ lỗi khá vững.

Tôi biết cách cung cấp cho Claude ngữ cảnh đúng, nhưng ngay cả với tất cả những điều đó, đôi khi nó vẫn không thể đi tới đích.

Đó là lý do kinh nghiệm quan trọng đến vậy khi xây dựng với n8n.

Bạn phát triển trực giác về việc thực ra cái gì đang sai.

Bạn nhận ra các mẫu và bạn biết mìn nằm ở đâu.

Nhưng nếu bạn có thể trao cho Claude kinh nghiệm đó thì sao?

### Claude có quyền truy cập n8n. Nó chỉ không biết cách sử dụng.

Với máy chủ MCP đang chạy, Claude có thể kéo tài liệu node, duyệt các template và tra cứu thông tin schema.

Nó có một thư viện tham chiếu ngay trong tầm tay.

Nhưng có quyền truy cập thông tin và biết phải làm gì với nó là hai chuyện khác nhau.

n8n có những điểm kỳ quặc.

Những điều nhỏ nhặt không hiển nhiên trừ khi bạn đã xây rất nhiều workflow.

Một số thuộc tính node nhất định phụ thuộc vào các thuộc tính khác được đặt theo một cách nhất định.

Bỏ sót điều đó và không gì hoạt động. Không có thông báo lỗi, chỉ có im lặng.

Claude không có trực giác đó.

Nên khi có gì đó hỏng, nó đoán.

Và khi đoán sai, nó lại đoán tiếp.

Đó là vòng lặp.

### Có người đã xây một repo sửa được điều này.

![](image_02.jpg)

Một lập trình viên tên czlonkowski đã tập hợp một bộ Claude skills dành riêng cho n8n.

Bảy skills.

Mỗi skill dạy Claude một phần khác nhau của việc xây workflow cho đúng.

Cú pháp biểu thức, cấu hình node, các mẫu gỡ lỗi.

Những thứ phân biệt một bản v1 cơ bản với một thứ thực sự chạy được.

Tôi đã cài chúng hôm qua, và dù vẫn còn sớm, tôi đã thấy kết quả thực sự vững chắc với một học viên của mình.

### 7 skills dạy Claude những gì

Đây là tóm tắt nhanh.

Skill 1: Cú pháp biểu thức.

Cách viết đúng các biểu thức n8n. Các mẫu truy cập biến. Những điều nhỏ nhặt dễ làm sai.

Skill 2: Công cụ MCP.

Cách thực sự sử dụng máy chủ MCP của n8n một cách hiệu quả, nên gọi công cụ nào và truyền tham số gì. Điều này ngăn Claude mò mẫm lung tung.

Skill 3: Các mẫu workflow.

Năm kiến trúc đã được chứng minh, gồm: xử lý webhook, tích hợp API, thao tác cơ sở dữ liệu, AI agent, tác vụ theo lịch. Những mẫu đã hoạt động được.

Skill 4: Kiểm tra hợp lệ và gỡ lỗi.

Cách đọc lỗi và sửa chúng một cách có hệ thống.

Skill 5: Cấu hình node.

Thiết lập nhận biết thao tác. Sự phụ thuộc giữa các thuộc tính. Làm đúng node ngay lần đầu.

Skill 6: JavaScript cho Code node.

Các mẫu xử lý hầu hết các vấn đề thường gặp của Code node.

Skill 7: Python cho Code node.

Thực ra Python có những gì khả dụng (không nhiều). Khi nào dùng nó là hợp lý (hiếm khi).

### Tôi gửi cái này cho một học viên đang bị kẹt. Anh ấy có giải pháp chạy được trong vài phút.

![](image_03.jpg)

Một trong những người trong chương trình cố vấn của tôi có thứ gì đó hỏng trong workflow của anh ấy.

Claude không cho anh ấy một giải pháp hoạt động được.

Anh ấy đã thử vài cách tiếp cận khác nhau, bảo Claude gỡ lỗi từ các góc độ khác nhau.

Không có gì.

Thế là tôi gửi cho anh ấy link repo và bảo anh ấy cài các skills rồi thử lại.

Cùng workflow, cùng vấn đề.

Lần này Claude cho anh ấy một giải pháp vững chắc và nó thực sự hoạt động.

Các skills đã cho Claude ngữ cảnh mà nó còn thiếu.

### Cách cài đặt (5 phút)

Đây chính xác là những gì tôi đã làm.

Vào repo GitHub: https://github.com/czlonkowski/n8n-skills

Bạn chỉ cần thư mục skills, không cần toàn bộ.

Dùng một trang web tên DownGit: https://downgit.github.io/#/home

Dán link tới thư mục /skills và tải nó xuống.

Hoặc chỉ cần bấm link này và việc tải xuống sẽ bắt đầu: https://downgit.github.io/#/home?url=https:%2F%2Fgithub.com%2Fczlonkowski%2Fn8n-skills%2Ftree%2Fmain%2Fskills

Giải nén nó và bạn sẽ thấy 7 thư mục bên trong.

Claude cần mỗi skill là một file zip riêng.

Nên hãy nén zip từng thư mục riêng lẻ.

Sau đó mở Claude, vào Settings. Tìm Capabilities. Tải lên từng file zip trong phần Skills.

![](image_04.jpg)

Xong. Chúng tự kích hoạt khi bạn đang làm việc liên quan đến n8n.

Hoặc bạn có thể bảo Claude cụ thể dùng chúng trong prompt của bạn.

### Thiết lập thực sự hiệu quả

Có hai mảnh ghép.

Máy chủ MCP của n8n cho Claude quyền truy cập tài liệu node, template và thông tin schema. Thư viện tham chiếu.

7 skills này dạy Claude cách sử dụng thư viện đó.

Cùng nhau, Claude ngừng đi vòng vòng.

Mảnh ghép còn thiếu duy nhất sau đó là prompting.

Cách bạn nói chuyện với Claude để có đầu ra tốt nhất. Nhưng đó là chuyện cho một bài viết khác.

### Muốn thêm những bài viết như thế này?

Tôi viết về xây dựng với AI, n8n và Claude skills.

Về cơ bản, cách trở thành một người vận hành AI, hãy theo dõi nếu đó là điều bạn quan tâm.

Và nếu bạn muốn các workflow, prompt và phương pháp thực tế tôi đang dùng lúc này, bản tin của tôi là nơi chúng ở.

Bạn nhận được 15 workflow n8n sẵn sàng cho production khi tham gia. Bộ lọc khách hàng tiềm năng, agent SMS, tích hợp CRM, v.v.

Cộng thêm các prompt giúp chúng hoạt động.

Tôi cũng gửi các phân tích hàng tuần về các workflow tôi đang đưa vào production, và những lối tắt gỡ lỗi giúp bạn tiết kiệm hàng giờ.

Tham gia tại đây: https://learnn8nautomation.com/newsletter
