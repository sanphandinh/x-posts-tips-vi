# Cầm tay chỉ việc: dùng Opus 5.5 / Astra + Tripo để làm game 3D

- **Tác giả:** Sac (@Saccc_c)
- **Thời gian:** 2026-10-15 18:30:12 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/Saccc_c/status/2110694725640474759
- **ID:** 2110694725640474759
- **Tương tác (lúc tải):** likes: 5,118, reposts: 840, replies: 374, quotes: 343, bookmarks: 8,049, impressions: 753,878
- **Loại:** X Article
- **Tiêu đề gốc:** 手把手教你用 Opus 5.5 / Astra + Tripo 制作 3D 游戏
- **Tiêu đề dịch:** Cầm tay chỉ việc: dùng Opus 5.5 / Astra + Tripo để làm game 3D
- **Bookmark #:** 31/99
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Trung. Các prompt giữ nguyên văn rồi kèm bản dịch tiếng Việt ngay bên dưới. Tên công cụ, model (Opus 5.5, Astra, Tripo, Fable 5.1, Image 2.5, Auto-Rig Pro, Mixamo, Unity MCP, Smart Mesh P2.0, H3.1) và link mời giữ nguyên.


## Text đi kèm bài post

https://t.co/9E8UhyOWsX

## Nội dung bài (bản dịch đầy đủ)

Tuần này, tôi dùng Opus 5.5 + Tripo + Blender, biến hành trình du hành các vì sao trong *Hoàng tử bé* thành một game 3D có thể tự khám phá. Sau khi đăng, toàn mạng tích lũy gần 3 triệu lượt xem.

Rất nhiều bạn thích game này. Mà từ dựng cảnh, làm nhân vật, đến viết code và gỡ lỗi, phần lớn việc sản xuất phía sau đều giao cho AI hoàn thành.

Vì vậy, tôi quyết định công bố quy trình làm lần này, kết hợp case thực tế và các prompt có thể tham khảo, cầm tay chỉ việc cho mọi người nhập môn làm game 3D bằng AI, để bạn cũng bắt đầu dựng được thế giới trong tưởng tượng của mình.

Bài này chủ yếu chia ba phần:
1. Quy trình phát triển game và chuẩn bị sản xuất
2. Dựng cảnh
3. Dựng nhân vật

1. Quy trình phát triển game và chuẩn bị sản xuất
Quy trình phát triển game: Fable 5.1 chịu trách nhiệm làm PRD, chắt lọc cảnh cốt lõi, nhân vật và đường dây cốt truyện + Image 2.5 sinh ảnh cảnh và nhân vật + Tripo sinh tài sản 3D cốt lõi + Opus 5.5 dựng code cốt lõi + Astra lặp tối ưu và sửa bug

