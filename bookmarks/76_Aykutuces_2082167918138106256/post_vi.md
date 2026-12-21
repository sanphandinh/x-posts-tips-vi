# Giao thức MCP hôm nay đã nhận bản cập nhật lớn nhất của nó. Chẳng ai hiểu rõ nó là gì nhưng điều này

- **Tác giả:** Aykut ÜÇEŞ (@Aykutuces)
- **Thời gian:** 2026-07-29 01:14:51 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Aykutuces/status/2082167918138106256
- **Loại:** post

Giao thức MCP hôm nay đã nhận bản cập nhật lớn nhất của nó. Chẳng ai hiểu rõ nó là gì nhưng điều này thuộc về phía làm thay đổi lịch sử.

MCP cũ: phải giữ state của mỗi session trên server. Nghĩa là không chạy được serverless, không đẩy lên edge được, phải buộc vào sau load balancer bằng sticky session. Phiền phức đối với doanh nghiệp, tốn kém đối với developer indie.

MCP mới: stateless. Giờ bạn đẩy server lên Cloudflare Workers, Vercel Edge, hay lên Kubernetes cluster chỉ bằng một dòng YAML. Load balancer round-robin, scale ngang vô hạn.

Bên trên còn có thêm ba lớp mới:

> MCP Apps: render UI riêng của agent bên trong iframe sandbox
> Tasks: các thao tác async kéo dài
> Enterprise Managed Auth: kiểm soát truy cập tập trung từ identity provider

MCP giờ không còn chỉ là "USB-C của AI" nữa. Server của nó stateless, nó render được UI, chạy các task dài ở nền, và mở khóa doanh nghiệp bằng SSO.

Nghĩa là giờ đây mỗi AI agent thực chất là một nền tảng SaaS mini.

Giấc mơ của vibe coder đã thành hiện thực: viết một prompt, agent tự mình dựng cả tài khoản, UI lẫn auth.

Hãy lưu lại, đây là một trong những bước đi kỹ thuật quan trọng nhất của năm 2026.

---

## Bài được quote — ClaudeDevs (@ClaudeDevs)

https://x.com/ClaudeDevs/status/2082164248697069935

> MCP 2026-07-28 đã chính thức ra mắt và đây là bản cập nhật lớn nhất của giao thức kể từ khi phát hành.
> 
> MCP giờ đã stateless, giúp việc triển khai và scale các server từ xa dễ dàng hơn. 
> 
> https://claude.com/blog/bringing-mcp-2026-07-28-to-claude

🔗 [Đặc tả MCP 2026-07-28: lõi stateless, sắp đến với Claude](https://t.co/K8KqxbUh4e)
