# ANH CHÀNG NÀY ĐÃ KIỂM TRA 926 PHIÊN CLAUDE CODE VÀ PHÁT HIỆN HẦU HẾT LƯỢNG TOKEN LÃNG PHÍ LÀ DO PHÍA ANH TA

- **Tác giả:** Om Patel (@om_patel5)
- **Thời gian:** 2026-04-06 13:28:24 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/om_patel5/status/2041040306078912653
- **Loại:** post

ANH CHÀNG NÀY ĐÃ KIỂM TRA 926 PHIÊN CLAUDE CODE VÀ PHÁT HIỆN HẦU HẾT LƯỢNG TOKEN LÃNG PHÍ LÀ DO PHÍA ANH TA

mọi người đều đổ lỗi cho anthropic về các giới hạn, vì vậy anh ta quyết định thực sự nhìn vào dữ liệu

858 phiên, 18.903 lượt, và ước tính chi tiêu 1.619 đô la trong 33 ngày

đây là những gì anh ta phát hiện:

1\ một cài đặt mặc định đang đốt 14.000 token mỗi lượt

Claude Code nạp toàn bộ JSON schema cho mọi công cụ vào ngữ cảnh khi bắt đầu phiên. dù bạn có dùng chúng hay không. 20.000 token định nghĩa công cụ nằm đó trong mọi lượt duy nhất.

cách khắc phục: một dòng trong settings.json của bạn

"ENABLE_TOOL_SEARCH": "true"

ngữ cảnh giảm từ 45K xuống 20K ngay lập tức. trong 858 phiên, một cài đặt đó đã lãng phí ước tính 264 triệu token

2\ hết hạn bộ nhớ đệm (cache expiry) là lãng phí lớn nhất duy nhất

54% số lượt của anh ta đến sau một khoảng nghỉ không hoạt động từ 5 phút trở lên.

mỗi lượt trong số đó xử lý lại toàn bộ cuộc trò chuyện với giá đầy đủ, điều gây ra chi phí tăng gấp 10 lần

bạn đi lấy cà phê. quay lại 5 phút sau. gõ tin nhắn tiếp theo của bạn. mọi thứ xây dựng lại từ đầu. ngữ cảnh không thay đổi. bạn không thay đổi. bộ nhớ đệm chỉ hết hạn.

12,3 triệu token bị lãng phí chỉ riêng do các khoảng nghỉ không hoạt động

3\ 42 skill đã nạp. 19 trong số đó được dùng hai lần hoặc ít hơn trong 858 phiên.

mỗi schema skill trong số đó nằm trong ngữ cảnh ở mọi lượt, ăn token mà chẳng để làm gì.

4\ 1.122 lần đọc file thừa, trong đó cùng một file được đọc từ 3 lần trở lên

một phiên đã đọc cùng một file 33 lần.

anh ta CŨNG đã xây dựng một bảng điều khiển kiểm tra token đầy đủ, cho bạn thấy chính xác lãng phí của bạn đến từ đâu

19 biểu đồ, mở trong trình duyệt của bạn, miễn phí VÀ mã nguồn mở

[![Video](image_01.jpg)](https://x.com/om_patel5/status/2041040306078912653)

*Video (20s) — bấm vào ảnh để xem trên X.*

