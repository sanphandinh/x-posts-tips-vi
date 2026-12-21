# Claude Code/Codex + Seedance AI video: toàn bộ quy trình từ một ý tưởng đến thành phẩm

- **Tác giả:** Eian (@EianLu)
- **Thời gian:** 2026-11-05 19:20:06 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/EianLu/status/2118317430665613741
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Bài viết này chỉ giải quyết một vấn đề: làm thế nào dựa vào một workflow đa mô hình và những điều cần chú ý trong quá trình làm thực tế, dùng càng ít tiền càng tốt, với tỷ lệ phải “gacha” [ghi chú dịch: tạo lại nhiều lần để lấy kết quả ưng ý] càng thấp càng tốt, để làm ra một video AI khiến bản thân hài lòng.

Mấy hôm trước tôi đăng một bài, chia sẻ sơ qua những AI tôi dùng khi làm video, gồm Claude Code, Codex và Seedance.

Nhưng thật ra tôi thấy biết dùng công cụ không phải phần khó nhất, ngược lại có khi còn là phần dễ nhất.

Từ một ý tưởng đến khi làm xong một bộ phim, ở giữa sẽ gặp rất nhiều vấn đề, ví dụ: các mô hình phối hợp với nhau thế nào, nghĩ cốt truyện, bố cục khung hình, đặt máy quay, chuyển động máy quay, cách viết prompt, gacha video, vân vân, cả một loạt vấn đề.

Mà những vấn đề này tôi đều đã thực sự gặp phải, cũng đã tổng kết lại và viết thành bài này, nên gần như tuyệt đại đa số vấn đề bạn gặp khi làm video đều có thể tìm thấy đáp án trong bài viết này!

Bài viết chia làm 2 phần, một phần là tầng công cụ, một phần là tầng thao tác thực tế. Nội dung chính là phần thứ hai: bắt đầu từ một ý tưởng rồi từng bước làm thành một bộ phim hoàn chỉnh, và đưa ra prompt đầy đủ.

---

## Một, tầng công cụ: để Claude làm tổng đạo diễn, tôi chỉ trao đổi với nó

Tổng cộng tôi dùng 3 mô hình: Claude Code, Codex, Seedance, cộng thêm hai công cụ: ffmpeg và Python.

Phân công giữa các mô hình đều khác nhau. Quan trọng nhất là Claude Code, nó là tổng đạo diễn, còn 2 mô hình kia đều được nối vào Claude, để Claude gọi là được.

![](image_02.jpg)

Cách thiết lập này có một cái hay: suốt quá trình tôi chỉ cần trao đổi với Claude, không cần chuyển cửa sổ hay copy-paste khắp nơi, rất đỡ việc, hiệu quả cũng cao.

Nếu tạm thời chưa có Claude thì dùng Codex cũng được, chỉ là tôi cảm thấy Claude thông minh hơn một chút, thẩm mỹ cũng cao hơn, nhưng cụ thể việc gì Codex cũng làm được.

Tiếp theo là cách nối Seedance và Codex vào Claude Code, rất đơn giản. Nếu trên máy tính của bạn vốn đã cài Claude và Codex, bạn cứ nói thẳng với Claude là ảnh thì gọi Codex tạo. Còn Seedance thì lên Volcano Engine đăng ký một tài khoản, xin API key, rồi để Claude tự viết script cần viết, bạn điền Key theo yêu cầu của nó là xong, những việc còn lại nó lo giúp bạn.

Phân công của từng mô hình có thể xem ở bảng này:

| Vai trò | Phụ trách |
| --- | --- |
| Tôi | Chọn hướng, xác nhận phong cách vẽ, phê duyệt chi tiền; xem chuyển động, nghe âm thanh |
| Claude (đạo diễn) | Viết câu chuyện và storyboard, viết mọi prompt, kiểm tra từng ảnh và từng đoạn video, viết code làm hậu kỳ |
| Codex (họa sĩ) | Vẽ ảnh thiết kế, khung hình mẫu và khung hình đầu-cuối của mỗi cảnh quay |
| Seedance (họa sĩ hoạt hình) | Biến khung hình đầu-cuối thành video dài vài giây |

Một nguyên tắc quan trọng của thiết kế này là:

Prompt chỉ sửa vài chữ, vẽ lại một ảnh cũng không tốn thêm tiền, nhưng tạo lại video thì phải trả tiền theo giây (ai cũng biết Seedance đắt cỡ nào rồi đấy!).

Cho nên lỗi nào phát hiện được trong văn bản thì đừng để đến lúc lên ảnh.

Lỗi nào phát hiện được trên ảnh thì đừng để đến lúc lên video.

![](image_03.jpg)

Tôi đã viết cách phối hợp này thành prompt hoàn chỉnh, trước khi làm video cứ gửi đoạn này cho Claude/Codex là được:

```
你当这支短片的总导演，全程负责，我只和你沟通。
开工前先做两件事：
1. 问我：片长、画幅、总预算、要不要配乐和字幕。
2. 检查 Codex、ffmpeg、Python 和 ARK_API_KEY 能不能用，缺什么告诉我。

记住所有文件都放在一个新的项目文件夹里。

分工：
- 你：写故事和分镜，写所有提示词，调用其他模型，抽帧放大检查每张图和每段视频，用 ffmpeg 和 Python 写代码做后期。
- Codex（画师）：画设定图、样帧和每个镜头的首尾帧。你不自己画。

如果你就是 Codex，就用你自己的生图工具。

- Seedance（动画师）：把首尾帧变成几秒钟的视频。

- 我：选方向、确认画风、批准花钱、看动态、听声音。

调用 Codex：
codex exec --skip-git-repo-check -s read-only -i 参考图.png - < 提示词.txt
提示词开头写：Use your image generation tool to create exactly ONE image. Do not run shell commands.
画好的图在 ~/.codex/generated_images/<日志里的 session id>/。

调用 Seedance：
POST https://ark.cn-beijing.volces.com/api/v3/contents/generations/tasks
key 在环境变量 ARK_API_KEY 里，不要打印出来。请求格式查火山方舟文档。
模型选 doubao-seedance-2-5-260628（720p 约 ¥1.5/秒）或 doubao-seedance-2-0-mini-260615（720p 约 ¥0.5/秒），价格以账单为准。

总原则：把错误挡在花钱之前。文字里能发现的错，不留到图上；图上能发现的错，不留到视频上。

规矩：
1. 我确认故事前，不画任何图。
2. 我确认画风前，不画正式镜头。
3. 提交视频生成前，另开一个 agent 审核提示词和图片的每个细节，它只挑错，不改文件。通过后报价，我同意才提交。
4. 视频有问题，先想能不能用代码修，修不了才重拍，只拍这一镜。
5. 新版本存新文件，不覆盖、不删除旧文件。
6. 你看不到真正的动态，也听不到声音。没看过、没听过的东西，要明确告诉我。
7. 不充值，不买额度。接口返回欠费就停，把已有的片段先粗剪给我看。
```

