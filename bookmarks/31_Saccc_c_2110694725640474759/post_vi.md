# Cầm tay chỉ việc: dùng Opus 5.5 / Astra + Tripo làm game 3D

- **Tác giả:** Sac (@Saccc_c)
- **Thời gian:** 2026-10-15 18:30:12 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Saccc_c/status/2110694725640474759
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Tuần này, tôi đã dùng Opus 5.5 + Tripo + Blender để biến chuyến du hành giữa các vì sao trong 《Hoàng tử bé》 thành một game 3D mà bạn có thể tự mình khám phá. Sau khi phát hành, nó thu về gần 300w lượt xem trên toàn mạng [ghi chú dịch: 300w = 3 triệu].

> Bài đăng được nhúng: https://x.com/i/status/2109962425512734739

Rất nhiều bạn rất thích game này. Mà từ dựng cảnh, làm nhân vật, cho đến phát triển code và gỡ lỗi, phần việc sản xuất chính đằng sau đều giao cho AI hoàn thành.

Vì vậy, tôi quyết định công khai quy trình sản xuất lần này, kết hợp với các trường hợp thực tế và prompt có thể tham khảo, cầm tay chỉ việc dẫn mọi người nhập môn làm game 3D bằng AI, để bạn cũng có thể bắt đầu dựng nên thế giới trong tưởng tượng của mình.

Bài viết này chủ yếu chia thành ba phần:

1、Quy trình phát triển game và chuẩn bị sản xuất

2、Dựng cảnh (scene)

3、Dựng nhân vật

### 1、Quy trình phát triển game và chuẩn bị sản xuất   

Quy trình phát triển game:  Fable 5.1 phụ trách làm PRD, sắp xếp các cảnh cốt lõi, nhân vật và mạch cốt truyện của game  + Image 2.5 tạo hình ảnh cảnh và nhân vật + Tripo tạo các tài sản 3D cốt lõi + Opus 5.5 dựng code cốt lõi +  Astra lặp lại để tối ưu và sửa bug  

Cấu hình công cụ game:   

- Blender: Tải Blender CLI, dùng để tối ưu mô hình 3D do Tripo tạo ra và hoàn thành việc dựng hình 3D tổng thể của game; cài plugin trả phí Auto-Rig pro, dùng cho việc gắn xương và skinning nhân vật, tiện cho việc làm tương tác chuyển động  

- Unity：Cài Unity App（https://unity.com/）, làm game engine để đóng gói cảnh, nhân vật, hiệu ứng tương tác thành một game hoàn chỉnh; cài Unity CLI, và trong dự án cài gói Pipeline, để Claude thông qua Unity MCP chính thức trực tiếp thao tác dự án Unity  

Tiếp theo, bài viết này sẽ tập trung giải thích việc dựng cảnh và làm nhân vật.

### 2、Dựng cảnh  

Nói đơn giản: Image 2.5 tạo hình cảnh — tách các tài sản 3D và tạo trong Tripo — Opus 5.5 thao tác Blender+Unity để dựng hình cảnh 

Các bước chi tiết như sau👇：

  (1) Dùng GPT Image 2.5 tạo hình tham khảo cảnh, biến ý tưởng thành hình ảnh rõ ràng

Dựa trên nhu cầu game đã sắp xếp trước đó, dùng Image 2.5 tạo hình tham khảo cảnh, xác định phong cách vẽ tổng thể, phối màu, và vị trí của các vật thể chính.

Nên xác định trước một hình hiệu ứng cảnh ưng ý, rồi xoay quanh nó bổ sung các góc khác (đặc biệt đối với cảnh có cả trong nhà và ngoài trời). Trong đó, hình nhìn từ trên xuống chủ yếu dùng để thuyết minh bố cục cảnh, hình nhìn nghiêng từ phía bên dùng để bổ sung chiều cao, tạo hình và quan hệ lớp lang của vật thể, đương nhiên cũng có thể trực tiếp tạo một hình nhìn tổng thể như dưới đây:

![](image_02.jpg)

Prompt tham khảo có thể tái sử dụng:

> Dựa trên hình tham khảo cảnh đã tải lên, giúp tôi tạo một hình tham khảo toàn cảnh của cảnh đó, bao gồm hình nhìn đa góc của môi trường tổng thể và phần trình bày chi tiết cục bộ.

(2) Để AI tách các tài sản của cảnh, lọc ra những mô hình cần tạo riêng trong Tripo  

Có hình tham khảo rồi, có thể trực tiếp dùng AI phán đoán trong cảnh những tài sản nào cần tạo riêng trong Tripo, những tài sản nào có thể giao cho Opus 5.5 dựng trong Blender/Unity.

Prompt tham khảo

> Tôi bây giờ muốn phát triển game, tech stack của tôi là Tripo + Blender + Unity. Bạn dựa trên hình tham khảo cảnh chúng ta đã tạo ở trên, giúp tôi phân tích sâu xem những tài sản nào phù hợp dùng Tripo tạo, còn những tài sản nào phù hợp dùng Blender trực tiếp dựng.
> Đánh dấu trong hình những tài sản cần Tripo tạo, tiện cho tôi xác nhận.

