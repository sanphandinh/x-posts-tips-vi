# Cách tôi thiết kế với AI.

- **Tác giả:** Matt Dailey (@reactiverobot)
- **Thời gian:** 2026-08-26 22:39:14 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/reactiverobot/status/2092638003789439075
- **Loại:** quote-article

> Bài viết được @AmirMushich chia sẻ (quote) ngày 2026-08-27 14:50:52 (Asia/Saigon): https://x.com/AmirMushich/status/2092882524192002251

![Ảnh bìa](image_01.jpg)

Với tư cách một kỹ sư không phải nhà thiết kế và ghét đồ rác (slop).

Mọi landing page, app và tui đều trông giống nhau. Chúng là đồ rác và phần lớn đều không thể hiểu nổi.

Đây là cách tôi khử rác khỏi thiết kế sản phẩm của mình.

## 1. Luôn xem xét toàn thể.

Quy trình thiết kế đại khái gồm 3 bước:

1. Liệt kê mọi ràng buộc bạn đang thiết kế theo.

1. Xem xét một loạt giải pháp thỏa mãn những ràng buộc đó.

1. Nếu bạn nhận ra một ràng buộc phải được thêm vào hoặc một ràng buộc có thể bị loại bỏ, quay lại #1.

Điều này đến từ Notes on the Synthesis of Form của Christopher Alexander. Đó là một sự khám phá quy trình thiết kế nghiêm ngặt một cách dễ chịu.

![](image_02.jpg)

Ràng buộc có thể mang nhiều hình thức. Chúng có thể là quy tắc về font và kích thước, các workflow bạn phải hỗ trợ, hoặc các trạng thái logic nghiệp vụ. Điều quan trọng là bạn quyết định các ràng buộc.

Vấn đề phổ biến là bỏ qua Bước 3 và chơi trò đập chuột chũi (wackamole) với thiết kế.

Một người dùng bị bối rối và việc nhảy ngay vào chế độ giải pháp là điều tự nhiên. Đội của chúng tôi bị cuốn vào chuyện này suốt. Đặc biệt là với thanh sidebar bên trái, vì nó gói quá nhiều thông tin vào một không gian nhỏ. Cám dỗ là sửa điểm tại chỗ, nhưng con đường đó dẫn tới hủy hoại.

![](image_03.jpg)

Vấn đề từ việc bỏ qua khâu liệt kê ràng buộc là bạn nhận được một mớ vá víu rời rạc, ưu tiên ngẫu nhiên một số tương tác này hơn những tương tác khác. AI làm trầm trọng thêm sức hút của thiết kế kiểu đập chuột chũi. Nó khuyến khích việc prompt "Make X more prominent" ("Làm cho X nổi bật hơn") hoặc "Add an affordance to do Y" ("Thêm một gợi ý thao tác để làm Y"). Cuối cùng, càng nhiều người dùng bị bối rối.

Khi phản hồi đến, hãy đánh giá xem nó có làm thay đổi các ràng buộc thiết kế của bạn hay không trước khi nhảy vào giải pháp. Cách chúng tôi xử lý việc này là giữ một tài liệu theo dõi các vết xước giấy (papercut) và những điều gây khó chịu. Chúng tôi xử lý nhanh các sửa chữa hiển nhiên nhưng theo dõi những cái nhỏ, để khi đến lúc thiết kế lại, chúng tôi có một bộ sưu tập để xử lý một cách gắn kết. Điều quan trọng là chúng tôi tránh phản ứng quá mức và tạo thêm mớ hỗn độn.

## 2. Loại bỏ bớt thứ.

Agent thích thêm thắt. Việc của bạn là loại bỏ những phần không cần thiết.

Điều này hẳn rất quen thuộc, vì agent làm đúng y như vậy trong code và kế hoạch. Chúng thích thắt lưng kèm dây đeo quần (belt-and-suspenders), bọc thêm một lớp try-catch nữa, hoặc cài đặt lại cùng một utility hết lần này đến lần khác.

Trong thiết kế UI, agent cũng làm y như vậy. Chúng thích thêm chữ, đường kẻ và icon thừa. Bạn kết thúc với những thiết kế thật trông đẹp hơn phần lớn những gì kỹ sư sẽ tạo ra bằng tay, nhưng thực ra lại hơi tệ.

Một bước dễ dàng là cứ nhìn vào từng phần tử của một thiết kế và với mỗi phần tử, hỏi "Mình có thực sự cần cái đó không?"

![](image_04.jpg)

## 3. Lặp lại trong một công cụ thiết kế.

Bạn không nên lặp lại thiết kế ngay trong sản phẩm. Hãy dùng một công cụ cho bạn quyền kiểm soát tinh tế và cho phép bạn lặp lại nhanh với ngữ cảnh thừa tối thiểu.

