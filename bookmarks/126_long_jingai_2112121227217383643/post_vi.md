# Một dự án FDE trị giá hàng triệu tệ, rốt cuộc đang bàn giao cái gì?

- **Tác giả:** Miles Ma (@miles_mazy)
- **Thời gian:** 2026-10-19 16:26:17 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/miles_mazy/status/2112113095103639742
- **Loại:** quote-article

> Bài viết được @long_jingai chia sẻ (quote) ngày 2026-10-19 16:58:36 (Asia/Saigon): https://x.com/long_jingai/status/2112121227217383643

![Ảnh bìa](image_01.jpg)

Thời gian trước, chúng tôi tổ chức một buổi salon FDE ở Thâm Quyến, tại hiện trường đã giới thiệu lộ trình bàn giao của dự án FDE trị giá hàng triệu tệ này, giờ sắp xếp lại nội dung chia sẻ hôm đó thành bài viết, coi như ném viên gạch dẫn ngọc [gợi mở để mọi người cùng bàn].

Trong bài viết này, tôi sẽ bóc tách đơn hàng này ra mà nói: khách hàng rốt cuộc đã mua cái gì, chúng tôi cụ thể đã làm gì, vì sao nó lại là một đơn hàng trị giá hàng triệu tệ.

Nhưng trước khi nói về đơn hàng, có hai việc nhất định phải nói rõ trước. Dự án này bàn giao được, là nhờ vào hai việc này.

Thứ nhất, dự án FDE phải triển khai theo từng giai đoạn. Thứ hai, trước khi mỗi giai đoạn bắt đầu, đều phải định rõ ranh giới bàn giao, có thể tham khảo hình dưới đây.

![](image_02.jpg)

FDE nói trắng ra, là con người mang công nghệ bước vào hiện trường nghiệp vụ, biến một vấn đề cụ thể thành công cụ dùng được, nghiệm thu được, và cũng có người tiếp nhận được. Công cụ này có thể là một bộ hệ thống văn phòng cấp tập đoàn, cũng có thể chỉ là một script. Làm lớn đến đâu, phụ thuộc vào bản thân vấn đề và ranh giới hai bên đã thỏa thuận, không phụ thuộc vào hai chữ “AI” nghe lớn đến đâu.

Khi chúng tôi làm dự án này, cũng là xác nhận trước giai đoạn này giải quyết vấn đề gì, làm đến mức độ nào, những việc nào tạm thời không làm, rồi mới bước vào phát triển. Nếu không, thí điểm còn chưa kiểm chứng, tính năng đã càng thêm càng nhiều; đợi đến lúc nghiệm thu, cái “làm xong rồi” mà hai bên nói có khi căn bản không phải là cùng một chuyện.

Dưới đây nói về giai đoạn và ranh giới trước, rồi quay lại bản thân đơn hàng này.

![](image_03.jpg)

### Một, triển khai theo giai đoạn, mỗi bước đều phải để lại kết quả kiểm tra được

Tôi thường chia loại công việc này thành bốn giai đoạn.

Giai đoạn một, chẩn đoán vấn đề, khoanh phạm vi. Lấy một công việc thật, xem ai đang làm, kẹt ở đâu, hiện tại phán đoán đúng sai thế nào. Không tìm thấy tài liệu, là do không có tư liệu, phiên bản hỗn loạn, hay lối vào quá phân tán? Làm rõ nguyên nhân trước, để lại bản mô tả phạm vi và ví dụ mẫu dùng được, rồi mới phán đoán cần AI, hay một script là đủ.

Giai đoạn hai, thí điểm quy mô nhỏ, kiểm chứng xem có hữu ích không. Trước tiên bao phủ một loại nhiệm vụ, một nhóm tư liệu hoặc một nhóm nhỏ người dùng, dùng tài liệu thật làm ra kết quả kiểm tra được. Đầu vào bình thường phải thử, tài liệu thiếu sót, cách hỏi không rõ cũng phải thử. Kết thúc thí điểm phải nói rõ được: đã giải quyết đoạn rắc rối nào, còn sẽ thất bại trong những tình huống nào, có đáng tiếp tục đầu tư không.