> **Bản dịch prompt:**
>
> Bạn làm tổng đạo diễn của phim ngắn này, phụ trách toàn bộ quá trình, tôi chỉ trao đổi với bạn.
> Trước khi bắt đầu, làm hai việc:
> 1. Hỏi tôi: độ dài phim, tỷ lệ khung hình, tổng ngân sách, có cần nhạc nền và phụ đề không.
> 2. Kiểm tra Codex, ffmpeg, Python và ARK_API_KEY có dùng được không, thiếu gì thì nói cho tôi.
>
> Nhớ đặt mọi file vào một thư mục dự án mới.
>
> Phân công:
> - Bạn: viết câu chuyện và storyboard, viết mọi prompt, gọi các mô hình khác, trích khung hình phóng to để kiểm tra từng ảnh và từng đoạn video, dùng ffmpeg và Python viết code làm hậu kỳ.
> - Codex (họa sĩ): vẽ ảnh thiết kế, khung hình mẫu và khung hình đầu-cuối của mỗi cảnh quay. Bạn không tự vẽ.
>
> Nếu bạn chính là Codex thì dùng công cụ tạo ảnh của chính bạn.
>
> - Seedance (họa sĩ hoạt hình): biến khung hình đầu-cuối thành video dài vài giây.
>
> - Tôi: chọn hướng, xác nhận phong cách vẽ, phê duyệt chi tiền, xem chuyển động, nghe âm thanh.
>
> Gọi Codex:
> codex exec --skip-git-repo-check -s read-only -i 参考图.png - < 提示词.txt
> Đầu prompt viết: Use your image generation tool to create exactly ONE image. Do not run shell commands.
> Ảnh vẽ xong nằm ở ~/.codex/generated_images/<session id trong log>/.
>
> Gọi Seedance:
> POST https://ark.cn-beijing.volces.com/api/v3/contents/generations/tasks
> key nằm trong biến môi trường ARK_API_KEY, không được in ra. Định dạng request tra tài liệu Volcano Ark.
> Chọn mô hình doubao-seedance-2-5-260628 (720p khoảng ¥1.5/giây) hoặc doubao-seedance-2-0-mini-260615 (720p khoảng ¥0.5/giây), giá lấy hóa đơn làm chuẩn.
>
> Nguyên tắc chung: chặn lỗi trước khi tiêu tiền. Lỗi phát hiện được trong văn bản thì không để đến ảnh; lỗi phát hiện được trên ảnh thì không để đến video.
>
> Quy tắc:
> 1. Trước khi tôi xác nhận câu chuyện, không vẽ bất kỳ ảnh nào.
> 2. Trước khi tôi xác nhận phong cách vẽ, không vẽ cảnh quay chính thức.
> 3. Trước khi gửi tạo video, mở riêng một agent kiểm tra từng chi tiết của prompt và ảnh, nó chỉ bắt lỗi, không sửa file. Sau khi đạt, báo giá, tôi đồng ý mới gửi.
> 4. Video có vấn đề, trước tiên nghĩ xem có sửa bằng code được không, không sửa được mới quay lại, chỉ quay cảnh này.
> 5. Phiên bản mới lưu thành file mới, không ghi đè, không xóa file cũ.
> 6. Bạn không nhìn thấy chuyển động thật, cũng không nghe được âm thanh. Thứ chưa xem, chưa nghe phải nói rõ cho tôi.
> 7. Không nạp tiền, không mua hạn mức. API trả về nợ phí thì dừng, dựng thô các đoạn đã có cho tôi xem trước.

---

## Hai, toàn bộ quy trình từ một ý tưởng đến video hoàn chỉnh

### 1, từ một ý tưởng đến cốt truyện hoàn chỉnh

Trước hết, bạn muốn làm một video thì bản thân chắc chắn phải có một ý tưởng, tức là đại khái đây là câu chuyện như thế nào, cốt truyện đại khái ra sao. Sau đó bạn kể ý tưởng hoặc cốt truyện sơ bộ này cho AI nghe, không cần quá chi tiết, rồi trò chuyện với AI, để nó giúp bạn hoàn thiện cốt truyện, cho đến khi chốt được cốt truyện hoàn chỉnh và mạch truyện.

Sau đó tôi cho rằng một câu chuyện hay hoàn chỉnh thật ra có tiêu chuẩn, ít nhất cần đáp ứng mấy yêu cầu sau:

1.1, câu chuyện phải hợp logic thực tế

Sau khi viết xong bản thảo đầu tiên của câu chuyện, mỗi bước ngoặt đều phải truy hỏi theo thực tế một lượt: tại sao lại như vậy? Đồ vật từ đâu ra? Có với tới được không? Ngoài đời thật sự sẽ như vậy sao? Trừ khi video bạn làm vốn không cần xét logic thực tế.

1.2, có thể nói rõ bằng một câu mình muốn biểu đạt điều gì

Viết xong tự hỏi: bộ phim này rốt cuộc muốn nói gì? Cốt truyện thiết kế tốt nhất ở chỗ nào? Nếu chính mình cũng không nói ra được, bộ phim này rất có thể cốt truyện nhạt nhẽo, trường hợp này thì sửa lại.

1.3, ngay từ đầu phải cuốn người xem

Bây giờ chúng ta xem một video, xem vài giây là có thể lướt qua luôn, nên khung hình bắt mắt nhất phải đặt ở phía trước.

1.4, phản ứng của người xung quanh phải giống người thật

Đây thật ra là một điểm rất quan trọng. Nên viết mỗi miếng hài hoặc bước ngoặt trong cốt truyện thành 3 đoạn: vấn đề → nhân vật chính giải quyết thế nào → người xung quanh phản ứng ra sao.

Đặc biệt chú ý phản ứng phải có trước có sau. Kiểu mấy người cùng một giây giơ tay, nhìn là biết do mô hình làm, ngoài đời không thể xuất hiện mấy người cùng lúc giơ tay, rất không thật.

![](image_04.jpg)

Còn vài chi tiết cũng cần chú ý, ví dụ khi người thật giật mình, cơ thể sẽ co lại phía sau.

1.5, khung hình cốt truyện thiết kế ra phải là thứ AI quay được, hoặc dễ quay ra.

Video AI có một số điểm yếu cố định, ví dụ: nhân vật đan chéo nhau, tay cầm đồ nhỏ, chữ viết, gương và hình phản chiếu, đặc điểm bất đối xứng trái-phải, đổi ánh sáng trong một cảnh, một người làm liên tiếp ba động tác, quay từ trên xuống không thấy mặt, quá nhiều nhân vật phụ. Những khung hình này đều rất dễ phải gacha, tức là không dễ đạt ngay trong một lần, nên ngay từ bước đầu viết câu chuyện phải cố tránh.

Còn cấu trúc câu chuyện cũng phải cân nhắc. Ưu tiên nhất là dạng từng đoạn, đây là ổn định nhất, vì giữa các cảnh không cần nối diễn xuất. Còn cấu trúc cốt truyện dạng liên tục thì cảm giác là dễ lộ sơ hở nhất, cũng cần chú ý hơn đến kết nối giữa mỗi đoạn.

Tương tự, tôi đã sắp xếp thành prompt, gửi thẳng cho AI:

```
我想做的片子：[一句话，或者我的初步剧情]。片长：[秒]。
配歌：[歌名、时长、BPM；不配歌就删掉]。
参考片：[有就写，没有就删掉]。

先帮我把这个想法完善成一个完整的故事。有不清楚的地方就问我，我们一起聊，等我确认了再往下写。
故事结构首选片段式，因为每个镜头之间都不用接戏，最稳。连贯式最容易穿帮，除非我要求，否则不要用。

故事确定以后，展开成逐镜头的故事，要满足下面这些要求：
1. 符合现实逻辑。每个转折都按现实追问一遍：为什么会这样？东西从哪来？够得着吗？现实里真会这样吗？
2. 能用一句话说清想表达什么。先把这句话写出来，说不出来就说明故事还要改。
3. 开头就要抓人。最抓眼球的画面放在前面，写清楚第几秒出现什么。
4. 旁人的反应要像真人。每个包袱或者转折都分 3 段写：问题 → 主角怎么解决 → 旁人什么反应。反应要有先后，不能几个人同一秒做同一个动作。细节也要真实，比如人吃惊时身体会往后缩。
5. 要让 AI 拍得出来。避开这些弱点：人物交叉、手拿小东西、文字、镜子和倒影、左右不对称的特征、一个镜头里换光、一个人连做三个动作、俯拍看不到脸、配角太多。

如果配歌，转折对副歌，关键动作对重拍。
```

