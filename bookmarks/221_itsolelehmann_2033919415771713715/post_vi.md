# Cách tăng gấp 10 lần Claude Skills của bạn (dùng phương pháp autoresearch của Karpathy)

- **Tác giả:** Ole Lehmann (@itsolelehmann)
- **Thời gian:** 2026-03-17 21:52:31 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/itsolelehmann/status/2033919415771713715
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Các skill Claude của bạn có lẽ thất bại 30% thời gian và bạn thậm chí không nhận ra.

Tôi đã xây dựng một phương pháp tự cải thiện bất kỳ skill nào ở chế độ tự động, và trong bài viết này tôi sẽ chỉ cho bạn chính xác cách tự chạy nó.

Bạn khởi động nó, và agent kiểm tra và tinh chỉnh skill lặp đi lặp lại mà bạn không cần chạm vào bất cứ thứ gì.

Skill viết nội dung landing page của tôi đã đi từ đạt các kiểm tra chất lượng 56% thời gian lên 92%. Hoàn toàn không cần công việc thủ công nào.

Agent chỉ cứ tiếp tục kiểm tra và siết chặt prompt tự mình.

Đây là phương pháp và skill chính xác tôi đã xây dựng để bạn có thể chạy nó trên đồ của chính mình:

P.S. Nếu bạn muốn thêm các quy trình làm việc AI như thế này được gửi vào hộp thư của bạn mỗi tuần, hãy tham gia cùng 34k độc giả nhận chúng miễn phí: aisolo.beehiiv.com/subscribe

### Điều này đến từ đâu

Andrej Karpathy (đồng sáng lập OpenAI, cựu trưởng bộ phận AI tại Tesla, người đã đặt ra thuật ngữ “vibe coding”) đã phát hành một phương pháp gọi là autoresearch.

Ý tưởng đơn giản: thay vì bạn tự cải thiện thứ gì đó thủ công, bạn để một agent AI làm việc đó cho bạn trong một vòng lặp.

![](image_02.jpg)

Nó thử một thay đổi nhỏ. Kiểm tra xem kết quả có tốt hơn không. Giữ lại nếu có, vứt bỏ nếu không.

Sau đó nó làm lại. Và làm lại nữa.

Ông ấy dùng nó cho code học máy. Nhưng phương pháp hoạt động trên bất cứ thứ gì bạn có thể đo lường và cải thiện.

Bao gồm các skill bạn đã xây dựng trong Claude.

Tôi lấy phương pháp của ông ấy và biến nó thành một skill hoạt động trong cả Claude Code và Cowork. Tôi chỉ chạy nó trên bất kỳ skill nào khác trong bộ thiết lập của mình.

Tôi nói "run autoresearch on my landing page skill" và nó xử lý toàn bộ việc.
[Chạy autoresearch trên skill landing page của tôi]

### Cách một vòng lặp tự cải thiện các skill của bạn

Hãy nghĩ về nó như thế này.

Bạn có một công thức cho ra kết quả tuyệt vời 7 trên 10 lần. 3 lần còn lại, có gì đó không ổn. Có thể nước sốt nhạt, có thể gia vị sai.

Thay vì viết lại toàn bộ công thức từ đầu, bạn thay đổi một nguyên liệu. Bạn nấu nó 10 lần với thay đổi đó.

- Nó có tốt hơn không? Giữ lại thay đổi.

- Nó có tệ hơn không? Đặt nguyên liệu cũ trở lại.

Sau đó bạn thay đổi thứ tiếp theo. Nấu thêm 10 lần nữa. Tốt hơn hay tệ hơn? Giữ lại hoặc hoàn nguyên.

Sau 50 vòng như vậy, công thức của bạn hoạt động 9,5 trên 10 lần.

Đó chính xác là điều autoresearch làm với các skill của bạn.

- "Công thức" là prompt skill của bạn.

- "Việc nấu" là chạy skill.

- "Việc nếm" là chấm điểm đầu ra.

Điều duy nhất bạn cần cung cấp là tiêu chí chấm điểm.

### Danh sách kiểm tra cho agent biết chính xác 'tốt' nghĩa là gì

Bạn cho agent một danh sách kiểm tra đơn giản về "tốt" trông như thế nào. Đó là công việc duy nhất của bạn trong toàn bộ quá trình này.

Bạn làm điều đó bằng một danh sách kiểm tra đơn giản các câu hỏi có/không.

Mỗi câu hỏi kiểm tra một điều cụ thể về đầu ra. Đạt hoặc không đạt. Chỉ vậy thôi.

Agent dùng danh sách kiểm tra này để chấm điểm mọi đầu ra, và những điểm số đó cho nó biết liệu các thay đổi của nó đang giúp ích hay gây hại.

Hãy nghĩ về nó như một giáo viên chấm bài bằng danh sách kiểm tra.

