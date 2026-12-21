# Cho bất kỳ ai tò mò Jev hoạt động thế nào, tôi đã làm một bản giải thích trực quan bằng @claudeai :)

- **Tác giả:** Niels Rogge (@NielsRogge)
- **Thời gian:** 2026-09-16 22:03:51 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/NielsRogge/status/2100239244501430438
- **Loại:** thread (2 bài)

## Bài 1/2

Cho bất kỳ ai tò mò Jev hoạt động thế nào, tôi đã làm một bản giải thích trực quan bằng @claudeai :)

Điều này dựa trên model Qwen2.5-RLCD mà @harshagundal đã phát hành trên @huggingface 

Ý tưởng là thay thế việc sinh văn bản tự hồi quy của LLM bằng một Transformer decoder duy nhất (của một LLM đã được huấn luyện trước), xử lý context + JSON schema chỉ một lần duy nhất. Key và value của các token đó được lưu vào cache.

Tiếp theo, với mỗi trường của JSON schema, chúng ta:
1. đưa các token hậu tố của trường đó qua Transformer decoder một lần nữa (tái sử dụng KV-cache)
2. thu được một hidden state cuối cùng, rồi đưa nó qua language modeling head
3. thu được điểm số, còn gọi là logit, cho mọi token trong vocab của LLM
4. chỉ nhìn vào điểm số của các token mà chúng ta quan tâm đối với trường đó, và đưa chúng qua softmax để thu được xác suất cộng lại bằng 1
5. lấy token có xác suất cao nhất.

Lợi ích của cách này là:
1. nó nhanh (chúng ta không cần sinh JSON schema từng token một)
2. nó cho JSON hợp lệ 100% (chúng ta không cần dựa vào model để sinh ra một schema hợp lệ)

![](image_01.jpg)

## Bài 2/2

@claudeai @harshagundal @huggingface Tìm thêm ngữ cảnh tại đây: https://x.com/harshagundal/status/2100044305536889015?s=46

---

## Bài được quote — Niels Rogge (@NielsRogge)

https://x.com/NielsRogge/status/2100114968460820986

> 12 triệu lượt xem cho một bộ phân loại JSON?
> 
> Ừ, chúng ta đang ở trong một bong bóng