> **Bản dịch prompt:**
>
> Bộ phim tôi muốn làm: [một câu, hoặc cốt truyện sơ bộ của tôi]. Độ dài phim: [giây].
> Bài hát kèm theo: [tên bài, thời lượng, BPM; không kèm bài hát thì xóa].
> Phim tham khảo: [có thì viết, không có thì xóa].
>
> Trước tiên giúp tôi hoàn thiện ý tưởng này thành một câu chuyện hoàn chỉnh. Chỗ nào chưa rõ thì hỏi tôi, chúng ta cùng trò chuyện, đợi tôi xác nhận rồi mới viết tiếp.
> Cấu trúc câu chuyện ưu tiên dạng từng đoạn, vì giữa các cảnh không cần nối diễn xuất, ổn định nhất. Dạng liên tục dễ lộ sơ hở nhất, trừ khi tôi yêu cầu, nếu không đừng dùng.
>
> Sau khi xác định câu chuyện, triển khai thành câu chuyện theo từng cảnh, phải đáp ứng những yêu cầu sau:
> 1. Hợp logic thực tế. Mỗi bước ngoặt đều truy hỏi theo thực tế một lượt: tại sao lại như vậy? Đồ vật từ đâu ra? Có với tới được không? Ngoài đời thật sự sẽ như vậy sao?
> 2. Có thể nói rõ bằng một câu muốn biểu đạt điều gì. Viết câu này ra trước, không nói ra được thì chứng tỏ câu chuyện còn phải sửa.
> 3. Ngay từ đầu phải cuốn người xem. Khung hình bắt mắt nhất đặt ở phía trước, viết rõ giây thứ mấy xuất hiện gì.
> 4. Phản ứng của người xung quanh phải giống người thật. Mỗi miếng hài hoặc bước ngoặt đều viết thành 3 đoạn: vấn đề → nhân vật chính giải quyết thế nào → người xung quanh phản ứng ra sao. Phản ứng phải có trước có sau, không thể mấy người cùng một giây làm cùng một động tác. Chi tiết cũng phải thật, ví dụ khi người ta giật mình, cơ thể sẽ co lại phía sau.
> 5. Phải để AI quay ra được. Tránh những điểm yếu này: nhân vật đan chéo nhau, tay cầm đồ nhỏ, chữ viết, gương và hình phản chiếu, đặc điểm bất đối xứng trái-phải, đổi ánh sáng trong một cảnh, một người làm liên tiếp ba động tác, quay từ trên xuống không thấy mặt, quá nhiều nhân vật phụ.
>
> Nếu kèm bài hát, bước ngoặt khớp điệp khúc, động tác quan trọng khớp nhịp mạnh.

Đến lúc này, câu chuyện của bạn hẳn cũng gần chốt xong rồi, nhưng vẫn chưa thể bắt đầu bước tiếp theo.

Rất nên lúc này mở thêm một agent khác để kiểm tra lại câu chuyện này. Cứ nói thẳng với Claude “mở mới một agent để kiểm tra câu chuyện này” là được. Nhớ chỉ đưa câu chuyện đã chốt cho nó kiểm tra, mọi file khác đều không đưa.

Chủ yếu vì agent chính đã trò chuyện với bạn rất lâu, nó biết bạn muốn nói gì, khi xem câu chuyện sẽ tự động tưởng tượng bổ sung. Còn agent mới mở thì không biết gì cả, giống khán giả lần đầu xem phim, chỗ nào xem không hiểu chứng tỏ chỗ đó thật sự chưa kể rõ, điều này rất có ích cho việc sửa cốt truyện haha.

Các bước kiểm tra ở mấy bước sau cũng vậy, chỉ đưa câu chuyện cho nó, không đưa bất kỳ kết luận nào, để nó xem một lượt theo yêu cầu và đưa ra kết luận sửa đổi.

Có thể dùng prompt này:

```
这是一支短片的逐镜头故事。你是第一次看，只负责挑错，不改文件。
1. 只按镜头顺序读，先写出你看懂的故事。
2. 按顺序追问每个转折：为什么会这样？东西从哪来？够得着吗？现实里真会这样吗？
3. 能用一句话说清想表达什么吗？
4. 开头抓人吗？最抓眼球的画面放在前面了吗？
5. 旁人的反应像真人吗？有没有先后？
6. 哪些镜头 AI 视频模型容易拍错？（人物交叉、手拿小东西、文字、镜子和倒影、左右不对称的特征、一个镜头里换光、一个人连做三个动作、俯拍看不到脸、配角太多）
每条写：镜头、问题、建议改法。没把握的写“可能”。最后写“通过”或“不通过”。
```

> **Bản dịch prompt:**
>
> Đây là câu chuyện theo từng cảnh của một phim ngắn. Bạn xem lần đầu, chỉ phụ trách bắt lỗi, không sửa file.
> 1. Chỉ đọc theo thứ tự cảnh, trước tiên viết ra câu chuyện bạn hiểu được.
> 2. Truy hỏi từng bước ngoặt theo thứ tự: tại sao lại như vậy? Đồ vật từ đâu ra? Có với tới được không? Ngoài đời thật sự sẽ như vậy sao?
> 3. Có thể nói rõ bằng một câu muốn biểu đạt điều gì không?
> 4. Mở đầu có cuốn người xem không? Khung hình bắt mắt nhất đã đặt ở phía trước chưa?
> 5. Phản ứng của người xung quanh có giống người thật không? Có trước có sau không?
> 6. Những cảnh nào mô hình video AI dễ quay sai? (nhân vật đan chéo nhau, tay cầm đồ nhỏ, chữ viết, gương và hình phản chiếu, đặc điểm bất đối xứng trái-phải, đổi ánh sáng trong một cảnh, một người làm liên tiếp ba động tác, quay từ trên xuống không thấy mặt, quá nhiều nhân vật phụ)
> Mỗi mục viết: cảnh, vấn đề, cách sửa đề xuất. Chỗ không chắc thì viết “có thể”. Cuối cùng viết “đạt” hoặc “không đạt”.

Đợi bước này cũng hoàn thành, bước viết cốt truyện hoàn chỉnh mới có thể chốt hẳn.

### 2, storyboard: chốt ngôn ngữ cảnh quay, bố cục và phối màu

Đây là bước quan trọng nhất trong toàn bộ công tác chuẩn bị tiền kỳ, vì nó quyết định chất lượng của video này. Tôi thậm chí thấy bố cục và phối màu còn quan trọng hơn cốt truyện.

Câu chuyện hay đến mấy mà cảnh quay không thiết kế tốt, khung hình sẽ rất nhạt.

Nhưng ngôn ngữ cảnh quay, với nhiều người, thật ra rất khó mô tả trực tiếp bằng lời. Đẩy, kéo, lia ngang, đặt máy quay đều là những thứ rất chuyên môn. Nếu mô tả không rõ thì làm sao?

Cách hiệu quả nhất là tìm phim tham khảo. Chưa ăn thịt heo thì chưa thấy heo chạy sao!

Sau đó để Claude xem phim tham khảo theo từng khung hình, để nó đo vị trí máy quay, tỷ lệ vào-ra khung hình này nọ, rồi học và bắt chước.

Không có phim tham khảo cũng không sao, cứ để Claude tự nghĩ theo những yêu cầu dưới đây.

Nhưng mỗi cảnh đều phải viết rõ: cỡ cảnh, vị trí máy quay, chuyển động máy quay, ai đi về đâu (viết trái-phải của khung hình), dựa vào biểu cảm nào để đẩy câu chuyện, chuyển sang cảnh tiếp theo thế nào.

Cụ thể có thể tham khảo những yêu cầu dưới đây:

2.1, mỗi cảnh đổi góc máy

