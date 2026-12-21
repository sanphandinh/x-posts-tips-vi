# Tính năng: In Hello World

- **Tác giả:** Uncle Bob Martin (@unclebobmartin)
- **Thời gian:** 2026-08-07 04:52:17 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/unclebobmartin/status/2085484128024306031
- **Loại:** post

Tính năng: In Hello World

  Kịch bản mẫu: In đầu ra quan sát được đã được phê duyệt
    Khi chương trình được chạy
    Thì đầu ra của chương trình chính xác là "<output>"

    Ví dụ:
      | đầu ra       |
      | hello world. |

# Quy trình QA: In Hello World

## Story

- ID của story: `hello-world-print`
- Artifact của story: `stories/hello-world-print.md`

## Phạm vi

Xác minh đầu ra mà người dùng nhìn thấy của chương trình đối với story đã được phê duyệt. Hành vi duy nhất được yêu cầu là khi chạy chương trình sẽ in ra chính xác:

```text
hello world.
```

hello world.

## Điều kiện tiên quyết

- Chương trình có sẵn ở dạng mà người dùng được kỳ vọng sẽ chạy.
- Không yêu cầu tùy chọn dòng lệnh, prompt hay dữ liệu thiết lập nào cho story này.
- Môi trường QA có thể ghi lại toàn bộ đầu ra dạng text do chương trình tạo ra.

## Quy trình

1. Bắt đầu ghi lại đầu ra bằng cơ chế QA thông thường dành cho giao diện người dùng của chương trình.
2. Chạy chương trình đúng như người dùng sẽ chạy, không thêm tùy chọn dòng lệnh hay nhập bất kỳ dữ liệu nào.
3. Chờ chương trình tạo xong đầu ra.
4. So sánh toàn bộ đầu ra đã ghi lại với đoạn text kỳ vọng:

   ```text
   hello world.
   ```

   hello world.

## Tiêu chí đạt

- Đầu ra đã ghi lại chính xác là `hello world.`
- Không có prompt, nhãn, banner, lời giải thích, text chẩn đoán hay bất kỳ đầu ra bổ sung nào khác trước hoặc sau `hello world.`
- Đầu ra không chứa từ, dấu câu, khoảng trắng hay dòng trống thừa nào.
- Chương trình không yêu cầu người dùng nhập liệu để tạo ra đầu ra.

## Tiêu chí không đạt

- Chương trình không tạo ra đầu ra nào.
- Chương trình tạo ra text khác với chính xác `hello world.`
- Chương trình thêm bất kỳ prompt, nhãn, text giải thích hay đầu ra chẩn đoán nào.
- Chương trình yêu cầu tùy chọn dòng lệnh hoặc dữ liệu nhập tương tác cho story này.