Giai đoạn ba, kỹ thuật hóa (工程化), đưa thí điểm nối vào công việc hằng ngày. Sau khi hiệu quả được kiểm chứng, mới xử lý tài khoản doanh nghiệp, đọc tư liệu, môi trường vận hành, quản lý lượng dùng và khôi phục khi thất bại. Mục tiêu là để công cụ vận hành liên tục trong điều kiện đã thỏa thuận. Thành công một lần trên máy tính phát triển, còn chưa đủ để qua giai đoạn này.

Giai đoạn bốn, nghiệm thu bàn giao, để người dùng tiếp nhận được. Từ lối vào thực tế nộp tài liệu, kiểm tra thành phẩm cuối cùng, bàn giao rõ việc cài đặt, cập nhật, xử lý sự cố và trách nhiệm bảo trì. Người tiếp nhận biết cách dùng, xảy ra lỗi biết tìm ai, dự án mới có điều kiện vận hành liên tục.

![](image_04.jpg)

Mỗi giai đoạn đều phải có căn cứ để bước vào bước tiếp theo. Thí điểm chưa chứng minh được là hữu ích, thì không vội mở rộng sang các phòng ban; tài khoản doanh nghiệp chưa mở, thì không thể tính việc liên thông kiểm thử thật (联调) là đã hoàn thành. Giai đoạn phải tiến lên theo kết quả, không dựa vào việc xếp kín lịch để chứng minh tiến độ.

Trong quá trình thúc đẩy cũng có thể quay lại giai đoạn trước. Bước vào môi trường doanh nghiệp mới phát hiện không đọc được tài liệu, thì xử lý dữ liệu và ủy quyền trước; người dùng thực tế chỉ ra quy tắc không phù hợp, thì xác nhận lại, sửa rồi kiểm tra lại. Chia giai đoạn là để phát hiện vấn đề càng sớm càng tốt, không phải cắt dự án thành bốn đoạn xong, việc phía trước không bao giờ được điều chỉnh nữa.

### Hai, quan trọng nhất, là viết ranh giới bàn giao đến mức đối chiếu kiểm tra được

“Làm một trợ lý văn phòng” còn chưa thể trực tiếp mang đi phát triển. Nó không nói rõ bao phủ những nhiệm vụ nào, đầu ra đến mức độ nào, ai phán đoán kết quả dùng được.

Ranh giới bàn giao ít nhất phải trả lời những câu hỏi dưới đây.

![](image_05.jpg)

Ví dụ làm biên bản cuộc họp, thỏa thuận là dựa vào tài liệu tạo bản nháp đầu tiên, thì không thể tiện tay hứa tự động thay người quyết định người phụ trách, tự động phê duyệt hoặc gửi thông báo chính thức. Lối vào sử dụng và mẫu (template) đã bàn giao, cũng không đồng nghĩa mọi phòng ban đều đã kết nối.

Đọc và ghi ngược lại cũng phải thỏa thuận riêng. Cho phép tra một bảng, không đồng nghĩa cho phép sửa dữ liệu trong đó; cho phép tạo công văn, không đồng nghĩa cho phép nhân danh công ty gửi ra ngoài. Về kỹ thuật có thể nối các động tác lại với nhau, về nghiệp vụ lại liên quan đến quyền hạn và trách nhiệm khác nhau.

Ranh giới phải đồng thời viết rõ làm đến đâu, không bao gồm cái gì, và thỏa mãn những tiền đề nào mới làm được. Tư liệu doanh nghiệp chưa chuẩn bị xong, tài khoản chưa mở, phía kỹ thuật phải nói rõ thiếu cái gì, sẽ ảnh hưởng bước nào, không thể coi điều kiện chưa có là đã sẵn sàng.

Cùng một việc sắp xếp lại nội dung cuộc họp, thí điểm có thể giao trước một bản mẫu đã được kiểm tra thủ công; sau khi bước vào sử dụng hằng ngày, còn phải nói rõ tài liệu thiếu thì làm sao, thất bại tra ở đâu, mẫu do ai cập nhật. Viết những điều này vào bản mô tả bàn giao của từng giai đoạn, hai bên mới biết trước mắt nghiệm thu cái gì, bước tiếp theo còn thiếu gì.

