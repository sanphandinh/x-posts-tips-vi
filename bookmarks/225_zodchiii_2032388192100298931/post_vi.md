# Thuật toán đằng sau mọi bài đăng viral, bản hit và startup tỷ đô - đều là cùng một công thức

- **Tác giả:** darkzodchi (@zodchiii)
- **Thời gian:** 2026-03-13 16:27:59 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/zodchiii/status/2032388192100298931
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Hồi năm 2020 trên X, meme của tôi đạt 17 triệu lượt xem.

![](image_02.jpg)

Không phải thread. Không phải bài nghiên cứu 40 giờ nào cả. Một cái meme tôi làm vội trong 4 phút khi đang ngồi trong nhà vệ sinh, lmao. Xin lỗi vì hình ảnh này nhưng đó là sự thật.

Trong khi đó vào tháng 2 năm 2026, tôi dành 2 tuần cho một bài viết và nó được 200 lượt xem. Hai tuần nghiên cứu, biên tập, viết lại. 200 lượt xem.

Tôi đã tin trong nhiều năm rằng viral hoàn toàn là may mắn. Như trúng vé số cào vậy. May mắn. "Thuật toán." Hoặc bạn trúng, hoặc không, và không ai biết vì sao.

Hoá ra có toán học thật sự đằng sau chuyện này. Không phải mấy lời vớ vẩn của guru - là toán thật, giải thích vì sao một số bài hát thành hit, vì sao một số startup thành công ty tỷ đô, và vì sao 99% mọi thứ còn lại biến mất vào hư không.

Nó gọi là power law (quy luật luỹ thừa). Và một khi bạn nhìn thấy nó, bạn sẽ không bao giờ nhìn thế giới như cũ nữa.

Trước khi đi sâu vào, thêm nhiều bài viết, giao dịch và thống kê thú vị trong kênh Telegram của tôi: https://t.me/zodchixquant🧠

![](image_03.jpg)

### Power law là gì và vì sao bạn nên quan tâm

Đây là cách hầu hết mọi người nghĩ thế giới vận hành:

Bạn làm việc chăm gấp đôi → bạn nhận kết quả gấp đôi.

Bạn đăng bài nhiều gấp đôi → bạn có follower gấp đôi.

Bạn học lâu gấp đôi → bạn học được nhiều gấp đôi.

Nghe công bằng đúng không? Làm chăm hơn = nhận nhiều hơn. Mọi thứ không vận hành như vậy, và tôi mất một khoảng thời gian dài đến xấu hổ mới hiểu ra.

Nó hoàn toàn sai đối với bất cứ điều gì quan trọng.

Thế giới thật vận hành theo power law:

> y = C × x^(-α)
> 
> Dịch ra là: một số lượng rất nhỏ các sự kiện chiếm
> gần như TOÀN BỘ giá trị.

Trong nội dung: 1% bài đăng nhận 90% toàn bộ tương tác. 99% còn lại chia nhau 10% còn lại.

Trong âm nhạc: 1% bài hát trên Spotify nhận 90% toàn bộ lượt stream. 90.000 bài hát được tải lên mỗi ngày. Bài hát ở mức trung vị (median) nhận tổng cộng 30 lượt nghe. Mãi mãi.

Trong startup: 0,00006% startup trở thành unicorn. Một công ty duy nhất trong danh mục của một quỹ VC thường mang lại nhiều hơn tất cả các khoản đầu tư còn lại cộng lại.

Trong tài sản: top 1% sở hữu nhiều hơn 50% ở dưới cộng lại.

Đây không phải lỗi. Đây là cấu trúc nền tảng của cách mạng lưới, sự chú ý và tiền bạc vận hành. Và nếu bạn không hiểu nó, bạn đang chơi sai trò chơi.

### Vì sao tôi mất 8 năm không hiểu điều này

Tôi sẽ thành thật về một điều xấu hổ.

Từ năm 14 tuổi đến khoảng 22 tuổi, tôi cày nội dung. Nhóm Telegram, bài Reddit, thread X. Mỗi ngày. Đăng, đăng, đăng.

Chiến lược của tôi là: sản lượng nhiều hơn = kết quả nhiều hơn. Tư duy tuyến tính kinh điển.

Và nó cũng có tác dụng phần nào - theo nghĩa là tôi đang tăng trưởng. Chậm. Chậm đến đau đớn. Vài trăm follower ở đây, một nghìn ở kia. Tôi tự hào về sự đều đặn đó.

Nhưng tôi đang chơi sai trò chơi hoàn toàn.

Bởi vì trong thế giới power law, 100 bài đăng trung bình có giá trị kém hơn 1 bài đăng xuất sắc. Không phải kém hơn một chút - kém hơn theo cấp số mũ (EXPONENTIALLY).

