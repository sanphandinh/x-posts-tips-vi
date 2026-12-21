# Spotify vừa công khai toàn bộ kiến trúc Claude Code nội bộ của mình, trực tiếp cắt giảm lượng token tiêu thụ khi đọc file lớn tới 90%:

- **Tác giả:** AYi (@AYi_AInotes)
- **Thời gian:** 2026-09-08 11:20:07 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/AYi_AInotes/status/2097178140413972948
- **Loại:** thread (2 bài)

## Bài 1/2

Spotify vừa công khai toàn bộ kiến trúc Claude Code nội bộ của mình, trực tiếp cắt giảm lượng token tiêu thụ khi đọc file lớn tới 90%:
Đại đa số mọi người không nhận ra, 90% hành động của trợ lý lập trình của bạn căn bản không phải đang suy nghĩ, nó lật khắp 5 file lớn chỉ để tìm một cấu hình, chép theo bên cạnh 20 test trùng lặp, toàn là việc tay chân không có hàm lượng kỹ thuật, nhưng lại toàn đốt tiền điên cuồng theo mức phí cao nhất của mô hình flagship hàng đầu.
3 chiêu sát thủ cứng rắn giúp Spotify giữ chi phí tại chỗ:
1️⃣ Bỏ hết quy tắc mềm, trực tiếp dùng cổng sắt Hook: trước đây quy củ viết trong cấu hình mô hình toàn coi như gió thoảng bên tai, giờ bất kỳ yêu cầu đọc nào vượt quá 350 dòng, trước khi thực thi trực tiếp cưỡng chế chặn và ngắt mạch;
2️⃣ Phái ong thợ rẻ tiền trích xuất bản tóm tắt dạng gạch đầu dòng: file lớn bị chặn toàn bộ phân luồng cho mô hình nhỏ rẻ tiền, chỉ mang về các điểm chính có cấu trúc sạch sẽ, mấy nghìn dòng mã nguồn vĩnh viễn không được phép bước vào ngữ cảnh đắt tiền;
3️⃣ Code mẫu trực tiếp ghi xuống đĩa, không được phép trả về: để mô hình nhỏ theo mẫu tạo hàng loạt code trùng lặp, bóc bỏ dấu định dạng rồi trực tiếp lặng lẽ ghi vào đĩa, mô hình đắt tiền đến nhìn cũng không cần nhìn một cái.
Nhưng nhất định phải giữ lá bài tẩy: chỉnh sửa file và suy luận phức tạp tuyệt đối không phân luồng, trong kiểm thử mô hình nhỏ bỏ sót một lỗ hổng an toàn luồng (thread safety) nghiêm trọng, mô hình flagship mấy giây đã bắt ra.
Việc tay chân giao cho ong thợ, logic phức tạp giữ cho flagship, cho nên mọi người đừng cầu xin mô hình tiết kiệm trong prompt nữa, chặn ở cấp code mới là biện pháp tránh thai tính toán duy nhất [nguyên văn: 算力避孕套, cách nói đùa].

![](image_01.jpg)

## Bài 2/2

Tôi đã sắp xếp lại các chi tiết kỹ thuật cốt lõi của kiến trúc Spotify này, để các kiến trúc sư đang dựng Agent nghiên cứu phát triển cho đội tham khảo:
1. Thiết kế kiến trúc ba lớp:
   - Hooks: lớp duy nhất có tính quyền uy (PreToolUse hooks), trước khi công cụ chạy trực tiếp chặn và từ chối, mô hình hoàn toàn không thể vòng qua;
   - Scripts: lớp thực thi, phụ trách lắp ráp yêu cầu và gọi mô hình rẻ tiền, cách ly logic đường ống mạng với mô hình chính;
   - Skills: lớp thuần gợi ý, chỉ dùng để dẫn dắt trơn tru, dù mô hình không đọc cũng sẽ không khiến hệ thống sụp đổ.
2. Ba việc kiên quyết không bị ủy quyền cho mô hình rẻ (nhất định phải trả toàn bộ giá):
   - Sửa file đã có: bản tóm tắt của mô hình nhỏ không có số dòng đáng tin cậy, vì vậy việc đọc chính xác chỉ định offset và limit nhất định phải cho qua tới mô hình chính;
   - Suy luận logic cốt lõi: mô hình nhỏ chỉ có thể phát hiện mẫu bề mặt, trong kiểm thử thực tế của Spotify nó hoàn toàn bỏ sót Bug an toàn đa luồng, bị mô hình flagship bắt ra trong mấy giây;
   - Đọc file nhỏ: một lần đi về qua mạng của việc ủy quyền tốn 10-30 giây, file nhỏ đi qua ủy quyền ngược lại được không bù mất.
3. Câu prompt hệ thống tiết kiệm nhất:
   - Ra lệnh chết cho ong thợ tạo code: “只输出纯代码，严禁任何解释，严禁包含 Markdown 格式标记（fences）” [Bản dịch: Chỉ xuất code thuần, nghiêm cấm bất kỳ giải thích nào, nghiêm cấm chứa dấu định dạng Markdown (fences)]; ra lệnh chết cho ong thợ đọc: “只给子弹点，严禁问候语，严禁前言” [Bản dịch: Chỉ cho gạch đầu dòng, nghiêm cấm lời chào, nghiêm cấm lời mở đầu].
Kiến trúc này do Dimitri Mazmanov của Spotify thiết kế, thật sự thực hiện được việc tách rời về kỹ thuật giữa suy nghĩ giá trị cao và vận chuyển giá trị thấp.

---

## Bài được quote — Yarchi (@undefinedKi)

https://x.com/undefinedKi/status/2095942506433089832

> Spotify vừa công bố thiết lập nội bộ mà các kỹ sư của họ dùng với Claude Code, cái đã cắt giảm lượng token sử dụng tới 90 phần trăm. Đây là cách nó hoạt động.
>
> Quan sát đằng sau nó: phần lớn những gì một trợ lý lập trình làm không phải là suy nghĩ. Nó mở năm file để trả lời một câu hỏi về một trong số chúng. Nó viết một test sao chép mẫu của hai mươi test nằm ngay bên cạnh. Lượng công việc khổng lồ, gần như không có phán đoán, và tất cả đều tính phí ở mức cao nhất.
>
> Vì vậy họ thêm hai trợ lý rẻ tiền. Một cái mở các file và trả lại một bản tóm tắt ngắn. Cái còn lại viết code lặp lại từ một ví dụ và lưu thẳng xuống đĩa. Mô hình đắt tiền không bao giờ thấy bất kỳ phần nào trong đó.
>
> Phần thông minh là cách họ khiến nó bám trụ. Đầu tiên các quy tắc được viết thành chỉ thị, và mô hình phớt lờ chúng. Giờ bất cứ thứ gì trên 350 dòng đều bị dừng lại trước khi mở và gửi cho cái rẻ tiền thay thế. Quy tắc viết ra là một gợi ý. Một cái chặn thì không.
>
> Hai việc vẫn đắt tiền. Việc chỉnh sửa vẫn cần file thật. Và worker rẻ tiền đã bỏ sót một bug mà cái đắt tiền bắt được trong mấy giây.

![](image_02.jpg)
