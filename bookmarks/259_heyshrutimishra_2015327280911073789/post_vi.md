# Tôi đã dành 40 giờ nghiên cứu Clawdbot. Đây là mọi điều họ không nói với bạn.

- **Tác giả:** Shruti (@heyshrutimishra)
- **Thời gian:** 2026-01-25 14:34:01 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/heyshrutimishra/status/2015327280911073789
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Clawdbot đang có mặt khắp nơi trên X lúc này.

Ảnh Mac Mini. Những tuyên bố mơ hồ kiểu "tôi đã tự động hóa mọi thứ". Mọi người gọi nó là "tương lai" mà không giải thích vì sao.

Tôi đã dành 40 giờ đào sâu vào tài liệu, phân tích các trường hợp sử dụng, xem các hướng dẫn và đọc mọi hướng dẫn triển khai mà tôi có thể tìm thấy.

Đây là những gì mọi người đang thổi phồng nhưng không ai thực sự giải thích, bao gồm cả những phần họ tiện tay bỏ qua.

### Clawdbot thực sự là gì (bằng tiếng Anh đơn giản)

![](image_02.jpg)

Hãy quên thuật ngữ kỹ thuật trong giây lát.

Clawdbot là Claude có thêm đôi tay.

Bạn biết cách bạn trò chuyện với Claude và nó đưa ra câu trả lời cho bạn chứ? Hãy tưởng tượng nếu Claude thực sự có thể thực thi những câu trả lời đó trên máy tính của bạn. Cài đặt phần mềm. Chạy script. Quản lý tệp. Giám sát trang web. Gửi email. Tất cả qua các lệnh văn bản đơn giản từ WhatsApp, Telegram hoặc iMessage.

Đó là một agent AI không chỉ suy nghĩ - nó hành động.

Hãy nghĩ theo cách này:

![](image_03.jpg)

AI thông thường: "Đây là cách bạn sẽ sắp xếp các tệp của mình"
Clawdbot: Đã sắp xếp xong các tệp của bạn trong lúc bạn đang đọc câu này

AI thông thường: "Bạn nên kiểm tra 10 nguồn này để xem tin tức thị trường"
Clawdbot: Đã cào xong chúng, tóm tắt chúng và nhắn cho bạn các điểm chính

Đây là điều mọi người muốn nói khi họ nói "AI tự trị". Nó không chỉ trả lời câu hỏi. Nó hoàn thành các tác vụ.

Điểm cần lưu ý? Một số tác vụ hoạt động ngay lập tức. Những tác vụ khác yêu cầu bạn phải xây dựng quá trình tự động hóa trước. Thêm về điều này ở bên dưới...

### Vì sao mọi người đang phát cuồng vì nó

Các lời chứng thực trên Twitter nghe gần như giả tạo:

"Dọn sạch 10.000 email khỏi hộp thư đến của tôi qua một đêm"

"Xây dựng toàn bộ trang web của tôi qua Telegram trong lúc xem Netflix"

"Nó tự mình tìm ra cách tích hợp Sora API"

"Tự động hóa 80% công việc của tôi trong 48 giờ"

Đây là điều khiến nó khác biệt với mọi công cụ AI khác:

![](image_04.jpg)

1. Nó chạy trên máy tính CỦA BẠN
Không phải trong một giao diện đám mây nào đó. Trên máy thật của bạn. Với quyền truy cập vào các tệp, ứng dụng và dữ liệu của bạn.

2. Bạn điều khiển nó từ bất cứ đâu
WhatsApp từ điện thoại của bạn. Telegram từ iPad của bạn. iMessage từ đồng hồ của bạn. Bạn không bị trói buộc vào một trình duyệt.

3. Nó có thể dùng BẤT KỲ ứng dụng nào trên máy tính của bạn
Ứng dụng email. Trình duyệt. Terminal. Script. Nếu bạn có thể làm thủ công, Clawdbot có khả năng làm điều đó một cách tự trị.

4. Nó có thể tự xây dựng công cụ cho chính mình
Đây là phần điên rồ. Bạn có thể yêu cầu nó tạo một "skill" (một quy trình có thể tái sử dụng), và với sự hướng dẫn đúng đắn, nó có thể viết mã, cài đặt và bắt đầu sử dụng nó.

Ai đó đã hỏi Clawdbot của họ: "Can you access my university course schedule?" ("Bạn có thể truy cập lịch học đại học của tôi không?")

