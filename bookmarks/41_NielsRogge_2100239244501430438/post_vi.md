# Giải thích trực quan cách Jev hoạt động

- **Tác giả:** Niels Rogge (@NielsRogge)
- **Thời gian:** 2026-09-16 22:03:51 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/NielsRogge/status/2100239244501430438
- **ID:** 2100239244501430438
- **Tương tác (lúc tải):** likes: 3,793, reposts: 410, replies: 93, quotes: 34, bookmarks: 5,198, impressions: 420,252
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 41/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh. Giữ nguyên tên (Jev, Qwen2.5-RLCD, Transformer, KV-cache, softmax). Số 12 triệu lượt xem là lời trong bài được quote, dịch nguyên.


## Nội dung bài (bản dịch đầy đủ)

Với ai tò mò Jev hoạt động thế nào, tôi đã làm một bản giải thích trực quan bằng @claudeai :)

Cái này dựa trên model Qwen2.5-RLCD mà @harshagundal đã phát hành trên @huggingface

Ý tưởng là thay việc sinh LLM tự hồi quy bằng một Transformer decoder duy nhất (của một LLM đã pre-train), xử lý ngữ cảnh + JSON schema chỉ một lần. Key và value của những token đó được cache.

Tiếp theo, với mỗi trường của JSON schema, chúng ta:
1. đưa các token hậu tố của trường đó qua Transformer decoder lần nữa (tái sử dụng KV-cache)
2. thu được một hidden state cuối, rồi đưa qua language modeling head
3. chúng ta thu được điểm số, còn gọi là logit, cho mọi token trong vocab của LLM
4. chúng ta chỉ nhìn điểm của những token ta quan tâm cho trường đó, rồi đưa chúng qua softmax để có xác suất tổng bằng 1
5. chúng ta lấy token có xác suất cao nhất.

Lợi ích là:
1. nhanh (không cần sinh JSON schema từng token)
2. JSON hợp lệ 100% (không cần dựa vào model để sinh một schema hợp lệ)

## Bài được quote

- **Tác giả:** Niels Rogge (@NielsRogge)
- **Thời gian:** 2026-09-16 13:50:01 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/NielsRogge/status/2100114968460820986
- **ID:** 2100114968460820986
- **Tương tác (lúc tải):** likes: 1,725, reposts: 47, replies: 107, quotes: 15, bookmarks: 375, impressions: 672,730

### Text bài được quote (gốc)

12 million views for a JSON classifier?

Yeah, we're in a bubble https://t.co/CxZXRqFOHC

Bản dịch tiếng Việt:

12 triệu lượt xem cho một bộ phân loại JSON?

Ừ, chúng ta đang ở trong một bong bóng https://t.co/CxZXRqFOHC

## Ảnh

- `image_01.jpg` — 3127x4096, nguồn: https://pbs.twimg.com/media/HSWLYi3WcAAOPBs?format=jpg&name=orig
