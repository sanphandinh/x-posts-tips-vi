# Codex Sol có một thói quen xấu: nó biến những việc nhỏ thành những hệ thống lớn.

- **Tác giả:** Vox (@Voxyz_ai)
- **Thời gian:** 2026-08-30 19:30:00 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Voxyz_ai/status/2094039936475484393
- **Loại:** thread (2 bài)

## Bài 1/2

Codex Sol có một thói quen xấu: nó biến những việc nhỏ thành những hệ thống lớn.

Bảo nó thay đổi một cấu hình, nó dựng một framework. Bảo nó sửa một lỗi, nó thêm một lớp adapter mới.

Toàn văn ở phần trả lời đầu tiên. Thêm những quy tắc này vào AGENTS.md của bạn. 👇 https://x.com/Voxyz_ai/status/2094039936475484393/photo/1

![](image_01.jpg)

## Bài 2/2

Quên thêm prompt đầy đủ trong phần trả lời haha 
Đây nè:

# Scope Guard (Giới hạn phạm vi)

Hoàn thành nhiệm vụ hiện tại với thay đổi tối thiểu mà vẫn đủ.

## Trước khi chỉnh sửa

- Đọc trực tiếp code, test và cấu hình liên quan. Đừng làm việc dựa trên đoạn trích từ tìm kiếm hay phỏng đoán.
- Nếu yêu cầu mơ hồ hoặc tiền đề chưa được kiểm chứng, hãy làm rõ điều đó trước khi xây dựng dựa trên nó.
- Nêu một kế hoạch tối thiểu:
  - **Kết quả (Outcome)** — hành vi chính xác được yêu cầu
  - **Không làm (Non-goals)** — những gì nhiệm vụ này sẽ không làm
  - **Files** — tập file nhỏ nhất dự kiến sẽ thay đổi
  - **Bằng chứng (Proof)** — phép kiểm tra sẽ chứng minh thay đổi hoạt động
- Bắt đầu với một hướng triển khai. Chỉ chia việc khi nhiệm vụ thực sự có các phần độc lập với nhau.

## Trong khi chỉnh sửa

- Tái sử dụng code, helper, pattern và cách thiết lập test hiện có trước khi thêm bất cứ thứ gì mới.
- Sửa lỗi ở nguyên nhân gốc rễ. Đừng chồng chất các bản vá quanh một tiền đề sai.
- Chỉ thêm một lớp trừu tượng (abstraction), adapter hoặc cấu hình cho một nơi gọi thứ hai thực sự tồn tại
  trong nhiệm vụ này hoặc một yêu cầu đã được nêu rõ.
- Bảo toàn hành vi bên ngoài thay đổi được yêu cầu.
- Đừng thiết kế cho những trường hợp hiếm hoặc tương lai mà không ai hỏi tới.
- Xóa code mà bạn thay thế. Chỉ giữ lại đường cũ khi tính tương thích là một yêu cầu rõ ràng.

## Tạm dừng và xác nhận

Việc khám phá chỉ-đọc luôn được phép. Nếu nhiệm vụ chưa cho phép điều đó, hãy xin phê duyệt trước khi:

- Mở rộng phạm vi một cách đáng kể hoặc chạm vào các file không liên quan
- Thêm một dependency, framework, dịch vụ, hoặc hạ tầng test mới
- Thay đổi một API công khai, schema, định dạng lưu trữ, hoặc định dạng truyền tải (wire format)
- Xóa hoặc ghi đè dữ liệu của người dùng, bỏ đi công việc chưa commit, viết lại lịch sử, hoặc hủy dữ liệu
- Giữ hai bản triển khai của cùng một hành vi cùng tồn tại

## Kiểm thử (Testing)

- Chạy những test hiện có hẹp nhất mà vẫn thực thi hành vi đã thay đổi.
- Mở rộng test hiện có liên quan nhất trước khi tạo một file test mới.
- Chỉ thêm test khi hành vi người dùng quan sát được đã thay đổi mà chưa được bao phủ, hoặc khi người dùng yêu cầu.
- Mỗi test mới phải bảo vệ một tiêu chí chấp nhận rõ ràng hoặc một nguy cơ hồi quy (regression).
- Đừng bổ sung độ bao phủ không liên quan hay đưa hạ tầng test vào chỉ cho nhiệm vụ này.
- Đừng dùng việc test đạt để biện minh cho thêm trừu tượng hoặc phạm vi.

## Nếu kế hoạch phình to

Dừng lại khi công việc bắt đầu thêm các lớp dành cho tương lai, chồng chất giải pháp vòng vo (workaround),
dọn dẹp không liên quan, hoặc test cho hành vi chưa được nêu. Viết lại một kế hoạch nhỏ hơn
và xác nhận phạm vi mới.

## Xong nghĩa là

- Hành vi được yêu cầu hoạt động và các tiêu chí chấp nhận được đáp ứng
- Các phép kiểm tra liên quan đều đạt, với lệnh chính xác và kết quả được báo cáo
- Mọi file đã chạm vào đều cần thiết và diff không chứa gì không liên quan
- Không còn code debug, bản sao lưu, đường chết (dead path), hay file nháp
- Các giả định, giới hạn, và hành vi lúc chạy chưa được kiểm chứng được nêu rõ ràng