Clawdbot trả lời: "No, but I can build a skill to do that. Give me a minute." ("Không, nhưng tôi có thể xây dựng một skill để làm điều đó. Cho tôi một phút.")

Với một số lần lặp lại và tinh chỉnh, nó đã tạo ra tích hợp đó.

Lưu ý quan trọng: Đây không phải phép thuật. Việc xây dựng các quy trình tự động hóa phức tạp vẫn đòi hỏi:

- Chỉ dẫn rõ ràng

- Hiểu điều gì là khả thi

- Kiểm tra và tinh chỉnh

- Đôi khi mất hàng giờ thiết lập

Nhưng khuôn khổ cho việc thực thi tự trị là có thật.

### Nó thực sự hoạt động như thế nào (Kiến trúc)

![](image_05.jpg)

### Đây là những gì đang diễn ra bên dưới:

Bạn gửi một tin nhắn qua WhatsApp, Telegram, Discord hoặc iMessage. Tin nhắn đó đi tới Gateway - một tiến trình duy nhất chạy trên máy tính của bạn, đóng vai trò trung tâm điều khiển.

Sau đó Gateway:

- Định tuyến yêu cầu của bạn tới Claude (qua API của Anthropic)

- Thực thi các lệnh trên máy tính của bạn

- Quản lý các kết nối tới các ứng dụng nhắn tin của bạn

- Xử lý các thao tác tệp và tự động hóa

Bạn có thể tương tác với nó qua:

- Các ứng dụng nhắn tin (WhatsApp, Telegram, v.v.) - Phổ biến nhất

- CLI (giao diện dòng lệnh) - Dành cho người dùng terminal

- Các ứng dụng macOS/iOS/Android - Giao diện gốc

- Chat UI (trình duyệt) - Bảng điều khiển trên web

Mọi thứ chạy cục bộ trên máy CỦA BẠN. Gateway là cầu nối giữa tin nhắn của bạn và khả năng của máy tính của bạn.

### Việc thiết lập thực tế (Không khó như vẻ ngoài của nó)

Trang GitHub trông đáng sợ. Các lệnh terminal. Các máy chủ MCP. Các cấu hình JSON.

Nhưng đây là sự thật: Việc thiết lập cơ bản mất 20-30 phút đối với người dùng kỹ thuật, 1-2 giờ đối với người dùng không chuyên về kỹ thuật.

Những gì bạn cần:

- Một máy Mac, PC Linux, hoặc Windows với WSL2

- Node.js đã được cài đặt (miễn phí, cài đặt trong 5 phút)

- Một API key của Anthropic (trả theo mức dùng, chi phí thay đổi theo mức sử dụng)

- WhatsApp, Telegram, iMessage, Discord hoặc Slack

Việc thiết lập thực tế:

![](image_06.jpg)

Trình hướng dẫn khởi tạo sẽ đưa bạn qua:

- Kết nối tới ứng dụng nhắn tin của bạn

- Thiết lập quyền

- Lệnh kiểm tra đầu tiên

Bài kiểm tra đầu tiên mà hầu hết mọi người thử:
"What files are in my downloads folder?" ("Có những tệp nào trong thư mục tải xuống của tôi?")

Clawdbot liệt kê chúng.

"Organize them by type." ("Sắp xếp chúng theo loại.")

Xong. PDF ở một thư mục, hình ảnh ở thư mục khác, tài liệu đã được phân loại.

Điều này hoạt động ngay lập tức. Không cần thiết lập thêm.

### Điều gì hoạt động NGAY LẬP TỨC so với điều gì đòi hỏi phải xây dựng

Đây là phần không ai giải thích rõ ràng.

Clawdbot có hai cấp độ khả năng:

CẤP ĐỘ 1: Hoạt động ngay khi mở hộp (Mất vài phút để thiết lập)

Những điều này hoạt động ngay khi bạn cài đặt Clawdbot:

✅ Quản lý tệp

- "Organize my downloads folder" ("Sắp xếp thư mục tải xuống của tôi")

- "Find all PDFs from last month" ("Tìm tất cả PDF từ tháng trước")

- "Backup my documents" ("Sao lưu tài liệu của tôi")

✅ Nghiên cứu cơ bản

- "Search for the latest news on [topic]" ("Tìm kiếm tin tức mới nhất về [chủ đề]")

- "Summarize these 5 articles" ("Tóm tắt 5 bài viết này") (dán các URL)