Cấu hình công cụ:
Blender: tải Blender CLI, dùng để tối ưu model 3D do Tripo sinh ra và hoàn thành toàn bộ modeling 3D của game; cài plugin trả phí Auto-Rig Pro, dùng để bind xương và skinning cho nhân vật, tiện làm tương tác động tác
Unity: cài Unity App (https://unity.com/), làm game engine để đóng gói cảnh, nhân vật, hiệu ứng tương tác thành game hoàn chỉnh; cài Unity CLI, và trong project cài gói Pipeline, để Claude thao tác trực tiếp project Unity qua Unity MCP chính thức

Tiếp theo, bài này sẽ tập trung giảng dựng cảnh và làm nhân vật.

2. Dựng cảnh
Nói giản lược: Image 2.5 sinh ảnh cảnh — tách tài sản 3D và sinh trong Tripo — Opus 5.5 điều khiển Blender+Unity để modeling cảnh

Các bước chi tiết như sau👇:
  (1) Dùng GPT Image 2.5 sinh ảnh tham chiếu cảnh, biến ý tưởng thành khung hình rõ ràng
Dựa trên yêu cầu game đã chắt lọc ở trên, dùng Image 2.5 sinh ảnh tham chiếu cảnh, chốt phong cách tổng thể, bảng màu, và vị trí các vật chính.

Nên chốt trước một tấm hiệu quả cảnh ưng ý, rồi bổ sung các góc khác quanh tấm đó (đặc biệt với cảnh vừa có trong nhà vừa có ngoài trời). Trong đó, góc nhìn từ trên chủ yếu dùng để nói layout cảnh, góc nghiêng bên dùng để bổ sung chiều cao, tạo hình và quan hệ lớp lang của các vật; tất nhiên cũng có thể sinh thẳng một tấm toàn cảnh như dưới đây:

Prompt tham khảo, có thể tái sử dụng:

```
基于上传的场景参考图，帮我生成一张该场景的全面貌参考图片，包括整体环境的多视角视图以及局部细节的展示。
```

Bản dịch tiếng Việt:
“Dựa trên ảnh tham chiếu cảnh đã tải lên, hãy giúp tôi sinh một tấm ảnh tham chiếu toàn cảnh của scene đó, gồm nhiều góc nhìn của môi trường tổng thể và phần trình bày chi tiết cục bộ.”

(2) Để AI tách tài sản cảnh, lọc ra những model cần sinh riêng trong Tripo
Có ảnh tham chiếu rồi, có thể dùng thẳng AI để phán những tài sản nào trong cảnh cần sinh riêng trong Tripo, những cái nào có thể giao cho Opus 5.5 dựng trong Blender/Unity.

Prompt tham khảo

```
我现在要进行游戏开发，我的技术栈是 Tripo + Blender + Unity。你根据我们上述生成的场景参考图，帮我去深入分析哪些资产适合用Tripo 生成，而哪些资产适合用 Blender 直接进行搭建。
将需要Tripo生成的资产在图片中标注出来，方便我来确认。
```

Bản dịch tiếng Việt:
“Tôi đang làm game, tech stack của tôi là Tripo + Blender + Unity. Dựa trên các ảnh tham chiếu cảnh chúng ta vừa sinh ở trên, hãy phân tích sâu giúp tôi tài sản nào thích hợp để sinh bằng Tripo, tài sản nào thích hợp để dựng trực tiếp bằng Blender.
Hãy đánh dấu trên ảnh những tài sản cần sinh bằng Tripo, để tôi tiện xác nhận.”

Với việc làm tài sản 3D đạo cụ cảnh trong Tripo, nên dùng model H3.1, vì nó giữ được chi tiết độ chính xác cao của tài sản.

(3) Dùng prompt chuyên môn để Opus 5.5 điều khiển Blender, Unity bắt đầu modeling; then chốt của modeling là đưa ảnh tham chiếu chi tiết và lặp lại với nhiều góc máy

Sau khi sinh và xuất trong Tripo các đạo cụ 3D cần làm riêng, đưa những tài sản này cùng ảnh tham chiếu cảnh ở bước một cho Opus 5.5, để nó điều khiển Blender + Unity dựng toàn bộ môi trường, và theo ảnh tham chiếu mà đặt đạo cụ, chỉnh tỷ lệ và vị trí.

Prompt tham khảo như sau:

```
根据上传的场景内外景多视角参考图以及生成好的Tripo 3D资产，你来对照参考图进行完美级的复刻。要求实现和参考图一样的惊艳质感和细节还原。
```

Bản dịch tiếng Việt:
“Dựa trên các ảnh tham chiếu nhiều góc của cảnh trong và ngoài đã tải lên, cùng các tài sản 3D Tripo đã sinh sẵn, hãy đối chiếu ảnh tham chiếu để sao chép ở mức hoàn hảo. Yêu cầu đạt được chất cảm và độ phục dựng chi tiết ấn tượng như trên ảnh tham chiếu.”

3. Modeling nhân vật
Image 2.5 sinh ảnh nhân vật — sinh model 3D nhân vật trong Tripo — plugin Auto-Rig Pro của Blender bind xương và skinning — gắn động tác Mixamo — tương tác phức tạp điều chỉnh lần hai trong Blender (tùy chọn)

Ở đây lấy thiết kế Hoàng tử bé làm ví dụ để giảng cụ thể.

 (1) Dùng Image 2.5 sinh ảnh tham chiếu nhân vật nhiều góc
Dựa trên hình tượng và setting nhân vật, trước hết dùng Image 2.5 sinh bốn góc T-pose của Hoàng tử bé, và bảo đảm chi tiết nhân vật các góc thống nhất.

(2) Dùng model Smart Mesh P2.0 của Tripo để sinh tài sản nhân vật 3D
Smart Mesh P2.0 là model sinh 3D chuyên cho game và nội dung tương tác; đặc điểm là sinh được cấu trúc nhân vật có số mặt kiểm soát được, dễ chỉnh, tiện bind xương và làm animation về sau.

Trong Tripo ta chọn «Sinh 3D từ nhiều góc nhìn», lần lượt tải bốn góc lên, topology mặc định tứ giác, độ chính xác có thể kéo tối đa, chọn model P2.0 rồi bắt đầu sinh.

Sau đó nếu thấy lưới white-model ban đầu ngay ngắn, không sai, có thể bấm «Texture (texture)» để sinh map cho model; nếu hình dạng lưới không hợp lý thì chọn «edit mesh» để sinh lại cục bộ.

(3) Trong Blender, dùng plugin Auto-Rig Pro để tự động bind xương và skinning cho nhân vật
Cấu hình xong plugin, tải model nhân vật thẳng lên Claude, rồi nhập prompt dưới đây — tôi đã chỉnh đi chỉnh lại và chốt được — để bind xương và skinning hiệu quả👇:

```
使用 Auto-Rig Pro 为人物完成绑骨和蒙皮，确保骨骼位置与人物关节对齐。完成后测试抬手、弯腿、转身等基础动作，检查并修正明显的变形、拉扯和穿模问题。
```

Bản dịch tiếng Việt:
“Dùng Auto-Rig Pro để hoàn thành bind xương và skinning cho nhân vật, bảo đảm vị trí xương khớp với khớp của nhân vật. Xong thì test các động tác cơ bản như giơ tay, gập chân, quay người, kiểm tra và sửa các vấn đề biến dạng, kéo giật và xuyên mesh rõ rệt.”

(4) Vào Mixamo tải file động tác nhân vật cần, rồi để Opus 5.5 khớp vào xương tương ứng
Theo setting của game, vào Mixamo (https://www.mixamo.com/), tìm theo từ khóa các động tác Hoàng tử bé cần, rồi tải file động tác FBX tương ứng.

Sau đó ta có thể để Opus kiểm tra động tác liên quan đã khớp với xương thật của Hoàng tử bé chưa, và hoàn tất việc gắn vào.

ps. Nếu các bạn cũng muốn thử sáng tác 3D bằng Tripo, có thể đăng ký qua link của mình, nhận miễn phí 500 credits:
https://studio.tripo3d.ai/home?invite_code=H2DB1X&utm_source=X&utm_medium=kol&utm_campaign=kol_Saccc

## Ảnh

- `image_01.jpg` — cover, 1921x768, nguồn: https://pbs.twimg.com/media/HUqwAreaUAEJ474?format=jpg&name=orig
- `image_02.jpg` — article media, 1280x735, nguồn: https://pbs.twimg.com/media/HUpkyEwakAEzlkG?format=jpg&name=orig
- `image_03.jpg` — article media, 1280x733, nguồn: https://pbs.twimg.com/media/HUpk4llbAAAQGLP?format=jpg&name=orig
- `image_04.jpg` — article media, 1280x720, nguồn: https://pbs.twimg.com/media/HUpi6bPboAAW7av?format=jpg&name=orig
- `image_05.jpg` — article media, 1448x1086, nguồn: https://pbs.twimg.com/media/HUpgX9Jb0AAZWIv?format=jpg&name=orig
- `image_06.jpg` — article media, 1280x479, nguồn: https://pbs.twimg.com/media/HUpkpDca4AActDR?format=jpg&name=orig
- `image_07.jpg` — article media, 1280x736, nguồn: https://pbs.twimg.com/media/HUplDeeagAA8Qq5?format=jpg&name=orig
- `image_08.jpg` — article media, 1280x729, nguồn: https://pbs.twimg.com/media/HUpj0-mbIAAQUr-?format=jpg&name=orig
