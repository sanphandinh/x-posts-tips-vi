# nhiều người hỏi tôi cách viết CLAUDE.md hoặc AGENTS.md, và tôi thấy rất nhiều lời khuyên tệ đang lan truyền

- **Tác giả:** Kun Chen (@kunchenguid)
- **Thời gian:** 2026-08-23 11:22:38 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/kunchenguid/status/2091380569716433349
- **Loại:** post

nhiều người hỏi tôi cách viết CLAUDE.md hoặc AGENTS.md, và tôi thấy rất nhiều lời khuyên tệ đang lan truyền khắp nơi

nên tôi dành chút thời gian viết một bài hướng dẫn tại https://blog.kunchenguid.com/p/your-agentsmd-is-a-neural-net

tóm tắt
- tự tay viết AGENTS.md cấp người dùng của bạn
- với các file cấp dự án, bạn không viết nó. bạn huấn luyện nó như một mạng nơ-ron

tôi cũng đã mở mã nguồn giải pháp riêng của mình "backpass" tại https://github.com/kunchenguid/backpass - nó lấy mẫu các phiên agent trước đây của bạn cho một repo, chắt lọc các bài học và tổn thất then chốt, tổng hợp chúng, và tạo ra một bước gradient descent dưới dạng đề xuất mà bạn có thể xem xét và áp dụng để cải thiện AGENTS.md cùng các skill cấp dự án của mình

cách dễ nhất để chạy nó chỉ là "npx -y backpass" trong repo của bạn

hy vọng nó hữu ích! hãy chia sẻ với bất kỳ ai bạn nghĩ có thể hưởng lợi từ nó

🔗 [AGENTS.md của bạn là một mạng nơ-ron](https://t.co/QLAWfVhCFV)

> Và đây là cách huấn luyện nó đúng cách bằng gradient descent
