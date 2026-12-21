# Bài dài vạn chữ｜Gemini 4 + Antigravity, từ 0 đến 1 chạy thông quy trình tự động ra video (kèm chỉ lệnh cho Agent)

- **Tác giả:** Leaf Yeah! (@leaf_sanren)
- **Thời gian:** 2026-11-17 19:48:35 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/leaf_sanren/status/2122673250778194327
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Nhiều người không biết: Antigravity thực ra không thể tạo video.

Bài trước tôi viết nó có thể suy ngược ra prompt của video viral, cuối bài có than một câu: bộ công cụ nhà Google, chỉ thiếu mảnh cuối cùng là ra video.

Hai ngày nay tôi đã nối mảnh đó vào.

Giờ trong cùng một cuộc trò chuyện, nó xem xong video tham khảo, vẽ xong ảnh định trang nhân vật, viết xong prompt, trực tiếp gọi model video để ra video, rồi tải xuống, ghép lại tiếng gốc, trích khung hình cho tôi nghiệm thu. Tôi chỉ việc gật đầu trước khi tiêu tiền và xem video cuối cùng.

Tổng cộng chạy thông ba con đường, hai con đường đầu dùng toàn hạn mức vốn đã được tặng kèm trong gói hội viên Google AI. Pro, Ultra 5x, Ultra 20x đều dùng được.

Bản thân tôi là hội viên Pro, hạn mức và hóa đơn bên dưới đều đo thực tế theo Pro; Ultra có hạn mức nhiều hơn, phương pháp hoàn toàn giống nhau.

![](image_02.jpg)

Cuối mỗi mục đều có một đoạn chỉ lệnh, sao chép cho Antigravity là chạy được.

Mục lục nhỏ

- Một, mảnh còn thiếu của Antigravity: xem hiểu được, không ra được video

- Hai, trong gói hội viên của bạn, giấu hai phần hạn mức ra video

- Ba, con đường thứ nhất · Gemini API: dùng tiền tặng của hội viên xuất thẳng ở hậu trường

- Bốn, con đường thứ hai · Google Flow: dùng mô hình xám độ sâu để qua kiểm duyệt, tiêu điểm hội viên

- Năm, con đường thứ ba · dòng lệnh video bên ngoài: LibTV, 即梦, 小云雀 đều nối được

- Sáu, Pro có đủ dùng không: hóa đơn thật của tôi

- Viết ở cuối

───

## Một, mảnh còn thiếu của Antigravity: xem hiểu được, không ra được video

Trước hết nói rõ bối cảnh. Bài trước nói là: lướt thấy một video viral, tác giả không cho prompt, cứ ném cho Antigravity xem, nó có thể suy ngược cảnh quay, chuyển động máy, nhịp độ thành prompt.

> Bài đăng được nhúng: https://x.com/i/status/2118661246434353299

Suy ngược được, là vì bộ não của Antigravity là Gemini. GPT, Claude xem video là trích khung hình xem ảnh chụp màn hình, Gemini là thật sự xem hiểu động tác và nhịp độ. Giờ đổi thành Gemini 4, bước xem video này càng ổn định hơn.

Nhưng viết xong bài đó tôi rất khó chịu: phía trước xem video, suy ngược, vẽ ảnh định trang, nó đều làm được; vừa đến bước ra video, tôi vẫn phải tự mở trang web, tải ảnh lên, bấm tạo, chờ, tải xuống, rồi ném lại cho nó kiểm tra.

Phiền nhất không phải bấm mấy cái chuột, mà là vòng khép kín bị đứt.

Nó không nhìn thấy thành phẩm, thì không có cách đối chiếu với video gốc để bắt lỗi, sửa prompt, chạy lại một bản. Mỗi lần vận chuyển qua lại một lần, tôi lại phải có mặt một lần.

![](image_03.jpg)

Sau khi nối vào, phân công trở thành như sau:

- Tôi: nói rõ muốn làm video gì, gật đầu trước khi tiêu tiền, xem video mẫu, quyết định cuối.

- Antigravity: xem video gốc, định nhân vật, viết prompt, chọn kênh, gửi yêu cầu, tải xuống, ghép lại tiếng gốc, trích khung hình so sánh song song với video gốc, không đạt thì tự sửa một bản rồi giao lại.

Bài này nói chính là mảnh "ra video", nối như thế nào.

───

## Hai, trong gói hội viên của bạn, giấu hai phần hạn mức ra video

