# Lớp học chuyên sâu OpenClaw cho người mới bắt đầu (hướng dẫn đầy đủ)

- **Tác giả:** Corey Ganim (@coreyganim)
- **Thời gian:** 2026-03-06 19:06:11 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/coreyganim/status/2029891287046909994
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Hầu hết mọi người dùng AI như một chatbot.

Mở trình duyệt, hỏi một câu, sao chép-dán câu trả lời đi nơi khác.

Nhưng nếu AI của bạn thực sự có thể làm mọi việc thì sao?

Gửi email, cập nhật lịch của bạn, nghiên cứu ai đó trước một cuộc họp, soạn nội dung, quản lý các tác vụ của bạn.

Tất cả từ một tin nhắn văn bản trên điện thoại của bạn.

Đó là những gì OpenClaw làm. Nó biến AI thành một trợ lý cá nhân mà bạn có thể nhắn tin từ bất cứ đâu, với quyền truy cập công cụ thực sự, không chỉ trò chuyện.

Tôi đã chạy nó nhiều tháng. Đây là mọi thứ bạn cần biết.

PS: Tôi đang tổ chức một workshop tên 48 Hour AI ở Nashville. Hai ngày. 25 chủ doanh nghiệp. Bạn ra về với một hệ điều hành AI đã cài đặt đầy đủ, được xây dựng riêng cho doanh nghiệp của bạn.

