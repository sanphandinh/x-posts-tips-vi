# Matt Pocock vừa thả bài nói 18 phút về vì sao nền tảng phần mềm quan trọng hơn bao giờ trong thời AI

- **Tác giả:** Mark Ajzenstadt (@mardehaym)
- **Thời gian:** 2026-07-09 16:26:41 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/mardehaym/status/2075149630879232142
- **ID:** 2075149630879232142
- **Tương tác (lúc tải):** likes: 279, reposts: 42, replies: 14, quotes: 2, bookmarks: 474, impressions: 67,746
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 95/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh, gồm cả X Article được quote. Các số liệu khảo sát (S&P, Gartner, MIT, DORA, FNOL, chi phí khoản vay, v.v.) và các tuyên bố của Limestone Digital là lời của bài gốc, dịch nguyên, không xác minh. Video của bài 75,4 MB (≥ 50 MB) không đưa vào repo, chỉ để link. Có một chỗ bản dịch lỡ viết '用法'; sẽ rà và sửa nếu còn.


## Nội dung bài (bản dịch đầy đủ)

Matt Pocock vừa thả một bài nói 18 phút tại @aiDotEngineer về vì sao các nền tảng phần mềm quan trọng hơn bao giờ hết trong thời AI:

00:00 - Vì sao specs-to-code cho ra rác
04:36 - Grill Me: skill thẩm vấn kế hoạch của bạn trước khi AI viết code
07:21 - Sửa AI dài dòng bằng một ngôn ngữ ubiquitous
09:45 - TDD là giới hạn tốc độ của AI bạn
12:35 - Module sâu: cấu trúc codebase mà AI sống khỏe trong đó
15:04 - Thiết kế giao diện, ủy thác phần triển khai

18 phút nền tảng thiết kế phần mềm này sẽ thay 20 khóa coding AI trả phí.

Hãy xem, rồi đọc cẩm nang về cách biến một công ty thành AI-native ở dưới.

## Bài được quote

- **Tác giả:** Limestone Digital (@LimestoneHQ)
- **Thời gian:** 2026-07-07 20:19:56 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/LimestoneHQ/status/2074483555510448582
- **ID:** 2074483555510448582
- **Loại:** X Article
- **Tiêu đề gốc:** How to Make a Company AI-Native
- **Tiêu đề dịch:** Cách biến một công ty thành AI-native

### Nội dung X Article được quote (bản dịch đầy đủ)

Đây là toàn bộ phương pháp chúng tôi dùng để đưa các công ty tới AI-native. Tất cả, miễn phí.
Hầu hết lời khuyên về chủ đề này được viết cho các công ty doanh thu tỷ đô và có một văn phòng chuyển đổi. Đây là bản dành cho một công ty 30 đến 200 người trong y tế, bảo hiểm, cho vay, hoặc tuân thủ, kể cả loại được PE chống lưng, nơi hội đồng muốn lấy giá trị trong thời gian nắm giữ, và nơi kiểm toán viên là một người thật có quyền vào lịch của bạn.
Hãy đọc và tự chạy. Một số người sẽ làm. Một số sẽ tới lần leo thứ hai, nhìn lịch, rồi gọi ai đó.
Trước hết 3 cảnh báo.
S&P Global khảo sát một nghìn chuyên gia IT và kinh doanh và thấy tỷ lệ công ty bỏ phần lớn sáng kiến AI nhảy từ 17% lên 42% trong một năm, với tổ chức trung bình hủy 46% proof-of-concept trước khi lên production.
Gartner dự đoán hơn 40% dự án AI agentic bị hủy vào cuối 2027, và nêu các nguyên nhân: chi phí leo, giá trị kinh doanh không rõ, kiểm soát rủi ro không đủ.
Báo cáo GenAI Divide viral của MIT đặt thất bại pilot ở 95%; người ta tranh về phương pháp đó, và hướng thì khớp mọi thứ khác đang nằm trên bàn.
Phương pháp dưới đây tồn tại vì cách những thất bại đó xảy ra: không có đường cơ sở, không có cổng, không có quản trị, không có chủ sở hữu.
Chiếc thang, trước khi leo
Mọi công ty chúng tôi đo đều ngồi trên một trong năm bậc.
Hãy tìm bậc của bạn trước; việc leo chỉ có lý từ chỗ bạn đang đứng. Các consultancy cũng bán mô hình trưởng thành, chấm bằng bảng hỏi workshop. Cái này chấm bạn bằng chính lịch sử Git của bạn.