Kinh nghiệm của tôi là toàn phim quay ngang tầm mắt từ chính diện tối đa hai lần, còn lại dùng quay từ trên xuống, quay từ dưới lên, từ phía sau, qua vai, quay xuyên qua đồ vật, những vị trí máy như vậy để quay.

Vị trí máy càng nhiều, khung hình càng phong phú.

2.2, trong khung hình phải luôn có thứ gì đó đang chuyển động

Nếu trong một cảnh người đứng yên không động, đồ vật cũng không động, khán giả nhìn vào sẽ như đang xem một bức ảnh,

đây chính là ý tôi nói khung hình chết.

Cho nên trong đa số cảnh, tốt nhất đều có người hoặc đồ vật từ ngoài khung hình đi vào, hoặc từ trong khung hình đi ra. Điều này đòi hỏi phải thiết kế rõ người trong mỗi cảnh đi thế nào.

Nếu người trong cảnh này chính là không đi lại, ví dụ thiết kế của cảnh này là anh ta cứ ngồi mãi, thì để thứ khác chuyển động, ví dụ một tờ giấy bay qua, hoặc người qua đường đi qua phía sau anh ta.

Còn một trường hợp nữa là máy quay từ đầu đến cuối không động, cái này gọi là máy quay cố định.

Nhưng tôi thấy máy quay cố định rất khó dùng, nếu dùng không tốt, khung hình rất dễ trở nên cứng nhắc, nên càng phải để người đi lại trong khung hình, ví dụ từ xa đi đến gần.

Ngoài ra cũng đừng liên tiếp mấy cảnh đều là khung hình cùng kích thước, ví dụ liên tiếp mấy cảnh đều quay toàn thân. Toàn thân, nửa thân, đặc tả mặt, những thứ này đều phải thay phiên nhau.

2.3, mỗi cảnh đều phải viết rõ cụ thể cái gì đang chuyển động

Trước khi viết mỗi cảnh, tự hỏi một câu: trong cảnh này rốt cuộc cái gì đang động? Có thể là máy quay đang động, có thể là tiêu điểm chuyển từ người này sang người khác, có thể là ánh sáng đang thay đổi, cũng có thể là trước ống kính có thứ gì bay qua, hoặc chỉ là một động tác nhỏ của nhân vật, ví dụ tay run.

Trong những thứ này ít nhất phải có một thứ. Nếu một thứ cũng không viết ra được, chứng tỏ cảnh này chưa nghĩ kỹ, phải nghĩ lại.

Nhưng cũng không phải động càng nhiều càng tốt, toàn phim cứ rung mãi, động mãi cũng không được.

Chỗ cần động thì động, chỗ cần tĩnh thì tĩnh, như vậy mới có đối lập.

2.4, chuyển động máy quay phải có lý do, không thể động vì động.

Máy quay động một cái, nhất định là vì có thứ muốn cho khán giả xem. Thường dùng nhất có ba loại:

Loại thứ nhất là đi theo một đồ vật hoặc một nhân vật, ví dụ một lá thư bay đến đâu, ống kính theo đến đó.

Loại thứ hai là từ từ đẩy gần để đặc tả.

Loại thứ ba là ban đầu quay rất gần, rồi từ từ kéo xa, từ gần đến xa.

2.5, chụp màn hình ở bất kỳ giây nào cũng phải đẹp

Phim dừng ở bất kỳ giây nào, ảnh chụp ra đều phải đẹp.

Cách đơn giản nhất là dùng phương pháp bố cục tỷ lệ vàng. Nói đơn giản là để đầu hoặc mắt của người rơi vào vị trí khoảng 38% hoặc 62% tính từ trái sang phải của khung hình, chứ không đặt ở chính giữa khung hình. Không hiểu cũng không sao, nói với AI của bạn là cố dùng bố cục tỷ lệ vàng là được.

![](image_05.jpg)

2.6, phối màu phải thiết kế riêng

Phối màu đừng giao cho mô hình tự phát huy, phải xác định xong trước khi vẽ bức ảnh đầu tiên.

Phần này cứ theo sở thích của mình.

Ở đây có một mẹo nhỏ: sau khi thiết kế xong phối màu, nhất định phải để Claude liệt kê riêng mỗi trường đoạn dùng màu gì thành một bảng màu.

Cuối cùng chuyển khung hình thành đen trắng cho Claude xem một lượt. Nếu chuyển thành đen trắng rồi mà người và nền không phân biệt được, chứng tỏ độ tương phản sáng-tối không rõ, lúc này phải chỉnh lại phối màu.

Những yêu cầu này tôi cũng sắp xếp thành prompt:

```
把定稿的故事写成分镜表。每个镜头一行，写清楚：片中时间（配歌就按小节算）、生成秒数（片中时长向上取整，尽量多留 0.5 秒）、景别、机位、运镜、谁往哪走（写画面的左右）、靠什么表情推进、这个镜头是什么在动、怎么转到下一个镜头。

如果有参考片，先逐帧看参考片，把机位、进出画比例这些都量出来，然后学习模仿。没有参考片就按下面的要求自己构思。

要求：
1. 每个镜头换角度。全片平视正面最多两次，其余用俯拍、仰拍、从背后、过肩、透过东西拍。
2. 画面里要一直有东西在动。大多数镜头都要有人或者东西走进画面，或者走出画面。人不走动的镜头，就让别的东西动起来，比如飘过去的一张纸，或者身后走过的路人。固定机位更要让人在画面里走动，比如从远处走到近处。
3. 不要连着好几个镜头都是一样大小的画面，全身、半身、脸部特写要换着来。
4. 每个镜头都要写清楚是什么在动：摄影机、焦点、光线、镜头前面飘过的东西，或者人物的小动作，至少要有一样。也不要一直动，该动的地方动，该静的地方静。
5. 镜头运动要有理由：跟着一个东西走，慢慢推近给特写，或者从近处慢慢拉远。
6. 每一秒截图都要好看。人的头或者眼睛落在画面从左往右大约 38% 或者 62% 的位置，不要放在正中间。

配色要单独设计，在画第一张图之前定好。我想要的配色：[我的喜好；没想好就给我几个方案选]。
把每一场用什么颜色单独列成一张色表。

最后用代码给每个镜头画一张 1920×1080 的色块草图，标出 38% 和 62% 的位置和主要的东西，拼成一张总表给我确认。再把草图转成黑白看一遍，如果人和背景区分不开，就说明明暗对比不明显，要重新调配色。
```

