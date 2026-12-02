# Prompt trong ngày: phân loại và dọn comment trong codebase

- **Tác giả:** Matt Pocock (will be back 1st Jan) (@mattpocockuk)
- **Thời gian:** 2026-11-20 22:19:28 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/mattpocockuk/status/2123798388227403983
- **ID:** 2123798388227403983
- **Tương tác (lúc tải):** likes: 4,968, reposts: 228, replies: 187, quotes: 53, bookmarks: 9,149, impressions: 514,328
- **Loại:** Bài viết thường
- **Bookmark #:** 18/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh. Prompt giữ nguyên, kèm bản dịch tiếng Việt ngay bên dưới.


## Nội dung bài (bản dịch đầy đủ)

Prompt of the day (một cái dài):

```
Take a look at every code comment in <my codebase | this section of the code>.

Categorise each comment as:

- Tautology: simply repeats what is already visible from the code
- Excuse: many comments allow the agent to get away with a hacky implementation, which then gets propagated through the code
- Stale: references code or implementation information that is no longer relevant
- Decision Record: documents an important, non-obvious decision about the code

For each comment, take this action:

- Tautology/Stale: delete the comment
- Excuse: delete the comment and file an issue to fix the hacky implementation
- Decision Record: move it into an ADR

Once this is done:

- Create a lint rule banning comments for <my codebase | this section of the code>
- Take a ratchet approach, assuming not all comments will be deleted this PR
- Create a /delete-comment skill in this repository so we can repeat this process later
- Estimate for me how many lines of code we'll shed by deleting all comments
```

Bản dịch tiếng Việt:

```
Hãy xem mọi comment trong code ở <codebase của tôi | phần code này>.

Phân loại từng comment thành:

- Tautology (lặp thừa): chỉ nhắc lại điều đã thấy được từ code
- Excuse (lời biện): nhiều comment cho phép agent thoát với một cách triển khai chấp vá, rồi bị lan trong code
- Stale (lỗi thời): dẫn tới code hoặc thông tin triển khai không còn liên quan
- Decision Record (ghi chép quyết định): ghi lại một quyết định quan trọng, không hiển nhiên về code

Với mỗi comment, làm hành động này:

- Tautology/Stale: xóa comment
- Excuse: xóa comment và mở một issue để sửa cách triển khai chấp vá
- Decision Record: chuyển nó vào một ADR

Khi việc này xong:

- Tạo một quy tắc lint cấm comment cho <codebase của tôi | phần code này>
- Dùng cách ratchet, giả định không phải mọi comment sẽ bị xóa trong PR này
- Tạo một skill /delete-comment trong repository này để ta có thể lặp lại quy trình sau
- Ước lượng giúp tôi sẽ gỡ bao nhiêu dòng code bằng cách xóa mọi comment
```

---

Tôi đã bị thuyết phục — comment bị coi là có hại
