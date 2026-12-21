# Code vững như đá từ Cursor: có làm được không? Làm sao ngăn Cursor tạo ra hỗn loạn?

- **Tác giả:** Julian Harris (@julianharris)
- **Thời gian:** 2025-05-30 16:00:56 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/julianharris/status/1928376065937789424
- **Loại:** thread (6 bài)

## Bài 1/6

Code vững như đá từ Cursor: có làm được không? Làm sao ngăn Cursor tạo ra hỗn loạn?

Là một cựu nhân viên Google với 30 năm kinh nghiệm phần mềm, tôi có một giải pháp cho kỹ thuật phần mềm hạng nặng dùng Cursor trong các dự án thật:
- một tệp duy nhất thả vào là dùng, và
- của bạn miễn phí. 🧵

![](image_01.jpg)

![](image_02.jpg)

## Bài 2/6

Đây là phần hướng dẫn qua tệp cursorrrules của tôi. Nó hệ thống hóa hàng thập kỷ kinh nghiệm quản lý dự án.

Thứ nhất: mỗi phần đều có một "Lý do" (Rationale): phần này giải thích TẠI SAO phần đó tồn tại.

- Công việc đến từ backlog => PRD => các nhiệm vụ.
- không thay đổi các tệp không liên quan đến nhiệm vụ hiện tại https://x.com/julianharris/status/1928376069255528515/photo/1

![](image_03.jpg)

![](image_04.jpg)

## Bài 3/6

Các kỷ luật về Hạng mục backlog sản phẩm (Product Backlog Item - PBI):
- điều gì được phép
- loại nội dung nào
- cách nó liên kết với các nhiệm vụ
- các quy trình làm việc được phép: Ví dụ chỉ Người dùng mới có thể đẩy từ IN REVIEW => DONE. https://x.com/julianharris/status/1928376072975815067/photo/1

![](image_05.jpg)

![](image_06.jpg)

![](image_07.jpg)

## Bài 4/6

Quản lý nhiệm vụ: rất nhiều kỷ luật ở đây:
- nó nên chứa những gì
- cần kiểm thử bao nhiêu
- mức độ chi tiết yêu cầu ("Goldilocks")
- các quy tắc quy trình làm việc. Ví dụ: KHÔNG commit code cho đến khi Người dùng đã nói nó DONE. https://x.com/julianharris/status/1928376077438628145/photo/1

![](image_08.jpg)

![](image_09.jpg)

![](image_10.jpg)

![](image_11.jpg)

## Bài 5/6

Điều này đã hoàn toàn thay đổi trải nghiệm Cursor của tôi, từ
- hỗn loạn đầy nhiệt huyết 😱 thành
- kỹ thuật sản phẩm có kỷ luật, dựa trên 30 năm kinh nghiệm phát triển phần mềm, tạo ra code vững như đá 🎯

Tất cả chỉ với tệp .cursorrules này!
https://gist.github.com/boxabirds/4a8a8a16b1f8431fd64a790209452380

🔗 [Vững như đá: biến Cursor thành một bạn đồng hành kỹ thuật phần mềm vững như đá](https://t.co/UTSb7gSBt9)

> Vững như đá: biến Cursor thành một bạn đồng hành kỹ thuật phần mềm vững như đá - .cursorrules

## Bài 6/6

Chỉ là yêu điều này quá đi: đúng là nó đã làm hỏng, nhưng chỉ cần một lời thách thức đơn giản là nó lại làm đúng. https://x.com/julianharris/status/1928591312837611894/photo/1

![](image_12.jpg)