> **Bản dịch prompt:**
>
> Viết câu chuyện đã chốt thành bảng storyboard. Mỗi cảnh một dòng, viết rõ: thời gian trong phim (kèm bài hát thì tính theo ô nhịp), số giây tạo (thời lượng trong phim làm tròn lên, cố để dư thêm 0.5 giây), cỡ cảnh, vị trí máy quay, chuyển động máy quay, ai đi về đâu (viết trái-phải của khung hình), dựa vào biểu cảm nào để đẩy câu chuyện, cảnh này cái gì đang động, chuyển sang cảnh tiếp theo thế nào.
>
> Nếu có phim tham khảo, trước tiên xem phim tham khảo theo từng khung hình, đo vị trí máy quay, tỷ lệ vào-ra khung hình này nọ, rồi học và bắt chước. Không có phim tham khảo thì tự nghĩ theo những yêu cầu dưới đây.
>
> Yêu cầu:
> 1. Mỗi cảnh đổi góc máy. Toàn phim quay ngang tầm mắt từ chính diện tối đa hai lần, còn lại dùng quay từ trên xuống, quay từ dưới lên, từ phía sau, qua vai, quay xuyên qua đồ vật.
> 2. Trong khung hình phải luôn có thứ gì đó đang chuyển động. Đa số cảnh đều phải có người hoặc đồ vật đi vào khung hình, hoặc đi ra khỏi khung hình. Cảnh người không đi lại thì để thứ khác chuyển động, ví dụ một tờ giấy bay qua, hoặc người qua đường đi qua phía sau. Máy quay cố định càng phải để người đi lại trong khung hình, ví dụ từ xa đi đến gần.
> 3. Đừng liên tiếp mấy cảnh đều là khung hình cùng kích thước, toàn thân, nửa thân, đặc tả mặt phải thay phiên nhau.
> 4. Mỗi cảnh đều phải viết rõ cái gì đang động: máy quay, tiêu điểm, ánh sáng, thứ bay qua trước ống kính, hoặc động tác nhỏ của nhân vật, ít nhất phải có một thứ. Cũng đừng động mãi, chỗ cần động thì động, chỗ cần tĩnh thì tĩnh.
> 5. Chuyển động máy quay phải có lý do: đi theo một đồ vật, từ từ đẩy gần để đặc tả, hoặc từ gần từ từ kéo xa.
> 6. Chụp màn hình ở bất kỳ giây nào cũng phải đẹp. Đầu hoặc mắt của người rơi vào vị trí khoảng 38% hoặc 62% tính từ trái sang phải của khung hình, đừng đặt ở chính giữa.
>
> Phối màu phải thiết kế riêng, chốt xong trước khi vẽ bức ảnh đầu tiên. Phối màu tôi muốn: [sở thích của tôi; chưa nghĩ ra thì đưa mấy phương án cho tôi chọn].
> Liệt kê riêng mỗi trường đoạn dùng màu gì thành một bảng màu.
>
> Cuối cùng dùng code vẽ cho mỗi cảnh một bản phác thảo khối màu 1920×1080, đánh dấu vị trí 38% và 62% cùng những thứ chính, ghép thành một bảng tổng cho tôi xác nhận. Rồi chuyển bản phác thảo thành đen trắng xem một lượt, nếu người và nền không phân biệt được, chứng tỏ độ tương phản sáng-tối không rõ, phải chỉnh lại phối màu.

### 3, chốt phong cách vẽ, vẽ ảnh thiết kế

Sau khi chốt storyboard, tiếp theo là xác định phong cách vẽ.

Phong cách vẽ chính là phong cách hội họa của bộ phim hoạt hình này. Ví dụ phim hoạt hình của Miyazaki là vẽ tay, mềm mại, màu sắc ấm áp kiểu vậy.

Cũng có phong cách đường nét đơn giản, giống cắt giấy, hoặc phong cách tả thực, nhìn khá giống ảnh thật, rồi còn kiểu hoạt hình Mỹ, cảm giác đường nét vẽ tay.

Phần này vẫn là có ảnh tham khảo thì tốt nhất, gửi cho AI là được.

Bước này do Claude phụ trách viết prompt, Codex phụ trách vẽ, chúng ta chỉ phụ trách xem có phải phong cách mình muốn không.

Sau khi chốt phong cách vẽ, vẽ cho mỗi nhân vật và đạo cụ cố định một ảnh thiết kế.

Thông thường là mặt chính diện, mặt nghiêng và mấy biểu cảm của người này. Bước này tương đương với chốt diện mạo của anh ta.

Những thứ cố định trên người nhân vật nhất định phải viết rõ vị trí, ví dụ hình xăm ở cánh tay trái, nếu không sau này vị trí hình xăm trong mỗi ảnh đều có thể khác nhau.

### 4, tạo ảnh khung hình đầu-cuối của mỗi đoạn video

Sau khi xác định phong cách vẽ và ảnh thiết kế, có thể bắt đầu vẽ khung hình đầu-cuối của mỗi cảnh.

Khung hình đầu-cuối chính là khung hình đầu tiên và khung hình cuối cùng của cảnh này.

![](image_06.jpg)

Đây là bước then chốt nhất để giảm tỷ lệ gacha.

Vì nếu chỉ dựa vào văn bản để tạo video, mô hình rất dễ mắc lỗi logic.

Hơn nữa có những thứ, ví dụ mưa, mũ, hình xăm, chỉ viết trong văn bản thì hoàn toàn không được, thường quay một lúc là biến mất, nên những đồ vật nhỏ này bắt buộc phải vẽ cả ở khung hình đầu và khung hình cuối mới ổn định.

Khi vẽ, làm theo thứ tự này:

- Đừng vừa vào đã vẽ ngay, để AI viết ra khung hình đầu của mỗi cảnh vẽ gì, khung hình cuối vẽ gì, ở giữa xảy ra chuyện gì, để agent kiểm tra duyệt qua rồi mới vẽ, như vậy tiết kiệm được rất nhiều hạn mức Codex. (Một chuyện rất vô lý là từ khi OpenAI gộp hạn mức, tôi cảm thấy tạo không được mấy ảnh là hết hạn mức rồi)

- Vẽ trước bức có nhiều nội dung nhất, thường là khung hình cuối, rồi sửa trên khung hình cuối để ra khung hình đầu, như vậy bảo đảm vị trí máy quay và bố cục của hai ảnh giống nhau.

- Vẽ cảnh cùng địa điểm, cùng vị trí máy quay, cứ sửa trực tiếp trên ảnh trước, không cần vẽ lại, Codex hỗ trợ sửa cục bộ ảnh.

- Nếu thiết kế chuyển động của cảnh là từ từ đẩy gần, khung hình cuối có thể cắt trực tiếp một miếng từ khung hình đầu rồi phóng to. Vì nếu bố cục khung hình đầu và khung hình cuối hoàn toàn giống nhau, cảnh này tương đương với không động, khi tạo video sẽ không có hiệu quả từ từ đẩy vào.

- Ảnh Codex tạo ra chưa chắc đúng 16:9, trước khi gửi cho Seedance phải kiểm tra một lượt, có vấn đề phải để AI cắt sẵn từ trước, kích thước khung hình đầu và khung hình cuối cũng phải giữ giống nhau.

Còn những chỗ này rất dễ sai, vẽ xong cũng phải để AI kiểm tra một lượt. Tôi sắp xếp thành prompt, gửi cho AI, để nó kiểm tra theo đó:

```
首尾帧画完了，帮我按下面这些逐条检查，每张图都要放大看。有问题就告诉我是哪张图、哪里不对，我同意了再改。
材料：[首帧]、[尾帧]、[设定图]、[这个镜头的分镜]

1. 动作要用到的东西，首帧里必须有。比如后面要拿杯子，首帧里就要看得到杯子，否则杯子会凭空冒出来。
2. 别人的反应要提前摆好。一段视频就是一个镜头，没法中途切过去拍别人，所以首帧里要安排好：一个人在前面做事，另一个人在后面，脸朝着镜头。
3. 很多人一起出现时，不能摆同一个姿势，不然模型会让所有人同时动。
4. 给动作留出空间。东西要落到、飘到的地方要提前空出来，人的头顶也要留点空。
5. 风往哪边吹要统一，不能围巾往左飘，床单却往右飘。
6. 缩小到手机大小看一遍，远处的人太小、看不清就要改。
7. 放大看有没有多余的东西，比如多一个水壶，或者多一条奇怪的细线。
8. 把首帧和尾帧叠在一起看有没有错位。不该变的地方两张图必须一样。比如墙的颜色不一样，视频里墙就会慢慢变色；杯子大了一点，视频里杯子就会慢慢变大。

要改图的时候注意两点：
- Codex 就算只改一小块，也会把整张图重新处理一遍。所以只改一小块时，要把改好的那一块贴回原图。
- Codex 的额度用完了就等它恢复，不要买额度，也不要一次同时画太多张。
```

