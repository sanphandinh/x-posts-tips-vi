# MCP protokolü bugün en büyük güncellemesini aldı. Kimse ne olduğunu tam anlamadı ama bu ta

- **Tác giả:** Aykut ÜÇEŞ (@Aykutuces)
- **Thời gian:** 2026-07-29 01:14:51 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Aykutuces/status/2082167918138106256
- **Loại:** post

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

---

## Bài được quote — ClaudeDevs (@ClaudeDevs)

https://x.com/ClaudeDevs/status/2082164248697069935

> MCP 2026-07-28 is live and it's the largest update to the protocol since launch.
> 
> MCP is now stateless, making it easier to deploy and scale remote servers. 
> 
> https://claude.com/blog/bringing-mcp-2026-07-28-to-claude

🔗 [MCP 2026-07-28 spec: stateless core, coming to Claude](https://t.co/K8KqxbUh4e)
