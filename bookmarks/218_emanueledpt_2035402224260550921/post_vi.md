# Cách xây dựng UI tuyệt đẹp với Codex

- **Tác giả:** Emanuele Di Pietro (@emanueledpt)
- **Thời gian:** 2026-03-22 00:04:40 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/emanueledpt/status/2035402224260550921
- **Loại:** article

![Ảnh bìa](image_01.jpg)

### GPT-5.4 có thể xây dựng frontend đẹp. Nhưng chỉ khi bạn biết cách yêu cầu.

Kết quả tốt hơn bắt đầu từ ràng buộc chặt hơn, hình tham chiếu trực quan và nội dung thật.

Đây là cách xây dựng frontend có chủ đích với GPT-5.4.

### Vì sao GPT-5.4 mặc định cho ra thứ chung chung

Không có chỉ dẫn cụ thể, mọi mô hình đều mặc định dùng những mẫu phổ biến nhất mà nó thấy trong quá trình huấn luyện.

Lưới thẻ chung chung. Phân cấp thị giác yếu. Bố cục an toàn, dễ quên.

GPT-5.4 tốt hơn đáng kể ở công việc frontend.

Nó tạo ra UI tham vọng hơn về mặt thị giác, hiểu hình ảnh một cách tự nhiên, và có thể dùng các công cụ như Playwright để tự kiểm chứng và tinh chỉnh kết quả của mình.

Nhưng nó vẫn cần định hướng. Mô hình chỉ có chủ đích đến mức prompt của bạn có chủ đích.

### Bắt đầu từ đây: 4 nền tảng

→ Đặt mức reasoning ở low hoặc medium
Nghe ngược đời, nhưng nó cho kết quả mạnh hơn. Giữ mô hình nhanh và tập trung.

→ Xác định hệ thống thiết kế ngay từ đầu
Kiểu chữ, bảng màu, quy tắc bố cục. Trước bất kỳ đoạn code nào.

→ Cung cấp hình tham chiếu trực quan
Một ảnh chụp màn hình, một mood board, bất cứ thứ gì. Mô hình suy ra nhịp điệu, khoảng cách và tỉ lệ từ hình ảnh.

→ Cho nó nội dung thật
Văn bản thật, bối cảnh sản phẩm thật. Văn bản giữ chỗ tạo ra tư duy giữ chỗ.

### Những quy tắc thiết kế thực sự hiệu quả

Ràng buộc mô hình thật chặt. Prompt khởi đầu của chính OpenAI gồm những quy tắc như:

→ Một bố cục duy nhất — khung nhìn đầu tiên phải đọc như một bố cục thống nhất

→ Không dùng thẻ trong hero. Tuyệt đối không.

→ Thương hiệu trước — tên sản phẩm phải ở cấp độ hero trên các trang có thương hiệu

→ Hero tràn viền theo mặc định trên landing page

→ Tối đa hai kiểu chữ. Một màu nhấn.

→ Mỗi section một nhiệm vụ. Một mục đích. Một điểm cần nhớ.

Kiểm tra quyết định: nếu bạn bỏ hình hero đi mà trang vẫn ổn, thì hình đó quá yếu.

### Cấu trúc trang như một câu chuyện

Trước khi xây dựng, hãy viết ba thứ:

→ Luận điểm thị giác — một câu về tâm trạng và năng lượng

→ Kế hoạch nội dung — hero, hỗ trợ, chi tiết, CTA cuối cùng

→ Luận điểm tương tác — 2-3 ý tưởng chuyển động

Sau đó làm theo trình tự này:

1. Hero — thiết lập bản sắc và lời hứa

2. Hình ảnh hỗ trợ — cho thấy bối cảnh

3. Chi tiết sản phẩm — giải thích thứ được chào bán

4. Bằng chứng xã hội — xây dựng uy tín

5. CTA cuối cùng — chuyển đổi

Mỗi section có một nhiệm vụ. Nếu một section đang cố làm hai việc, hãy cắt một việc.

### App so với landing page

Với app và dashboard, các quy tắc khác được áp dụng. Mặc định theo sự tiết chế kiểu Linear:

→ Phân cấp bề mặt điềm tĩnh

→ Kiểu chữ và khoảng cách mạnh

→ Ít màu sắc

→ Thông tin dày đặc nhưng dễ đọc

→ Chỉ dùng thẻ khi thẻ CHÍNH LÀ tương tác

Tránh khảm thẻ dashboard, viền dày ở mọi vùng, gradient trang trí, nhiều màu nhấn cạnh tranh nhau.

Kiểm tra quyết định: nếu một người vận hành chỉ quét qua các tiêu đề, nhãn và con số — họ có hiểu trang ngay lập tức không?

### Chuyển động: tung ra 2-3, không phải 10

Chuyển động tạo sự hiện diện và phân cấp. Không phải tiếng ồn.

Chọn ba chuyển động có chủ đích và cam kết với chúng:

→ Một trình tự xuất hiện trong hero

→ Một hiệu ứng gắn với cuộn trang hoặc dính cố định

→ Một hiệu ứng hover, hiện ra, hoặc chuyển đổi bố cục

Framer Motion là stack được khuyến nghị. Nếu một chuyển động chỉ để trang trí, hãy bỏ nó đi.

### Skill frontend

OpenAI đã phát hành một skill mã nguồn mở mã hóa tất cả những điều này thành một lớp prompt có thể tái sử dụng.

Cài đặt nó bằng:

$skill-installer frontend-skill

[Cài đặt skill frontend bằng lệnh trên.]

Nó buộc mô hình xác định luận điểm thị giác, kế hoạch nội dung và luận điểm tương tác trước khi chạm vào bất kỳ đoạn code nào. Đáng chạy trước lần xây dựng tiếp theo của bạn.

### Tóm tắt

GPT-5.4 có thể tạo ra frontend thực sự tốt. Nhưng chỉ khi bạn:

→ Ràng buộc hệ thống bố cục ngay từ đầu

→ Cho nó hình tham chiếu trực quan để làm việc

→ Cấu trúc trang như một câu chuyện, không phải một tài liệu

→ Dùng nội dung thật, không phải nội dung giữ chỗ

→ Giữ reasoning ở low hoặc medium

Mô hình có năng lực. Prompt chính là bản tóm tắt thiết kế.

Điều đầu tiên bạn đang xây dựng với nó là gì? 👇

Bài viết đầy đủ tại đây:
https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4
