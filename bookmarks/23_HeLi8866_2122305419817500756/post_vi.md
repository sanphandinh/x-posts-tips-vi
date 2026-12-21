# Bây giờ muốn dựa vào AI kiếm tiền, thật không cần phải lao vào cạnh tranh làm phát triển mô hình lớn gì cả.

- **Tác giả:** 何笠同学 (@HeLi8866)
- **Thời gian:** 2026-11-16 19:26:57 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/HeLi8866/status/2122305419817500756
- **Loại:** post

Bây giờ muốn dựa vào AI kiếm tiền, thật không cần phải lao vào cạnh tranh làm phát triển mô hình lớn gì cả.

Lấy một ví dụ đơn giản: có người làm một mini program luyện đề bằng AI, bán thẻ năm 168元, một năm cứng rắn chạy ra 60万 doanh thu.

Một, cụ thể bán cái gì?

Đưa đủ loại đề thi từ tiểu học đến trung học phổ thông (đề theo chương, đề thi tháng, giữa kỳ cuối kỳ, đề thật các năm) hết vào mini program. Cốt lõi là dùng AI làm bốn việc: tự động chấm điểm, tạo lời giải thích, sắp xếp câu sai, tự động ra đề theo điểm kiến thức.
Đối với phụ huynh, mở ra chọn một bộ đề in ra, con làm xong hệ thống trực tiếp chấm, chính xác nói cho bạn biết "chương này chưa nắm vững". Đây chính là nhu cầu cứng.

Hai, triển khai làm thế nào?
Tuyệt đối đừng vừa lên đã làm lớn mà toàn diện.

1. Trước tiên đột phá một điểm: chỉ làm một cấp học một môn (ví dụ toán lớp sáu), vừa lên đã trải toàn cấp học, bảo trì kho đề có thể kéo chết bạn.
2. Cắt bỏ nhu cầu giả: chỉ giữ năm chức năng (chọn đề, làm bài, chấm điểm, sổ câu sai, xuất PDF). Đừng làm cộng đồng, livestream và bảng xếp lịch học.
3. Nguồn kho đề: chọn đề thuộc phạm vi công cộng cộng với tự mình ra đề. AI tạo lời giải thích xong, con người nhất định phải xem qua một lượt.
4. Kỹ thuật cực kỳ tối giản: một bảng kho đề cộng một lần gọi model. Frontend mini program thông thường, một người ba tuần là có thể ra phiên bản đầu tiên.

Ba, thu tiền thế nào?

Bản miễn phí cho luyện mỗi ngày một bài, nhưng lời giải thích câu sai chỉ xem được một nửa.
Trả phí chia ba gói: thẻ tháng 19.9 thử nước, thẻ năm 168 làm chủ lực (phụ huynh một học kỳ mua một lần không do dự), thẻ ba năm 398 khóa chặt toàn bộ trung học cơ sở và phổ thông.
Phía giáo viên hoàn toàn miễn phí, ra đề xuất PDF dùng tùy ý; bản trường học thu theo năm 3000 đến 8000.
Chi phí chỉ có bảo trì kho đề và gọi model, khi người dùng hoạt động hàng tháng một vạn thì chi phí mới ba bốn nghìn, biên lợi nhuận gộp cao tới sáu phần [ghi chú dịch: 60%].

Bốn, có thể kiếm bao nhiêu?

Tính một bài toán: người dùng hoạt động hàng năm 10万人, theo tỷ lệ trả phí 2.5% tính, thì có 2500 người dùng thẻ năm, nhân 168 là 42万. Cộng thêm thẻ tháng lẻ tẻ 5万, lại giành được 15万 bản trường học, một năm 60万 vào tay.

Năm, lưu lượng từ đâu đến?

Ăn lưu lượng tìm kiếm: phụ huynh tìm đều là "đề thi toán giữa kỳ học kỳ trên lớp sáu của một quận nào đó". Theo thành phố, cấp học, môn học, có thể trải hai ba trăm từ khóa đuôi dài.
Nhanh nhất là xử lý giáo viên: miễn phí cho anh ta ra đề xuất PDF, anh ta tiện tay phát vào nhóm lớp, một giáo viên có thể mang đến bốn mươi gia đình.

Câu nói thật cuối cùng:

Phụ huynh căn bản không trả tiền cho "nhiều kho đề hơn", họ chỉ trả tiền cho "câu này của con tôi rốt cuộc sai vì sao". Cho nên, sổ câu sai mới là sản phẩm cốt lõi của bạn, kho đề chỉ là một nhà kho.

Nhớ hai điều đại kỵ: định vị là công cụ thuần túy, đừng đụng vào video giảng bài; lời giải thích tự mình thành thật làm ra, đừng bê của người khác, dễ lật xe.
