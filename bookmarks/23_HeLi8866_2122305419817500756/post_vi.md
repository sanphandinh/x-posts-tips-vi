# Muốn kiếm tiền nhờ AI, không nhất thiết phải chen làm mô hình lớn — ví dụ mini-app luyện đề

- **Tác giả:** 何笠同学 (@HeLi8866)
- **Thời gian:** 2026-11-16 19:26:57 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/HeLi8866/status/2122305419817500756
- **ID:** 2122305419817500756
- **Tương tác (lúc tải):** likes: 90, reposts: 10, replies: 3, quotes: 1, bookmarks: 103, impressions: 17,702
- **Loại:** Bài viết thường
- **Bookmark #:** 23/99
- **Ngôn ngữ gốc:** zh
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Trung. Các số doanh thu, giá thẻ và tỷ lệ (168 nhân dân tệ, 600.000/năm, biên 60%) là ví dụ/lời của tác giả, dịch nguyên, không xác minh.


## Nội dung bài (bản dịch đầy đủ)

Giờ muốn kiếm tiền nhờ AI, thật chẳng cần phải chen vào chuyện phát triển mô hình lớn.

Lấy một ví dụ giản: có người làm một mini-app luyện đề bằng AI, bán thẻ năm 168 nhân dân tệ, một năm cứng nhắc chạy ra 600.000 doanh thu.

Một, cụ thể bán gì?

Đưa toàn bộ các loại đề từ tiểu học đến trung học (đề đơn vị, đề kiểm tra tháng, giữa kỳ cuối kỳ, đề thật các năm) vào mini-app. Cốt lõi là dùng AI làm bốn việc: chấm tự động, sinh lời giải, sắp câu sai, và tự tổ hợp đề theo điểm kiến thức.
Với phụ huynh, mở ra chọn một bộ đề in ra, con làm xong hệ thống chấm luôn, nói chính xác “chương này chưa nắm.” Đó chính là nhu cầu cứng.

Hai, triển khai thì làm thế nào?
Tuyệt đối đừng vừa lên đã làm lớn và đủ.

1. Phá điểm đơn trước: chỉ làm một cấp học một môn (ví dụ toán lớp sáu); vừa lên đã trải mọi cấp, việc giữ ngân hàng đề sẽ kéo chết bạn.
2. Cắt nhu cầu giả: chỉ giữ năm chức năng (chọn đề, làm bài, chấm, sổ câu sai, xuất PDF). Đừng làm cộng đồng, livestream và thời khóa biểu.
3. Nguồn ngân hàng đề: chọn đề thuộc phạm vi công cộng cộng đề tự ra. AI sinh lời giải xong, người phải duyệt một lượt.
4. Kỹ thuật tối giản: một bảng ngân hàng đề cộng một lần gọi model. Frontend mini-app thông thường, một người ba tuần là ra được bản đầu.

Ba, thu tiền thế nào?

Bản miễn phí cho luyện mỗi ngày một bài, nhưng lời giải câu sai chỉ xem được một nửa.
Trả phí chia ba bậc: thẻ tháng 19,9 thử nước, thẻ năm 168 làm chủ lực (phụ huynh một học kỳ mua một lần không phải đau đầu), thẻ ba năm 398 khóa cả bậc trung học.
Cổng giáo viên hoàn toàn miễn phí, ra đề xuất PDF dùng tự do; bản nhà trường thu theo năm 3.000 đến 8.000.
Chi phí chỉ là giữ ngân hàng đề và gọi model, khi MAU mười nghìn chi phí mới ba bốn nghìn, biên lợi nhuận gộp lên tới sáu phần mười.

Bốn, kiếm được bao nhiêu?

Tính một phép: 100.000 người dùng hoạt động trong năm, lấy tỷ lệ trả phí 2,5% thì có 2.500 user thẻ năm, nhân 168 là 420.000. Cộng thẻ tháng lẻ tẻ 50.000, rồi lấy thêm 150.000 bản nhà trường, một năm 600.000 vào tay.

Năm, lưu lượng từ đâu?

Ăn lưu lượng tìm kiếm: phụ huynh tìm đều là “đề toán giữa kỳ học kỳ I lớp sáu quận nào đó.” Theo thành phố, cấp học, môn, có thể trải hai ba trăm từ khóa đuôi dài.
Nhanh nhất là chốt giáo viên: miễn phí ra đề xuất PDF cho họ, họ tiện tay gửi vào nhóm lớp, một giáo viên có thể mang về bốn mươi gia đình.

Câu thật cuối cùng:

Phụ huynh vốn không móc hầu bao vì “nhiều ngân hàng đề hơn,” họ chỉ trả tiền vì “câu này của con tôi rốt cuộc sai vì sao.” Vậy nên, sổ câu sai mới là sản phẩm cốt lõi của bạn, ngân hàng đề chỉ là một kho.

Nhớ hai điều cấm lớn: định vị là công cụ thuần, đừng đụng video giảng bài; lời giải hãy tự ra cho tử tế, đừng bê của người khác, dễ lật xe.
