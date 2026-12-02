# Feature: Hello World Print — quy trình QA

- **Tác giả:** Uncle Bob Martin (@unclebobmartin)
- **Thời gian:** 2026-08-07 04:52:17 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/unclebobmartin/status/2085484128024306031
- **ID:** 2085484128024306031
- **Tương tác (lúc tải):** likes: 384, reposts: 20, replies: 50, quotes: 6, bookmarks: 276, impressions: 37,159
- **Loại:** Bài viết thường
- **Bookmark #:** 68/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh, dạng Gherkin/QA. Chuỗi kỳ vọng `hello world.` và Story ID giữ nguyên.


## Nội dung bài (bản dịch đầy đủ)

Phần Gherkin/QA dưới đây dịch phần mô tả; giữ nguyên các chuỗi kỳ vọng (`hello world.`), mã Story ID, và cấu trúc gốc.

```
Feature: Hello World Print

  Scenario Outline: Print the approved observable output
    When the program is run
    Then the program output is exactly "<output>"

    Examples:
      | output       |
      | hello world. |
```

Bản dịch tiếng Việt (cấu trúc tương ứng):

Feature: In Hello World

  Scenario Outline: In đúng đầu ra quan sát được đã được duyệt
    When chương trình được chạy
    Then đầu ra của chương trình đúng bằng "<output>"

    Examples:
      | output       |
      | hello world. |

# Quy trình QA: In Hello World

## Story

- Story ID: `hello-world-print`
- Story artifact: `stories/hello-world-print.md`

## Phạm vi

Xác minh đầu ra mà người dùng nhìn thấy của chương trình cho story đã được duyệt. Hành vi bắt buộc duy nhất là khi chạy, chương trình in đúng bằng:

```text
hello world.
```

## Điều kiện tiên quyết

- Chương trình có mặt ở dạng mà người dùng được kỳ vọng sẽ chạy.
- Không cần tùy chọn dòng lệnh, prompt, hay đầu vào thiết lập nào cho story này.
- Môi trường QA có thể bắt toàn bộ văn bản đầu ra do chương trình tạo ra.

## Quy trình

1. Bắt đầu ghi lại đầu ra bằng cơ chế QA thông thường cho giao diện người dùng của chương trình.
2. Chạy chương trình đúng như người dùng sẽ chạy, không thêm tùy chọn dòng lệnh hay nhập bất kỳ đầu vào nào.
3. Đợi chương trình kết thúc việc tạo đầu ra.
4. So sánh toàn bộ đầu ra đã bắt với văn bản kỳ vọng:

   ```text
   hello world.
   ```

## Tiêu chí đạt

- Đầu ra đã bắt đúng bằng `hello world.`
- Không có prompt, nhãn, banner, lời giải thích, văn bản chẩn đoán, hay đầu ra bổ sung nào khác trước hoặc sau `hello world.`
- Đầu ra không chứa thêm từ, dấu câu, khoảng trắng, hay dòng trống nào.
- Chương trình không đòi hỏi đầu vào của người dùng để tạo ra đầu ra.

## Tiêu chí không đạt

- Chương trình không tạo ra đầu ra nào.
- Chương trình tạo ra văn bản khác với đúng `hello world.`
- Chương trình thêm bất kỳ prompt, nhãn, văn bản giải thích, hay đầu ra chẩn đoán nào.
- Chương trình đòi hỏi tùy chọn dòng lệnh hoặc đầu vào tương tác cho story này.