Nhiều người đăng ký Google AI Pro hoặc Ultra, chỉ lấy để trò chuyện trên web. Thực ra trong gói hội viên có hai phần hạn mức có thể ra video, ăn khớp hoàn hảo với Antigravity.

Phần thứ nhất: tiền tặng Gemini API (đô la Mỹ).

Từ năm nay, Google đã gộp phúc lợi của chương trình nhà phát triển vào gói hội viên AI, mỗi tháng tặng một khoản tiền tặng Google Cloud, có thể dùng để gọi Gemini API, bao gồm cả model video. Theo FAQ chính thức của chương trình nhà phát triển Google:

- Pro: mỗi tháng 10 đô la Mỹ

- Ultra 5x: mỗi tháng 40 đô la Mỹ

- Ultra 20x: mỗi tháng 100 đô la Mỹ

Tiền tặng phải tự đi nhận, nhận rồi mới có; mỗi khoản có hiệu lực một năm. Mục ba có bước hướng dẫn bằng hình.

Phần thứ hai: điểm Google Flow.

Google Flow là trang web sáng tạo video AI chính thức của Google (flow.google.com). Bạn có thể hiểu nó là phiên bản 即梦 của Google: tải ảnh, tải video, viết một câu, nó giúp bạn ra video.

Hội viên mỗi tháng được tặng điểm Flow, Pro là 1000 điểm, Ultra nhiều hơn rất nhiều. Ra video trừ theo điểm, tạo ảnh cơ bản không trừ.

Nhân tiện nói rõ mấy cái tên sẽ xuất hiện lặp lại:

- Omni, Veo: hai dòng model video của Google. Omni giỏi "nhìn video tham khảo và ảnh tham khảo để tạo", bài này chủ yếu dùng nó (Omni 1.2 Flash); Veo thiên về chất lượng hình ảnh điện ảnh.

- Nano Banana 2 (trong Flow gọi tắt Nano 2): model tạo ảnh của Google, chính là "quả chuối" rất hot trên mạng đó. Trong Flow dùng nó vẽ ảnh nhân vật, đo thực tế không trừ điểm.

- Antigravity: Agent AI dòng lệnh chính thức của Google, bộ não là Gemini. Đọc được file, chạy được lệnh, mở được trình duyệt, trong bài này nó là tổng đạo diễn.

Ba con đường, một câu nói rõ khác biệt:

- Gemini API: ăn tiền tặng, chạy thuần hậu trường, đỡ lo nhất; video tham khảo dài nhất 10 giây.

- Google Flow: ăn điểm, có thể trực tiếp nạp video tham khảo 15 giây; nhưng nó không có giao diện lập trình, phải để Agent thao tác trang web, kiểm duyệt cũng nghiêm.

- Dòng lệnh video bên ngoài: ăn điểm tích lũy của nền tảng bên thứ ba; khi hai con đường của Google kẹt thì đỡ đáy, cảnh dài, cảnh phức tạp nhiều người ổn định hơn.

───

## Ba, con đường thứ nhất · Gemini API: dùng tiền tặng của hội viên xuất thẳng ở hậu trường

### Nguyên lý: Agent trực tiếp gửi yêu cầu cho model video của Google

API chính là "cửa sổ" giữa các chương trình. Antigravity đóng gói "video tham khảo + ảnh nhân vật + prompt" gửi cho model video của Google, model tạo ở đám mây, Antigravity cách một lúc lại hỏi một lần xong chưa, xong rồi thì tải xuống.

Toàn bộ quá trình không mở trang web, không chiếm màn hình của bạn. Đây là con đường giống "tự động hoàn toàn" nhất trong ba con đường.

### Thực thao bước 1: nhận tiền tặng hội viên ra

Mở Google AI Studio (aistudio.google.com), góc dưới bên trái có thẻ 「领取免费 API 赠金」 (Nhận tiền tặng API miễn phí), bấm vào.

![](image_04.jpg)

Sẽ trực tiếp bật cửa sổ nhận, chọn đúng tài khoản thanh toán, bấm 「兑换并继续」 (Đổi và tiếp tục). Hội viên Ultra ở đây số tiền hiển thị cao hơn.

![](image_05.jpg)

Nhận xong, ở trang 「结算 → 赠金」 (Thanh toán → Tiền tặng) của Google Cloud có thể thấy một dòng Google Developer Program premium benefit, trạng thái 「可用」 (Có thể dùng), là đã nhận được.

![](image_06.jpg)

### Thực thao bước 2: nạp trước 5 đô la Mỹ, tiền tặng mới dùng được