Meme 17 triệu lượt xem của tôi làm được cho sự tăng trưởng của tôi trong một ngày nhiều hơn 3 tháng đăng bài hằng ngày trước đó cộng lại.

Khi tôi thật sự tính toán số liệu trên nội dung của chính mình, dữ liệu thật tàn nhẫn:

Top 3 bài đăng của tôi (trong hàng trăm bài): 85% tổng lượt hiển thị.

Nhìn bây giờ này, bài viết đứng đầu ("Hidden Math"): nhiều lượt xem hơn mọi thứ khác tôi từng viết cộng lại.

Ngày tăng trưởng Telegram cao nhất: nhiều người đăng ký hơn 12 tháng trước đó.

Đó không phải tình cờ. Đó là power law.

> Phân phối nội dung:
> 
> Top 1% bài đăng:  ~ 85% tổng độ phủ
> 9% tiếp theo:          ~ 10% tổng độ phủ
> 90% ở dưới:       ~ 5% tổng độ phủ

Toán học vẫn luôn ở đó.

![](image_04.jpg)

### Cùng một công thức vận hành âm nhạc

Ok nội dung thì tôi hiểu - tôi đã sống qua nó. Nhưng cùng một toán học có áp dụng cho những lĩnh vực hoàn toàn khác không?

Có.

Spotify có hơn 100 triệu bài hát. Đây là cách lượt stream phân phối:

Top 1% nghệ sĩ lấy ~90% toàn bộ doanh thu streaming. Top 0,1% lấy hơn 50%. Bài hát trung bình tải lên Spotify kiếm từ $0,003 đến $0,005 mỗi lượt stream - và bài hát ở mức trung vị thậm chí không có đủ lượt stream để mua một ly cà phê.

Đây là lý do các hãng đĩa không cố làm 100 bài hát "khá hay".

Họ dồn nguồn lực khổng lồ vào 2-3 bản hit tiềm năng mỗi quý và coi mọi thứ còn lại như vé số.

Tương tự trong phim ảnh. Disney không làm 50 phim ngân sách trung bình. Họ đặt 5-8 canh bạc khổng lồ mỗi năm. Hầu hết làm ăn ổn. Một hoặc hai phim trở thành thương hiệu tỷ đô tài trợ cho mọi thứ còn lại.

Công thức luôn giống nhau:

> Giá trị kỳ vọng của danh mục = Σ (xác suất có mega-hit × phần thưởng của mega-hit)
> 
> Các kết quả "trung bình" gần như không quan trọng.
> Chỉ những outlier (giá trị ngoại lệ) mới thúc đẩy tổng lợi nhuận.

Đây là lý do các nhà sản xuất âm nhạc, VC và nhà sáng tạo nội dung hiểu power law hành xử hoàn toàn khác những người không hiểu.

Những người không hiểu: tối ưu mọi bài đăng, mọi bài hát, mọi bài thuyết trình để trở nên "tốt". Đều đặn. Chuyên nghiệp. Trung bình.

Những người hiểu: vung gậy thật mạnh để đánh xa [Ghi chú dịch: "swing for the fences" là thành ngữ bóng chày, nghĩa là mạo hiểm lớn để đạt kết quả lớn]. Chấp nhận rủi ro sáng tạo lớn. Chấp nhận rằng 90% nỗ lực sẽ thất bại - vì 10% thành công sẽ làm lu mờ mọi thứ còn lại.

![](image_05.jpg)

### Và cùng một công thức vận hành startup

Đây là lúc mọi thứ thật sự điên rồ.

Y Combinator đã tài trợ hơn 4.000 công ty.

Tổng giá trị của họ? Hơn $600 tỷ.

Nhưng vấn đề là - một phần RẤT LỚN giá trị đó đến từ có lẽ 5-10 công ty. Airbnb, Stripe, Coinbase, Dropbox, Doordash.

Top ~0,25% danh mục của họ = phần lớn tổng lợi nhuận.

Mọi VC đều biết điều này. Nó gọi là "hiệu ứng Babe Ruth" - bạn không cần tỷ lệ đánh trúng cao. Bạn cần vài cú home run.

*[media 2032368559897096192 không tải được]*

Khoản đầu tư $500K của Peter Thiel vào Facebook mang lại hơn $1 tỷ. Một canh bạc. Lợi nhuận 2000x. Toàn bộ sự nghiệp nhà đầu tư của ông về cơ bản là quyết định duy nhất đó.

Và đây chính là lý do VC hành xử theo cách trông có vẻ phi lý với người bình thường:

- Họ thà đầu tư vào một công ty có 5% cơ hội trị giá $10B còn hơn một công ty có 80% cơ hội trị giá $50M

