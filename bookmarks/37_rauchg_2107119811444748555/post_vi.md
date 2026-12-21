# Giới thiệu gdp-ts: Ghosts of Departed Proofs cho TypeScript.

- **Tác giả:** Guillermo Rauch (@rauchg)
- **Thời gian:** 2026-10-05 21:44:46 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rauchg/status/2107119811444748555
- **Loại:** post

Giới thiệu gdp-ts: Ghosts of Departed Proofs cho TypeScript.

gdp-ts là một thư viện, linter và AI skill cho việc thiết kế API an toàn hơn. Theo hợp đồng này, các hàm nhạy cảm yêu cầu 'proof' rằng bên gọi đã thực hiện kiểm tra ủy quyền.

Typechecker xác minh các proof này tại thời điểm biên dịch, ngăn đội của bạn và các agent phát hành những lỗi bảo mật thảm khốc (và các loại lỗi khác).

Dù những pattern này đã tồn tại khá lâu, đặc biệt trong các hệ sinh thái như Haskell, ① việc review code bởi con người và ② chi phí nhận thức cùng cú pháp đã khiến các giải pháp này chỉ ở thị trường ngách.

Giờ tình hình đã đảo ngược. Các agent đang viết nhiều code hơn mức chúng ta có thể review, và chúng *phát huy tốt* trong những vòng lặp chặt chẽ với các ràng buộc cứng mà chúng ta sẽ thấy bực bội. Chúng ta thấy điều này qua sự trỗi dậy của Rust, borrow checker, cuộc tranh luận về thẩm mỹ code và tất cả những thứ đó.

README và các ví dụ mô hình hóa một ràng buộc sản phẩm API thực tế của Vercel: việc đổi mật khẩu trên một Project yêu cầu proof về một role nhất định + một entitlement nhất định. Cảm ơn Matt Noonan và Ollie Charles vì nghiên cứu của họ trong lĩnh vực này.

https://github.com/rauchg/gdp-ts

[![Video](image_01.jpg)](https://x.com/rauchg/status/2107119811444748555)

*Video (6s) — bấm vào ảnh để xem trên X.*
