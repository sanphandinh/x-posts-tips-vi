# MCP vừa nhận bản cập nhật lớn nhất: stateless, MCP Apps, Tasks, Enterprise Managed Auth

- **Tác giả:** Aykut ÜÇEŞ (@Aykutuces)
- **Thời gian:** 2026-07-29 01:14:51 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/Aykutuces/status/2082167918138106256
- **ID:** 2082167918138106256
- **Tương tác (lúc tải):** likes: 3,279, reposts: 273, replies: 42, quotes: 26, bookmarks: 3,932, impressions: 871,138
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 76/99
- **Ngôn ngữ gốc:** tr
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Bài gốc tiếng Thổ Nhĩ Kỳ; bài được quote tiếng Anh. Giữ nguyên tên giao thức, sản phẩm và thuật ngữ (MCP, sticky session, SSO, YAML).


## Nội dung bài (bản dịch đầy đủ)

Giao thức MCP hôm nay nhận bản cập nhật lớn nhất. Chẳng ai hiểu hết chuyện gì đang xảy ra nhưng đây là phía đổi lịch sử.

MCP cũ: phải giữ state của mỗi session trên server. Tức là không chạy serverless được, không đẩy lên edge được, và phải gắn sau load balancer bằng sticky session. Với enterprise thì khó chịu, với indie dev thì đắt.

MCP mới: stateless. Giờ bạn đẩy server lên Cloudflare Workers, Vercel Edge, hay một cụm Kubernetes chỉ với một dòng YAML. Load balancer round-robin, scale ngang vô hạn.

Trên đó còn thêm ba tầng mới:

> MCP Apps: agent render UI của chính nó trong một iframe sandbox
> Tasks: các thao tác async kéo dài
> Enterprise Managed Auth: kiểm soát truy cập tập trung từ identity provider

MCP giờ không chỉ còn là "USB-C của AI". Server thì stateless, UI thì nó render, task dài thì chạy nền, SSO thì mở khóa enterprise.

Tức là mỗi AI agent giờ thực ra là một nền tảng mini SaaS.

Giấc mơ của vibe coder đã thành hiện thực: viết một prompt, agent tự dựng cả tài khoản, cả UI, cả auth.

Hãy lưu, đây là một trong những nước đi kỹ thuật quan trọng nhất của 2026.

## Bài được quote

MCP 2026-07-28 đã ra mắt và đây là bản cập nhật lớn nhất của giao thức kể từ lúc ra mắt.

MCP giờ là stateless, giúp triển khai và scale các remote server dễ hơn.

https://t.co/K8KqxbUh4e