![](image_03.jpg)

Mà đối với việc làm tài sản 3D đạo cụ cảnh trong Tripo, nên dùng mô hình H3.1, nó có thể đảm bảo chi tiết độ chính xác cao của tài sản.

![](image_04.jpg)

(3) Thông qua prompt chuyên nghiệp để Opus 5.5 điều khiển Blender, Unity bắt đầu dựng hình, mấu chốt của dựng hình là cung cấp hình tham khảo chi tiết và lặp lại ở nhiều vị trí máy quay

Sau khi tạo và xuất trong Tripo những đạo cụ 3D cần làm riêng, giao những tài sản này và hình tham khảo cảnh ở bước đầu tiên cho Opus 5.5, để nó điều khiển Blender + Unity dựng môi trường tổng thể, và theo hình tham khảo bày đặt đạo cụ, điều chỉnh tỉ lệ và vị trí.

Prompt tham khảo như sau:

> Dựa trên hình tham khảo đa góc trong-ngoài cảnh đã tải lên và các tài sản 3D Tripo đã tạo xong, bạn hãy đối chiếu hình tham khảo để sao chép ở cấp độ hoàn hảo. Yêu cầu đạt được chất cảm kinh ngạc và mức độ khôi phục chi tiết giống như hình tham khảo.

### 3、Dựng hình nhân vật  

Image 2.5 tạo hình nhân vật — trong Tripo tạo mô hình 3D nhân vật — plugin Auto-Rig pro của Blender tiến hành gắn xương và skinning — đưa chuyển động mixamo vào — tương tác phức tạp thì điều chỉnh lần hai trong blender (tùy chọn)

Ở đây chúng ta lấy thiết kế Hoàng tử bé làm ví dụ để giải thích cụ thể 

 (1) Dùng Image 2.5 tạo hình tham khảo đa góc của nhân vật

Dựa trên hình tượng và thiết lập nhân vật, trước tiên dùng Image 2.5 tạo hình bốn mặt T-pose của Hoàng tử bé, và đảm bảo chi tiết nhân vật ở các góc nhìn thống nhất với nhau.

![](image_05.jpg)

(2) Dùng mô hình Smart Mesh P2.0 của Tripo tạo tài sản nhân vật 3D

Smart Mesh P2.0 là một mô hình tạo 3D chuyên hướng tới game và nội dung tương tác, đặc điểm của nó là có thể tạo cấu trúc nhân vật có số mặt kiểm soát được, dễ chỉnh sửa, tiện cho việc gắn xương và làm animation về sau

Chúng ta trong Tripo chọn「Tạo 3D từ nhiều hình nhìn」và lần lượt tải lên hình bốn mặt, topology mặc định là tứ giác, độ chính xác có thể kéo lên cao nhất, chọn mô hình P2.0 và bắt đầu tạo

![](image_06.jpg)

Sau đó nếu phát hiện lưới mô hình trắng (white model) tạo ra bước đầu ngay ngắn không lỗi, thì có thể bấm「Texture（kết cấu bề mặt）」tạo texture cho mô hình; nếu hình dạng lưới không hợp lý, thì có thể chọn「edit mesh」để tạo lại cục bộ

![](image_07.jpg)

(3) Trong Blender lợi dụng plugin Auto-Rig pro tiến hành gắn xương và skinning tự động cho nhân vật

Cấu hình xong plugin đó, trực tiếp tải mô hình nhân vật lên Claude, và nhập prompt dưới đây mà tôi đã đúc kết sau nhiều lần gỡ lỗi lặp đi lặp lại để gắn xương và skinning hiệu quả👇：

> Dùng Auto-Rig Pro hoàn thành gắn xương và skinning cho nhân vật, đảm bảo vị trí xương khớp với các khớp của nhân vật. Sau khi hoàn thành, kiểm tra các động tác cơ bản như giơ tay, gập chân, xoay người, kiểm tra và sửa những vấn đề biến dạng, kéo giãn và xuyên mô hình rõ ràng.

(4) Đi mixamo tải file chuyển động nhân vật cần, và để Opus 5.5 thích ứng với xương nhân vật tương ứng

Dựa trên thiết lập game, đi mixamo（https://www.mixamo.com/） theo từ khóa tìm kiếm chuyển động Hoàng tử bé cần, và tải file chuyển động FBX tương ứng

![](image_08.jpg)

Sau đó chúng ta có thể để Opus kiểm tra các chuyển động liên quan có khớp với xương thật của Hoàng tử bé hay không, và hoàn thành việc đưa vào

ps. Mọi người nếu cũng muốn thử dùng Tripo tiến hành sáng tạo 3D của riêng mình, có thể đi qua link của tôi để đăng ký, có thể nhận miễn phí 500 credits：[
https://studio.tripo3d.ai/home?invite_code=H2DB1X&utm_source=X&utm_medium=kol&utm_campaign=kol_Saccc](https://t.co/hoJWBHyMLZ)