- Họ khuyến khích founder "go big or go home" (chơi lớn hoặc về nhà) vì một vụ thoái vốn $50M không tạo ra khác biệt đáng kể

- Họ đầu tư vào 30-50 công ty, biết rằng hầu hết sẽ thất bại, vì một Stripe là đủ trả cho mọi thứ

Để tôi tính EV (giá trị kỳ vọng):

> Lựa chọn A: 80% × $50M = $40M giá trị kỳ vọng
> Lựa chọn B: 5% × $10B = $500M giá trị kỳ vọng
> 
> Lựa chọn B tốt hơn 12,5 lần dù khả năng thất bại cao hơn nhiều.

Đây là lý do những ý tưởng startup "an toàn" thật ra là chiến lược rủi ro nhất xét từ góc độ danh mục. Nếu bạn đã chấp nhận rủi ro khởi nghiệp, toán học nói hãy theo đuổi kết quả lớn nhất có thể.

![](image_06.jpg)

### Điều này có ý nghĩa gì với BẠN (phần hành động)

Ok vậy power law vận hành nội dung, âm nhạc, startup và tài sản. Hay đấy. Bạn thật sự làm gì với điều này?

Đây là những gì đã thay đổi với tôi:

1. Ngừng tối ưu mức trung bình. Bắt đầu săn outlier.

Tôi từng dành thời gian như nhau cho mọi bài đăng. Biên tập mọi thứ giống nhau theo một "cấu trúc" mà tôi gọi như vậy.

Giờ tôi làm theo lô khác đi. 80% nội dung của tôi là "đủ tốt" - đăng nhanh, biên tập tối thiểu, chỉ để duy trì hiện diện.

20% nội dung của tôi nhận TOÀN BỘ năng lượng sáng tạo - nghiên cứu, câu chuyện cá nhân, toán học, hình ảnh. Đó là những canh bạc power law của tôi.

Bài viết "Hidden Math" mất nhiều thời gian hơn hẳn một bài đăng bình thường. Nhưng nó tạo ra nhiều giá trị hơn 100 tweet gần nhất của tôi cộng lại.

Đó không phải trùng hợp - đó là cuối cùng đã hiểu phân phối.

2. Số lượng vẫn quan trọng - nhưng không phải vì lý do bạn nghĩ.

"Cứ đăng nhiều hơn" là lời khuyên tệ hại nếu bạn nghĩ mỗi bài đóng góp như nhau.

"Đăng nhiều hơn" là lời khuyên TUYỆT VỜI nếu bạn hiểu mỗi bài là một vé số, và bạn cần mua đủ vé để power law nghiêng về phía bạn.

Toán học:

> Nếu P(viral) = 0,5% mỗi bài:
> 
> Sau 10 bài:  1 - (0,995)^10  = 4,9% cơ hội có ít nhất một hit
> Sau 100 bài: 1 - (0,995)^100 = 39,4% cơ hội
> Sau 500 bài: 1 - (0,995)^500 = 91,8% cơ hội

Ở mức 500 bài, bạn gần như chắc chắn có ít nhất một hit. Nhưng bạn không thể dự đoán bài NÀO. Vì vậy bạn cần số lượng để power law làm việc của nó.

3. Khi bạn tìm thấy một hit, hãy NHÂN ĐÔI đặt cược (DOUBLE DOWN). Đừng chuyển sang việc khác.

Đây là chỗ hầu hết mọi người làm hỏng!!!

Bạn đăng một thứ viral. Bạn thấy vui một ngày. Rồi bạn chuyển sang thứ ngẫu nhiên tiếp theo.

SAI. Một bài viral là tín hiệu giá trị nhất bạn TỪNG nhận được. Nó cho bạn biết chính xác thị trường muốn gì lúc này.

Phản ứng đúng là khai thác nó thật mạnh:

- Viết một bài tiếp nối đi sâu hơn

- Tạo một thread mở rộng chủ đề

- Xây dựng một sản phẩm xoay quanh sự quan tâm đó (đây đúng nghĩa là cách @PolymarketEye bắt đầu)

- Biến một hit thành một series

4. Áp dụng điều này vào sự nghiệp của bạn, không chỉ nội dung.

Power law không chỉ áp dụng cho bài đăng và startup. Nó áp dụng cho kỹ năng, mối quan hệ và bước đi sự nghiệp.

Một kỹ năng tốt hơn mức trung bình 10 lần có giá trị hơn 10 kỹ năng trên trung bình 2 lần. Đây là lý do những người "hình chữ T" chiến thắng - chuyên môn sâu trong một lĩnh vực cộng với năng lực cơ bản ở các lĩnh vực khác.

