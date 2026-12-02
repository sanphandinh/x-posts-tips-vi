# Bài đăng của @Aykutuces

- **Tác giả:** Aykut ÜÇEŞ (@Aykutuces)
- **Thời gian:** 2026-07-29 01:14:51 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/Aykutuces/status/2082167918138106256
- **ID:** 2082167918138106256
- **Tương tác (lúc tải):** likes: 3,279, reposts: 273, replies: 42, quotes: 26, bookmarks: 3,932, impressions: 871,138
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 76/99
- **Ngôn ngữ gốc:** tr
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)

## Nội dung bài

MCP protokolü bugün en büyük güncellemesini aldı. Kimse ne olduğunu tam anlamadı ama bu tarih değiştiren tarafta.

Eski MCP: her session'ın state'ini serverda tutmak lazımdı. Yani serverless çalışmıyor, edge'e atamıyor, load balancer arkasına sticky session'la bağlıyordun. Enterprise için can sıkıcı, indie geliştirici için pahalı.

Yeni MCP: stateless. Artık server'ı Cloudflare Workers'a, Vercel Edge'e, tek satır YAML ile Kubernetes cluster'a atıyorsun. Load balancer round-robin, sonsuz yatay scale.

Üstüne üç yeni katman geldi:

> MCP Apps: agent'ın kendi UI'ını sandbox iframe içinde render ediyor
> Tasks: uzun süren async operasyonlar
> Enterprise Managed Auth: identity provider'dan merkezi erişim kontrolü

MCP artık sadece "AI'ın USB-C'si" değil. Server'ı stateless, UI'ı render eder, uzun task'ları arka planda çalıştırır, SSO ile enterprise kilidini açar.

Yani her AI agent artık aslında bir mini SaaS platformu.

Vibe coder'ın hayali gerçek oldu: bir prompt yaz, agent hem hesabı hem UI'ı hem auth'u tek başına kurar.

Kaydet, 2026'nın en önemli teknik hamlelerinden biriydi.

## Bài được quote

- **Tác giả:** ClaudeDevs (@ClaudeDevs)
- **Thời gian:** 2026-07-29 01:00:16 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/ClaudeDevs/status/2082164248697069935
- **ID:** 2082164248697069935
- **Tương tác (lúc tải):** likes: 13,167, reposts: 1,360, replies: 360, quotes: 430, bookmarks: 7,776, impressions: 2,785,325

### Text bài được quote

MCP 2026-07-28 is live and it's the largest update to the protocol since launch.

MCP is now stateless, making it easier to deploy and scale remote servers. 

https://t.co/K8KqxbUh4e