> **Bản dịch prompt:**
>
> Khung hình đầu-cuối vẽ xong rồi, giúp tôi kiểm tra từng mục theo những điều dưới đây, mỗi ảnh đều phải phóng to xem. Có vấn đề thì nói cho tôi biết là ảnh nào, chỗ nào không đúng, tôi đồng ý rồi mới sửa.
> Tài liệu: [khung hình đầu], [khung hình cuối], [ảnh thiết kế], [storyboard của cảnh này]
>
> 1. Đồ vật động tác sẽ dùng đến, trong khung hình đầu bắt buộc phải có. Ví dụ sau đó sẽ cầm cốc, trong khung hình đầu phải nhìn thấy cốc, nếu không cốc sẽ tự nhiên xuất hiện từ hư không.
> 2. Phản ứng của người khác phải bày sẵn từ trước. Một đoạn video là một cảnh, không thể giữa chừng cắt sang quay người khác, nên trong khung hình đầu phải sắp xếp sẵn: một người ở phía trước làm việc, một người khác ở phía sau, mặt hướng về ống kính.
> 3. Khi nhiều người cùng xuất hiện, không thể bày cùng một tư thế, nếu không mô hình sẽ để mọi người cùng lúc chuyển động.
> 4. Để lại không gian cho động tác. Chỗ đồ vật sẽ rơi xuống, bay đến phải để trống từ trước, trên đỉnh đầu người cũng phải để lại chút khoảng trống.
> 5. Gió thổi về phía nào phải thống nhất, không thể khăn quàng bay sang trái, ga giường lại bay sang phải.
> 6. Thu nhỏ đến kích thước điện thoại xem một lượt, người ở xa quá nhỏ, nhìn không rõ thì phải sửa.
> 7. Phóng to xem có đồ vật thừa không, ví dụ thừa một ấm nước, hoặc thừa một đường mảnh kỳ lạ.
> 8. Chồng khung hình đầu và khung hình cuối lên nhau xem có lệch vị trí không. Chỗ không nên thay đổi, hai ảnh bắt buộc phải giống nhau. Ví dụ màu tường không giống nhau, trong video tường sẽ từ từ đổi màu; cốc to hơn một chút, trong video cốc sẽ từ từ to lên.
>
> Khi sửa ảnh chú ý hai điểm:
> - Codex dù chỉ sửa một miếng nhỏ cũng sẽ xử lý lại toàn bộ ảnh một lượt. Cho nên khi chỉ sửa một miếng nhỏ, phải dán miếng đã sửa xong trở lại ảnh gốc.
> - Hạn mức Codex dùng hết thì đợi nó khôi phục, đừng mua hạn mức, cũng đừng một lần vẽ quá nhiều ảnh cùng lúc.

### 5, viết prompt video, kiểm tra trước khi gửi

Sau khi vẽ xong khung hình đầu-cuối, có thể viết prompt video rồi.

Trước đây mỗi lần gặp khung hình tạo ra có vấn đề, tôi đều thấy là mô hình video không được, nhưng sau này tôi phát hiện nhiều lúc đều là vấn đề của prompt.

Cho nên xảy ra vấn đề phải nghi ngờ prompt trước, rồi mới nghi ngờ mô hình. Tất nhiên nghi ngờ cũng chẳng ích gì, vẫn phải ngoan ngoãn quay lại, nhưng dù thế nào cũng phải viết prompt cho thật chi tiết, kỹ lưỡng.

Ở đây tôi rất khuyến nghị cố định dùng prompt bảy đoạn, viết ra mỗi giây xảy ra chuyện gì:

```
[一句话写画风，比如：干净的现代 2D 手绘动画，平涂色块，线条利落，没有颗粒和纹理]。整段的画风、颜色、人物设计与首帧和尾帧完全一致。
整段 [X] 秒，[景别]，[机位]，[运镜；不动就写“不推不拉不摇，不切镜”]。
[人和东西在画面哪里，墙和光是什么颜色。要和首帧对得上]
[每个人的长相、衣服、固定道具，写死]

0–0.2 秒：画面完全静止，和首帧一模一样。
[每一段：谁做什么，表情怎么变，手放在哪、不能碰什么，往画面哪边]
最后 0.3 秒：所有人完全停住，画面与尾帧完全一致。
只有 [看得见原因的声音]。人物不说话。
画面里一直只有首帧这几个人和这些东西，脸和身形全程不变，一镜到底。画面干干净净，没有文字、字幕、水印。

```

> **Bản dịch prompt:**
>
> [một câu viết phong cách vẽ, ví dụ: hoạt hình vẽ tay 2D hiện đại sạch sẽ, mảng màu tô phẳng, đường nét dứt khoát, không hạt nhiễu và vân]. Phong cách vẽ, màu sắc, thiết kế nhân vật của toàn đoạn hoàn toàn nhất quán với khung hình đầu và khung hình cuối.
> Toàn đoạn [X] giây, [cỡ cảnh], [vị trí máy quay], [chuyển động máy quay; không động thì viết “không đẩy không kéo không lia, không cắt cảnh”].
> [người và đồ vật ở đâu trong khung hình, tường và ánh sáng màu gì. Phải khớp với khung hình đầu]
> [diện mạo, quần áo, đạo cụ cố định của mỗi người, viết cố định]
>
> 0–0.2 giây: khung hình hoàn toàn tĩnh, giống hệt khung hình đầu.
> [mỗi đoạn: ai làm gì, biểu cảm thay đổi thế nào, tay đặt ở đâu, không được chạm vào gì, về phía nào của khung hình]
> 0.3 giây cuối: mọi người hoàn toàn dừng lại, khung hình hoàn toàn nhất quán với khung hình cuối.
> Chỉ có [âm thanh nhìn thấy được nguyên nhân]. Nhân vật không nói chuyện.
> Trong khung hình luôn chỉ có mấy người và những đồ vật này của khung hình đầu, mặt và dáng người suốt quá trình không đổi, một cảnh quay đến cùng. Khung hình sạch sẽ, không chữ viết, phụ đề, watermark.

Bảng dưới đây là những lỗi mô hình dễ mắc nhất, và cách viết hữu ích tôi đã thử, khi viết prompt có thể đối chiếu kiểm tra:

