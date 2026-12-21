# Cách biến một công ty thành AI-Native

- **Tác giả:** Limestone Digital (@LimestoneHQ)
- **Thời gian:** 2026-07-07 20:19:56 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/LimestoneHQ/status/2074483555510448582
- **Loại:** quote-article

> Bài viết được @mardehaym chia sẻ (quote) ngày 2026-07-09 16:26:41 (Asia/Saigon): https://x.com/mardehaym/status/2075149630879232142

![Ảnh bìa](image_01.jpg)

Đây là toàn bộ phương pháp chúng tôi dùng để đưa các công ty lên AI-native. Tất cả, miễn phí.

Hầu hết lời khuyên về chủ đề này được viết cho các công ty có doanh thu hàng tỷ đô la và một văn phòng chuyển đổi riêng. Đây là phiên bản dành cho công ty 30 đến 200 người trong lĩnh vực y tế, bảo hiểm, cho vay hoặc tuân thủ, bao gồm cả loại được PE hậu thuẫn, nơi hội đồng quản trị muốn thấy giá trị ngay trong thời gian nắm giữ, và nơi kiểm toán viên là một con người thật có quyền truy cập lịch của bạn.

Đọc và tự triển khai. Một số bạn sẽ làm được. Một số bạn sẽ leo đến chặng leo thứ hai, nhìn vào lịch của mình, rồi gọi cho [ai đó](https://limestonedigital.com?utm_source=Twitter&utm_medium=twitter&utm_campaign=social&utm_id=Twitter).

Trước tiên là 3 cảnh báo.

- S&P Global đã khảo sát một nghìn chuyên gia IT và kinh doanh, và chứng kiến tỷ lệ các công ty từ bỏ phần lớn các sáng kiến AI của mình nhảy vọt từ 17% lên 42% chỉ trong một năm, với tổ chức trung bình loại bỏ 46% số proof-of-concept trước khi đưa vào production.

- Gartner dự đoán hơn 40% các dự án agentic AI sẽ bị hủy vào cuối năm 2027, và chỉ ra các nguyên nhân: chi phí leo thang, giá trị kinh doanh không rõ ràng, kiểm soát rủi ro không đầy đủ.

- Báo cáo GenAI Divide gây sốt của MIT đưa tỷ lệ thất bại của pilot lên 95%; mọi người tranh cãi về phương pháp luận đó, nhưng xu hướng thì khớp với mọi thứ khác trên bàn.

Phương pháp dưới đây tồn tại vì cách những thất bại đó xảy ra: không có baseline, không có cổng kiểm soát, không có quản trị, không có người chịu trách nhiệm.

### Chiếc thang, trước khi leo

Mọi công ty chúng tôi đã đo đều đứng trên một trong năm bậc thang.

Hãy tìm bậc của bạn trước; việc leo chỉ có ý nghĩa từ nơi bạn đang đứng. Các công ty tư vấn cũng bán mô hình trưởng thành, được chấm điểm bằng bảng câu hỏi trong workshop. Mô hình này chấm điểm bạn bằng chính lịch sử Git của bạn.

![](image_02.jpg)

00 · Adopt. Bạn có hoạt động AI nhưng không có số liệu AI. Kỹ sư thử nghiệm, ai đó trả tiền giấy phép, và không ai nói được bất kỳ điều gì trong số đó đã thay đổi điều gì. Hầu hết các công ty sống ở đây, bao gồm cả những công ty đã "làm AI" được một năm. Nếu bạn không nêu được tỷ lệ áp dụng AI của mình, bạn đang ở bậc này.

01 · Accelerate. Các kỹ sư cá nhân trở nên nhanh hơn. Khảo sát năm 2025 của DORA với gần 5.000 chuyên gia công nghệ cho thấy 90% hiện nay dùng AI trong công việc, dành trung vị hai giờ mỗi ngày cho nó, và cùng báo cáo đó cho thấy khoảng 30% trong số họ có rất ít hoặc không có niềm tin vào những gì AI viết. Mâu thuẫn đó là toàn bộ công việc của bậc này: chuẩn hóa bộ công cụ, thêm các rào chắn, và đặt phán đoán của người có kinh nghiệm giữa mô hình và việc merge. Một công ty 15 developer với 15 workflow AI riêng tư đang đứng ở đáy của bậc này.

02 · Automate. Chính việc bàn giao trở nên agentic: ticket biến thành pull request đã được review thông qua một pipeline, và thông lượng không còn phụ thuộc vào tốc độ gõ phím. Đây là bậc mà dự đoán hủy bỏ 40% của Gartner nhắm tới, vì hầu hết các đội triển khai agent mà không có các kiểm soát rủi ro giúp chúng có thể đưa vào vận hành. Sự khác biệt giữa 40% bị hủy và phần còn lại là các cổng kiểm soát, và các cổng kiểm soát thì xây được.

03 · Scale. AI đi vào sản phẩm mà khách hàng của bạn trả tiền. Trong các lĩnh vực dọc của chúng tôi, bậc này có một gương mặt: tự động hóa tiếp nhận yêu cầu bồi thường trong bảo hiểm, pipeline tài liệu trong cho vay, công cụ prior-auth và denials trong y tế. Các hãng bảo hiểm vận hành bậc này tốt báo cáo tự động hóa FNOL 60-80% trong vài tháng.

04 · AI-Native. Được quản trị và công nghiệp hóa. Một gateway cho mọi cuộc gọi AI, eval trên mọi thay đổi, kiểm soát truy cập theo vai trò, nhật ký kiểm toán bất biến, chính sách chi phí theo từng repo. Đối với các ngành của chúng tôi, bậc này đang trở thành luật, không còn là triết lý: EU AI Act đã xếp chấm điểm tín dụng và định giá bảo hiểm nhân thọ và sức khỏe vào nhóm các ứng dụng rủi ro cao, và trong khi Brussels cứ dời các thời hạn (nghĩa vụ rủi ro cao giờ rơi vào tháng 12 năm 2027 và tháng 8 năm 2028), hướng đi chưa từng thay đổi một lần nào. Các thanh tra ở Mỹ cũng đang đọc cùng một hướng đó.

Chặng leo dưới đây đưa một tổ chức tầm trung đi hết trong 12 đến 18 tháng. Hầu như không ai cần bắt đầu từ số không hoặc kết thúc ở bậc bốn trong năm đầu tiên.

Bạn leo xa đến đâu tùy theo bài toán kinh doanh đưa bạn đi đến đó, và mỗi bậc trả tiền cho quyết định về bậc tiếp theo.

### Leo lên 00: đo lường trước khi di chuyển

Trang bị đo lường cho tổ chức kỹ thuật trước khi thay đổi bất cứ điều gì về nó. Tốc độ, chất lượng, mức áp dụng AI, chi phí trên mỗi developer. Các chỉ số kiểu DORA; công cụ có sẵn trên kệ. Hai quy tắc trước khi các kỹ sư của bạn nhìn thấy nó. Đo hệ thống, không bao giờ xếp hạng con người; khoảnh khắc telemetry trở thành giám sát, những người kỳ cựu của bạn bắt đầu trau chuốt CV và dữ liệu sẽ tối đi. Và định nghĩa đơn vị một cách trung thực: áp dụng nghĩa là công việc có thể quy cho AI và sống sót qua review để vào main, không phải giấy phép chỗ ngồi đã trả tiền. Bản thân telemetry nên chỉ gồm metadata, chỉ đọc, chạy trong cloud của chính bạn; bất cứ thứ gì muốn nhiều quyền truy cập hơn thế là đang đòi hỏi niềm tin mà nó chưa xứng đáng có được.

Hai điều sẽ xảy ra.

Đầu tiên, con số áp dụng AI của bạn sẽ trở về gần bằng không, điều khiến mọi đội ngũ lãnh đạo vừa phê duyệt ngân sách AI đều ngạc nhiên. Việc sử dụng rải rác không hiện lên trong công việc đã bàn giao. Và khoảng cách giữa cảm thấy nhanh và thực sự nhanh giờ đã được đo lường: trong một thử nghiệm có kiểm soát, các developer giàu kinh nghiệm dùng AI tin rằng họ đã nhanh hơn 20% trong khi đồng hồ cho thấy họ chậm hơn 19%. Mười sáu developer, một nghiên cứu, một bài học đáng giá toàn bộ bài tập: tự báo cáo không phải là telemetry.

Thứ hai, giờ bạn sở hữu thứ mà 95% kia chưa bao giờ có: một mốc "trước". Không có mốc trước, mọi mốc sau đều là một câu chuyện mà nhà cung cấp kể cho bạn nghe. Nếu bạn có một nhiệm vụ từ PE, mốc trước cũng là thứ mà đội thẩm định của người mua tương lai sẽ hỏi đích danh.

Hai đến bốn tuần. Không có gì khác hoạt động được nếu thiếu nó.

### Leo từ 00 lên 01: biến con người thành AI-native trước máy móc

Các kỹ sư của bạn đã dùng AI rồi, được phê duyệt hay không; qua các khảo sát, một nửa đến ba phần tư nhân viên chạy các công cụ không ai cho phép. Bạn không thể quản trị thứ bạn không nhìn thấy, và bạn không thể xây hệ thống agentic trên mười lăm workflow riêng tư.

Vậy nên: một bộ công cụ chuẩn hóa. Các mẫu prompt dùng chung. Các rào chắn. Ngữ cảnh codebase thật được nối vào các mô hình để chúng ngừng ảo giác về kiến trúc của bạn. Và quy tắc khiến điều đó an toàn trong code thuộc diện quản lý: các kỹ sư kỳ cựu kiểm soát mọi pull request có AI hỗ trợ. DORA cho thấy hơn 80% developer nói AI đã nâng năng suất của họ trong khi ba trong mười người không tin vào đầu ra của nó. Cả hai đều đúng. Cổng kiểm soát là cách bạn thu về năng suất mà không thừa hưởng sự mất niềm tin.

Bài kiểm tra đầu ra: mức áp dụng từ gần bằng không lên mức hằng ngày trong telemetry của bạn, tốc độ trên mỗi developer tăng, chất lượng giữ nguyên hoặc tốt hơn.

Chất lượng giảm? Hãy siết chặt các cổng kiểm soát trước khi leo xa hơn.

### Leo từ 01 lên 02: tự động hóa bàn giao, với các cổng kiểm soát mà máy không thể dỗ ngọt

Trước tiên hãy chọn một workflow, và chọn nó như một người thẩm định bảo hiểm: nó chạy hằng ngày, tuân theo các mẫu, buộc mọi người phải xoay ghế qua năm hệ thống, và có một chi phí mà bạn có thể gán một con số. Trong y tế, đó thường là hàng đợi denials (62% bệnh viện vẫn xử lý denials hoàn toàn bằng tay trong khi 88% lãnh đạo xếp vấn đề với bên chi trả vào top ba). Trong cho vay, đó là chồng xử lý đằng sau chi phí $11,000 đến $12,600 cho mỗi khoản vay. Trong tuân thủ, đó là đống review khiến 58% các bộ phận vẫn ở trong bảng tính.

Sau đó xây dựng lại nó: một ticket trở thành một kế hoạch, code, các test đạt, và một pull request, được tạo ra bởi một agent bên trong một lần chạy sandbox. Ba quy tắc thiết kế phân biệt điều này với 40% bị hủy của Gartner:

Các cổng kiểm soát xác định. Script xác thực mỗi bước trước khi bước tiếp theo bắt đầu. "Đầu ra trông ổn" không phải là một cổng kiểm soát; test, kiểm tra schema và kiểm tra chính sách mới là.

Agent không bao giờ chạm trực tiếp vào Git. Nó đề xuất. Pipeline và con người quyết định.

Shadow trước production. Sandbox trước, rồi chạy song song với con người trên công việc thật, rồi đến production có giám sát. Ghi lại đầu ra của agent, phần sửa của con người và ngữ cảnh, trong mọi lần chạy. Nhật ký đó cải thiện hệ thống và sau này trả lời câu hỏi yêu thích của thanh tra: ai đã phê duyệt việc này, và khi nào.

Giữ một con người trên mọi đường ngoại lệ. Trong các workflow thuộc diện quản lý, việc bàn giao chính là tính năng.

Và hãy quan sát nút thắt di chuyển: khi agent viết nhiều hơn, review của người kỳ cựu trở thành ràng buộc, và một người review mệt mỏi đóng dấu cho qua lúc 5 giờ chiều là cách bàn giao agentic thất bại trong lặng lẽ. Các cổng kiểm soát xác định tồn tại chính vì lý do này: script kiểm chứng trước tính đúng đắn cơ học để những người kỳ cựu của bạn dành sự chú ý cho phán đoán, và chỉ phán đoán mà thôi.

Bằng chứng của chúng tôi cho bậc này: một pod hai người, 122 pull request đã merge trong ba tháng, khoảng 90% code do AI tạo ra, khoảng $200 mỗi developer mỗi tháng cho chi tiêu AI. Chỉ riêng số lượng PR là một chỉ số phù phiếm, vì vậy hãy đọc nó cùng ngữ cảnh: mỗi PR trong số đó đều qua review của chính người kỳ cựu phía khách hàng, và chất lượng giữ vững suốt chặng. Thiết kế pipeline đã làm được điều đó, không phải tốc độ gõ phím.

### Leo từ 02 lên 03: đưa AI vào sản phẩm, với một đồng hồ đo trên đó

Khi việc bàn giao đã agentic, hãy hướng cùng kỷ luật đó vào thứ bạn bán. Truy xuất trên tài liệu lĩnh vực của bạn, phân loại, tự động hóa tài liệu, các tính năng agentic mà khách hàng của bạn trả tiền. Các hãng bảo hiểm làm tốt việc này đạt tự động hóa FNOL 60-80% trong vài tháng kể từ một đợt triển khai yêu cầu bồi thường có kỷ luật; 90% các hãng đang thí điểm GenAI và chỉ 38% thu được giá trị ở quy mô lớn, và khoảng cách chính xác là những bậc bị bỏ qua ở phía dưới.

Một bổ sung ở bậc này: một gateway mô hình với giới hạn chi phí cho mỗi tuyến sản phẩm. Các tính năng AI ra mắt mà không có đồng hồ đo sẽ trở thành vấn đề của CFO trong chu kỳ hóa đơn thứ hai.

### Leo từ 03 lên 04: xây mặt phẳng kiểm soát trước khi ai đó xây nó cho bạn

Các playbook tỷ đô im lặng ở đây. Một công ty tầm trung thuộc diện quản lý sống chết nhờ nó. Bốn mảnh:

Một gateway mô hình định tuyến mọi cuộc gọi AI trong công ty qua một điểm nghẽn duy nhất, với chính sách theo từng repo, từng mô hình, từng dollar. Eval chạy trên mọi thay đổi prompt và hoán đổi mô hình, như cách CI chạy trên mọi commit, vì hành vi của mô hình trôi dạt. Kiểm soát truy cập theo vai trò về ai chạy gì trên dữ liệu nào, với nhật ký bất biến bên dưới. Và lập bản đồ tác động gắn công việc AI với các tính năng đã bàn giao và kết quả kinh doanh, để hội đồng quản trị đọc giá trị thay vì hoạt động.

Chấm điểm tín dụng và định giá bảo hiểm nhân thọ và sức khỏe đã nằm trong nhóm rủi ro cao của EU, và lịch tuân thủ chỉ di chuyển theo một hướng. Trong khi đó 74% đội tuân thủ dự định mua công nghệ mới trong vòng 12 tháng và 41% thấy các công cụ AI hiện tại chưa ấn tượng. Xây mặt phẳng kiểm soát sớm và nhân viên tuân thủ của bạn sẽ tài trợ cho toàn bộ chặng leo thay vì đánh thuế lên nó. Chúng tôi đã chứng kiến sự lật ngược đó diễn ra trong một cuộc họp, vì cuộc họp mở đầu bằng dấu vết kiểm toán.

### Quy tắc nâng đỡ toàn bộ chiếc thang

Quay lại baseline và đọc delta sau mỗi chặng leo. Thời gian chu kỳ, tỷ lệ lỗi, giờ thủ công, chi phí trên mỗi đơn vị workflow. Công bố các con số trong nội bộ, kể cả những con số xấu xí. Nếu delta biện minh cho bậc tiếp theo, hãy leo. Nếu không, hãy dừng lại, và bạn đã phát hiện ra trong vài tuần thay vì vài năm. Con số 95% xảy ra vì không ai được phép nói dừng lại.

### Chúng tôi làm gì, vì bạn sẽ hỏi

Mọi thứ ở trên là phương pháp. Nó không cần chúng tôi.

Thứ chúng tôi bán là việc thực thi: nâng kỹ năng cho đội hiện có của bạn, một pod nhúng chạy chặng leo này bên trong đội, telemetry đo lường nó, và mặt phẳng kiểm soát khiến nó có thể kiểm toán được.

Các kỹ sư của bạn thực hiện việc leo và giữ lại năng lực; pod xây dựng bên cạnh họ rồi rút ra. Không có gì ở đây là thuê ngoài đội lốt một phương pháp luận.

Chúng tôi làm việc với các công ty 30 đến 200 người trong y tế, bảo hiểm, thế chấp và cho vay, và tuân thủ, một phần đáng kể trong số đó được PE hậu thuẫn.

Bậc 00 là miễn phí: hai đến bốn tuần, telemetry vào, baseline và lộ trình ra, của bạn giữ lấy dù thế nào.

Bốn công ty đã chạy chặng leo này cùng chúng tôi trong năm nay. Telemetry đã thực hiện việc bán hàng, và một công ty đã mở rộng sau năm tuần vì dữ liệu đã đưa ra lý lẽ trước khi chúng tôi kịp làm.

Tự chạy phương pháp, hoặc chạy nó cùng chúng tôi. Chỉ cần đo lường trước. Con số sẽ làm bạn xấu hổ, và con số đó là nơi mọi chuyển đổi thật mà chúng tôi đã bàn giao đều bắt đầu.

P.S. Mọi bước trong phương pháp này đều đến từ hơn 100 dự án kể từ năm 2016, vận hành trên 100% giới thiệu.

Nếu bạn điều hành một công ty 30 đến 200 người trong y tế, bảo hiểm, cho vay hoặc tuân thủ và muốn baseline trước bất kỳ bài chào hàng nào, chúng tôi bố trí nhân sự cho hai Step Zero mỗi tháng. Hai đến bốn tuần, miễn phí, và dữ liệu là của bạn dù bạn quyết định thế nào. Tìm chúng tôi tại limestonedigital.com