Tôi nhận xong tiền tặng đi gọi giao diện, trang thanh toán AI Studio bật một thông báo màu vàng: tài khoản này đã chuyển thành phương thức thanh toán trả trước, số dư cần lớn hơn 0 đô la Mỹ mới khôi phục được dịch vụ, tiền tặng GCP đủ điều kiện sẽ được khấu trừ ưu tiên.

![](image_07.jpg)

Bước này nhiều người sẽ kẹt: tiền tặng nhận được rồi, giao diện vẫn gọi không thông. Tôi là nạp trước mức tối thiểu 5 đô la Mỹ, dịch vụ mới khôi phục. Nạp xong, phí gọi sẽ ưu tiên trừ từ tiền tặng.

![](image_08.jpg)

### Thực thao bước 3: lấy khóa API, giao cho Antigravity

Trong 「API 密钥」 (Khóa API) ở phía trái AI Studio tạo mới một khóa, chọn dự án bạn vừa liên kết tiền tặng đó.

Khóa đừng dán trực tiếp vào cuộc trò chuyện. Lưu thành một file trên máy này (ví dụ ~/.config/video-gen/.env, quyền đặt thành chỉ mình đọc được), rồi nói cho Antigravity file ở đâu.

### Giới hạn sử dụng: 4 điều này dẫm qua mới biết

① Video tham khảo dài nhất 10 giây.

Model có thể xuất 15 giây, nhưng video gốc bạn nạp cho nó làm tham khảo, vượt quá 10 giây trực tiếp bị trả về.

Muốn tái hiện video 15 giây, thì cắt thành hai đoạn (ví dụ 0-8 giây, 7-15 giây) chạy riêng, rồi ghép lại. Chỗ nối quần áo, vị trí đứng của nhân vật có thể không khớp, phía sau trong Tips nói cách phòng.

![](image_09.jpg)

② Video tham khảo phải bỏ âm thanh trước.

Video có track âm thanh tải lên, bị từ chối trong vài giây, ngay cả lý do cũng không nói chi tiết. Bỏ âm thanh trước rồi mới tải, ra video xong lại ghép nhạc của video gốc trở lại. Hai bước này Antigravity dùng ffmpeg một câu lệnh là làm được.

③ Video tham khảo không thể ngắn hơn thành phẩm bạn muốn.

Bạn muốn thành phẩm 8 giây, video tham khảo phải ≥ 8 giây, dù ngắn hơn 0.5 giây cũng bị từ chối. Khi cắt để dư thêm 0.1-0.2 giây là ổn nhất.

④ Không nói độ phân giải, nó mặc định cho bạn 720p, rất đắt.

Lần đầu tôi không chú ý, hai video 720p 9.5 giây trực tiếp tốn mất 3.16 đô la Mỹ, một video 1.58. Pro một tháng mới 10 đô la Mỹ.

Trước dùng 360p thử, bố cục, động tác đều đúng rồi mới xuất độ nét cao.

### Tips: prompt viết thế nào, đổi nhân vật mới không loạn

- Nhận người theo quần áo, đừng nhận người theo vị trí. Sân khấu nhiều người vừa đổi vị trí, "trái một đổi thành A, trái hai đổi thành B" nhất định loạn. Phải viết "vị mặc áo sơ mi trắng tay đen đổi thành A", model sẽ bám theo quần áo mà đuổi theo.

- Nói cho nó ảnh nhân vật chỉ quản ngoại hình. Ảnh định trang nhân vật thường là đứng tạo dáng chụp, không nói rõ, trong thành phẩm nhân vật sẽ đứng chôn chân theo tư thế của ảnh định trang. Thêm một câu "ảnh nhân vật chỉ khóa ngoại hình và trang phục, động tác hoàn toàn theo video gốc".

- Bối cảnh phải khóa chết. Không viết, model sẽ mang bối cảnh trong ảnh định trang vào. Viết rõ "giữ sân khấu, ánh sáng và vị trí máy của video gốc, chỉ đổi người trên sân khấu".

- Prompt ngắn một chút ngược lại tốt. Tôi từng chất một đống "bắt buộc, nghiêm cấm", kết quả yêu cầu trực tiếp kiểm tra thất bại; xóa đến gọn gàng rõ ràng, một lần qua, động tác còn tự nhiên hơn.

- Sau khi ra video phải trích khung hình so sánh. Để Antigravity từ video gốc và thành phẩm mỗi bên trích 6 khung hình ghép thành một ảnh xem song song, nhanh hơn bạn tự kéo thanh tiến trình rất nhiều.

