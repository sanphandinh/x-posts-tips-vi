# Về việc「làm cho PR do AI viết dễ review hơn」, Tips của tôi.

- **Tác giả:** 陈成 (@chenchengpro)
- **Thời gian:** 2026-09-07 14:15:32 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/chenchengpro/status/2096859899733180486
- **Loại:** post

Về việc「làm cho PR do AI viết dễ review hơn」, Tips của tôi.

- Dùng /show-me của @dexhorthy để tạo diff dễ đọc hơn
- Đính kèm sơ đồ mermaid giải thích kiến trúc hoặc quy trình
- Đính kèm các bước tái hiện
- Đính kèm log kiểm thử, chứng minh TDD thật sự đã chạy
- Đính kèm ảnh chụp màn hình hoặc video, chứng minh mình đã tự kiểm chứng
- Đính kèm design doc, bao gồm mỗi điểm quyết định
- Đính kèm các bước kiểm thử, tiện cho reviewer tự kiểm chứng
- Thay đổi quan trọng tự chạy một lượt /review của các code agent, và thuyết minh trong PR

---

## Bài được quote — Matt Pocock (will be back 1st Jan) (@mattpocockuk)

https://x.com/mattpocockuk/status/2096666329495257563

> Bạn dùng kỹ thuật nào để làm cho PR do AI viết dễ review hơn?
> 
> - Ví dụ dùng /show-me của @dexhorthy cho diff dễ đọc
> - Mô tả các thay đổi bằng pseudocode
> - Sơ đồ Mermaid
> - Bằng chứng của TDD
> 
> Phiên bản điên rồ nhất tôi từng nghe là agent của @dctanner, thứ dùng Playwright để ghi video tính năng frontend đang hoạt động với giọng đọc text-to-speech ở trên. Vậy là agent đúng nghĩa là nói dẫn bạn qua thay đổi của nó.
