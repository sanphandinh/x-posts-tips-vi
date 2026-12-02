# Cẩm nang thiết kế AI hay nhất tôi thấy ở đây suốt nhiều tháng — hãy biến nó thành skill

- **Tác giả:** AmirMušić (@AmirMushich)
- **Thời gian:** 2026-08-27 14:50:52 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/AmirMushich/status/2092882524192002251
- **ID:** 2092882524192002251
- **Tương tác (lúc tải):** likes: 1,045, reposts: 74, replies: 25, quotes: 4, bookmarks: 2,911, impressions: 347,403
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 55/99
- **Ngôn ngữ gốc:** en
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh, gồm cả X Article được quote. Một câu ở mục 3 bị cắt trong `plain_text` gốc tại “grafts onto your real”; giữ nguyên chỗ cắt, không bịa phần còn lại. Các dòng trống trong article tương ứng chỗ ảnh trong bản gốc.


## Nội dung bài (bản dịch đầy đủ)

Cẩm nang thiết kế AI hay nhất tôi thấy ở đây suốt nhiều tháng

Tôi khuyên bạn biến nó thành một skill 👀 https://t.co/dWSidTJF0F

## Bài được quote

- **Tác giả:** Matt Dailey (@reactiverobot)
- **Thời gian:** 2026-08-26 22:39:14 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/reactiverobot/status/2092638003789439075
- **ID:** 2092638003789439075
- **Loại:** X Article
- **Tiêu đề gốc:** How I Design with AI.
- **Tiêu đề dịch:** Tôi thiết kế với AI như thế nào.

### Text bài được quote

Đây là lời khuyên của tôi cho các kỹ sư muốn nâng trình thiết kế. https://t.co/oBFur0Izaf

### Nội dung X Article được quote (bản dịch đầy đủ)

Với tư cách một kỹ sư không phải designer và ghét slop.

Mọi trang đích, app và tui đều trông giống nhau. Chúng là slop và phần lớn chúng khó hiểu.

Đây là cách tôi tẩy slop khỏi thiết kế sản phẩm.
1. Luôn xét toàn thể.
Quy trình thiết kế đại khái 3 bước:
Liệt kê mọi ràng buộc bạn đang thiết kế cho.
Xét một dãy lời giải thỏa những ràng buộc đó.
Nếu bạn nhận ra phải thêm một ràng buộc hoặc có thể bỏ một cái, quay lại #1.
Điều này lấy từ Notes on the Synthesis of Form của Christopher Alexander. Đó là một khảo sát dễ chịu, chặt chẽ về quy trình thiết kế.
 


Ràng buộc có nhiều dạng. Chúng có thể là quy tắc font và kích thước, các luồng việc bạn phải hỗ trợ, hoặc các trạng thái logic nghiệp vụ. Điều quan trọng là chính bạn quyết định các ràng buộc.
Vấn đề phổ biến là bỏ bước 3 và chơi whack-a-mole thiết kế.
Người dùng bị rối và việc nhảy vào chế độ tìm lời giải là tự nhiên. Team chúng tôi bị nerd-snipe bởi chuyện này suốt. Đặc biệt với thanh bên trái vì nó nhét quá nhiều thông tin vào một chỗ nhỏ. Cám dỗ là vá tại chỗ nhưng con đường đó dẫn tới họa.

Vấn đề khi bỏ việc liệt kê ràng buộc là bạn có một mảnh vá rời rạc, ưu tiên ngẫu nhiên một số tương tác hơn những cái khác. AI làm tăng sức hút của thiết kế kiểu whack-a-mole. Nó khuyến khích prompt "Làm X nổi hơn" hoặc "Thêm một affordance để làm Y". Cuối cùng, nhiều user hơn bị rối.
Khi có phản hồi, hãy đánh giá xem nó có đổi ràng buộc thiết kế của bạn không, trước khi nhảy sang lời giải. Cách chúng tôi xử lý là giữ một tài liệu theo dõi các vết xước và điều khó chịu. Chúng tôi xử nhanh những sửa rõ ràng nhưng theo dõi những cái nhỏ để khi đến lúc thiết kế lại, chúng tôi có một tập để xử lý một cách gắn kết. Điều quan trọng là chúng tôi tránh phản ứng quá tay và tạo thêm bừa bộn.

2. Bớt đồ đi.
Agent thích thêm đồ. Việc của bạn là bỏ những phần không cần.
Điều này hẳn rất quen vì agent làm đúng điều tương tự trong code và kế hoạch. Chúng thích đai-và-đai-chống-rơi (belt-and-suspenders), bọc thêm một try-catch, hoặc tái triển khai cùng một tiện ích hết lần này đến lần khác.
Trong thiết kế UI, agent cũng vậy. Chúng thích thêm copy, đường kẻ và icon dư. Bạn kết thúc với những thiết kế trông đẹp hơn hầu hết kỹ sư sẽ làm bằng tay nhưng thực ra khá tệ.
Một bước dễ là cứ nhìn từng phần tử của một thiết kế và với mỗi phần tử hỏi "Tôi có thực sự cần cái đó không?"
 

