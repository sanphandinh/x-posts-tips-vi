# Cách đánh giá một agent skill

- **Tác giả:** Lotte (@lotte_verheyden)
- **Thời gian:** 2026-12-01 22:27:16 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/lotte_verheyden/status/2127786615129206801
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Agent skill rất tuyệt, chúng cho phép bạn đưa ra những chỉ dẫn tinh tế, nhiều sắc thái cho agent của mình. Nhưng khi nói đến skill, bạn đánh giá chúng như thế nào?

Thật hấp dẫn khi đánh giá một skill theo cách bạn đánh giá một system prompt. Nhưng skill không phải là prompt, và việc đánh giá skill (skill eval) không phải là đánh giá prompt (prompt eval). Hãy cùng đi qua điều đó có ý nghĩa gì đối với cách thiết lập đánh giá skill của bạn.

## Vì sao đánh giá skill không phải là đánh giá prompt

Đánh giá một agent skill khác với đánh giá một prompt ở hai điểm căn bản:

### 1. Tiết lộ dần dần (progressive disclosure)

Prompt luôn có mặt ngay lập tức trong ngữ cảnh của agent. Ngược lại, một skill sử dụng cơ chế tiết lộ dần dần: agent bắt đầu chỉ với phần frontmatter trong ngữ cảnh, và chỉ tải SKILL.md (cùng bất kỳ file nào khác) nếu nó thấy chúng hữu ích.

Điều này có nghĩa là, không giống như với prompt, bạn không thể cứ đánh giá một cách mù quáng với giả định agent đã biết nội dung của skill.

![](image_02.jpg)

### 2. Hành vi của agent (thường) phức tạp hơn

Quyết định đưa một thứ gì đó vào một skill hàm ý rằng nó quá phức tạp để gói gọn mọi thứ vào một chuỗi dài duy nhất luôn hiện diện đầy đủ trong ngữ cảnh của agent.

Do đó, đánh giá một skill có nghĩa là đánh giá hành vi phức tạp hơn. Điều này chuyển trọng tâm sang một loại đánh giá cụ thể.

## Tách định tuyến skill khỏi chất lượng skill

Trước khi viết các bộ đánh giá (evaluator), bạn cần tách hai câu hỏi thường bị rối vào nhau:

1. Agent có chọn đúng skill khi để nó tự quyết không?

1. Bản thân skill có thực sự giúp ích khi agent sử dụng nó không?

Điều này có nghĩa là bạn sẽ kiểm tra hai điều mỗi khi bạn chỉnh sửa skill của mình:

| Đánh giá | Thiết lập |
| --- | --- |
| **Định tuyến skill (skill routing)** | Tất cả các skill đều sẵn có (kiểm tra skill đúng được chọn, không bị can thiệp) |
| **Chất lượng skill (mức cải thiện)** | `Forced skill` (ép dùng skill) so với đường cơ sở (`No skill` (không dùng skill) hoặc phiên bản trước) |

Vậy bạn đánh giá những điều này như thế nào?

## Đánh giá định tuyến skill

Đánh giá định tuyến kiểm tra xem agent có tải đúng skill (các file) khi để nó tự quyết hay không.

