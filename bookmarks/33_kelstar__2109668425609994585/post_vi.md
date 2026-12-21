# Đã đọc "The end of programming" của Paul Dix. Đây là CTO của InfluxData, người tự tay viết cơ sở

- **Tác giả:** Vlad Gaevsky (@kelstar_)
- **Thời gian:** 2026-10-12 22:32:03 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/kelstar_/status/2109668425609994585
- **Loại:** post

Đã đọc "The end of programming" của Paul Dix. Đây là CTO của InfluxData, người tự tay viết cơ sở dữ liệu, không phải một influencer. Luận điểm rất cứng: viết code bằng tay và review code bằng mắt là một công việc đang tuyệt chủng. Phần mềm sẽ nhiều hơn bao giờ hết, nhưng phần lớn code sẽ không do con người nào viết, thậm chí cũng không do con người nào đọc.

Bằng chứng của ông ấy là việc viết lại Bun 1.4: một người, các agent chạy trên bản Fable 5 tiền phát hành, 11 ngày, 6778 commit, +1 triệu dòng, khoảng $165k tiền token theo giá API. Và nó đang chạy trên hàng triệu máy ngay lúc này.

Tôi đồng ý với ông ấy về bản chất, nhưng có một điều chỉnh từ thực tế của chính mình. Ông ấy viết rằng "sức ỳ của tổ chức" sẽ còn giữ con người ở lại với code viết tay thêm khoảng mười năm nữa. Tôi đã chạm tay vào sức ỳ đó: một PR đúng về mặt chức năng của tôi gửi vào một dự án open source phổ biến đã bị đóng, vì trong đó "có quá nhiều comment". Không phải vì bug. Mà vì phong cách, và vì nó có AI hỗ trợ. Sức ỳ không phải là chuyện con người không biết làm. Đó là chuyện review bằng mắt đã không còn scale được nữa, và người ta bảo vệ nó như một nghi lễ.

Và đây là điều quan trọng nhất ở Dix mà mọi người sẽ bỏ lỡ sau cái tiêu đề ồn ào: review không biến mất đi đâu cả. Nó chuyển từ "đọc code" sang "xây dựng khâu kiểm tra". Harness, test, verification, đo đạc. Một tháng qua tôi sống đúng bằng việc đó: cho các model chạy qua testbench của mình để kiểm tra các loop, thả hai auditor vào cùng một đoạn code, đo bộ đếm token thay vì tin vào benchmark. Đó chính là lập trình, chỉ là đối tượng đã khác.

Vậy nên không phải là kết thúc của lập trình. Mà là kết thúc của lập trình như việc gõ chữ)

https://pauldix.com/the-end-of-programming

🔗 [The end of programming — Paul Dix](https://t.co/rKaAu8ncWE)

> Việc tạo ra phần mềm bằng cách viết code bằng tay và để con người review nó đang đi đến hồi kết. Vì sao bản phát hành Bun 1.4 đánh dấu sự kết thúc của lập trình như chúng ta từng biết.