00 · Adopt (Áp dụng). Bạn có hoạt động AI và không có số AI. Kỹ sư thử nghiệm, ai đó trả license, và chẳng ai nói được việc đó đổi gì. Hầu hết công ty sống ở đây, kể cả những nơi đã “làm AI” một năm. Nếu bạn không nêu được tỷ lệ áp dụng AI, bạn đang ở bậc này.
01 · Accelerate (Tăng tốc). Từng kỹ sư trở nên nhanh. Khảo sát DORA 2025 với gần 5.000 chuyên gia công nghệ thấy 90% giờ dùng AI tại chỗ làm, bỏ trung vị hai giờ một ngày với nó, và cùng báo cáo đó thấy khoảng 30% trong số họ ít hoặc không tin những gì AI viết. Mâu thuẫn đó chính là toàn bộ việc của bậc này: chuẩn hóa toolchain, thêm lan can, và đặt phán đoán cấp cao giữa model và lần merge. Một công ty 15 developer với 15 luồng AI riêng tư đang đứng ở đáy bậc này.
02 · Automate (Tự động hóa). Bản thân việc giao hàng trở nên agentic: ticket biến thành pull request đã được review qua một pipeline, và thông lượng thôi phụ thuộc vào tốc độ gõ. Đây là bậc mà dự đoán hủy 40% của Gartner nhắm vào, vì hầu hết team triển khai agent mà không có kiểm soát rủi ro để chúng còn ship được. Khác biệt giữa 40% bị hủy và phần còn lại là các cổng, và cổng thì xây được.
03 · Scale (Mở rộng). AI đi vào sản phẩm khách hàng trả tiền. Trong các vertical của chúng tôi bậc này có một khuôn mặt: tự động hóa tiếp nhận bồi thường trong bảo hiểm, pipeline tài liệu trong cho vay, công cụ prior-auth và từ chối trong y tế. Các carrier chạy bậc này giỏi báo cáo tự động hóa FNOL 60–80% trong vài tháng.
04 · AI-Native. Được quản trị và công nghiệp hóa. Một cổng cho mọi lời gọi AI, eval trên mọi thay đổi, truy cập theo vai, nhật ký kiểm toán không sửa được, chính sách chi phí theo repo. Với các ngành của chúng tôi bậc này đang trở thành luật, không phải triết lý: Đạo luật AI của EU đã xếp chấm điểm tín dụng và định giá bảo hiểm nhân thọ và sức khỏe vào các cách dùng high-risk, và dù Brussels cứ dời hạn (nghĩa vụ high-risk giờ rơi vào tháng 12/2027 và tháng 8/2028), hướng thì chưa đổi lần nào. Các examiner Mỹ đang đọc cùng một hướng.
Việc leo dưới đây mất một tổ chức mid-market 12 đến 18 tháng từ đầu tới cuối. Gần như chẳng ai cần bắt đầu từ không hoặc kết thúc ở bốn trong năm đầu.
Bạn leo xa đến mức business case đưa bạn tới, và mỗi bậc trả cho quyết định về bậc kế.

