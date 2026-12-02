# Đọc 'The end of programming' của Paul Dix: hết lập trình như đánh chữ, không hết lập trình

- **Tác giả:** Vlad Gaevsky (@kelstar_)
- **Thời gian:** 2026-10-12 22:32:03 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/kelstar_/status/2109668425609994585
- **ID:** 2109668425609994585
- **Tương tác (lúc tải):** likes: 1,024, reposts: 120, replies: 46, quotes: 6, bookmarks: 1,087, impressions: 153,321
- **Loại:** Bài viết thường
- **Bookmark #:** 33/99
- **Ngôn ngữ gốc:** ru
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Nga. Các số liệu về Bun 1.4 (6.778 commit, 165.000 đô token) là lời của Paul Dix/tác giả, dịch nguyên, không xác minh. Giữ nguyên tên bài, sản phẩm và model.


## Nội dung bài (bản dịch đầy đủ)

Tôi đã đọc "The end of programming" của Paul Dix. Đây là CTO của InfluxData, người tự viết cơ sở dữ liệu, không phải influencer. Luận điểm cứng: viết code bằng tay và review bằng mắt là nghề đang tắt. Sẽ có nhiều phần mềm hơn bao giờ hết, nhưng phần lớn code sẽ không ai trong số con người viết, thậm chí không đọc.

Bằng chứng của ông ấy là việc viết lại Bun 1.4: một người, các agent trên Fable 5 tiền phát hành, 11 ngày, 6.778 commit, +1 triệu dòng, khoảng 165.000 đô tiền token theo giá API. Và nó đang chạy trên hàng triệu máy ngay lúc này.

Tôi đồng ý với ông ấy về bản chất, nhưng với một sửa từ thực hành của mình. Ông viết rằng "quán tính tổ chức" còn khoảng mười năm nữa sẽ giữ người ta trên code thủ công. Tôi đã sờ quán tính đó bằng tay: PR chức năng đúng của tôi bị đóng trong một open-source nổi tiếng, vì trong đó "quá nhiều comment." Không phải vì bug. Mà vì style, và vì có hỗ trợ AI. Quán tính không phải chuyện người ta không biết làm. Đó là chuyện review bằng mắt đã không còn scale được, và người ta bảo vệ nó như một nghi lễ.

Và đây là điều chính ở Dix, điều mọi người sẽ bỏ qua sau cái tiêu đề ồn: review không đi đâu hết. Nó chuyển nhà từ "đọc code" sang "xây sự kiểm." Harness, test, verification, đo đạc. Tháng vừa rồi tôi sống đúng với việc đó: cho model chạy qua testbench của mình trên các vòng, sai hai auditor vào một đống code, đo bộ đếm token thay vì tin benchmark. Đó chính là lập trình, chỉ là đối tượng khác.

Vậy nên không phải sự kết thúc của lập trình. Sự kết thúc của lập trình như một việc đánh chữ)

https://t.co/rKaAu8ncWE