- "What's trending on [platform]?" ("Điều gì đang thịnh hành trên [nền tảng]?")

✅ Đọc lịch/email (nếu bạn đã thiết lập quyền truy cập CLI)

- "What's on my calendar today?" ("Hôm nay lịch của tôi có gì?")

- "Read my last 10 emails" ("Đọc 10 email gần nhất của tôi")

- "Search my email for [keyword]" ("Tìm kiếm email của tôi với [từ khóa]")

✅ Tự động hóa đơn giản

- "Run this script every morning at 8am" ("Chạy script này mỗi buổi sáng lúc 8 giờ")

- "Monitor this website for changes" ("Giám sát trang web này để phát hiện thay đổi")

- "Remind me when [file] is updated" ("Nhắc tôi khi [tệp] được cập nhật")

✅ Xử lý văn bản

- "Summarize this document" ("Tóm tắt tài liệu này")

- "Extract key points from this transcript" ("Trích xuất các điểm chính từ bản ghi này")

- "Convert this data to CSV" ("Chuyển đổi dữ liệu này sang CSV")

Đầu tư thời gian: Vài phút. Những điều này là tức thì hoặc gần như tức thì.

CẤP ĐỘ 2: Mạnh mẽ nhưng đòi hỏi phải xây dựng (Hàng giờ đến hàng ngày)

Những điều này đòi hỏi các skills tùy chỉnh, kết nối API và cấu hình:

⚠️ Quản lý email nâng cao

- Tự động phân loại hàng nghìn email

- Lọc và lưu trữ thông minh

- Xử lý dựa trên quy tắc tùy chỉnh

Yêu cầu: Thiết lập CLI cho ứng dụng email, các quy trình tùy chỉnh, kiểm tra

⚠️ Tự động hóa giao dịch/thị trường

- Giám sát giá theo thời gian thực

- Cảnh báo khối lượng bất thường

- Phân tích dữ liệu tự động

Yêu cầu: Quyền truy cập API tới các nhà cung cấp dữ liệu, các script giám sát tùy chỉnh, xác thực

![](image_07.jpg)

⚠️ Tự động hóa mạng xã hội

- Đăng bài đa nền tảng

- Theo dõi tương tác

- Giám sát thương hiệu

Yêu cầu: Quyền truy cập API mạng xã hội, các tích hợp tùy chỉnh, xử lý giới hạn tốc độ

⚠️ Các dự án mã phức tạp

- Xây dựng các ứng dụng hoàn chỉnh

- Quản lý các kho GitHub

- Kiểm tra và triển khai tự động

Yêu cầu: Thiết lập đúng đắn, yêu cầu rõ ràng, tinh chỉnh lặp đi lặp lại

⚠️ Các tích hợp tùy chỉnh

- Kết nối tới các hệ thống độc quyền

- Xây dựng các quy trình giữa nhiều ứng dụng

- Các pipeline dữ liệu nâng cao

Yêu cầu: Hiểu biết về API, phát triển skill tùy chỉnh, bảo trì

Đầu tư thời gian: Hàng giờ đến hàng ngày, tùy thuộc vào độ phức tạp.

### Bạn thực sự có thể làm gì với nó (Ví dụ thực tế)

Hãy để tôi cho bạn thấy điều gì thực sự có thể đạt được ở mỗi cấp độ:

Các trường hợp sử dụng ngay lập tức (Hoạt động hôm nay)

1. Sắp xếp tệp

Lệnh: "Organize my downloads folder by file type and date" ("Sắp xếp thư mục tải xuống của tôi theo loại tệp và ngày")

Điều gì xảy ra:

- Clawdbot quét thư mục tải xuống của bạn

- Tạo các thư mục theo loại (PDF, Hình ảnh, Tài liệu, v.v.)

- Di chuyển các tệp vào các thư mục phù hợp

- Có thể thêm các thư mục con theo ngày nếu được yêu cầu

Thời gian tiết kiệm: 20 phút phân loại thủ công → 10 giây

Kết quả thực tế: Điều này thực sự hoạt động ngay khi mở hộp.

2. Nghiên cứu & Tóm tắt cơ bản

Lệnh: "Find 10 recent articles about AI safety. Summarize the main concerns." ("Tìm 10 bài viết gần đây về an toàn AI. Tóm tắt các mối quan ngại chính.")

Điều gì xảy ra:

- Tìm kiếm trên web các bài viết gần đây

- Trích xuất nội dung chính