| Lỗi mô hình dễ mắc | Nên viết thế nào |
| --- | --- |
| Một đám người cùng lúc làm cùng một động tác | Viết rõ ai trước ai sau: “Bố đầu tiên…… qua một hai giây bà mới…… bé gái cuối cùng……”, khung hình đầu cũng đừng bày cùng một tư thế |
| Việc vốn nên do gió làm, người tự tay làm, ví dụ người đưa thư dùng tay mở túi thư | Viết rõ nguyên nhân, rồi viết thêm “hai tay từ đầu đến cuối đều không chạm vào túi thư” |
| Mây, mặt trăng, thực vật mọc mắt và miệng | Đừng viết “mây hoạt hình”, phải viết “mây tích xám trắng bồng bềnh, chỉ có vân và bóng giống bông”, động tác cũng chỉ viết nó di chuyển thế nào |
| Người đi ngược hướng | Hướng phải viết theo khung hình: “đi về phía trái khung hình, bước qua cửa tiệm bên trái” |
| Một câu có hai nghĩa, ví dụ viết “ông già phía sau cửa sổ”, kết quả trong xe xuất hiện người | Viết cụ thể hơn: “trong ô cửa của ngôi nhà đá ở góc trên bên trái”, rồi thêm “ghế lái luôn trống” |
| Số lượng đồ vật thay đổi | Viết thẳng số lượng ra: “chỉ có một phong bì vàng, sau đó trong lòng anh ta toàn là phong bì trắng” |
| Viết “đừng thế nào” thường không có tác dụng, ví dụ viết “vòi ấm không ra nước” vẫn ra nước | Cố đổi thành cách nói khẳng định: “trong khung hình luôn chỉ có mấy người này của khung hình đầu” |
| Mô hình sẽ tự liên tưởng cách dùng đạo cụ, ví dụ ấm luôn ra nước | Dứt khoát không để đạo cụ này xuất hiện trong cảnh có động tác |
| Đồ vật tự nhiên xuất hiện từ hư không | Chỉ dùng đồ vật đã có trong khung hình đầu |
| Đồ vật đột nhiên bay đi hoặc dịch chuyển tức thời | Viết rõ nó động thế nào: “trượt ra sau dọc theo sau đầu, đỡ lấy, đội lại lên đầu” |
| Mưa, mũ, hình xăm quay một lúc là biến mất | Vẽ cả ở khung hình đầu và khung hình cuối |
| Tia chớp vẽ quá tả thực | Viết “trong mây lóe một ánh sáng trắng”, rồi cắt bỏ phần đầu |
| Một cảnh quá nhiều động tác là loạn | Mỗi cảnh chỉ viết một hai động tác chính |
| Thời gian động tác không giống như đã viết | Thời gian viết ra chỉ tính là gần đúng, để dư thêm chút thời gian, hậu kỳ lại dùng dựng phim và thay đổi tốc độ để khớp nhịp |
| Ống kính đẩy không rõ như đã viết | Hậu kỳ để Claude dùng code đẩy thêm một chút |
| Miệng người tự động | Viết rõ “nhân vật không nói chuyện”, vẫn động thì dùng code sửa |
| Viết “không có nhạc” vẫn lẫn nhạc vào (Seedance 2.5) | Âm thanh kèm theo đoạn phim không dùng, hậu kỳ thêm riêng |
| Mấy khung hình cuối đột nhiên nhảy đến dáng vẻ khung hình cuối (Seedance 2.5) | Hậu kỳ chọn một khung hình không có vấn đề, phía sau đều dừng ở khung hình này |
| Khung hình đầu tiên đặc biệt sắc nét (Seedance 2.5) | Bỏ thẳng khung hình này đi |
| Video càng về sau càng tối càng lạnh (Seedance 2.0 mini) | Mỗi video đều chỉnh màu trở lại theo khung hình đầu của chính nó |

Còn một cách tôi thường dùng là: trước khi gửi mỗi video, đều phải mở riêng một agent, đối chiếu kiểm tra từng chi tiết của prompt và ảnh một lượt. Nó kiểm tra đạt rồi mới có thể gửi cho Seedance.

Bước này rất hữu ích, tôi dùng cách này đã tra ra rất nhiều vấn đề, ví dụ cốc trong hai ảnh chênh nhau 13% về kích thước, vành mũ một ảnh có một ảnh không, trái-phải viết ngược.

Đây cũng là nguyên nhân tỷ lệ gacha của tôi cực thấp.

Prompt kiểm tra trước khi gửi, mở mới một agent gửi cho nó:

```
你是审核，只读不改。这个镜头马上要提交视频生成，花的是真钱。
材料：[提示词文件]、[首帧]、[尾帧]、[设定图]、[分镜表]、[配色规则]。
逐项核对，放大看图：
1. 提示词的每句话和两张图对得上吗？（位置、左右、颜色、人数、道具数量、衣服、表情）
2. 两张图的机位、大小、背景一致吗？
3. 和设定图、配色规则、前后镜头对得上吗？
4. 动作现实吗？每个动作的原因写了吗？手放在哪？
5. 模型可能在哪里出错？（同时动作、凭空出现、长脸、走反方向、歧义词）
最后只写“通过”或“不通过”。不通过就逐条列出要改什么。
```

> **Bản dịch prompt:**
>
> Bạn là người kiểm tra, chỉ đọc không sửa. Cảnh này sắp gửi tạo video, tiêu là tiền thật.
> Tài liệu: [file prompt], [khung hình đầu], [khung hình cuối], [ảnh thiết kế], [bảng storyboard], [quy tắc phối màu].
> Đối chiếu từng mục, phóng to xem ảnh:
> 1. Mỗi câu trong prompt có khớp với hai ảnh không? (vị trí, trái-phải, màu sắc, số người, số lượng đạo cụ, quần áo, biểu cảm)
> 2. Vị trí máy quay, kích thước, nền của hai ảnh có nhất quán không?
> 3. Có khớp với ảnh thiết kế, quy tắc phối màu, cảnh trước và sau không?
> 4. Động tác có thực tế không? Nguyên nhân của mỗi động tác đã viết chưa? Tay đặt ở đâu?
> 5. Mô hình có thể sai ở đâu? (động tác cùng lúc, xuất hiện từ hư không, mọc mặt, đi ngược hướng, từ đa nghĩa)
> Cuối cùng chỉ viết “đạt” hoặc “không đạt”. Không đạt thì liệt kê từng mục cần sửa gì.

### 6, tạo video

Bước này rất đơn giản, đều do AI tự động hoàn thành, chúng ta không cần lo.

Nhưng có vài mẹo nhỏ tiết kiệm tiền có thể gửi cho AI của bạn:

- Dùng 720p tạo, hậu kỳ lại phóng to lên 1080p.

- Không cần quay riêng phim thử, quay thẳng cảnh chính thức đầu tiên, nếu dùng được là lời rồi.

- Cách làm mới trước tiên lấy một hai cảnh khó nhất thử một chút, khả thi rồi mới gửi toàn bộ.

- Nghĩ rõ có dùng Seedance 2.5 không. Giá của nó khoảng gấp 3 lần 2.0 mini, ngân sách eo hẹp thì dùng 2.0 mini. (Tôi cảm thấy chỉ cần không phải cảnh đặc biệt phức tạp, rất thử thách năng lực mô hình, dùng 2.0 mini là đủ dùng rồi)

- Âm thanh phải nghe qua rồi mới dùng. Hiệu ứng âm thanh kèm theo của 2.0 mini thường dùng thẳng được. 2.5 dù viết “không có nhạc”, đôi khi vẫn lẫn nhạc vào, kiểu này đừng dùng nữa, hiệu ứng âm thanh hậu kỳ có thể thêm riêng.

Phát hiện vấn đề cũng đừng quay lại ngay, vì quay lại lại phải tốn tiền, có thể xem từ mấy mặt dưới đây có xử lý được không:

1. Có cắt bỏ được không? Nếu vấn đề chỉ xuất hiện ở mấy khung hình đầu hoặc cuối, cắt thẳng đi là được.

1. Có sửa bằng code được không? Để Claude thử viết code sửa, sửa không tốt rồi mới cân nhắc quay lại.

1. Nếu phải quay lại thì phải sửa prompt hoặc ảnh khung hình đầu-cuối trước, nếu không quay lại nguyên trạng một lần nữa, khả năng cao vẫn sai. Sau khi quay lại xong, đoạn cũ cũng đừng xóa. Đoạn mới quay lại chưa chắc tốt hơn đoạn cũ, giữ hết lại, cuối cùng đặt cùng nhau chọn, đều là quay bằng tiền, dùng được thì dùng hết.

### 7, ghép nối, chuyển cảnh, chỉnh màu, phóng to

Vì video của chúng ta tạo từng đoạn một, sau khi tạo xong phải bắt đầu ghép mỗi đoạn lại với nhau rồi tạo thành video hoàn chỉnh, sau đó thêm chuyển cảnh, chỉnh màu, phóng to này nọ.

Nên làm toàn bộ bằng code, để Claude làm là được.

Những thứ này tương tự sắp xếp thành prompt, gửi cho AI:

```
用代码做后期：
1. 转场：[哪一镜到哪一镜，用什么东西盖屏或带过去]。运动模糊切 8–16 份，半帧快门。
2. 调色：按故事分段。只调彩度和亮度，不动色相，强调色受保护，肤色不变。不加颗粒、柔光、暗角。
3. Seedance 的 mp4 按 BT.601 解码，中间文件用无损格式，交付标 BT.709。
4. 放大：720p 用 lanczos 放大到 1080p，加轻微锐化。不用整段插帧。
5. 按小节卡点：拍点只从原曲上测，不要在剪过的文件上测。
做完抽查切点前后 3 帧。
```

