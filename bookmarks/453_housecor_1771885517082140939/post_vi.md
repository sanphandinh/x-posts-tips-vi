# Nguyên tắc: Nếu đáng để kiểm tra, thì đáng để tự động hoá.

- **Tác giả:** Cory House (@housecor)
- **Thời gian:** 2024-03-24 20:03:21 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/housecor/status/1771885517082140939
- **Loại:** post

Nguyên tắc: Nếu đáng để kiểm tra, thì đáng để tự động hoá.

Nhưng, một số việc kiểm tra không thể tự động hoá được. 

Vì vậy, đây là 9 điều mà tôi xem xét khi review code:

1. Tính vững chắc (Robustness): Code có an toàn, dễ tiếp cận (accessible), an toàn về kiểu (type-safe) và hiệu quả không?

2. Các trường hợp biên (Edge cases): Việc xử lý lỗi, xác thực dữ liệu (validation), trạng thái đang tải (loading states), việc huỷ bỏ (cancellation) và thông báo đã được triển khai chưa?

3. Đặt tên (Naming): Các hàm, tệp và biến có được đặt tên rõ ràng không?

4. Bình luận (Comments): Các bình luận có rõ ràng và được sử dụng hợp lý không? 

5. Tái sử dụng (Reuse): Chúng ta có đang sử dụng các gói và thư viện hiện có khi có thể thay vì tự tạo không? Chúng ta có đang trích xuất các component và hàm để loại bỏ markup và logic lặp lại không? Code hiện có có đang bị sao chép/dán một cách không cần thiết không?

6. Đặt cùng chỗ (Colocation): Các tệp và hàm liên quan có được lưu trữ cùng nhau không?

7. Phân rã (Decomposition): Chúng ta có đang phân rã các bài toán lớn thành những phần nhỏ, rõ ràng không? 

8. Tính nhất quán (Consistency): Code có cảm giác quen thuộc không? Nó có tuân theo các tiêu chuẩn, mẫu (pattern) và thông lệ đã thiết lập của chúng ta không?

9. Kiểm thử (Tests): Các bài kiểm thử có rõ ràng, nguyên tử (atomic), nhanh, đáng tin cậy và toàn diện không?