Nhưng thay vì "rate the writing quality 1-10" (vốn mơ hồ và khác nhau mỗi lần), mỗi mục trong danh sách kiểm tra là một câu có hoặc không rõ ràng:
[Đánh giá chất lượng bài viết từ 1-10]

- Học sinh có đưa vào một câu luận điểm không? Có hoặc không.

- Mọi nguồn có được trích dẫn không? Có hoặc không.

- Nó có dưới 5 trang không? Có hoặc không.

Bạn có thể chấm 100 bài bằng danh sách kiểm tra đó và nhận được kết quả nhất quán mỗi lần.

Cùng ý tưởng ở đây. Với một skill viết nội dung landing page, danh sách kiểm tra của bạn có thể trông như:

- "Does the headline include a specific number or result?" (bắt được những tiêu đề mơ hồ như "Grow Your Business")
[Tiêu đề có bao gồm một con số hoặc kết quả cụ thể không?] (bắt được những tiêu đề mơ hồ như [Phát triển doanh nghiệp của bạn])

- "Is the copy free of buzzwords like 'revolutionary,' 'synergy,' 'cutting-edge,' 'next-level'?"
[Nội dung có không chứa các từ sáo rỗng như 'cách mạng', 'sức mạnh tổng hợp', 'tiên phong', 'cấp độ tiếp theo' không?]

- "Does the CTA use a specific verb phrase?" (bắt được những CTA yếu như "Learn More" hoặc "Click Here")
[CTA có dùng một cụm động từ cụ thể không?] (bắt được những CTA yếu như [Tìm hiểu thêm] hoặc [Nhấp vào đây])

- "Does the first line call out a specific pain point?" (bắt được những câu mở đầu chung chung như "In today's fast-paced world...")
[Dòng đầu tiên có chỉ ra một điểm đau cụ thể không?] (bắt được những câu mở đầu chung chung như [Trong thế giới nhịp độ nhanh ngày nay...])

- "Is the total copy under 150 words?" (bắt được những trang phình to làm mất người đọc)
[Tổng nội dung có dưới 150 từ không?] (bắt được những trang phình to làm mất người đọc)

Bạn không cần tự mình tìm ra những điều này. Khi bạn bắt đầu autoresearch, agent sẽ hướng dẫn bạn qua nó.

Nó hỏi tốt trông như thế nào, giúp bạn biến cảm tính của mình thành các câu hỏi có/không cụ thể, và thậm chí đề nghị lấy từ các hướng dẫn phong cách hiện có nếu bạn có.

3-6 câu hỏi là điểm ngọt. Nhiều hơn thế và skill bắt đầu chơi gian với danh sách kiểm tra (như một học sinh ghi nhớ đáp án mà không hiểu tài liệu).

### Đây là cách chạy nó

