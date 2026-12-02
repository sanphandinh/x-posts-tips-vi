# Antigravity âm thầm nhân 4 lần trừ hạn mức với custom Agent

- **Tác giả:** AI 产品普洱 (@linlin454136)
- **Thời gian:** 2026-11-28 19:10:34 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/linlin454136/status/2126649952948597203
- **ID:** 2126649952948597203
- **Tương tác (lúc tải):** likes: 207, reposts: 16, replies: 16, quotes: 3, bookmarks: 319, impressions: 41,240
- **Loại:** Bài viết thường
- **Bookmark #:** 05/99
- **Ngôn ngữ gốc:** zh
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Trung, giọng mạng. Giữ nguyên tên (Antigravity, AGENTS.md, GEMINI.md, `/compact`). Lời kỹ sư Google 'This is intentional' giữ nguyên kèm nghĩa. Trải nghiệm hạn mức là lời của tác giả, dịch nguyên.


## Nội dung bài (bản dịch đầy đủ)

Trời, hóa ra hai ngày nay mới thấy Antigravity (phản trọng lực) hạn mức tuần rơi nhanh như rò nước — vừa ra GitHub moi bằng chứng Issue suýt tức cười: Google từ bản 1.5.17, lặng lẽ gắn cho mọi «custom Agent» nguyên một hệ số trừ hạn mức【gấp 4 lần】!! 🤯🔥

Có người kiểm soát biến, đo thực, đóng đinh rồi báo Bug, kết quả kỹ sư Google lạnh lùng đóng ticket, trả đúng một câu: “This is intentional” (đây là cố ý), không phải Bug. Changelog không nửa chữ, comment người nước ngoài mắng điên, hạn mức trước đỡ được 4 tiếng giờ 10 phút là cháy hết!

Bài gốc có bằng chứng:
https://t.co/GmOhjo1Snt

Không muốn hạn mức tuần một đêm về đáy, làm ngay ba bước tự cứu (tiết kiệm ngay 75%):
1. Dừng hết `--agent`, `.agents/agents/*` và custom Agent đi kèm plugin, chuyển về【Agent mặc định built-in】vẫn giữ giá 1 lần;
2. Chuyển các quy tắc tùy chỉnh cũ vào `AGENTS.md` / `GEMINI.md` ở thư mục gốc dự án, quy trình cố định viết lại thành Skills gọi khi cần;
3. Đừng như trong ảnh của tôi, kéo một cửa sổ cứng tới ngữ cảnh 400K+! Ngữ cảnh dài một khi cache mất hiệu lực thì mỗi bước tính lại giá đầy đủ, nhớ lúc nào cũng gõ `/compact` để nén, việc vặt hàng ngày đừng vô tư bật mức tư duy cao cấu hình đỉnh 🔥

## Ảnh

- `image_01.png` — 794x576, nguồn: https://pbs.twimg.com/media/HYNgzakaoAALU3A?format=png&name=orig