3. Lặp trong một công cụ thiết kế.
Bạn không nên lặp thiết kế trong sản phẩm. Hãy dùng một công cụ cho bạn kiểm soát tinh và cho phép lặp nhanh với ít ngữ cảnh thừa tối thiểu.
Prototype gravity (trọng lực bản mẫu) là kẻ giết thầm. Đó là khi bạn để agent xây bản đầu trong codebase rồi cảm thấy dễ hơn nếu chỉ tinh chỉnh cái đó thay vì khám các lựa chọn khác. Thiết kế trong codebase thật cũng buộc agent xây một phiên bản gắn vào [câu trong bản gốc bị cắt tại "grafts onto your real"].
Figma vẫn là GOAT và tích hợp AI đang tốt hơn mỗi tuần. Cursor Design Mode, Claude Design, một loạt startup mới và cả prototype HTML cũng rất ổn.
Chỉ xin hãy dùng một công cụ dành cho thiết kế và để AI sinh 3–4 biến thể của mọi thứ.
 

4. Dùng component và thư viện.
Cái này có lẽ hiển nhiên với hầu hết kỹ sư nhưng nó rất quan trọng nên tôi nói nhanh.
Tách view và logic. Tạo component tái sử dụng được.

Không khó và nó trả cổ tức. App của bạn sẽ gắn kết về thị giác thay vì một mảnh vá các nút được tái triển khai.
Để làm điều này ở Ref, chúng tôi giữ một trang /showcase. Chúng tôi để agent xây component UI ở đó trước, chơi với chúng, rồi mới nối vào app chính.
 

5. Dùng preview deploy.
Cách tốt nhất để đánh giá một thiết kế là với dữ liệu thật. Preview deploy cho phép bạn thử các thiết kế mới với backend thật.
Điều quan trọng cần nhớ, sẽ luôn cần một ít mài và làm lại. Dù agent xây đúng những gì bạn bảo, bạn vẫn có thể cầm nó trên tay với dữ liệu thật và nhận ra nó chưa đúng.
Với một tính năng lớn đụng cả frontend và backend, preview deploy có thể khó. Ở Ref chúng tôi giải bằng cách tách PR frontend và backend. Thay đổi backend có thể được xác minh bằng unit và integration test. Thay đổi frontend cần người xác minh, và preview deploy làm việc chia link trở nên dễ.
 

6. Ăn cắp đồ.
Hầu hết bài toán UX đã được giải rồi và bạn nên lấy từng mảnh rồi ghép lại. Hãy bỏ thời gian nhìn các sản phẩm giải bài toán tương tự hoặc truyền đạt ý tương tự.
Mọi designer đã "cracked" mà tôi từng làm cùng đều bắt đầu mọi dự án bằng cách gom một đống screenshot. Bạn cũng nên làm vậy, nó tạo ngữ cảnh tuyệt để gửi cho agent.
 

7. Khám khẩu vị của bạn.
Đây là phần vui!
Khẩu vị là việc soi phản ứng của chính bạn trước một thứ. Và xin lỗi Kyle Chayka, nhưng việc soi trải nghiệm của mình không phải độc quyền của các buổi họp trong loft ở Brooklyn. Nó cần thiết để tạo ra, và để không tạo ra slop.
Kỹ sư sản phẩm rất giỏi nhận ra khi một thiết kế không chạy, nhưng khó biết cách sửa. Điều kỹ sư thiếu là thư viện lời giải từ trải nghiệm để kéo ra. Xây cái đó chỉ cần số lần thử và soi lại.

Chơi và khám thì vui. Nhưng cũng có thể thấy khá tàn, vì đó là một trận mưa phê bình cho tới khi thứ gì đó đủ tốt.
Ở Ref chúng tôi không có designer toàn thời gian nên phải dựa vào một cách đập lúa nhà nông để tinh khẩu vị. Chúng tôi ném một thiết kế ra giữa và đập nó bằng gậy cho tới khi thấy ổn.
 

Thế là hết những gì tôi có. GLHF.

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 2076x830, nguồn: https://pbs.twimg.com/media/HQqK_LMaEAAUXxC?format=jpg&name=orig
- `quoted_image_02.jpg` — 1536x922, nguồn: https://pbs.twimg.com/media/HQm4zRvbUAAsOow?format=jpg&name=orig
- `quoted_image_03.jpg` — 4096x1953, nguồn: https://pbs.twimg.com/media/HQnzTLyasAEscbN?format=jpg&name=orig
- `quoted_image_04.jpg` — 3446x1646, nguồn: https://pbs.twimg.com/media/HQm5TvsaEAAgzOr?format=jpg&name=orig
- `quoted_image_05.jpg` — 1536x915, nguồn: https://pbs.twimg.com/media/HQm4bQRbgAARCfY?format=jpg&name=orig
- `quoted_image_06.jpg` — 1536x817, nguồn: https://pbs.twimg.com/media/HQm31hHaAAAvzWN?format=jpg&name=orig
- `quoted_image_07.jpg` — 1086x632, nguồn: https://pbs.twimg.com/media/HQm3Eara4AENdjM?format=jpg&name=orig
- `quoted_image_08.jpg` — 1832x922, nguồn: https://pbs.twimg.com/media/HQnZTvBagAEM-3N?format=jpg&name=orig

### Video của bài được quote

- `quoted_video_01.mp4` — animated_gif, 320x178, ?, bitrate ?. Nguồn: https://video.twimg.com/tweet_video/HQm5wBaagAEob4G.mp4