Leo tới 00: đo trước khi động
Hãy gắn công cụ cho tổ chức kỹ thuật trước khi đổi bất cứ điều gì về nó. Tốc độ, chất lượng, mức áp dụng AI, chi phí mỗi developer. Các chỉ số kiểu DORA; công cụ có sẵn trên kệ. Hai quy tắc trước khi kỹ sư của bạn thấy nó. Đo hệ thống, không bao giờ xếp hạng chồng người; lúc telemetry biến thành giám sát, các senior bắt đầu đánh bóng sơ yếu lý lịch và dữ liệu tắt đèn. Và hãy định nghĩa đơn vị cho thật: adoption nghĩa là việc quy được cho AI sống sót qua review vào main, không phải license chỗ ngồi đã trả. Bản thân telemetry chỉ nên là metadata, chỉ-đọc, chạy trên mây của chính bạn; thứ gì muốn nhiều quyền truy cập hơn thế là đang xin niềm tin nó chưa kiếm được.
Hai việc xảy ra.
Thứ nhất, số adoption AI của bạn quay về gần không, điều làm mọi đội lãnh đạo vừa duyệt ngân sách AI phải ngạc nhiên. Việc dùng rải không hiện ra trong việc đã ship. Và khoảng giữa cảm giác nhanh và việc thực sự nhanh giờ đã được đo: trong một thử nghiệm có kiểm soát, các developer có kinh nghiệm dùng AI tin họ đã nhanh hơn 20% trong khi đồng hồ cho thấy họ chậm hơn 19%. Mười sáu developer, một nghiên cứu, một bài học đáng cả bài tập: tự báo không phải telemetry.
Thứ hai, bạn giờ sở hữu thứ mà 95% không bao giờ có: một cái trước. Không có một cái trước, mọi cái sau đều là câu chuyện nhà cung cấp kể cho bạn. Nếu bạn nắm một ủy thác PE, cái trước cũng là thứ đội thẩm định của người mua tương lai sẽ hỏi đúng tên.
Hai đến bốn tuần. Không gì khác chạy được nếu không có nó.
Leo 00 tới 01: làm người thành AI-native trước máy
Kỹ sư của bạn đã dùng AI, có được duyệt hay không; xuyên các khảo sát, nửa đến ba phần tư nhân viên chạy công cụ chẳng ai chuẩn y. Bạn không quản trị được thứ bạn không thấy, và bạn không xây được hệ agentic trên mười lăm luồng riêng.
Vậy: một toolchain chuẩn hóa. Các mô thức prompt dùng chung. Lan can. Ngữ cảnh codebase thật được nối vào model để chúng thôi ảo giác về kiến trúc của bạn. Và quy tắc làm nó an toàn trong code bị điều tiết: kỹ sư senior cổng mọi pull request có hỗ trợ AI. DORA thấy hơn 80% developer nói AI nâng năng suất trong khi ba trên mười không tin đầu ra của nó. Cả hai đều đúng. Cổng là cách bạn thu năng suất mà không thừa hưởng sự không tin.
Phép kiểm ra: adoption từ gần không tới hàng ngày trong telemetry của bạn, vận tốc mỗi developer lên, chất lượng phẳng hoặc tốt hơn.
Chất lượng sụt? Siết cổng trước khi leo tiếp.
Leo 01 tới 02: tự động hóa giao hàng, với những cổng mà máy không tán được
Chọn một luồng trước, và chọn nó như một underwriter: nó chạy mỗi ngày, theo các mô thức, buộc người phải xoay ghế xuyên năm hệ thống, và có một cái giá bạn gắn được con số. Trong y tế đó thường là hàng đợi từ chối (62% bệnh viện vẫn xử từ chối hoàn toàn bằng tay trong khi 88% giám đốc xếp vấn đề payer vào top ba). Trong cho vay đó là stack xử lý đứng sau chi phí 11.000 đến 12.600 đô mỗi khoản vay. Trong tuân thủ đó là đống review giữ 58% chức năng trong spreadsheet.
Rồi xây lại nó: một ticket trở thành một kế hoạch, code, test đạt, và một pull request, do một agent tạo ra trong một lần chạy sandbox. Ba quy tắc thiết kế tách cái này khỏi 40% bị hủy của Gartner:
Các cổng tất định. Script xác thực mọi bước trước khi bước sau bắt đầu. “Đầu ra trông đúng” không phải một cổng; test, kiểm schema, và kiểm chính sách mới là.
Agent không bao giờ đụng Git trực tiếp. Nó đề xuất. Pipeline và người quyết.
Bóng trước production. Sandbox trước, rồi cạnh người trên việc live, rồi production có giám sát. Ghi đầu ra của agent, phần sửa của người, và ngữ cảnh, mỗi lần chạy. Nhật ký đó cải thiện hệ thống và sau này trả lời câu hỏi yêu thích của examiner: ai đã duyệt cái này, và khi nào.
Giữ một người trên mọi đường ngoại lệ. Trong các luồng bị điều tiết, chỗ bàn giao chính là tính năng.
Và hãy nhìn nút thắt chuyển: khi agent viết nhiều hơn, review cấp cao trở thành ràng buộc, và một reviewer mệt mỏi đóng dấu cao su lúc 5 giờ chiều là cách giao hàng agentic thất bại một cách thầm. Các cổng tất định tồn tại đúng vì lý do này: script kiểm trước tính đúng máy móc để các senior dành sự chú ý cho phán đoán, và chỉ phán đoán.
Biên nhận của chúng tôi cho bậc này: một pod hai người, 122 pull request đã merge trong ba tháng, khoảng 90% code do AI sinh, khoảng 200 đô mỗi developer mỗi tháng chi AI. Riêng số PR là chỉ số hư danh, vậy hãy đọc nó với ngữ cảnh: mỗi PR đó đã qua review senior của chính khách, và chất lượng đứng vững xuyên lần chạy. Thiết kế pipeline làm điều đó, không phải tốc độ gõ.
Leo 02 tới 03: đưa AI vào sản phẩm, với một đồng hồ đo trên đó
Khi giao hàng đã agentic, hãy chỉ cùng kỷ luật đó vào thứ bạn bán. Retrieval trên tài liệu miền của bạn, phân loại, tự động hóa tài liệu, các tính năng agentic khách hàng trả tiền. Các carrier bảo hiểm làm việc này giỏi chạm tự động hóa FNOL 60–80% trong vài tháng sau một lần triển khai bồi thường có kỷ luật; 90% carrier đang pilot GenAI và chỉ 38% lấy được giá trị ở quy mô, và khoảng cách đúng là các bậc bị bỏ phía dưới.
Một thứ thêm ở bậc này: một model gateway với trần chi phí theo từng track sản phẩm. Tính năng AI ship mà không có đồng hồ đo sẽ thành vấn đề của CFO ở chu kỳ hóa đơn thứ hai.
Leo 03 tới 04: xây mặt phẳng kiểm soát trước khi ai đó xây nó cho bạn
Các playbook tỷ đô im ở đây. Một công ty mid-market bị điều tiết sống hay chết dựa vào nó. Bốn mảnh:
Một model gateway định tuyến mọi lời gọi AI trong công ty qua một điểm thắt, với chính sách theo repo, theo model, theo đô. Eval chạy trên mọi thay đổi prompt và lần đổi model, giống CI chạy trên mọi commit, vì hành vi model trôi. Truy cập theo vai về ai chạy cái gì trên dữ liệu nào, với nhật ký không sửa được ở dưới. Và ánh xạ tác động nối việc AI tới tính năng đã ship và kết quả kinh doanh, để hội đồng đọc giá trị thay vì hoạt động.
Chấm điểm tín dụng và định giá bảo hiểm nhân thọ và sức khỏe đã nằm trong hạng high-risk của EU, và lịch tuân thủ chỉ đi một hướng. Trong lúc đó 74% team tuân thủ dự định mua công nghệ mới trong 12 tháng và 41% thấy các công cụ AI hiện tại kém ấn tượng. Xây mặt phẳng kiểm soát sớm và cán bộ tuân thủ của bạn bảo trợ cả lần leo thay vì đánh thuế nó. Chúng tôi đã xem cú lật đó xảy ra trong một cuộc họp, vì cuộc họp mở bằng dấu vết kiểm toán.
Quy tắc giữ cả chiếc thang đứng
Hãy quay lại đường cơ sở và đọc delta sau mỗi lần leo. Thời gian chu kỳ, tỷ lệ lỗi, giờ thủ công, chi phí mỗi đơn vị luồng việc. Công bố các số nội bộ, kể cả những số xấu. Nếu delta biện minh cho bậc kế, hãy leo. Nếu không, hãy dừng, và bạn biết trong vài tuần thay vì vài năm. Cái 95% xảy ra vì chẳng ai được phép nói dừng.
Chúng tôi làm gì, vì bạn sẽ hỏi
Mọi thứ ở trên là phương pháp. Nó không cần chúng tôi.
Thứ chúng tôi bán là phần thực thi: nâng kỹ năng team hiện có của bạn, một pod nhúng chạy lần leo này bên trong nó, telemetry đo nó, và mặt phẳng kiểm soát làm nó kiểm toán được.
Kỹ sư của bạn mới là người leo và giữ năng lực; pod xây cạnh họ rồi bước ra. Không có gì ở đây là thuê ngoài khoác một phương pháp luận.
Chúng tôi làm việc với các công ty 30 đến 200 người trong y tế, bảo hiểm, thế chấp và cho vay, và tuân thủ, một phần tốt trong số đó được PE chống lưng.
Bậc 00 miễn phí: hai đến bốn tuần, telemetry vào, đường cơ sở và lộ trình ra, của bạn để giữ dù theo hướng nào.
Bốn công ty đã chạy lần leo này với chúng tôi năm nay. Telemetry đã bán, và một nơi mở rộng sau năm tuần vì dữ liệu lập luận trước khi chúng tôi kịp.
Hãy tự chạy phương pháp, hoặc chạy với chúng tôi. Chỉ đo trước đã. Con số sẽ làm bạn xấu hổ, và con số đó là nơi mọi chuyển đổi thật chúng tôi đã ship bắt đầu.
P.S. Mọi bước trong phương pháp này tới từ hơn 100 engagement từ 2016, chạy 100% từ giới thiệu.
Nếu bạn điều hành một công ty 30 đến 200 người trong y tế, bảo hiểm, cho vay, hoặc tuân thủ và muốn đường cơ sở trước mọi pitch, chúng tôi bố trí hai Step Zero một tháng. Hai đến bốn tuần, miễn phí, và dữ liệu là của bạn dù bạn quyết thế nào. Tìm chúng tôi tại limestonedigital.com

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 1672x669, nguồn: https://pbs.twimg.com/media/HMoLyb4XAAAS2kJ?format=jpg&name=orig
- `quoted_image_02.png` — 848x788, nguồn: https://pbs.twimg.com/media/HMoIAMYXAAAQz-1?format=png&name=orig

## Video

- Không đưa file vào repo (dung lượng 75.4 MB ≥ 50 MB). video, 1280x720, 1106.1s, bitrate 2176000. Link: https://video.twimg.com/amplify_video/2075149416692920320/vid/avc1/1280x720/wN_9Tmxo3lBxGIRI.mp4
