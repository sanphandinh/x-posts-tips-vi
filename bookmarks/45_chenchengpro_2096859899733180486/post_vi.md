# Tips để PR do AI viết dễ review hơn

- **Tác giả:** 陈成 (@chenchengpro)
- **Thời gian:** 2026-09-07 14:15:32 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/chenchengpro/status/2096859899733180486
- **ID:** 2096859899733180486
- **Tương tác (lúc tải):** likes: 272, reposts: 47, replies: 32, quotes: 3, bookmarks: 333, impressions: 28,501
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 45/99
- **Ngôn ngữ gốc:** zh
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Trung; bài được quote tiếng Anh (giữ nguyên văn + bản dịch bên dưới). Giữ nguyên tên lệnh (/show-me, mermaid, TDD, Playwright).


## Nội dung bài (bản dịch đầy đủ)

Về việc «làm PR do AI viết dễ review hơn», đây là Tips của tôi.

- Dùng /show-me của @dexhorthy để sinh diff dễ đọc hơn
- Kèm sơ đồ mermaid nói về kiến trúc hoặc luồng
- Kèm các bước tái hiện
- Kèm log test, chứng minh TDD thực sự đã chạy
- Kèm ảnh chụp hoặc video, chứng minh tự mình đã kiểm
- Kèm design doc, gồm từng điểm quyết định
- Kèm các bước test, tiện reviewer tự kiểm
- Với thay đổi quan trọng, tự chạy một lượt /review của các code agent, và nói rõ trong PR

## Bài được quote

- **Tác giả:** Matt Pocock (will be back 1st Jan) (@mattpocockuk)
- **Thời gian:** 2026-09-07 01:26:21 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/mattpocockuk/status/2096666329495257563
- **ID:** 2096666329495257563
- **Tương tác (lúc tải):** likes: 2,853, reposts: 157, replies: 179, quotes: 26, bookmarks: 3,933, impressions: 483,221

### Text bài được quote (gốc)

What techniques do you use for making AI-authored PR's easier to review?

- I.e. use /show-me by @dexhorthy for easy-to-read diffs
- Describe the changes in pseudocode
- Mermaid diagrams
- Evidence of TDD

The wildest version of this I've heard is @dctanner's agent, who uses Playwright to record a video of the frontend feature working with text-to-speech over the top. So the agent literally talks you through its change.

Bản dịch tiếng Việt:

Bạn dùng kỹ thuật nào để làm PR do AI viết dễ review hơn?

- Ví dụ dùng /show-me của @dexhorthy cho các diff dễ đọc
- Mô tả thay đổi bằng mã giả
- Sơ đồ Mermaid
- Bằng chứng TDD

Phiên bản điên nhất tôi từng nghe là agent của @dctanner, dùng Playwright để ghi một video tính năng frontend đang chạy, kèm text-to-speech phủ lên trên. Vậy là agent đúng nghĩa nói bạn đi xuyên qua thay đổi của nó.