[Chi tiết và đơn đăng ký tại đây.](https://docs.google.com/document/d/1WPZK819MjYq86hn2QF6Nm70o8XrEJoLPnkec-MvMMds/edit?usp=sharing)

-----------------------------------------

## OpenClaw là gì (Và tại sao bạn nên quan tâm)?

OpenClaw là một công cụ miễn phí, mã nguồn mở biến Claude thành một trợ lý AI cá nhân mà bạn có thể nhắn tin từ bất cứ đâu.

Đây là phiên bản đơn giản: Bạn cài OpenClaw trên máy tính của bạn (hoặc một máy chủ). Nó kết nối với các ứng dụng nhắn tin của bạn như WhatsApp, Telegram, Discord, iMessage hoặc Signal.

Sau đó bạn có thể nhắn tin cho trợ lý AI của mình giống như bạn nhắn cho một người bạn, và nó phản hồi với năng lực thực sự, không chỉ trò chuyện.

### Tại sao điều này quan trọng với người dùng không chuyên kỹ thuật:

Hầu hết các công cụ AI sống trong một tab trình duyệt. Bạn phải đến với chúng. OpenClaw đảo ngược điều đó. AI của bạn đến với bạn, bất cứ nơi nào bạn đã ở.

Đang xếp hàng ở cửa hàng tạp hóa? Nhắn tin cho trợ lý của bạn để kiểm tra lịch và đổi lịch một cuộc họp.

Đang lái xe về nhà? Gửi một ghi chú thoại bảo nó soạn email cho một khách hàng.

Nằm trên giường trước khi ngủ? Bảo nó nghiên cứu những người tham dự cuộc họp ngày mai và gửi cho bạn một bản tóm tắt.

AI trở nên bao quanh bạn. Nó chỉ ở đó, sẵn sàng giúp đỡ, trong các ứng dụng bạn đã dùng mỗi ngày.

### Những điều chính khiến OpenClaw khác biệt:

1. Tự lưu trữ nghĩa là bạn sở hữu dữ liệu của mình. Không giống các dịch vụ AI đám mây, OpenClaw chạy trên máy tính của chính bạn. Các cuộc trò chuyện, file và dữ liệu kinh doanh của bạn không bao giờ rời khỏi sự kiểm soát của bạn. Với bất kỳ ai xử lý thông tin khách hàng nhạy cảm hoặc dữ liệu kinh doanh độc quyền, điều này quan trọng.

1. Đa kênh nghĩa là một trợ lý, nhiều ứng dụng. Kết nối WhatsApp VÀ Telegram VÀ Discord VÀ iMessage cùng lúc. Cùng một trợ lý, cùng bộ nhớ, truy cập được từ bất kỳ ứng dụng nào bạn thích vào lúc đó.

1. Quyền truy cập công cụ nghĩa là nó thực sự có thể làm mọi việc. AI thông thường chỉ có thể nói. OpenClaw có thể duyệt web, chạy lệnh, quản lý file, điều khiển ứng dụng, gửi tin nhắn và tương tác với hàng chục công cụ khác. Đó là sự khác biệt giữa một cố vấn và một nhân viên.

1. Mã nguồn mở nghĩa là không bị khóa vào nhà cung cấp. Nó miễn phí để dùng, mã nguồn công khai, và có một cộng đồng tích cực xây dựng các tính năng và tích hợp mới. Bạn không phụ thuộc vào lộ trình hay thay đổi giá của một công ty.

## Cách thiết lập (Phiên bản không chuyên kỹ thuật)

Tôi sẽ thành thật: thiết lập OpenClaw đòi hỏi bạn thoải mái phần nào với terminal của máy tính (cửa sổ đen nơi bạn gõ lệnh). Nhưng nó không đáng sợ như nghe có vẻ, và tôi sẽ hướng dẫn bạn chính xác phải làm gì.

Những gì bạn cần trước khi bắt đầu:

- Một máy tính Mac hoặc Windows (hoặc Linux nếu bạn rành kỹ thuật)

- Node.js phiên bản 22 hoặc mới hơn (phần mềm miễn phí, cài trong 2 phút từ nodejs.org)

- Một API key từ Anthropic (công ty làm ra Claude)

Lấy API key Anthropic của bạn:

1. Vào console.anthropic.com và tạo một tài khoản

1. Thêm phương thức thanh toán (bạn sẽ trả theo mức sử dụng, thường $5-20/tháng cho mức dùng bình thường)

1. Tạo một API key và sao chép nó tới nơi an toàn

Cài đặt OpenClaw:

Mở terminal của bạn (trên Mac, tìm "Terminal" trong Spotlight) và gõ:

```
npm install -g @openclaw/openclaw
```

Bản dịch: cài đặt gói OpenClaw toàn cục bằng npm.

Sau đó chạy trình hướng dẫn thiết lập:

```
openclaw setup

```

Bản dịch: chạy lệnh thiết lập OpenClaw.

Trình hướng dẫn đưa bạn qua mọi thứ: nhập API key của bạn, chọn ứng dụng nhắn tin nào để kết nối, và đặt các tùy chọn cơ bản.

Cuối cùng, khởi động Gateway:

```
openclaw gateway

```

Bản dịch: khởi động Gateway của OpenClaw.

Vậy là xong. OpenClaw giờ đang chạy trên máy tính của bạn.

Kết nối ứng dụng nhắn tin đầu tiên của bạn:

Với hầu hết mọi người, tôi khuyên bắt đầu với Telegram. Đây là lý do:

- Thiết lập mất 2 phút (chỉ cần tạo một bot và dán token)

- Không cần liên kết số điện thoại hay quét mã QR

- Hoạt động ngay lập tức

- Tuyệt vời để thử nghiệm trước khi kết nối các ứng dụng chính của bạn

WhatsApp là lựa chọn phổ biến nhất về lâu dài, nhưng nó đòi hỏi quét mã QR để liên kết tài khoản của bạn, tương tự WhatsApp Web. Trình hướng dẫn thiết lập sẽ hướng dẫn bạn qua việc này.

## Bảo mật: Giữ trợ lý AI của bạn an toàn

Điều này quan trọng. Bạn đang trao cho một trợ lý AI quyền truy cập thực sự vào tài khoản và dữ liệu của bạn. Đây là cách làm điều đó an toàn.

Quy tắc 1: Luôn dùng xác thực.

OpenClaw yêu cầu mật khẩu hoặc token theo mặc định. Không bao giờ tắt điều này. Nó ngăn người lạ gửi lệnh cho trợ lý của bạn.

Quy tắc 2: Hạn chế ai có thể nhắn tin cho bot của bạn.

Ngay khi cài xong, trợ lý của bạn sẽ phản hồi bất kỳ ai nhắn tin cho nó. Điều đó nguy hiểm. Hãy khóa nó để chỉ chấp nhận tin nhắn từ số điện thoại của chính bạn hoặc các liên hệ đáng tin cậy cụ thể.

Trình hướng dẫn thiết lập giúp bạn cấu hình điều này, nhưng khái niệm thì đơn giản: tạo một "allowlist" gồm các số điện thoại hoặc tên người dùng được phép tương tác với trợ lý của bạn.

Quy tắc 3: Giữ nó ở local theo mặc định.

OpenClaw chỉ lắng nghe trên máy tính local của bạn theo mặc định. Nó không bị phơi ra internet. Nếu bạn muốn truy cập nó từ xa (như từ điện thoại khi bạn xa nhà), hãy dùng một phương pháp an toàn như Tailscale (một dịch vụ VPN miễn phí, dễ dùng) thay vì mở cổng trực tiếp.

Quy tắc 4: Chạy kiểm tra bảo mật thường xuyên.

OpenClaw có một lệnh tích hợp kiểm tra các vấn đề bảo mật thường gặp:

```
openclaw security audit

```

Bản dịch: chạy kiểm tra bảo mật của OpenClaw.

Chạy lệnh này sau bất kỳ thay đổi cấu hình nào. Nó đánh dấu các vấn đề và có thể tự động sửa nhiều vấn đề trong số đó.

Quy tắc 5: Coi nó là cá nhân, không chia sẻ.

OpenClaw được thiết kế cho một người (hoặc một hộ gia đình/đội đáng tin cậy). Đừng chia sẻ quyền truy cập với những người bạn không hoàn toàn tin tưởng. Mỗi người có thể nhắn tin cho trợ lý của bạn đều có cùng mức truy cập như bạn.

## OpenClaw thực sự có thể làm gì?

Khi đã chạy, trợ lý AI của bạn có được năng lực nghiêm túc. Đây là phân tích chi tiết:

1. Phản hồi trên mọi ứng dụng nhắn tin của bạn

WhatsApp, Telegram, Discord, iMessage, Signal, Slack, Google Chat và nhiều hơn nữa. Bạn nhắn tin từ bất kỳ ứng dụng nào, và trợ lý phản hồi trong chính ứng dụng đó. Không cần chuyển ứng dụng.

Chỉ riêng điều này đã có giá trị. Thay vì mở trình duyệt và vào Claude, bạn chỉ cần nhắn tin. Ma sát biến mất.

2. Duyệt web và làm nghiên cứu

Trợ lý của bạn có thể mở trang web, đọc nội dung, tìm kiếm Google và tổng hợp thông tin. Cần biết một công ty làm gì trước cuộc gọi bán hàng? Hỏi trợ lý của bạn. Muốn tóm tắt tin tức mới nhất về một chủ đề? Nhắn tin cho nó.

3. Quản lý file và tài liệu

Tạo tài liệu, sắp xếp thư mục, chuyển đổi định dạng file, nén hình ảnh. Trợ lý của bạn có quyền truy cập hệ thống file của bạn (trong giới hạn bạn đặt ra) và có thể thao tác file thay bạn.

4. Điều khiển trình duyệt của bạn

Cần điền một biểu mẫu? Điều hướng một trang web phức tạp? Chụp màn hình một trang? Trợ lý của bạn có thể điều khiển trình duyệt web, nhìn thấy những gì trên màn hình và tương tác với nó giống như bạn sẽ làm.

5. Kết nối với các ứng dụng của bạn qua "Skills"

Skills là các bộ hướng dẫn dựng sẵn dạy trợ lý của bạn cách sử dụng các công cụ cụ thể. Có cả một chợ skills do cộng đồng tạo cho những thứ như:

- Google Workspace (Gmail, Calendar, Drive, Docs, Sheets)

- Notion

- Todoist

- Slack

- Tạo hình ảnh

- Cuộc gọi thoại

- Và hàng chục thứ khác

Cài một skill là một lệnh. Khi đã cài, trợ lý của bạn biết cách sử dụng công cụ đó.

6. Chạy theo lịch trình

Thiết lập các tác vụ tự động chạy vào thời điểm cụ thể. Mỗi sáng lúc 6 giờ, bảo trợ lý kiểm tra lịch của bạn, tóm tắt các cuộc họp hôm nay và gửi cho bạn một bản tóm tắt. Mỗi thứ Sáu lúc 5 giờ chiều, bảo nó tổng hợp bản tóm tắt hàng tuần về các tác vụ đã hoàn thành.

7. Kết nối với điện thoại của bạn

Điều này mạnh mẽ. Bạn có thể cài một ứng dụng đồng hành trên iPhone hoặc Android liên kết với thiết lập OpenClaw của bạn. Trợ lý của bạn sau đó có thể:

- Chụp ảnh bằng camera điện thoại của bạn

- Chụp màn hình điện thoại của bạn

- Gửi thông báo đẩy

- Lấy vị trí hiện tại của bạn

- Chạy lệnh trên thiết bị di động của bạn

Điều này biến điện thoại của bạn thành phần mở rộng của trợ lý AI của bạn.

## Các trường hợp sử dụng thực tế từ quy trình làm việc của tôi

Lý thuyết thì hay, nhưng đây là những gì tôi thực sự dùng OpenClaw mỗi ngày:

1. Chuẩn bị họp tự động

Tôi có nhiều cuộc gọi với những người tôi chưa từng nói chuyện trước đây. Trước OpenClaw, tôi sẽ vội vàng nghiên cứu họ 5 phút trước cuộc gọi, hoặc cứ ứng biến.

Giờ, trợ lý của tôi tự động theo dõi lịch của tôi. Khi nó thấy một cuộc gọi với ai đó mới (ai đó tôi chưa gặp trước đây), nó:

- Tra cứu hồ sơ LinkedIn của họ

- Nghiên cứu công ty của họ

- Tìm bất kỳ tin tức hoặc nội dung gần đây nào họ đã đăng

- Kiểm tra xem chúng tôi có mối liên hệ chung nào không

- Tổng hợp mọi thứ thành một tài liệu tóm tắt một trang

- Lưu nó vào Google Drive của tôi

- Gửi cho tôi thông báo kèm link

Tất cả điều này diễn ra tự động, 30 phút trước cuộc gọi. Tôi bước vào mọi cuộc họp đã chuẩn bị sẵn.

2. Tạo nội dung từ điện thoại của tôi

Tôi đăng nội dung hàng ngày, nghĩa là tôi luôn viết. Với OpenClaw, tôi có thể nhắn tin một thứ như:

"Viết một bài viết X về cách thiết lập Claude Cowork cho người mới bắt đầu"

Trợ lý của tôi sau đó:

- Nghiên cứu chủ đề (kiểm tra tài liệu chính thức, bài viết gần đây, câu hỏi thường gặp)

- Viết một bài đầy đủ 800-1000 từ bằng giọng của tôi

- Tạo nhiều lựa chọn tiêu đề

- Tạo hình ảnh thumbnail

- Tải mọi thứ lên Google Drive

- Gửi cho tôi link để xem xét

Tôi chỉnh sửa nhanh, và nó sẵn sàng để đăng. Việc từng mất 2-3 giờ giờ mất 20 phút xem xét và trau chuốt.

3. Phân loại email và tác vụ

Mỗi sáng, trợ lý của tôi kéo các tác vụ đến hạn hôm nay và phân loại chúng:

- Các tác vụ nó có thể hoàn thành cho tôi (như soạn nội dung)

- Các tác vụ nó có thể giúp (như nghiên cứu hoặc chuẩn bị)

- Các tác vụ đòi hỏi tôi trực tiếp tham gia (như cuộc gọi hoặc quyết định)

Sau đó nó soạn những gì nó có thể và gửi cho tôi một bản tóm tắt. Tôi xem xét, phê duyệt và tiếp tục. Buổi sáng của tôi giờ là về việc xem xét công việc AI đã hoàn thành thay vì bắt đầu mọi thứ từ đầu.

4. Tiếp cận khách mời podcast

Tôi dẫn một podcast và liên tục cần tìm và chào mời các khách mời tiềm năng. Tôi đưa cho trợ lý của mình một danh sách các kênh YouTube hoặc podcast trong ngách của tôi. Nó:

- Nghiên cứu từng nhà sáng tạo

- Tìm thông tin liên hệ của họ (email, LinkedIn, v.v.)

- Xem/đọc nội dung gần đây của họ để hiểu góc nhìn của họ

- Viết email chào mời cá nhân hóa bằng mẫu đã được chứng minh của tôi

- Lưu mỗi email chào mời dưới dạng bản nháp Gmail sẵn sàng gửi

Tôi xem xét các bản nháp, chỉnh sửa nếu cần và bấm gửi. Mười email chào mời cá nhân hóa từng mất hàng giờ giờ mất 15 phút xem xét.

5. Cuộc gọi thoại và theo dõi

Qua tích hợp Twilio, trợ lý của tôi thực sự có thể thực hiện cuộc gọi điện thoại. Tôi đã dùng điều này cho:

- Nhắc lịch hẹn tự động cho khách hàng

- Cuộc gọi theo dõi sau khi ai đó tải lead magnet

- Kiểm tra thoại nhanh mà nếu không sẽ bị bỏ sót

Trợ lý dùng chuyển văn bản thành giọng nói cho tin nhắn gửi đi và có thể chép lại phản hồi.

6. Nghiên cứu nhanh khi đang di chuyển

Điều này diễn ra nhiều lần mỗi ngày. Tôi đang trong một cuộc trò chuyện và cần tham chiếu điều gì đó. Thay vì dừng lại để tra cứu, tôi nhắn tin cho trợ lý của mình:

"Giá gói team của Notion là bao nhiêu?" "Tìm cho tôi số tập nơi chúng ta thảo luận chủ đề X" "Công ty và vai trò của [tên người] là gì?"

Tôi nhận được câu trả lời trong vài giây mà không làm gián đoạn dòng chảy của mình.

## Các câu hỏi thường gặp

Tôi có cần giữ máy tính chạy không?

Có, nếu bạn đang chạy OpenClaw trên laptop hoặc máy tính để bàn của mình. Gateway cần đang chạy để nhận và phản hồi tin nhắn. Hầu hết mọi người hoặc:

- Chạy nó trên Mac Mini hoặc laptop cũ luôn bật

- Chạy nó trên một máy chủ đám mây nhỏ (DigitalOcean, v.v.) với $5-10/tháng

- Dùng Raspberry Pi

Nếu máy tính của bạn ngủ, bạn sẽ không nhận được phản hồi cho đến khi nó thức dậy.

Chi phí bao nhiêu?

Bản thân OpenClaw miễn phí. Bạn trả cho:

- Mức sử dụng API Anthropic (thường $5-20/tháng cho mức dùng bình thường)

- Tùy chọn, một máy chủ nếu bạn không muốn chạy nó trên máy tính của chính mình

Nó có khó bảo trì không?

Thành thật mà nói, khi đã thiết lập, nó phần lớn chỉ hoạt động. Cập nhật là một lệnh. Cộng đồng tích cực và hữu ích nếu bạn gặp vấn đề.

Tôi có thể dùng nó với ChatGPT thay vì Claude không?

Có. OpenClaw hỗ trợ nhiều nhà cung cấp AI gồm OpenAI, Gemini của Google và các nhà cung cấp khác. Hầu hết mọi người dùng Claude vì nó tốt nhất cho sử dụng công cụ và các tác vụ ngữ cảnh dài, nhưng bạn có lựa chọn.

Nếu tôi làm hỏng thứ gì đó thì sao?

OpenClaw có các mặc định tốt và rào chắn an toàn. Lệnh kiểm tra bảo mật bắt được hầu hết các vấn đề. Và vì nó tự lưu trữ, bạn luôn có thể đặt lại về trạng thái sạch nếu cần.

## Kết luận

OpenClaw biến AI từ một giao diện trò chuyện thành một hệ điều hành AI thực sự.

Thay vì đến với AI, AI đến với bạn. Thay vì sao chép-dán giữa các ứng dụng, trợ lý của bạn làm việc trên tất cả chúng. Thay vì chỉ nhận câu trả lời, bạn nhận được hành động đã hoàn thành.

Thiết lập đòi hỏi một chút thoải mái về kỹ thuật. Nó không phải cài đặt một cú bấm. Nhưng với bất kỳ ai dành hàng giờ mỗi ngày cho công việc tri thức lặp đi lặp lại, khoản đầu tư nhanh chóng sinh lời.

Tôi đã tiết kiệm hơn 10 giờ mỗi tuần kể từ khi triển khai các quy trình OpenClaw của mình. Không phải vì AI là phép màu, mà vì nó loại bỏ mọi ma sát giữa "Tôi cần một việc được làm" và "xong rồi".

Tài nguyên:

- Tài liệu chính thức: https://docs.openclaw.ai

- GitHub: https://github.com/openclaw/openclaw

- Skills cộng đồng: https://clawhub.com

- Discord cộng đồng: https://discord.gg/openclaw

Và nếu bạn muốn một hệ điều hành AI đã cài đặt đầy đủ (bao gồm OpenClaw) thì bạn sẽ thích workshop trực tiếp 48 Hour AI của tôi. Ngày 24-25 tháng 4 ở Nashville, TN.

[Chi tiết và đơn đăng ký tại đây.](https://docs.google.com/document/d/1WPZK819MjYq86hn2QF6Nm70o8XrEJoLPnkec-MvMMds/edit?usp=sharing)
