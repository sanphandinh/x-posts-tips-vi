# Bài đăng của @chenchengpro

- **Tác giả:** 陈成 (@chenchengpro)
- **Thời gian:** 2026-09-07 14:15:32 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/chenchengpro/status/2096859899733180486
- **ID:** 2096859899733180486
- **Tương tác (lúc tải):** likes: 272, reposts: 47, replies: 32, quotes: 3, bookmarks: 333, impressions: 28,501
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 45/99
- **Ngôn ngữ gốc:** zh
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)

## Nội dung bài

关于「让 AI 写的 PR 更好 review」，我的 Tips 。

- 用 @dexhorthy 的 /show-me 生成更好读的 diff
- 附 mermaid 图讲架构或流程
- 附复现步骤
- 附测试日志，证明 TDD 真跑过
- 附截图或视频，证明自己验证过
- 附 design doc，包含每个决策点
- 附测试步骤，方便 reviewer 自行验证
- 重要改动自行跑一遍各 code agent 的 /review，并在 PR 里说明

## Bài được quote

- **Tác giả:** Matt Pocock (will be back 1st Jan) (@mattpocockuk)
- **Thời gian:** 2026-09-07 01:26:21 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/mattpocockuk/status/2096666329495257563
- **ID:** 2096666329495257563
- **Tương tác (lúc tải):** likes: 2,853, reposts: 157, replies: 179, quotes: 26, bookmarks: 3,933, impressions: 483,221

### Text bài được quote

What techniques do you use for making AI-authored PR's easier to review?

- I.e. use /show-me by @dexhorthy for easy-to-read diffs
- Describe the changes in pseudocode
- Mermaid diagrams
- Evidence of TDD

The wildest version of this I've heard is @dctanner's agent, who uses Playwright to record a video of the frontend feature working with text-to-speech over the top. So the agent literally talks you through its change.