Nhu cầu có thể thay đổi. Thêm một lối vào, đổi thành triển khai trong môi trường doanh nghiệp, yêu cầu bàn giao mã nguồn, đều nên đánh giá lại công việc, điều kiện nghiệm thu, chu kỳ và chi phí, rồi xác nhận phạm vi mới. Nói rõ thay đổi trước, hợp tác về sau mới có căn cứ chung.

![](image_06.jpg)

### Ba, quay lại đơn hàng hàng triệu tệ này: doanh nghiệp rốt cuộc muốn giải quyết cái gì

Dự án văn phòng cấp tập đoàn chúng tôi làm, giải quyết là mấy loại công việc lặp đi lặp lại: tìm tư liệu nội bộ, sắp xếp lại biên bản cuộc họp, viết công văn và PPT, đặt nhắc việc.

Lấy biên bản cuộc họp làm ví dụ, nhân viên nộp tài liệu và yêu cầu sắp xếp lại, hệ thống đưa ra bản nháp đầu tiên, người lại kiểm tra quyết định, việc cần làm và hạng mục chờ xác nhận. “Có thể cân nhắc” không thể bị sửa thành “đã quyết định”, người phụ trách chưa nói rõ không thể bịa ra điền vào. Công văn và PPT thì kết hợp tư liệu doanh nghiệp với mẫu, giảm công việc tổ chức nội dung từ trang trắng.

![](image_07.jpg)

Chúng tôi mang hệ thống trực tuyến đến hiện trường, để doanh nghiệp tại chỗ ra đề. Việc này kiểm chứng được tính năng, nhưng mua sắm cấp tập đoàn còn phải cân nhắc tư liệu xử lý thế nào, chi phí quản lý thế nào, hệ thống xảy ra lỗi tra thế nào, và sau này bảo trì thế nào.

Phương án sớm nhất là thuê bao đám mây quy mô nhỏ, báo giá năm đầu ở mức hàng trăm nghìn tệ. Sau đó mở rộng thành thiết kế theo quy mô tập đoàn, thêm lối vào cộng tác, phần mềm phải triển khai vào môi trường doanh nghiệp đã thỏa thuận, còn phải bàn giao toàn bộ mã nguồn, phần phần mềm bước vào mức hàng triệu tệ, phí bảo trì và phí vận hành AI liệt kê riêng.

Ở đây thay đổi là phạm vi bàn giao và cách mua. Thiết kế theo quy mô nghìn người, cũng không đồng nghĩa đã có nghìn người thực tế sử dụng. Doanh nghiệp nhận được mã nguồn, là nhận được bản thảo chế tác của phần mềm, còn cần phiên bản tương ứng, cấu hình cài đặt và hướng dẫn bảo trì, mới có đủ điều kiện tiếp tục tiếp nhận.

Dùng ranh giới phía trước để nhìn, những thay đổi này đều cần xác nhận lại. Trực tiếp gọi trợ lý đám mây ban đầu là “hệ thống tập đoàn”, không thể thay thế công việc kết nối, triển khai, kiểm thử và bàn giao mới thêm.

![](image_08.jpg)

### Bốn, sau khi phạm vi mở rộng, về kỹ thuật phải thêm cái gì, giữ lại cái gì

Dự án này đã làm cổng mô hình (model gateway), quản lý tập trung việc gọi AI: lọc nội dung nhạy cảm, kiểm tra hạn mức phòng ban, gọi mô hình được phép sử dụng, rồi ghi lại chi phí và quá trình xử lý. Khi doanh nghiệp điều chỉnh phạm vi mô hình và lượng dùng, có vị trí thống nhất để xử lý.

