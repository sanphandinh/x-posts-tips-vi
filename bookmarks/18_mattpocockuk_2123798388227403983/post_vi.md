# Prompt của ngày hôm nay (một prompt dài):

- **Tác giả:** Matt Pocock (will be back 1st Jan) (@mattpocockuk)
- **Thời gian:** 2026-11-20 22:19:28 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/mattpocockuk/status/2123798388227403983
- **Loại:** post

Prompt của ngày hôm nay (một prompt dài):

Hãy xem mọi comment trong code ở <codebase của tôi | phần code này>.

Phân loại mỗi comment thành:

- Tautology (lặp lại hiển nhiên): chỉ đơn giản lặp lại điều đã thấy rõ từ code
- Excuse (cái cớ): nhiều comment cho phép agent thoát tội với một cách triển khai chắp vá (hacky), rồi cách đó lan truyền khắp code
- Stale (lỗi thời): tham chiếu tới code hoặc thông tin triển khai không còn liên quan nữa
- Decision Record (bản ghi quyết định): ghi lại một quyết định quan trọng, không hiển nhiên về code

Với mỗi comment, hãy thực hiện hành động sau:

- Tautology/Stale: xóa comment
- Excuse: xóa comment và tạo một issue để sửa cách triển khai chắp vá đó
- Decision Record: chuyển nó vào một ADR

Sau khi xong việc này:

- Tạo một lint rule cấm comment đối với <codebase của tôi | phần code này>
- Áp dụng cách tiếp cận ratchet (siết dần), với giả định không phải mọi comment đều sẽ bị xóa trong PR này
- Tạo một skill /delete-comment trong repository này để chúng ta có thể lặp lại quy trình này sau này
- Ước tính cho tôi xem chúng ta sẽ giảm được bao nhiêu dòng code khi xóa mọi comment

---

Tôi bị thuyết phục rồi - comment bị coi là có hại