### Một cú ném cho Antigravity

```text
帮我用 Gemini API 的视频模型（先列出可用模型，优先 gemini-omni-1.2-flash）做一段视频：
参考视频：<原视频路径>，角色图：<定妆照路径们>，API 密钥在 <密钥文件路径>。
规则：
1. 参考视频先去掉音轨；超过 10 秒就按镜头切成 ≤10 秒的几段，每段时长 ≥ 要生成的时长；
2. 先出 360p，确认构图和动作没问题再问我要不要出高清；
3. 提示词里按服装特征绑定替换角色，写明"角色图只锁长相服装，动作和背景照原片"；
4. 用异步方式提交，轮询到完成再下载；
5. 出片后把原视频的音轨配回去，原片和成片各抽 6 帧拼图给我看；
6. 每次提交前告诉我大概花多少钱。
```

Bản dịch tiếng Việt của chỉ lệnh trên:

> Giúp tôi dùng model video của Gemini API (trước liệt kê các model có thể dùng, ưu tiên gemini-omni-1.2-flash) làm một đoạn video:
> Video tham khảo: <đường dẫn video gốc>, ảnh nhân vật: <các đường dẫn ảnh định trang>, khóa API ở <đường dẫn file khóa>.
> Quy tắc:
> 1. Video tham khảo trước bỏ track âm thanh; vượt quá 10 giây thì theo cảnh quay cắt thành mấy đoạn ≤10 giây, mỗi đoạn thời lượng ≥ thời lượng cần tạo;
> 2. Trước xuất 360p, xác nhận bố cục và động tác không vấn đề rồi hỏi tôi có muốn xuất độ nét cao không;
> 3. Trong prompt theo đặc trưng trang phục liên kết thay thế nhân vật, viết rõ "ảnh nhân vật chỉ khóa ngoại hình trang phục, động tác và bối cảnh theo video gốc";
> 4. Dùng cách bất đồng bộ gửi yêu cầu, thăm dò đến khi hoàn thành rồi tải xuống;
> 5. Sau khi ra video ghép track âm thanh của video gốc trở lại, video gốc và thành phẩm mỗi bên trích 6 khung hình ghép ảnh cho tôi xem;
> 6. Mỗi lần gửi yêu cầu trước nói cho tôi đại khái tốn bao nhiêu tiền.

───

## Bốn, con đường thứ hai · Google Flow: dùng mô hình xám độ sâu để qua kiểm duyệt, tiêu điểm hội viên

### Nguyên lý: Flow làm được việc, nhưng nó không có cửa

Flow có ba chỗ tốt mà API không có:

- Có thể trực tiếp nạp video tham khảo 15 giây, không cần cắt đoạn;

- Trừ là điểm hội viên, không tiêu tiền tặng;

- Sau khi ra video, khi tải xuống có thể dùng 5 điểm nâng lên 1080p, rẻ hơn rất nhiều so với tạo lại bản độ nét cao.

Trong Flow, Omni 1.2 Flash xuất một video 15 giây: 360p là 20 điểm, 720p là 60 điểm. Ảnh dưới là báo giá khi tôi mở 720p, một lần xuất 2 video.

![](image_10.jpg)

Vấn đề là: Flow là trang web cho người dùng, không có giao diện cho chương trình dùng. Agent muốn dùng nó, chỉ có thể như người đi thao tác trang web. Ở đây có ba cái hố:

- Không có giao diện chính thức, chỉ có thể mô phỏng thao tác trình duyệt;

- Có xác minh người-máy, Google sẽ chặn trình duyệt không giao diện "nhìn là biết máy", phải là cửa sổ Chrome thật;

- Tải file lên đi qua cửa sổ chọn file gốc của hệ thống, script bấm không vào được, video trên máy không tải lên được.

### Hai cách nối, mỗi cách một ưu điểm

Cách nối một: công cụ mã nguồn mở gflow-cli.

Có người đã đóng gói giao diện phía sau trang web Flow thành dòng lệnh, còn tự mang MCP (giao diện plugin để Agent trực tiếp gọi):

https://github.com/ffroliva/gflow-cli

- Chỗ tốt: một câu lệnh là có thể tạo ảnh, tạo video, tra điểm, gần như không tốn sức tính toán của Agent;

- Thiếu sót: chỉ tải được ảnh, không tải được video tham khảo; mặc định chỉ tải xuống 360p; mỗi lần sẽ bật một cửa sổ Chrome độc lập giành màn hình của bạn (tôi viết một script nhỏ để nó tự thu nhỏ);