- Xác định các chủ đề chung

- Cung cấp bản tóm tắt có cấu trúc

Thời gian tiết kiệm: 1 giờ đọc → bản tóm tắt 5 phút

Kết quả thực tế: Hoạt động ngay lập tức với khả năng tìm kiếm web.

3. Quản lý lịch trình

Lệnh: "What's on my calendar tomorrow?" ("Ngày mai lịch của tôi có gì?")

Điều gì xảy ra:

- Kiểm tra lịch của bạn

- Liệt kê tất cả các sự kiện

- Có thể đưa ra ước tính thời gian chuẩn bị

- Xác định các xung đột

Thời gian tiết kiệm: Kiểm tra lịch thủ công → Tức thì

Lưu ý: Yêu cầu thiết lập quyền truy cập lịch trước (cấu hình một lần).

4. Xử lý tài liệu

Lệnh: "Extract all email addresses from these 20 PDFs" ("Trích xuất tất cả địa chỉ email từ 20 PDF này")

Điều gì xảy ra:

- Đọc từng PDF

- Xác định các mẫu email

- Biên soạn danh sách chính

- Loại bỏ các mục trùng lặp

Thời gian tiết kiệm: 2 giờ làm thủ công → 2 phút

Kết quả thực tế: Hoạt động ngay lập tức đối với các PDF dạng văn bản.

Các trường hợp sử dụng nâng cao (Đòi hỏi thiết lập)

Điều mọi người NGHĨ bạn có thể làm ngay lập tức:

❌ "Track unusual options activity and alert me in real-time" ("Theo dõi hoạt động quyền chọn bất thường và cảnh báo cho tôi theo thời gian thực")
❌ "Auto-post to 5 social platforms with optimized captions" ("Tự động đăng lên 5 nền tảng mạng xã hội với chú thích được tối ưu")
❌ "Monitor 100 competitors and analyze their strategies" ("Giám sát 100 đối thủ cạnh tranh và phân tích chiến lược của họ")

Điều bạn THỰC SỰ cần làm:

1. Xác định các nguồn dữ liệu (API nào, trang web nào)

1. Thiết lập xác thực (API key, mã thông báo truy cập)

1. Xây dựng skill giám sát (với sự giúp đỡ của Clawdbot, nhưng vẫn đòi hỏi công việc)

1. Kiểm tra và tinh chỉnh (xử lý các trường hợp biên, giới hạn tốc độ, lỗi)

1. Bảo trì (API thay đổi, skills cần cập nhật)

Ví dụ về quy trình nâng cao thực tế:

Mục tiêu: Giám sát các tài khoản Twitter cụ thể để tìm các bài đăng có tương tác cao

Bước 1: Thiết lập quyền truy cập Twitter API (30 phút - 2 giờ)
 Bước 2: Xây dựng skill giám sát với Clawdbot (1-2 giờ)
 Bước 3: Kiểm tra và tinh chỉnh ngưỡng cảnh báo (30 phút)
 Bước 4: Triển khai và giám sát (liên tục)

Tổng đầu tư thời gian: 2-4 giờ thiết lập ban đầu

Giá trị liên tục: Việc giám sát tự động chạy 24/7

Điều này LÀ khả thi. Nó KHÔNG phải là tức thì.