Nhưng cổng chủ yếu quản lý việc gọi. Tài liệu và tin nhắn lưu trữ mã hóa, hạn chế lối vào truy cập, lưu giữ ghi chép thao tác, vẫn phải xử lý riêng. Ứng dụng triển khai vào môi trường doanh nghiệp, cũng không đồng nghĩa mọi mô hình đều chạy ngoại tuyến tại chỗ, tư liệu đi qua đâu phải xác nhận từng hạng mục.

Liên thông kiểm thử thật với WeCom (企业微信, WeChat doanh nghiệp) và Feishu (飞书), còn phụ thuộc doanh nghiệp mở tài khoản. Code viết xong với điều kiện kết nối sẵn sàng, là hai chuyện, chu kỳ mở tài khoản và kênh bên ngoài nhất định phải cân nhắc trước.

![](image_09.jpg)

Một số phần thì cố ý giữ đơn giản. Truy xuất tư liệu theo quy mô đã chọn BM25 nhẹ, không dùng cơ sở dữ liệu vector: trước tiên dựa vào từ trong câu hỏi tìm tư liệu liên quan, rồi giao cho mô hình tổ chức câu trả lời. Có tìm lại được tư liệu cần thiết hay không, phải dùng câu hỏi thật để kiểm tra; không tra được, trước tiên phân rõ là nội dung chính chưa đọc được, dùng từ không khớp, hay cách truy xuất không phù hợp.

Một kịch bản nhập bảng vật liệu khác: danh sách Excel đã kiểm duyệt xong, vẫn phải thủ công nhập lặp lại vào hệ thống quản lý. Sau khi trường dữ liệu và quy tắc được xác nhận, chương trình kiểm tra mã số, số lượng và quan hệ quy đổi, rồi thông qua cách doanh nghiệp cho phép và hệ thống hỗ trợ để ghi vào, là có thể giải quyết vấn đề.

Kịch bản này từng gặp vấn đề: nhân viên mở được tài liệu, chương trình đọc được lại là bản mã (密文). Cần đối chiếu ứng dụng được ủy quyền, danh tính vận hành và vị trí, đi theo đường đọc được cho phép. Hai máy chạy đồng thời với thử lại sau gián đoạn, cũng phải xử lý riêng, khóa hạn chế chạy đồng thời không thể thay thế kiểm tra nộp trùng lặp.

Loại kinh nghiệm này dùng vào hệ thống văn phòng, chính là phân rõ trách nhiệm: mô hình hiểu tài liệu, tổ chức bản nháp đầu tiên, chương trình theo quy tắc cố định kiểm tra kết quả tính toán, trường dữ liệu và trạng thái nhiệm vụ. AI có thể giúp chúng ta chế tạo công cụ nhanh hơn, khi công cụ vận hành lại không nhất định cần gọi AI. Một chương trình nhỏ hoặc script giải quyết được điểm đau, thì bàn giao theo phạm vi đó.

![](image_10.jpg)

### Năm, ranh giới nghiệm thu phải theo đến tài liệu cuối cùng

Trước khi đấu thầu, chúng tôi đã làm kiểm thử đồng thời gọi AI thật: 30 luồng yêu cầu dạng streaming chạy đồng thời, vòng này toàn bộ thành công, phản hồi chữ đầu tiên p95 khoảng 7 giây. Hiểu thô là, trong vòng kiểm thử này khoảng 95% yêu cầu bắt đầu trả lời trong khoảng 7 giây hoặc ngắn hơn.

Kết quả này chứng minh là tình hình gọi và bắt đầu trả lời trong điều kiện đã kiểm thử. Nó không thể chứng minh năng lực nghìn người, cũng không thể coi “bắt đầu ra chữ” là “toàn bộ tài liệu hoàn thành”. Phía sau có thể gián đoạn, tài liệu cũng có thể chưa tạo xong.

Cách dự án xử lý thất bại là: chưa bắt đầu đầu ra đã thất bại, có thể chuyển sang mô hình dự phòng; thất bại hoàn toàn thì lưu bản nháp. Điều này không có nghĩa nhiệm vụ làm được một nửa, còn có thể tùy tiện đổi một mô hình chạy tiếp tại chỗ.