Một mối quan hệ với đúng người có thể thay đổi toàn bộ quỹ đạo của bạn. Không phải networking rộng - mà là xây dựng 1 kết nối thật với người đi trước bạn 2-3 bước.

Một canh bạc sự nghiệp - đúng công ty vào đúng thời điểm - có thể nén 10 năm tăng trưởng tuyến tính thành 2 năm tăng trưởng theo cấp số mũ.

> Sự nghiệp tuyến tính:    $50K → $60K → $70K → $80K → $90K (5 năm)
> Sự nghiệp power law: $50K → $50K → $50K → $200K (canh bạc đúng trúng đích)

Con đường tuyến tính cảm giác an toàn hơn. Con đường power law có giá trị kỳ vọng cao hơn - nhưng chỉ khi bạn sống sót qua những năm phẳng lặng.

![](image_07.jpg)

### Mặt tối của power law (mà không ai nói đến)

Mọi điều tôi vừa nói có một hệ quả gây chán nản.

Nếu 1% nỗ lực chiếm 90% kết quả... thì 99% nỗ lực về cơ bản là lãng phí. Không hoàn toàn lãng phí - chúng xây dựng kỹ năng, kinh nghiệm, danh tiếng. Nhưng xét về kết quả trực tiếp? Gần như bằng không.

Điều này có nghĩa là:

- Hầu hết những gì bạn đăng sẽ gần như không ai thấy. Đó không phải thất bại - đó là toán học.

- Hầu hết ý tưởng startup sẽ chết. Không phải vì chúng tệ - vì phân phối power law theo định nghĩa có rất ít người thắng.

- Hầu hết bài hát sẽ không bao giờ được nghe. Hầu hết sách sẽ không bao giờ được đọc. Hầu hết sản phẩm sẽ không bao giờ tìm thấy sự phù hợp với thị trường.

Và đây là phần thật sự khó chịu: bạn không thể biết trước nỗ lực nào sẽ thuộc 1%. Nhưng power law là ở chỗ thành công outlier về cơ bản không thể dự đoán ở cấp độ cá nhân - chỉ là điều tất yếu về mặt thống kê ở quy mô lớn. [Ghi chú dịch: câu gốc hơi lủng củng: "But power laws is that outlier success is fundamentally not predictable..."]

Đây là lý do chiến lược DUY NHẤT là:

1. Sản xuất với số lượng lớn (mua đủ vé số)

1. Đầu tư không cân xứng vào chất lượng cho những cú vung gậy lớn (tăng cơ hội của mỗi vé)

1. Khi thứ gì đó trúng đích, nhân lên thật mạnh (đừng lãng phí tín hiệu)

1. Có đủ runway (thời gian/nguồn lực dự trữ) để sống sót qua 99% không hiệu quả (đừng cháy sạch trước khi hit của bạn đến)

Cùng một khung từ ba bài viết gần nhất của tôi - EV, Kelly sizing (định cỡ theo Kelly), quá trình hơn kết quả, lợi thế sẽ hết hạn.

Mọi thứ kết nối với nhau!!

### Một điều cuối cùng

Tôi bắt đầu viết bài về toán học và ra quyết định vì tôi thấy chủ đề thú vị. Tôi không lên kế hoạch để nó trở thành một "thứ gì đó". Tôi chắc chắn không kỳ vọng 5M+ lượt xem cho một bài viết duy nhất.

Nhưng nhìn lại qua lăng kính power law - nó hoàn toàn hợp lý. Tôi đã đăng hàng trăm thứ qua nhiều năm. Hầu hết biến mất. Một vài cái trúng đích. Tôi nhân đôi đặt cược vào những gì hiệu quả. Và chúng ta ở đây.

Thành thật mà nói, toán học này hơi gây chán nản nếu bạn nghĩ về nó quá lâu. Nhưng nó cũng giải phóng theo một cách kỳ lạ. Ngừng tự trách mình khi 9 trong 10 thứ thất bại. Đó không phải thất bại. Đó đúng nghĩa là phân phối đang vận hành như kỳ vọng. Bạn không làm sai. Bạn chỉ chưa trúng outlier của mình thôi.

Ngừng cố làm cho mọi cú bắn đều có ý nghĩa. Bắt đầu bắn nhiều hơn, làm cho một vài cú thật sự có ý nghĩa, và khai thác không thương tiếc những cú trúng đích.

Power law không quan tâm đến cảm xúc của bạn. Nhưng nếu bạn làm việc CÙNG với nó thay vì chống lại nó, kết quả thật vô lý.

Thêm nhiều bài viết, thử nghiệm và ghi chú thô trong TG của tôi: https://t.me/zodchixquant

Toán học không bao giờ dừng lại 🙏🏼