- Rủi ro: nó là không chính thức, gọi là giao diện nội bộ của Google, Google bất cứ lúc nào cũng có thể đổi, rủi ro tài khoản tự chịu.

Cách nối hai: loại browser skill như web-access.

Để Antigravity trực tiếp tiếp quản cái Chrome hằng ngày đã đăng nhập Google của bạn, như người bấm nút.

- Chỗ tốt: trên trang web bấm được nó đều bấm được, gắn video, đổi độ phân giải, bấm tải xuống 720p đều được;

- Thiếu sót: mỗi bước đều phải xem trang, chụp màn hình, phán đoán, rất tốn sức tính toán, cũng chậm; video tham khảo lần đầu vào dự án, vẫn phải bạn tự kéo một lần (chính là cửa sổ chọn file hệ thống nói ở trên).

Kết hợp của tôi: việc nhẹ như tạo ảnh, nạp ảnh nhân vật, tra điểm giao cho gflow; mấy bước gắn video tham khảo, gửi yêu cầu, tải xuống 720p giao cho browser skill. Bạn chỉ cần ở đầu kéo video một lần.

### Cái hố lớn nhất: video người thật không qua được kiểm duyệt

Lần đầu tôi trực tiếp kéo video gốc biểu diễn của nhóm nhạc nữ vào, tiến trình chạy đến 83%, thẻ trực tiếp biến mất. Một video khác ngay cả thẻ cũng không xuất hiện. Không báo lỗi, cũng không trừ điểm.

Flow đối với khuôn mặt người thật và hình ảnh có bản quyền kiểm duyệt rất nghiêm, sẽ ở hậu trường lặng lẽ hủy.

Cách giải là mô hình xám độ sâu.

Mô hình xám độ sâu (trong ngành gọi là bản đồ độ sâu, Depth Map) chính là rửa video màu thành hình bóng xám "gần ống kính thì trắng, xa thì đen": ngũ quan, hoa văn quần áo, logo đài đều không còn, chỉ còn người ở đâu, động thế nào, ống kính đẩy kéo ra sao.

![](image_11.jpg)

Kiểm duyệt không nhìn thấy người thật và nội dung bản quyền, thì cho qua; model vẫn đọc ra được vị trí đứng và chuyển động máy. Hai video 15 giây của tôi đều một lần ra video.

![](image_12.jpg)

### Bước thực thao

① Trên máy chuyển video gốc thành mô hình xám độ sâu.

Để Antigravity dùng model mã nguồn mở Depth-Anything-V2 chuyển. Chạy trên máy không tốn tiền, chỉ là chậm: video 720p 15 giây, cái Mac cũ này của tôi dùng CPU chạy khoảng 20 phút.

② Trong Flow tạo mới dự án, kéo video mô hình xám vào.

Đây là bước duy nhất toàn bộ quy trình cần bạn động tay.

③ Để Agent nạp ảnh nhân vật vào cùng một dự án.

Dùng gflow gọi Nano Banana 2, tải ảnh định trang nhân vật vào cùng một dự án. Lần đầu tải ảnh, Flow sẽ bật một cửa sổ "xác nhận bạn có quyền sử dụng ảnh này", bạn trên trang web bấm xác nhận một lần là được.

④ Để Agent gắntư liệu, gửi yêu cầu.

Bấm 「+」 bên trái ô nhập, trước chuyển sang thẻ 「视频」 (Video) gắn mô hình xám, rồi chuyển thẻ 「图片」 (Ảnh) chọn ảnh nhân vật, viết prompt, gửi yêu cầu.

![](image_13.jpg)

⑤ Sau khi ra video tải xuống, ghép lại tiếng gốc.

Video hài lòng đó, khi tải xuống chọn 1080p, tốn thêm 5 điểm.

### Giới hạn sử dụng

- Mô hình xám độ sâu mất đi chi tiết như biểu cảm và ngón tay. Thích hợp sáng tạo lại kiểu "cùng bố cục, cùng nhịp độ"; muốn tái hiện vũ đạo 1:1 từng khung hình, không bằng con đường thứ nhất.

- Chỉ có thể dùng khi điểm hội viên đủ. Điểm dùng hết, con đường này dừng, tháng sau lại đến.

- gflow là công cụ không chính thức. Google đổi phiên bản nó có thể mất tác dụng, đừng coi nó là con đường duy nhất.

### Tips: tiết kiệm điểm, ít lật xe