Lực hấp dẫn của nguyên mẫu (prototype gravity) là kẻ giết người thầm lặng. Đó là khi bạn để agent xây dựng phiên bản đầu tiên trong codebase của mình, rồi cảm thấy dễ hơn là cứ tinh chỉnh cái đó thay vì khám phá các lựa chọn khác. Thiết kế trong codebase thật của bạn cũng buộc agent xây dựng một phiên bản ghép nối vào cái thật của bạn [ghi chú dịch: câu gốc bị cắt cụt ở đây]

Figma vẫn là GOAT và việc tích hợp AI đang tốt hơn mỗi tuần. Cursor Design Mode, Claude Design, một loạt startup mới và cả nguyên mẫu HTML cũng rất tốt.

Chỉ xin hãy dùng một công cụ dành cho thiết kế và để AI tạo ra 3-4 biến thể của mọi thứ.

![](image_05.jpg)

## 4. Dùng component và thư viện.

Điều này có lẽ hiển nhiên với phần lớn kỹ sư, nhưng nó rất quan trọng nên tôi sẽ nói nhanh.

Tách view và logic. Tạo các component tái sử dụng được.

Việc đó không khó và nó mang lại lợi ích lâu dài. App của bạn sẽ gắn kết về mặt hình ảnh thay vì là một mớ vá víu của những nút bấm được cài đặt lại.

Để làm việc này tại Ref, chúng tôi duy trì một trang /showcase. Chúng tôi để agent xây dựng component UI ở đó trước để nghịch với chúng trước khi kết nối vào app chính.

![](image_06.jpg)

## 5. Dùng preview deploy.

Cách tốt nhất để đánh giá một thiết kế là với dữ liệu thật. Preview deploy cho phép bạn thử các thiết kế mới với backend thật của mình.

Điều quan trọng cần nhớ là sẽ luôn cần một chút đánh bóng và làm lại. Ngay cả khi agent xây dựng đúng y những gì bạn bảo, bạn vẫn có thể cầm nó trên tay với dữ liệu thật và nhận ra nó không ổn.

Với một tính năng lớn liên quan đến frontend và backend, preview deploy có thể rắc rối. Tại Ref, chúng tôi giải quyết việc này bằng cách tách PR frontend và backend. Thay đổi backend có thể được kiểm chứng bằng unit test và integration test. Thay đổi frontend yêu cầu con người kiểm chứng, và preview deploy giúp việc chia sẻ một link trở nên dễ dàng.

![](image_07.jpg)

## 6. Ăn cắp thứ.

Phần lớn các vấn đề UX đã được giải quyết rồi, và bạn nên lấy các mảnh ghép lại với nhau. Hãy dành chút thời gian nhìn vào các sản phẩm giải quyết vấn đề tương tự hoặc truyền đạt ý tưởng tương tự.

Mọi nhà thiết kế giỏi điên rồ (cracked) tôi từng làm việc cùng đều bắt đầu mọi dự án bằng việc gom lại một đống ảnh chụp màn hình. Bạn cũng nên làm y như vậy, nó tạo ngữ cảnh tuyệt vời để gửi cho agent của bạn.

![](image_08.jpg)

## 7. Khám phá gu của bạn.

Đây là phần vui!

Gu là việc suy ngẫm về phản ứng của chính bạn trước một thứ gì đó. Và xin lỗi [Kyle Chayka](https://kylechayka.substack.com/p/why-tech-bros-are-obsessed-with-taste), nhưng việc suy ngẫm về trải nghiệm của một người không phải là đặc quyền của các bữa tiệc trong những căn gác xép ở Brooklyn. Nó cần thiết để sáng tạo và không tạo ra đồ rác.

Kỹ sư sản phẩm rất giỏi nhận ra khi một thiết kế không hiệu quả, nhưng gặp khó khăn trong việc biết cách sửa nó. Điều kỹ sư thiếu là thư viện giải pháp từ kinh nghiệm để rút ra. Xây dựng điều đó chỉ cần nhiều lần thử (reps) — thử mọi thứ và suy ngẫm.

Chơi đùa và khám phá thì vui. Nhưng nó cũng có thể cảm thấy khá tàn nhẫn, vì đó là một trận lũ phê bình cho đến khi một thứ gì đó đủ tốt.

Tại Ref, chúng tôi không có nhà thiết kế toàn thời gian, nên chúng tôi dùng đến cách tiếp cận đập lúa kiểu nông nghiệp để tinh luyện gu của mình. Chúng tôi ném một thiết kế vào giữa và đập nó bằng gậy cho đến khi cảm thấy ổn với nó.

[![Video](image_09.jpg)](https://x.com/reactiverobot/status/2092638003789439075)

*Video — bấm vào ảnh để xem trên X.*

Đó là tất cả những gì tôi có. GLHF.