Để kiểm tra điều này, hãy tạo một tập dữ liệu trong đó mỗi mục ghép một prompt + môi trường với file skill cần được tải vào nội dung [gốc: content — có thể ý là context (ngữ cảnh)] (làm expected_output). Khi bạn [liên kết skill với trace](https://langfuse.com/docs/skill-management/tracing), việc tải một file skill vào [ngữ cảnh sẽ được ghi](https://langfuse.com/docs/evaluation/evaluation-methods/code-evaluators) lại trên một trace, vì vậy bạn có thể dùng một bộ đánh giá dựa trên code để kiểm tra điều này.

![](image_03.jpg)

### 1. Kích hoạt ở cấp skill và sự cùng tồn tại

Đầu tiên, kiểm tra xem phần frontmatter của skill có đủ rõ ràng để agent tải skill của bạn khi cần, và để yên nó khi không cần hay không.

Điều này trở nên khó hơn (và quan trọng hơn) khi thư viện skill của bạn lớn lên: mỗi skill mới cạnh tranh sự chú ý, vì vậy việc thêm một skill mới có thể thay đổi hành vi định tuyến đối với các skill hiện có.

![](image_04.jpg)

### 2. Định tuyến bên trong skill (các file skill khác)

Các skill lớn hơn sử dụng nhiều file và cơ chế tiết lộ dần dần để giữ kích thước ngữ cảnh thấp. Ví dụ, [skill Langfuse](https://github.com/langfuse/skills/tree/main/skills/langfuse) của chúng tôi giữ các quy tắc cốt lõi và một chỉ mục định tuyến trong SKILL.md và ủy thác các quy trình công việc cho các tài liệu tham khảo:

![](image_05.jpg)

Việc tải các file phụ này vào ngữ cảnh cần được kiểm tra riêng lẻ. Đây là ví dụ về 2 mục trong tập dữ liệu chúng tôi dùng để kiểm tra skill Langfuse của mình:

![](image_06.jpg)

## Đánh giá chất lượng skill

Bên cạnh định tuyến skill, hãy kiểm tra xem việc sử dụng skill có thực sự cải thiện agent của bạn hay không.

Để tách chất lượng skill khỏi định tuyến, hãy ép agent sử dụng skill trong quá trình chạy, và so sánh kết quả với một đường cơ sở (hoặc không dùng skill, hoặc phiên bản trước của skill). Điều này tương tự như bất kỳ hình thức kiểm tra agent nào nói chung.

Một khi bạn chạy các thí nghiệm này, bạn quyết định đánh giá điều gì như thế nào? Không có một đáp án đúng cho mọi trường hợp. Nhưng có hai loại chỉ số đánh giá mà chúng ta thường thấy khi mọi người đánh giá skill:

- các chỉ số kết quả & quỹ đạo (chất lượng)

- các chỉ số hiệu quả quỹ đạo

> Nhìn chung, một điểm khởi đầu tốt để đi đến một bộ chỉ số cho agent cụ thể của bạn là [mục Evaluate trong học viện của chúng tôi](https://langfuse.com/academy/evaluate).

### 1. Kết quả tác vụ & quỹ đạo

Vì skill nhắm đến công việc nhiều bước, các kiểm tra cụ thể về kết quả và quỹ đạo thường có ý nghĩa. Các chỉ số chính xác bạn sẽ đo đến từ việc đọc các trace của bạn ([phân tích lỗi](https://langfuse.com/academy/monitoring/error-analysis)) và phụ thuộc vào trường hợp sử dụng của bạn. Một số ví dụ:

Lập trình

- code có biên dịch mà không có lỗi không? (kết quả)

- bộ kiểm thử có vượt qua không? (kết quả)

- các mẫu code kỳ vọng (kết quả)

- workspace sạch, không có file tạm thừa (kết quả)

Thao tác CLI/API

- không có ghi dữ liệu phụ gây hại (kết quả)

- tuân thủ công cụ, không dùng cách vòng tránh (quỹ đạo)

Các quy trình công việc của nhóm đã được mã hóa

- thứ tự các bước (quỹ đạo)

- định dạng đầu ra (kết quả)

Một số mẹo:

Chấm điểm theo từng ràng buộc (tránh một điểm số nguyên khối duy nhất). Chấm các kiểm tra phụ cụ thể (builds_cleanly, uses_production_label, no_collateral_writes) để bạn có thể thấy ngay yêu cầu nào bị hỏng.

Chọn pass@k so với pass^k dựa trên rủi ro của người dùng. Dùng pass@k (thành công ít nhất một lần trong k lần thử) cho các quy trình công việc mà agent có thể lặp lại. Dùng pass^k (thành công trong mọi lần thử) cho các hành động như migration trên production / đánh giá tuân thủ.

### 2. Hiệu quả quỹ đạo & chi phí

Đánh giá chất lượng vẫn có thể che giấu ma sát nghiêm trọng, bởi vì các mô hình frontier mạnh thường phục hồi được từ những chỉ dẫn hỏng. Hãy cố theo dõi xem agent của bạn có hoàn thành công việc một cách hiệu quả hay không nữa:

1. Tỷ lệ lỗi công cụ: mã thoát khác 0, phản hồi 4xx, các span công cụ thất bại, v.v. trên mỗi lần chạy.

> Trong các lần lặp skill CLI của chính chúng tôi, việc theo dõi tỷ lệ lỗi CLI đã phát hiện tỷ lệ 25% flag bị bịa ra (hallucinated-flag) và một vòng lặp thử lại "No server URL found" (Không tìm thấy URL máy chủ) xuất hiện trong 90% số lần chạy. Cả hai đều được sửa bằng những chỉnh sửa hai dòng trong SKILL.md.

2. Tỷ lệ dùng cách vòng tránh: Theo dõi khi agent từ bỏ đường đi được skill khuyến nghị (ví dụ, chuyển từ CLI của bạn xuống curl thô, hoặc quay lại tìm kiếm web).

3. Chi phí token, số lượt và thời gian thực tế (chỉ các lần chạy đạt): đối với các chỉ số này, hãy phân biệt giữa các lần chạy thành công và thất bại (các lần chạy thất bại thường trông rẻ vì agent đã bỏ cuộc sớm).

> Trong production, bạn cũng có thể theo dõi chi phí của các skill bị định tuyến sai. Khi một agent tải sai skill hoặc bỏ lỡ skill cần thiết, token thừa, độ trễ và kết quả suy giảm cộng dồn nhanh chóng và cho thấy những lỗi định tuyến nào đáng sửa trước.

## Cách sắp xếp thứ tự việc này mà không tự Goodhart hóa bản thân

Nhìn vào định tuyến, hiệu quả quỹ đạo và các bộ chấm kết quả đa ràng buộc cùng nhau, thật dễ thiết kế quá mức bộ đánh giá của bạn, hoặc tệ hơn, tối ưu hóa dựa trên một chỉ số có lỗi.

Trước hết, hãy đảm bảo bạn đang ghi lại việc sử dụng skill trên các trace của agent. Luôn theo dõi skill nào sẵn có, khi nào một skill được tải vào ngữ cảnh và chính xác file nào được tải. [Quản lý skill trong Langfuse](https://langfuse.com/docs/skill-management/overview) làm điều này cho bạn.

Sau đó, như đã trình bày trong [Chọn điều cần đánh giá](ht[tps://langfuse.com/academy/evaluate/](https://langfuse.com/blog/2026-06-09-ai-is-eating-ai-engineering)choosing-what-to-evaluate) và AI đang nuốt chửng vòng lặp kỹ thuật AI, bộ chỉ số của bạn nên xuất phát từ việc quan sát các trace của agent:

1. Bắt đầu bằng việc đọc trace. Bạn sẽ học được nhiều điều chỉ từ việc quan sát cách agent của bạn đang hành xử và hình thành quan điểm về cách bạn muốn mọi thứ diễn ra.

1. Thêm đánh giá định tuyến trước. Mọi thứ khác đều là nhiễu nếu skill không bao giờ được tải.

1. Thêm lớp đánh giá kết quả và quỹ đạo. Những đánh giá này nên được truyền cảm hứng mạnh mẽ từ kết quả phân tích lỗi của bạn.

1. Chạy lại đường cơ sở không dùng skill khi các mô hình được nâng cấp. Các mô hình mới hơn hấp thụ các skill cũ hơn, để bạn biết nên bỏ điều gì.

---

Đọc thêm các bài viết như thế này trên [blog Langfuse](https://langfuse.com/blog).