> **Bản dịch prompt:**
>
> Dùng code làm hậu kỳ:
> 1. Chuyển cảnh: [cảnh nào đến cảnh nào, dùng thứ gì che màn hình hoặc dẫn qua]. Motion blur cắt 8–16 phần, màn trập nửa khung hình.
> 2. Chỉnh màu: chia đoạn theo câu chuyện. Chỉ chỉnh độ bão hòa màu và độ sáng, không động đến sắc độ, màu nhấn được bảo vệ, màu da không đổi. Không thêm hạt nhiễu, ánh sáng mềm, tối góc.
> 3. mp4 của Seedance giải mã theo BT.601, file trung gian dùng định dạng lossless, bàn giao đánh dấu BT.709.
> 4. Phóng to: 720p dùng lanczos phóng to lên 1080p, thêm làm sắc nét nhẹ. Không nội suy khung hình toàn đoạn.
> 5. Khớp điểm theo ô nhịp: điểm nhịp chỉ đo từ bài hát gốc, đừng đo trên file đã cắt.
> Làm xong kiểm tra ngẫu nhiên 3 khung hình trước và sau điểm cắt.

### 8, kiểm tra toàn phim và bàn giao

Bước này là mở mới một agent kiểm tra, chỉ đưa thành phẩm cho nó, không nói cho nó bất kỳ kết luận nào, để nó như khán giả xem từ đầu một lượt.

Sau đó để AI viết một bản tổng kết, lưu kỹ phong cách vẽ, prompt, lỗi đã mắc, tức là tích lũy kinh nghiệm mỗi lần bạn làm video.

Prompt kiểm tra toàn phim, mở mới một agent gửi cho nó:

```
这是成片：[文件]。你第一次看，我不告诉你任何结论。
1. 全部解码，每镜取多张全分辨率帧，切点前后各取 3 帧。
2. 先写你看懂的故事，再列看不懂的地方。
3. 逐镜查：重复的动作、道具数量、穿帮、突跳、颜色跳变、脸变形、字的问题。
4. 明确写出你查不了的东西（动态手感、声音）。
每条写：时间、帧号、问题。分“硬伤”和“小问题”。
```

> **Bản dịch prompt:**
>
> Đây là thành phẩm: [file]. Bạn xem lần đầu, tôi không nói cho bạn bất kỳ kết luận nào.
> 1. Giải mã toàn bộ, mỗi cảnh lấy nhiều khung hình độ phân giải đầy đủ, trước và sau điểm cắt mỗi bên lấy 3 khung hình.
> 2. Trước tiên viết câu chuyện bạn hiểu được, rồi liệt kê chỗ xem không hiểu.
> 3. Kiểm tra từng cảnh: động tác lặp lại, số lượng đạo cụ, lộ sơ hở, nhảy đột ngột, màu nhảy biến, mặt biến dạng, vấn đề chữ viết.
> 4. Viết rõ thứ bạn không kiểm tra được (cảm giác chuyển động, âm thanh).
> Mỗi mục viết: thời gian, số khung hình, vấn đề. Chia thành “lỗi cứng” và “vấn đề nhỏ”.

## Cuối cùng chia sẻ thêm chế độ làm việc bốn luồng của tôi

Cái này chủ yếu nhắm vào Claude hoặc Codex, tức là đạo diễn.

Nói đơn giản là mở bốn agent cùng phối hợp để Claude làm tốt việc đạo diễn.

![](image_07.jpg)

Cụ thể là 4 agent dưới đây:

| Vai trò | Phụ trách việc gì |
| --- | --- |
| Người làm chính | Phụ trách mọi khâu sản xuất |
| Kiểm tra | Mỗi bước đều kiểm tra, trước khi gửi tạo video bắt buộc phải viết “đạt” |
| Giám sát | Liệt kê mọi lời tôi đã nói thành danh sách, theo dõi xem mọi người có quên không |
| Đại diện | Theo lựa chọn thường ngày của tôi thay tôi quyết định, trong ngân sách tôi đã đồng ý trước phê duyệt gửi đi |

Ba agent còn lại đều do Claude tự mở sub-agent, bạn chỉ cần gửi đoạn prompt dưới đây cho nó là được.

Prompt bốn luồng:

```
这支片子用四线程来做。你当主做，再开三个子 agent，四个一起配合，一直做到片子做完，或者账户欠费为止。
我说过的话在：[对话记录或者要求文件的路径；Claude Code 的记录在 ~/.claude/projects/ 下]。
总预算：¥[金额]。

分工：
- 主做：就是你，负责所有制作。
- 审核：开一个子 agent，只挑错，不改文件。每一步都要查，提交生成视频之前必须明确写“通过”。
- 监督：开一个子 agent，读完我说过的所有话，整理成要求清单。每一步都查有没有人忘了要求，包括你。
- 代理：开一个子 agent，读完我说过的所有话，整理成我的偏好。你和审核拿不准，或者要提交生成视频时，由它按我的偏好来决定，并写明依据和把握。它只能在总预算内批准提交，超过预算就停下来等我。

配合的顺序：
1. 你每做完一步，先交给审核，再交给监督。
2. 有分歧就交给代理决定。
3. 所有决定和花费都记进审核记录，我回来可以推翻任何决定。

不充值，不买额度。欠费就停，先把已有的片段粗剪出来给我看。
```

> **Bản dịch prompt:**
>
> Bộ phim này dùng bốn luồng để làm. Bạn làm người làm chính, rồi mở thêm ba sub-agent, bốn bên cùng phối hợp, làm mãi đến khi phim làm xong, hoặc tài khoản nợ phí thì thôi.
> Lời tôi đã nói nằm ở: [đường dẫn bản ghi cuộc trò chuyện hoặc file yêu cầu; bản ghi của Claude Code nằm dưới ~/.claude/projects/].
> Tổng ngân sách: ¥[số tiền].
>
> Phân công:
> - Người làm chính: chính là bạn, phụ trách mọi khâu sản xuất.
> - Kiểm tra: mở một sub-agent, chỉ bắt lỗi, không sửa file. Mỗi bước đều phải kiểm tra, trước khi gửi tạo video bắt buộc phải viết rõ “đạt”.
> - Giám sát: mở một sub-agent, đọc hết mọi lời tôi đã nói, sắp xếp thành danh sách yêu cầu. Mỗi bước đều kiểm tra có ai quên yêu cầu không, bao gồm cả bạn.
> - Đại diện: mở một sub-agent, đọc hết mọi lời tôi đã nói, sắp xếp thành sở thích của tôi. Khi bạn và người kiểm tra không chắc, hoặc cần gửi tạo video, do nó quyết định theo sở thích của tôi, và viết rõ căn cứ cùng mức chắc chắn. Nó chỉ có thể phê duyệt gửi đi trong tổng ngân sách, vượt ngân sách thì dừng lại đợi tôi.
>
> Thứ tự phối hợp:
> 1. Bạn mỗi khi làm xong một bước, trước tiên giao cho kiểm tra, rồi giao cho giám sát.
> 2. Có bất đồng thì giao cho đại diện quyết định.
> 3. Mọi quyết định và chi phí đều ghi vào bản ghi kiểm tra, tôi trở lại có thể lật lại bất kỳ quyết định nào.
>
> Không nạp tiền, không mua hạn mức. Nợ phí thì dừng, trước tiên dựng thô các đoạn đã có cho tôi xem.

---

Cuối cùng, tôi thấy làm video là một việc rất thú vị,

nhưng làm thế nào để làm tốt một bộ phim thật ra rất khó,

tôi cũng vẫn luôn học hỏi, hy vọng bài viết này có ích cho bạn.

Tôi là Eian, cảm ơn sự ủng hộ!
