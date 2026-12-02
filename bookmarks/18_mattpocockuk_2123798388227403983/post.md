# Bài đăng của @mattpocockuk

- **Tác giả:** Matt Pocock (will be back 1st Jan) (@mattpocockuk)
- **Thời gian:** 2026-11-20 22:19:28 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/mattpocockuk/status/2123798388227403983
- **ID:** 2123798388227403983
- **Tương tác (lúc tải):** likes: 4,968, reposts: 228, replies: 187, quotes: 53, bookmarks: 9,149, impressions: 514,328
- **Loại:** Bài viết thường
- **Bookmark #:** 18/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)

## Nội dung bài

Prompt of the day (a long one):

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

---

I'm sold - comments considered harmful
