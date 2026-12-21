# Hãy sao chép cách này: Tôi đã xây dựng và phát hành ứng dụng iOS đầu tiên của mình bằng AI như thế nào

- **Tác giả:** Steve Avon (@SteveAvon40)
- **Thời gian:** 2026-02-19 02:33:08 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/SteveAvon40/status/2024205561332441194
- **Loại:** quote-article

> Bài viết được @AdityaShips chia sẻ (quote) ngày 2026-02-19 16:46:50 (Asia/Saigon): https://x.com/AdityaShips/status/2024420402265804954

![Ảnh bìa](image_01.jpg)

Không chắc có ai đọc bài này không, nhưng tôi vừa đưa ứng dụng đầu tiên của mình lên iOS App Store. Tôi còn rất mới với việc này, và tôi nghĩ chia sẻ câu chuyện của mình có thể giúp những người khác cũng mới và đang gặp khó khăn khi bắt đầu.

Đầu tiên - giới thiệu nhanh về tôi: Tôi đã làm việc với Salesforce hơn 10 năm, nhưng với những tiến bộ của AI, gần đây tôi quyết định thử sức với ứng dụng di động. Tôi muốn xây dựng một thứ gì đó thật nhanh để hiểu toàn bộ quy trình và các công cụ hiện có từ đầu đến cuối. Ý tưởng của tôi là thử xây dựng một thứ có ích cho chính tôi, vì tôi không kỳ vọng người khác sẽ dùng nó.

Tôi sẽ bắt đầu bằng cách nói ứng dụng này là gì, rồi đi vào cách nó được xây dựng - ứng dụng tôi tạo tên là Cluck - đó là một ứng dụng theo dõi thói quen buổi sáng và buổi tối. Người dùng có thể đặt thời gian bắt đầu thói quen, một chuông báo bằng âm thanh, đặt các thói quen của mình, và được nhắc liên tục để hoàn thành thói quen. Ý tưởng là "cằn nhằn" người đó bằng tiếng gà trống kêu (Rooster Clucks) để họ cảm thấy không còn lựa chọn nào ngoài việc hoàn thành thói quen.

Giờ đến phần xây dựng. Tôi thấy bài đăng này của @ErnestoSOFTWARE -

> Bài đăng được nhúng: https://x.com/i/status/2018392700022563015

- và quyết định đưa nó vào Claude để lấy ý tưởng. Các ý tưởng được tạo ra rất chung chung, và một số tôi không thích, nhưng có một ý tưởng nổi bật với tôi - một ứng dụng theo dõi thói quen buổi sáng và buổi tối. Đây là điều tôi đã gặp khó khăn - duy trì sự đều đặn trong các thói quen của mình, nên tôi nghĩ một thứ như vậy sẽ có ích cho tôi.

Tôi trao đổi qua lại với Claude để lên kế hoạch, rồi tôi sẵn sàng xây dựng. Tôi lấy ý tưởng và đưa vào [Appthetics.com](https://t.co/r0s09HVZfS) - [mà tôi tìm thấ](https://x.com/AdityaShips)y trên đây từ @AdityaShips - Tôi yêu cầu nó đưa cho tôi một số bản mô phỏng (mockup) về giao diện các màn hình có thể trông như thế nào. Tôi thực sự thích ứng dụng này - tôi đã có thể trao đổi qua lại tốt để làm cho các màn hình thật đúng ý.

Tiếp theo, tôi để Claude trên web tạo một tệp MD với kế hoạch xây dựng. Tôi chọn dùng React Native và Expo, vì tôi đã có một chút quen thuộc. Tôi lấy nó và đưa vào Claude Code của mình và bảo nó xây dựng. Việc này mất một thời gian - có rất nhiều trao đổi qua lại khi tôi kiểm thử và xử lý các chức năng.

Claude chắc chắn đã làm rất tốt, nhưng có một số việc nó gặp khó khăn: Có vấn đề quanh "chuông báo" - âm thanh kích hoạt bắt đầu phát khi đến lúc bắt đầu thói quen của bạn. Việc làm mới (refreshing) và thông báo đẩy (push notifications) cũng là một vấn đề - mất rất nhiều trao đổi qua lại với việc kiểm thử.

Tôi muốn chi càng ít tiền càng tốt ở đây, vì đây không phải ứng dụng tôi định kiếm tiền từ nó. Tôi muốn âm thanh miễn phí, việc tìm kiếm mất một thời gian. Cuối cùng tôi tìm thấy trên pixabay.com - họ có một bộ sưu tập tốt các mẫu âm thanh miễn phí mà tôi thấy đủ "truyền động lực". Vào một lúc nào đó, tôi muốn tìm hiểu xem có thể lấy các bài phát biểu nổi tiếng hay thứ gì đó tương tự không.

Tôi dùng ChatGPT để tạo biểu tượng ứng dụng. Tôi hỏi Claude xin một prompt, dán vào, và tôi nhận được thứ gì đó khá nhanh. Tôi thực sự hài lòng với kết quả này. Cuối cùng, tôi sẵn sàng triển khai.

Đưa nó lên App Store hơi khó khăn một chút. Họ yêu cầu rất nhiều chi tiết để nộp. May mắn thay, họ chấp nhận ngay lần đầu tiên tôi thử. Đây là một ứng dụng rất đơn giản - tôi không thu thập dữ liệu nào hay dùng bất kỳ backend nào. Thói quen của bạn được lưu trong chính điện thoại. Tôi đoán các ứng dụng phức tạp hơn sẽ kém may mắn hơn nhiều. App Store mất 3 ngày để phê duyệt.

Tôi đoán vậy là hết. Nếu bạn đã kiên nhẫn đọc đến đây, tôi rất cảm kích. Đây là một quá trình vui, và thực sự không mất quá lâu. Tôi hy vọng điều này giúp được ai đó.

Đây là [liên kết đến ứng dụng](https://apps.apple.com/app/cluck[-daily-routine-t](https://github.com/savon40/Cluck)racker/id6759136957) nếu bạn tò mò. Và đây là liên kết đến repo

Và cho những ai thắc mắc, đây là thói quen buổi sáng của tôi trông như thế nào:

![](image_02.jpg)