- Trước khi gửi yêu cầu nhìn một cái phía dưới có phải "15 giây" không. Cửa sổ bật 「+」 mặc định dừng ở "Tất cả/Gần đây", ảnh mới tạo sẽ đẩy video xuống dưới. Tôi chính vì cái này, một nhiệm vụ vốn nên gắn video lại theo 8 giây thuần ảnh gửi đi, bị trừ điểm oan.

- Đừng đồng thời gắn "ảnh cùng khung tổng hợp nhiều người". Video mèo đó tôi gắn thêm một ảnh tổng hợp chính diện, kết quả ống kính toàn bộ quá trình chính diện một vị trí máy, cắt cảnh của video gốc mất rồi. Chỉ gắn mô hình xám + ảnh nhân vật một người.

- Trước dùng 360p thử động tác. 20 điểm một video, động tác đúng rồi mới xuất 720p, hoặc trực tiếp khi tải xuống nâng lên 1080p.

- Tạo ảnh cố gắng đặt trong Flow làm. Nano Banana 2 tạo ảnh đo thực tế không trừ điểm.

### Một cú ném cho Antigravity

```text
帮我用 Google Flow 出一条视频（Flow 网址：https://flow.google.com/）。
1. 先用 Depth-Anything-V2 把 <原视频路径> 转成深度灰模视频，转好告诉我，我来拖进 Flow 新项目；
2. 用 gflow-cli（https://github.com/ffroliva/gflow-cli）把 <角色图路径们> 注入同一个项目，用 Nano Banana 2，不要扣视频点数；
3. 用浏览器 skill 打开我的 Chrome：点「+」，先在「视频」标签挂灰模，确认底部显示 15 秒，再在「图片」标签勾单人角色图，不要挂多人合成图；
4. 先选 360p 跑一条，下载后配回原音轨，抽帧和原片对比给我看；
5. 每次提交前报一下要扣多少点、还剩多少点。
```

Bản dịch tiếng Việt của chỉ lệnh trên:

> Giúp tôi dùng Google Flow xuất một video (địa chỉ Flow: https://flow.google.com/).
> 1. Trước dùng Depth-Anything-V2 chuyển <đường dẫn video gốc> thành video mô hình xám độ sâu, chuyển xong nói cho tôi, tôi sẽ kéo vào dự án mới của Flow;
> 2. Dùng gflow-cli (https://github.com/ffroliva/gflow-cli) nạp <các đường dẫn ảnh nhân vật> vào cùng một dự án, dùng Nano Banana 2, đừng trừ điểm video;
> 3. Dùng browser skill mở Chrome của tôi: bấm 「+」, trước ở thẻ 「视频」 (Video) gắn mô hình xám, xác nhận phía dưới hiển thị 15 giây, rồi ở thẻ 「图片」 (Ảnh) chọn ảnh nhân vật một người, đừng gắn ảnh tổng hợp nhiều người;
> 4. Trước chọn 360p chạy một video, tải xuống xong ghép lại track âm thanh gốc, trích khung hình so sánh với video gốc cho tôi xem;
> 5. Mỗi lần gửi yêu cầu trước báo một chút phải trừ bao nhiêu điểm, còn lại bao nhiêu điểm.

───

## Năm, con đường thứ ba · dòng lệnh video bên ngoài: LibTV, 即梦, 小云雀 đều nối được

### Nguyên lý: cắm cho Agent một phích cắm mới

Hai con đường của Google mỗi con một điểm kẹt: API video tham khảo chỉ 10 giây, Flow kiểm duyệt nghiêm. Gặp cảnh dài trên 15 giây, cảnh phức tạp bốn năm người qua lại đổi vị trí, tôi liền đổi nền tảng bên thứ ba.

Giờ nhiều nền tảng video đều ra công cụ dòng lệnh (CLI) hoặc MCP, vốn chính là cho Agent dùng. Antigravity chạy được lệnh, bạn ném tài liệu cho nó, nó tự có thể học được cách dùng.

Con đường này không kén nền tảng. Tôi vừa hay có điểm tích lũy của LibTV, nên lấy nó làm ví dụ; trong tay bạn có điểm của nhà nào, thì nối nhà đó.

![](image_14.jpg)

### Nối được những cái nào? Tài liệu ở đâu

- LibTV: dòng lệnh chính thức libtv; tài liệu CLI trong nền tảng; cài xong libtv --help

- 即梦 (phiên bản nước ngoài Dreamina): dòng lệnh chính thức dreamina; dreamina.capcut.com/tools/dreamina-cli

- 小云雀 (剪映出品, do Jianying sản xuất): dòng lệnh pippit-tool-cli; gói npm @pippit-dev/cli

- MiniMax 海螺: MCP chính thức; github.com/MiniMax-AI/MiniMax-MCP

- 可灵: API nền tảng mở chính thức (MCP hiện là phiên bản cộng đồng); tài liệu nhà phát triển nền tảng mở 可灵

Trong cùng một nền tảng, thường còn có thể chọn model khác nhau. Trong LibTV có Seedance 2.5, Seedance 2.0, Wan 3.0 mấy cái.

Model không có tốt xấu tuyệt đối, xem nhiệm vụ. Nhiệm vụ "bốn nhân vật ảo thay thế thành viên nhóm nhạc nữ" này của tôi:

- Seedance 2.5: 25 giây một video, bốn nhân vật từ đầu đến cuối không lẫn, không biến dạng, nhịp độ ổn. Trong nhiệm vụ này mạnh nhất.

- Wan 3.0: 15 giây, nhiều người thật trong video gốc không bị thay đi, vẫn ở lại trong hình.

Đổi một nhiệm vụ đơn giản hơn, kết luận có thể không giống.

### Bước thực thao (lấy LibTV làm ví dụ)

① Đăng nhập. Để Antigravity chạy libtv login web, trong trang web bật ra đăng nhập một lần, sau đó nó có thể luôn dùng.

② Xây canvas, tải tư liệu lên. Nó sẽ xây một canvas, tải video tham khảo (trước làm mờ logo đài ở góc) và ảnh nhân vật lên.

③ Chọn chế độ "tham khảo hỗn hợp" ra video. Video tham khảo + ảnh nhân vật cùng nối đến nút tạo, nhớ mở âm thanh, trước xuất 480p xem hiệu quả.

④ Hài lòng rồi nâng nét. Trong canvas LibTV chọn video đó, bấm tái tạo độ nét cao là được, bước này tôi tự bấm trên trang web.

### Giới hạn sử dụng

- Tiêu là điểm tích lũy của bên thứ ba, không phải quyền lợi hội viên Google. Seedance 2.5 480p một video 25 giây, khoảng 500 điểm tích lũy, không rẻ.

- Mỗi model giới hạn thời lượng khác nhau. Seedance 2.5 một video dài nhất 30 giây; Wan 3.0 tham khảo hỗn hợp dài nhất 15 giây, vượt sẽ thất bại trả lại điểm tích lũy.

- Tài liệu lấy --help làm chuẩn. Nền tảng cập nhật rất nhanh, hướng dẫn trên mạng có thể đã lỗi thời.

### Tips: video dài nối thế nào mới khớp

Viết tiếp bằng khung hình cuối. Điểm tích lũy không đủ chạy xong một lần, hoặc muốn nối tiếp một đoạn về sau, thì cắt khung hình cuối cùng của thành phẩm đoạn trước xuống làm ảnh tham khảo, cùng với đoạn tiếp theo của video gốc nạp vào, lại xuất 10 giây.

Tôi dùng cách này nối 25 giây đến 34.5 giây, quần áo, ánh sáng bóng, vị trí đứng đều nối khớp, ghép lại nhìn không ra vết nối.

Âm thanh đừng tắt. Vì tiết kiệm điểm tích lũy tắt âm thanh đi, thành phẩm không có âm thanh thì hỏng một nửa. Giảm chi phí chỉ giảm độ phân giải và thời lượng.

### Một cú ném cho Antigravity

```text
我本机装了 <平台> 的视频命令行（或 MCP），文档在 <文档链接或本地路径>。
请先读文档、跑 --help，确认登录状态和可选模型，再帮我出片：
1. 参考视频 <路径>（先把四角台标糊掉），角色图 <路径们>；
2. 用"参考视频 + 参考图"的混合模式，先出 480p、打开声音；
3. 提交前告诉我要扣多少积分；
4. 需要接续上一段时，截上一段成片的最后一帧当参考图一起传；
5. 出片后下载，抽帧和原片对比给我看。
```

Bản dịch tiếng Việt của chỉ lệnh trên:

> Máy này của tôi đã cài dòng lệnh video (hoặc MCP) của <nền tảng>, tài liệu ở <liên kết tài liệu hoặc đường dẫn trên máy>.
> Xin trước đọc tài liệu, chạy --help, xác nhận trạng thái đăng nhập và model có thể chọn, rồi giúp tôi ra video:
> 1. Video tham khảo <đường dẫn> (trước làm mờ logo đài ở bốn góc), ảnh nhân vật <các đường dẫn>;
> 2. Dùng chế độ hỗn hợp "video tham khảo + ảnh tham khảo", trước xuất 480p, mở âm thanh;
> 3. Trước khi gửi yêu cầu nói cho tôi phải trừ bao nhiêu điểm tích lũy;
> 4. Khi cần nối tiếp đoạn trước, cắt khung hình cuối cùng của thành phẩm đoạn trước làm ảnh tham khảo cùng tải lên;
> 5. Sau khi ra video tải xuống, trích khung hình so sánh với video gốc cho tôi xem.

───

## Sáu, Pro có đủ dùng không: hóa đơn thật của tôi

Trước nói kết luận: chạy thông quy trình, Pro đủ; lấy để sản xuất hàng loạt, Pro không đủ.

Hai ngày nay tôi chỉ làm hai nhiệm vụ tái hiện (một sân khấu nhóm nhạc nữ, một video ngắn mèo), qua lại chỉnh mười mấy bản. Hóa đơn là như sau:

![](image_15.jpg)

Tiền tặng Gemini API: 10 đô la Mỹ, vọc xong vòng này chỉ còn 3.95 đô la Mỹ.

- Phần lớn là lúc đầu không đặt độ phân giải, hai video 720p đã tốn 3.16 đô la Mỹ;

- Sau toàn đổi 360p thử, tiêu chậm hơn nhiều, nhưng qua lại mười mấy bản, vẫn tốn mất hơn một nửa;

- Ngoài ra, hóa đơn có độ trễ: số dư Agent lúc đó tra được nhiều hơn thực tế, đừng tin hết số liệu thời gian thực, cách một ngày lại xem một cái;

- Theo 720p một video 1.58 đô la Mỹ tính, 10 đô la Mỹ chính là khoảng 6 video. Lấy để gỡ lỗi đủ, lấy để xuất thành phẩm rất chật.

Điểm Flow: từ 1047 điểm dùng đến 779 điểm, dùng mất 268 điểm.

- 15 giây 720p một video 60 điểm, 1000 điểm tính tối đa 16 video;

- 360p một video 20 điểm, chạy được 50 video, nhưng 360p chỉ xem được động tác, không đăng được;

- Còn có một lần vì không gắn được video bị trừ điểm oan, phía trước trong Tips đã nói.

Điểm tích lũy bên thứ ba: Seedance 2.5 một video 25 giây 480p, khoảng 500 điểm tích lũy.

- Hiệu quả tốt nhất, cũng đắt nhất; điểm tích lũy của tôi chạy xong ba video 25 giây, 20 giây, 10 giây, chỉ còn hơn 400, còn phải để dành làm độ nét cao.

Nên phán đoán của tôi:

- Muốn trước chạy thông quy trình, thỉnh thoảng làm một hai video cho vui: Pro đủ, năng lực ra video tự mang của Antigravity đều có rồi;

- Muốn lấy nó cập nhật hằng ngày, xây kênh: hạn mức của Pro chống không nổi. Cùng phương pháp, Ultra 5x mỗi tháng 40 đô la Mỹ tiền tặng, Ultra 20x mỗi tháng 100 đô la Mỹ, điểm Flow cũng nhiều hơn rất nhiều.

Nói thật, chạy xong vòng này, bản thân tôi đều muốn nâng Ultra rồi.

Muốn nâng Ultra 5x, có thể xem bài này của @xueyu1125, bước đăng ký viết rất rõ:

> Bài đăng được nhúng: https://x.com/i/status/2122303422984863860

───

## Viết ở cuối

Cuối bài trước tôi nói, bộ công cụ nhà Google chỉ thiếu mảnh ra video này.

Giờ mảnh này bổ sung rồi: Gemini 4 phụ trách xem hiểu video, Antigravity phụ trách điều phối, ba kênh ra video phụ trách làm việc. Tiền tặng, điểm Flow, điểm tích lũy bên thứ ba, cái nào dùng hết trước thì chuyển con đường tiếp theo.

Nếu bạn cũng là hội viên Google, hạn mức ra video trong gói hội viên khả năng lớn vẫn chưa nhận. Theo mục ba nhận ra, ném ba đoạn chỉ lệnh ở trên cho Antigravity, tối nay là có thể xuất video đầu tiên.

Thấy hữu ích, hoan nghênh chuyển tiếp cho bạn bè cũng đăng ký hội viên Google 🙏