Cho nên nghiệm thu phải dọc theo cùng một tài liệu đi đến cùng: tư liệu có thật sự đọc được không, câu trả lời có căn cứ không, sau khi mở tài liệu số liệu, văn tự và định dạng có đúng không. Tên tài liệu đăng ký vào hệ thống, không đại diện nội dung chính đã truy xuất được; vấn đề bản quét hoặc tài liệu mã hóa, cũng không phải đổi mô hình là bù lại được.

Trong một trường hợp tự động vẽ hình khác, giá trị đo nội bộ đúng, văn tự kích thước hiển thị cuối cùng lại sai. Kiểm tra ban đầu chỉ xem giá trị nội bộ, kết quả vẫn thông qua. Bài học này nhắc chúng ta: nghiệm thu nhất định phải mở thành phẩm người dùng thật sự nhận được.

Gọi thành công, tạo tài liệu thành công, kết quả nghiệp vụ dùng được, phải kiểm chứng riêng. Mỗi giai đoạn đều nói rõ nghiệm thu đến đâu, mới biết phía sau còn lại công việc gì.

![](image_11.jpg)

### Sáu, giá trị hàng triệu tệ, cuối cùng phải tính hai món sổ

Món thứ nhất là sổ bàn giao. Dịch vụ đám mây quy mô nhỏ với triển khai cấp tập đoàn, bàn giao mã nguồn, công việc cam kết khác nhau. Báo giá phải liệt kê rõ phạm vi phần mềm, kết nối, triển khai và bàn giao, rồi đặt phí bảo trì với phí vận hành AI vào cùng một chu kỳ sử dụng để so sánh. Thuê bao năm đầu và mua đứt phần mềm không thể trực tiếp coi là cùng một món hàng tăng giá.

Món thứ hai là sổ nghiệp vụ. Công việc kỹ thuật nhiều, có thể giải thích báo giá hình thành thế nào; có đáng mua hay không, còn phải xem doanh nghiệp thực tế làm ít đi bao nhiêu công việc lặp lại.

Lấy ví dụ: 200 người sử dụng ổn định, trừ đi kiểm tra thủ công, mỗi người mỗi ngày tiết kiệm ròng 15 phút, một ngày là 50 giờ; theo 220 ngày làm việc, là một năm 11000 giờ. Giả sử chi phí tổng hợp mỗi giờ 100 tệ, trên danh nghĩa tương ứng 1,1 triệu tệ giá trị giờ công.

Đây không phải lợi ích đo thực tế của dự án này, cũng không phải tiết kiệm được lượng tiền mặt tương đương. Nhân viên có thật sự sử dụng không, thời gian tiết kiệm được có dùng cho nhiều bàn giao hơn không, có giảm làm lại, tăng ca hoặc thuê ngoài không, đều phải tiếp tục đối chiếu.

![](image_12.jpg)

Kết thúc bàn giao còn phải để lại ứng dụng, mã nguồn tương ứng, cấu hình cài đặt, ghi chép kiểm thử, hướng dẫn nâng cấp khôi phục và bảo trì. Mẫu sửa rồi cập nhật được, nhiệm vụ thất bại tra được, đổi người bảo trì cũng tiếp tục dùng được, doanh nghiệp mới có điều kiện liên tục nhận được giá trị.

![](image_13.jpg)

Từ một script đến hệ thống tập đoàn, chia giai đoạn là để kiểm chứng trước rồi mới đầu tư, định ranh giới là để hai bên biết kỳ này bàn giao đến đâu. Nhu cầu mở rộng, thì đánh giá lại; công cụ nhỏ đã đủ dùng, thì giao nó cho vững.

Phán đoán chuyên nghiệp của FDE, cũng thể hiện trong những lựa chọn và trách nhiệm này.

---

Tôi là Miles, làm nghiên cứu phát triển thuật toán AI, đào tạo AI cho doanh nghiệp và bàn giao triển khai FDE. Theo dõi tôi [@miles_mazy](https://x.com/miles_mazy), tiếp tục trao đổi cách làm thực tế của AI doanh nghiệp.

![](image_14.jpg)
