# Bài đăng của @NielsRogge

- **Tác giả:** Niels Rogge (@NielsRogge)
- **Thời gian:** 2026-09-16 22:03:51 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/NielsRogge/status/2100239244501430438
- **ID:** 2100239244501430438
- **Tương tác (lúc tải):** likes: 3,793, reposts: 410, replies: 93, quotes: 34, bookmarks: 5,198, impressions: 420,252
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 41/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)

## Nội dung bài

For anyone curious how Jev works, I made a visual explanation using @claudeai :)

This is based on the Qwen2.5-RLCD model which @harshagundal released on @huggingface 

The idea is to replace autoregressive LLM generation by a single Transformer decoder (of a pre-trained LLM), which processes the context + JSON schema only once. The keys and values of those tokens are cached.

Next, for each field of the JSON schema, we:
1. pass its field suffix tokens through the Transformer decoder again (reusing the KV-cache)
2. obtain a final hidden state, which we pass through the language modeling head
3. we obtain scores, also called logits, for all tokens in the vocab of the LLM
4. we only look at the scores of the tokens we care about for the given field, and pass those through a softmax to obtain probabilities which sum to 1
5. we take the token with the highest probability.

The benefits of this are that:
1. it's fast (we don't need to generate the JSON schema token by token)
2. it's 100% valid JSON (we don't need to rely on the model to generate a valid schema)

## Bài được quote

- **Tác giả:** Niels Rogge (@NielsRogge)
- **Thời gian:** 2026-09-16 13:50:01 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/NielsRogge/status/2100114968460820986
- **ID:** 2100114968460820986
- **Tương tác (lúc tải):** likes: 1,725, reposts: 47, replies: 107, quotes: 15, bookmarks: 375, impressions: 672,730

### Text bài được quote

12 million views for a JSON classifier?

Yeah, we're in a bubble https://t.co/CxZXRqFOHC

## Ảnh

- `image_01.jpg` — 3127x4096, nguồn: https://pbs.twimg.com/media/HSWLYi3WcAAOPBs?format=jpg&name=orig