Nói về tự động hóa mạng xã hội, nếu bạn đặc biệt đang cố gắng tự động hóa việc tạo và đăng nội dung, hãy xem [Postey.ai](https://postey.ai/). Clawdbot xuất sắc trong tự động hóa máy tính nói chung, nhưng các công cụ như Postey xử lý quy trình riêng cho mạng xã hội (tạo chú thích, đăng đa nền tảng, lên lịch, phân tích) mà không đòi hỏi các skills tùy chỉnh hay quản lý API. Các công cụ khác nhau cho các công việc khác nhau.

### Kết quả thực tế mọi người đang đạt được

Hãy để tôi cho bạn thấy các lời chứng thực thực tế và làm rõ mỗi lời chứng thực thực sự đòi hỏi điều gì:

Từ @jdrhyne:
"Dọn sạch hơn 10.000 email khỏi hộp thư đến của tôi (giảm 45%!)"

![](image_08.jpg)

Điều này đòi hỏi:

- Thiết lập CLI cho ứng dụng email

- Các quy tắc lọc tùy chỉnh

- Vài giờ cấu hình ban đầu

- Nhưng sau đó: hoàn toàn tự động

Từ @davekiss:
"Xây dựng lại toàn bộ trang web của tôi qua Telegram trong lúc xem Netflix trên giường. Notion → Astro, 18 bài đăng đã được di chuyển, DNS đã chuyển sang Cloudflare. Chưa bao giờ mở laptop."

![](image_09.jpg)

Điều này đòi hỏi

- Kiến thức kỹ thuật sâu

- Hiểu biết về phát triển web

- Cấu trúc trang web hiện có để làm việc dựa trên đó

- Nhiều lần lặp lại và nhiều lệnh

- Người này là một lập trình viên, không phải người mới bắt đầu

Từ @tobi_bsf:
"Khoảng cách giữa 'điều tôi có thể tưởng tượng' và 'điều thực sự hoạt động' chưa bao giờ nhỏ hơn thế."

![](image_10.jpg)

Cách diễn giải trung thực: Điều này đúng NẾU bạn hiểu điều gì là khả thi và có thể truyền đạt rõ ràng các yêu cầu. Nếu bạn không biết mình cần gì, Clawdbot không thể đọc được suy nghĩ của bạn.

Từ @xMikeMickelson:
"Yêu cầu Clawdbot làm một video Sora2. Nó đã tự tìm ra cách xóa watermark, API key và quy trình."

![](image_11.jpg)

Điều này đòi hỏi:

- Quyền truy cập Sora API

- Hiểu biết về xử lý video

- Nhiều lần lặp lại

- Giải quyết vấn đề kỹ thuật

- Không phải là giải pháp một lệnh

Mẫu hình: Đây đều là những kết quả THẬT. Nhưng chúng không phải phép thuật. Chúng là kết quả của:

1. Yêu cầu rõ ràng

1. Hiểu biết kỹ thuật

1. Lặp lại và tinh chỉnh

1. Đầu tư thời gian

Clawdbot cực kỳ mạnh mẽ. Nó không phải là cây đũa phép.

### Thực tế về agent tự cải thiện

Đây là một trong những tính năng tuyệt vời nhất mà là THẬT:

Clawdbot có chức năng "heartbeat" (nhịp tim) - các lần kiểm tra định kỳ, trong đó nó có thể chủ động thông báo cho bạn về các cập nhật liên quan hoặc gợi ý các tối ưu hóa.

Theo những người dùng như @HixVAC: "Clawdbot kiểm tra trong các heartbeat!? Thích cách nó chủ động liên hệ."

Điều này có nghĩa gì trong thực tế:

- Bạn có thể cấu hình các lần kiểm tra định kỳ

- Clawdbot có thể đưa ra thông tin liên quan

- Có thể gợi ý cải thiện quy trình dựa trên các mẫu hình

Điều này KHÔNG có nghĩa là:

- Nó không liên tục theo dõi mọi việc bạn làm

- Nó không tự động tối ưu hóa mà không có đầu vào của bạn

- Bạn vẫn cần cấu hình những gì nó giám sát

Đó là sự hỗ trợ chủ động, không phải tự động hóa toàn tri.

### Nó không thể làm gì (Kiểm tra thực tế)

Hãy thẳng thắn một cách tàn nhẫn:

1. Nó không phải phép thuật
"Make my business successful" ("Làm cho doanh nghiệp của tôi thành công") sẽ không hiệu quả.
"Analyze my sales process and identify bottlenecks" ("Phân tích quy trình bán hàng của tôi và xác định các điểm nghẽn") có thể hiệu quả, với thiết lập đúng đắn.

2. Các tác vụ phức tạp đòi hỏi chỉ dẫn rõ ràng
Bạn càng cụ thể, kết quả bạn nhận được càng tốt.
Các yêu cầu mơ hồ nhận được kết quả mơ hồ.

3. Nó cần quyền truy cập đúng đắn
Không thể truy cập các tài khoản mà không có thông tin xác thực.
Không thể đột nhập vào các hệ thống.
Hoạt động trong phạm vi quyền của bạn.

4. Các tính năng nâng cao đòi hỏi phải xây dựng
Các ví dụ ấn tượng bạn thấy đã mất THỜI GIAN để thiết lập.
Các khả năng ngay khi mở hộp bị giới hạn hơn.
Nhưng TIỀM NĂNG là có thật.

5. Việc xác minh vẫn quan trọng
Đừng tin tưởng mù quáng vào các kết quả đầu ra cho các quyết định quan trọng.
AI có thể sai một cách tự tin.
Việc xem xét của con người vẫn rất quan trọng.

6. Chi phí API có thể cộng dồn
Sử dụng nhẹ: $10-30/tháng
Sử dụng trung bình: $30-70/tháng
Sử dụng nặng: $70-150/tháng

Đây là các ước tính dựa trên giá API của Anthropic. Chi phí thực tế của bạn sẽ thay đổi đáng kể tùy theo mức sử dụng. Hãy giám sát chặt chẽ trong tháng đầu tiên.

7. Độ phức tạp của thiết lập thay đổi
Nếu bạn có kỹ thuật: 20-30 phút
Nếu bạn không: 1-2 giờ với việc khắc phục sự cố
Nếu bạn không chuyên về kỹ thuật và muốn các tính năng nâng cao: Có thể cần sự giúp đỡ

8. Quyền riêng tư đòi hỏi sự cân nhắc
Bạn đang cấp cho một agent AI quyền truy cập máy tính.
Hãy đọc kỹ tài liệu bảo mật.
Hiểu những gì bạn đang chia sẻ.
Dùng chế độ ghép nối (pairing mode) để bảo mật DM.

### Thực tế về chi phí (Phân tích trung thực)

Chi phí thiết lập: $0 (mã nguồn mở)

Chi phí API: Trả theo mức dùng cho Anthropic

- Chi phí thay đổi rất nhiều tùy theo mức sử dụng

- Một người dùng báo cáo đã đốt hết $180M token [chú thích của người dịch: nguyên văn ghi "$180M tokens", có thể ý là 180 triệu token] (ví dụ cực đoan)

- Người dùng điển hình: $15-50/tháng

- Người dùng tự động hóa nặng: $50-150/tháng

Hãy giám sát việc sử dụng API của bạn cẩn thận trong tháng đầu tiên để hiểu chi phí THỰC TẾ của BẠN.

Đầu tư thời gian:

- Thiết lập cơ bản: 30 phút - 2 giờ

- Học hỏi: 2-4 giờ thử nghiệm

- Xây dựng các quy trình nâng cao: Hàng giờ đến hàng ngày cho mỗi quy trình

- Bảo trì: Liên tục khi nhu cầu thay đổi

Tính toán ROI:

Ví dụ: Bạn tiết kiệm 5 giờ mỗi tuần nhờ tự động hóa cơ bản

Với giá trị thời gian của bạn là $50/giờ:

- Giá trị thời gian: $250/tuần = $1.000/tháng

- Chi phí công cụ: ~$30/tháng

- Lợi ích ròng: $970/tháng

Ngay cả với $25/giờ, việc tiết kiệm 5 giờ mỗi tuần cũng đáng giá $500/tháng.

Công cụ có thể tự trả tiền cho chính nó nhanh chóng NẾU bạn thực sự sử dụng nó hiệu quả.

### Ai thực sự nên sử dụng điều này

HOÀN HẢO CHO (sẽ nhận được giá trị ngay lập tức):

- Các lập trình viên thoải mái với CLI

- Người dùng kỹ thuật thường xuyên tự động hóa

- Những người có các tác vụ lặp đi lặp lại cụ thể

- Những người sẵn sàng đầu tư thời gian thiết lập để đạt lợi ích lâu dài

- Những người tiên phong thích thử nghiệm

TỐT CHO (với sự kiên nhẫn):

- Người dùng bán kỹ thuật sẵn sàng học hỏi

- Những người có mục tiêu tự động hóa rõ ràng

- Những người có thể làm theo tài liệu

- Người dùng thoải mái với việc khắc phục sự cố

CHƯA PHÙ HỢP CHO:

- Người mới hoàn toàn với dòng lệnh

- Những người kỳ vọng tự động hóa nâng cao tức thì

- Những người không sẵn sàng đầu tư thời gian thiết lập

- Người dùng trong các môi trường được quản lý chặt chẽ với chính sách IT nghiêm ngặt

- Những người kỳ vọng sự hoàn hảo kiểu cắm là chạy

CÁC TRƯỜNG HỢP SỬ DỤNG CỤ THỂ HOẠT ĐỘNG TỐT:

Nhà giao dịch/Nhà nghiên cứu:

- Biên soạn nghiên cứu thị trường

- Tổng hợp tin tức

- Trích xuất dữ liệu

- Sắp xếp tệp

- Quản lý lịch

- (Giám sát nâng cao đòi hỏi xây dựng tùy chỉnh)

Nhà sáng tạo nội dung:

- Tự động hóa nghiên cứu

- Biên soạn ý tưởng nội dung

- Quản lý tệp

- Theo dõi lịch trình

- (Tự động hóa mạng xã hội đầy đủ đòi hỏi xây dựng hoặc dùng Postey)

Lập trình viên:

- Đánh giá mã

- Tạo tài liệu

- Tự động hóa kiểm tra

- Quy trình triển khai

- (Tất cả đều đòi hỏi thiết lập đúng đắn)

Chủ agency:

- Quản lý liên lạc với khách hàng

- Tạo báo cáo

- Sắp xếp dữ liệu

- Biên soạn nghiên cứu

- (Tích hợp CRM đòi hỏi công việc tùy chỉnh)

### Bức tranh lớn hơn (Vì sao điều này quan trọng)

Clawdbot không chỉ là một công cụ năng suất.

Nó là một bản xem trước về cách tất cả chúng ta sẽ làm việc trong 2-3 năm nữa.

Hãy nghĩ về điều đó:

2020: AI có thể viết văn bản
 2023: AI có thể tạo hình ảnh
 2024: AI có thể viết mã
 2025: AI có thể thực thi một cách tự trị (với thiết lập đúng đắn)
 2027: Việc thực thi bằng AI trở thành tiêu chuẩn

Chúng ta đang chuyển từ "AI hỗ trợ" sang "AI hành động".

Những người học cách làm việc với các agent tự trị NGAY BÂY GIỜ đang xây dựng trí nhớ cơ bắp cho tương lai của công việc.

Nó giống như học bảng tính vào năm 1985 hoặc công cụ tìm kiếm vào năm 1998.

Những người tiên phong không chỉ tiết kiệm thời gian hôm nay.

Họ đang phát triển sự thành thạo trong một kỹ năng sẽ trở nên bắt buộc trong 5 năm nữa.

Nhưng đây là sự thật trung thực:

Hầu hết mọi người sẽ không đầu tư thời gian để học điều này đúng cách.

Họ sẽ thử một lần, bực bội khi nó không ngay lập tức giải quyết mọi thứ, và bỏ cuộc.

Lợi thế thực sự thuộc về những người:

1. Bắt đầu với các trường hợp sử dụng đơn giản

1. Xây dựng độ phức tạp dần dần

1. Đầu tư thời gian học điều gì là khả thi

1. Lặp lại và tinh chỉnh các quy trình

1. Duy trì sự nhất quán

Đó là nhóm sẽ tăng năng suất lên 10 lần.

Phần còn lại vẫn sẽ thủ công sắp xếp thư mục tải xuống vào năm 2027.

### Cách bắt đầu (Các bước tiếp theo thực tế)

Bước 1: Cài đặt (Dự trù 30-60 phút)
Truy cập docs.clawd.bot
Làm theo hướng dẫn bắt đầu nhanh
Đừng bỏ qua tài liệu

Bước 2: Bắt đầu ĐƠN GIẢN (Điều này rất quan trọng)
Đừng cố tự động hóa toàn bộ doanh nghiệp của bạn vào ngày đầu tiên.

Bắt đầu với MỘT tác vụ gây khó chịu:

- "Organize my downloads folder" ("Sắp xếp thư mục tải xuống của tôi")

- "What's on my calendar today?" ("Hôm nay lịch của tôi có gì?")

- "Find all PDFs from last month" ("Tìm tất cả PDF từ tháng trước")

Đạt được một chiến thắng. Xây dựng sự tự tin.

Bước 3: Học điều gì là khả thi
Đọc tài liệu về skills
Tham gia cộng đồng Discord
Xem những gì người khác đã xây dựng
Hiểu khuôn khổ

Bước 4: Xây dựng một quy trình tự động hóa có ý nghĩa
Chọn một việc bạn làm hàng tuần mà lặp đi lặp lại
Đầu tư thời gian thiết lập nó đúng cách
Kiểm tra và tinh chỉnh nó
Để nó chạy và tiết kiệm thời gian cho bạn

Bước 5: Mở rộng dần dần
Một khi bạn có một quy trình tự động hóa đang hoạt động, hãy thêm một quy trình nữa
Mỗi thành công xây dựng dựa trên việc học trước đó
Độ phức tạp cộng dồn theo thời gian

Bước 6: Tham gia cộng đồng
Discord: Cộng đồng tích cực chia sẻ các quy trình
X/Twitter: Theo dõi @clawdbot để cập nhật
GitHub: Đóng góp nếu bạn có kỹ thuật
Học từ các triển khai của người khác

### Điều không ai nói với bạn (Thực tế trung thực)

1. Đường cong học tập là có thật
Quy trình tự động hóa đầu tiên: Có thể mất 2 giờ
Quy trình tự động hóa thứ hai: Có thể mất 1 giờ
Quy trình tự động hóa thứ mười: Có thể mất 20 phút

Nó trở nên dễ dàng hơn, nhưng CÓ một đường cong.

2. Không phải mọi thứ đều dễ tự động hóa
Một số tác vụ chỉ đơn giản là khó tự động hóa
Một số quy trình đòi hỏi quá nhiều phán đoán của con người
Hãy chọn những trận chiến của bạn

3. Bảo trì là liên tục
API thay đổi
Trang web được thiết kế lại
Skills bị hỏng
Bạn cần bảo trì những gì bạn xây dựng

4. Sự thổi phồng vừa là thật VỪA bị phóng đại
Đúng, nó cực kỳ mạnh mẽ
Không, nó không phải phép thuật tức thì
Sự thật nằm ở đâu đó ở giữa

5. Kết quả của bạn sẽ khác nhau
Người dùng kỹ thuật: Kết quả tuyệt vời nhanh chóng
Người dùng không chuyên về kỹ thuật: Chậm hơn nhưng vẫn có giá trị
Trải nghiệm của bạn SẼ khác nhau

6. Nó đáng giá NẾU bạn cam kết
Những nỗ lực nửa vời sẽ không hiệu quả
Sự cam kết đầy đủ mang lại lợi ích to lớn
Hãy quyết định bạn thuộc phe nào

### Suy nghĩ cuối cùng (Sự thật không tô vẽ)

Tôi bắt đầu nghiên cứu này với sự hoài nghi.

"Lại một công cụ AI nữa" tôi nghĩ. "Có lẽ bị thổi phồng quá mức."

40 giờ sau, đây là điều tôi thực sự tin:

Clawdbot thực sự có ý nghĩa.

Nó không hoàn hảo. Nó không phải phép thuật. Nó đòi hỏi công việc.

Nhưng lời hứa cốt lõi là có thật:

Một trợ lý AI không chỉ trả lời câu hỏi—nó hoàn thành các tác vụ.

Những người gọi nó là "cách mạng" không sai.

Nhưng những người gọi nó là "cắm là chạy" cũng không đúng.

Nó mạnh mẽ. Nó phức tạp. Nó đòi hỏi đầu tư.

Ai chiến thắng với Clawdbot:

- Những người bắt đầu đơn giản

- Những người học dần dần

- Những người lặp lại và tinh chỉnh

- Những người duy trì sự nhất quán

- Những người thực sự bỏ công sức vào

Ai gặp khó khăn với Clawdbot:

- Những người kỳ vọng phép thuật tức thì

- Những người không sẵn sàng học hỏi

- Những người bỏ cuộc sau một thất bại

- Những người không đọc tài liệu

- Những người so sánh ngày 1 của họ với ngày 100 của người khác

Câu hỏi không phải là liệu các agent AI tự trị có trở thành tiêu chuẩn hay không.

Chúng sẽ trở thành.

Câu hỏi là: Bạn muốn học ngay bây giờ khi vẫn còn sớm, hay đuổi theo trong 2 năm nữa khi mọi người khác đã xây dựng xong các quy trình của họ?

Thời điểm tốt nhất để bắt đầu là năm ngoái.

Thời điểm tốt thứ hai là hôm nay.

Nhưng chỉ khi bạn sẵn sàng thực sự học nó đúng cách.

Hãy thử Clawdbot: docs.clawd.bot

Học tự động hóa mạng xã hội hỗ trợ bởi AI tại [Postey.ai](https://postey.ai/) - được xây dựng chuyên biệt cho  Công cụ khác, trường hợp sử dụng khác, cùng một tương lai tự trị. [chú thích của người dịch: câu gốc bị thiếu đoạn sau "purpose-built for"]

Tác vụ đầu tiên bạn muốn tự động hóa là gì? Hãy trả lời trên X  @heyshrutimishra - Tôi đang ghi lại hành trình Clawdbot của chính mình và chia sẻ điều gì thực sự hoạt động.