Bước 1: Tải skill xuống. Lấy nó [tại đây](https://www.dropbox.com/scl/fi/57v11vtj9gzqz10ybv7or/autoresearch.zip?rlkey=f0zbieol7beeykn04erun79ot&dl=1). Thả nó vào thư mục skills của bạn trong Claude Code hoặc Cowork.

Bước 2: Chọn một skill để cải thiện. Nói "run autoresearch on my [skill name] skill." Chọn cái làm bạn khó chịu nhất. Cái mà bạn nhận được đầu ra tuyệt vời một nửa thời gian và rác rưởi nửa còn lại.
[Chạy autoresearch trên skill [tên skill] của tôi.]

Bước 3: Agent hỏi bạn 3 điều. Skill nào cần tối ưu. Đầu vào kiểm tra nào cần dùng (như "write landing page copy for an AI productivity tool"). Và các câu hỏi trong danh sách kiểm tra của bạn là gì.
[Viết nội dung landing page cho một công cụ năng suất AI]

Bước 4: Nó chạy skill của bạn và cho bạn thấy điểm khởi đầu của bạn. Đây là đường cơ sở. Skill landing page của tôi bắt đầu ở 56%. Tiêu đề mơ hồ, súp từ sáo rỗng, CTA yếu. Hơn một nửa các kiểm tra đang thất bại.

Bước 5: Nó mở một dashboard trực tiếp trong trình duyệt của bạn. Biểu đồ điểm đi lên theo thời gian. Phân tích đạt/không đạt cho mỗi câu hỏi trong danh sách kiểm tra. Nhật ký mọi thay đổi nó đã thử. Tự làm mới mỗi 10 giây.

Bước 6: Rời đi. Agent bước vào vòng lặp. Phân tích điều gì đang thất bại. Thực hiện một thay đổi nhỏ đối với prompt skill. Kiểm tra lại. Giữ thay đổi nếu điểm tăng, hoàn tác nếu điểm giảm.

Sau đó làm lại. Và làm lại nữa. Nó cứ tiếp tục tự chủ cho đến khi bạn dừng nó hoặc nó đạt 95%+ ba lần liên tiếp.

Bạn có thể xem dashboard hoặc rời đi hoàn toàn. Nó chạy mà không cần bạn. Và nó lưu phiên bản đã cải thiện dưới dạng một tệp riêng, nên skill gốc của bạn vẫn nguyên vẹn.

### Điều gì đã xảy ra với skill landing page của tôi

Tôi chạy nó trên skill viết nội dung landing page của mình. Đây là điều quay trở lại:

56% → 92%. 4 vòng thay đổi. 3 được giữ, 1 bị hoàn tác.

Đây là điều agent thực sự đã thay đổi trong prompt skill của tôi:

- Thêm một quy tắc cụ thể cho thất bại phổ biến nhất: "Your headline must include a specific number or result. Never use vague promises like 'Transform Your Business.'"
[Tiêu đề của bạn phải bao gồm một con số hoặc kết quả cụ thể. Không bao giờ dùng những lời hứa mơ hồ như 'Chuyển đổi doanh nghiệp của bạn.']

- Thêm danh sách từ sáo rỗng bị cấm: "NEVER use: revolutionary, cutting-edge, synergy, next-level, game-changing, leverage, unlock, transform."
[KHÔNG BAO GIỜ dùng: cách mạng, tiên phong, sức mạnh tổng hợp, cấp độ tiếp theo, thay đổi cuộc chơi, tận dụng, mở khóa, chuyển đổi.]

- Thêm một ví dụ đã làm sẵn về một section landing page mạnh với câu mở đầu điểm đau và CTA được làm nổi bật, để skill có thể thấy tốt trông như thế nào thay vì đoán.

- Thử giới hạn số từ chặt hơn, hoàn tác nó vì nội dung trở nên quá mỏng và CTA bị ảnh hưởng. (Hệ thống bắt được những thay đổi có vẻ là cải thiện khi xét riêng lẻ nhưng gây hại cho đầu ra tổng thể.)

Khi nó xong, tôi nhận được:

- Skill đã cải thiện, được lưu riêng (bản gốc vẫn nguyên vẹn trong trường hợp bạn muốn hoàn nguyên)

- Nhật ký kết quả cho thấy điểm của mọi vòng

- Nhật ký thay đổi giải thích mọi thay đổi đã được thử, vì sao agent thử nó, và liệu nó có giúp ích không

- Bản sao lưu skill gốc của tôi trong trường hợp tôi muốn quay lại

Nhật ký thay đổi đó có lẽ là phần giá trị nhất. Nó là một bản ghi đầy đủ về điều gì hiệu quả và điều gì không đối với skill cụ thể đó.

Khi các mô hình thông minh hơn ra đời sau này, bạn trao cho chúng nhật ký thay đổi đó và chúng tiếp tục ngay từ nơi agent cuối cùng để lại.

### Điều này hoạt động trên nhiều thứ hơn skill

Phương pháp hoạt động trên bất cứ thứ gì bạn có thể chấm điểm.

- Tốc độ trang web: Một người chạy điều này trên thời gian tải trang. Thay đổi một thứ, đo tốc độ, giữ lại hoặc hoàn nguyên. Đi từ 1100ms xuống 67ms trong 67 vòng.

- Tiếp cận lạnh: Xác định danh sách kiểm tra của bạn: "Does it mention the prospect's company? Is it under 75 words? Does it end with a specific question?" Để agent chạy 50 biến thể.
[Nó có nhắc đến công ty của khách hàng tiềm năng không? Nó có dưới 75 từ không? Nó có kết thúc bằng một câu hỏi cụ thể không?]

- Phần mở đầu bản tin: "Does the opener include a personal detail?" và "Is it free of cliche phrases?" Để agent siết chặt bài viết của bạn ở chế độ tự động.
[Câu mở đầu có bao gồm một chi tiết cá nhân không?] và [Nó có không chứa các cụm từ sáo mòn không?]

- Bất kỳ prompt nào bạn dùng lặp đi lặp lại

Nếu bạn có thể chấm điểm nó, bạn có thể autoresearch nó.

### Hãy chạy nó

Chọn skill hoạt động kém nhất của bạn. Bắt đầu autoresearch. Quay lại với thứ thực sự hoạt động.

Tải skill xuống [tại đây](https://www.dropbox.com/scl/fi/57v11vtj[9gzq](https://github.com/olelehmann100kMRR/autoresearch-skill)z10ybv7or/autoresearch.zip?rlkey=f0zbieol7beeykn04erun79ot&dl=1) (đã tải lên dropbox)
Hoặc xem github của tôi tại đây

P.S. Nếu bạn muốn thêm các quy trình làm việc AI giúp bạn có thêm khách hàng, thêm sự chú ý và hoàn thành nhiều việc hơn (mà không làm việc nhiều giờ hơn), tôi gửi chúng cho 34k độc giả mỗi tuần miễn phí.

Thêm nữa bạn nhận được một masterclass Claude Cowork miễn phí khi tham gia: aisolo.beehiiv.com/subscribe
