# Bài khô vạn chữ｜Gemini 4 + Antigravity, chạy thông ra phim tự động từ 0 đến 1 (kèm lệnh Agent)

- **Tác giả:** Leaf Yeah! (@leaf_sanren)
- **Thời gian:** 2026-11-17 19:48:35 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/leaf_sanren/status/2122673250778194327
- **ID:** 2122673250778194327
- **Tương tác (lúc tải):** likes: 2,049, reposts: 264, replies: 111, quotes: 58, bookmarks: 4,585, impressions: 562,474
- **Loại:** X Article
- **Tiêu đề gốc:** 万字干货｜Gemini 4 + Antigravity，从 0 到 1 跑通全自动出片（附 Agent 指令）
- **Tiêu đề dịch:** Bài khô vạn chữ｜Gemini 4 + Antigravity, chạy thông ra phim tự động từ 0 đến 1 (kèm lệnh Agent)
- **Bookmark #:** 21/99
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Trung. Ba chỗ “Một lệnh phủi cho Antigravity” trong plain_text bị API để trống, đã chú thích tại chỗ. Ba khối lệnh giữ nguyên văn và kèm bản dịch tiếng Việt; thứ tự API (Flow, Gemini API, CLI) không trùng thứ tự ba đường trong bài. Tên model, công cụ, lệnh và đường dẫn giữ nguyên.


## Text đi kèm bài post

😮 Vắt kiệt quyền lợi gói Google Pro/Ultra!!
1. Không chỉ để Gemini 4 đảo ngược video,
2. còn để Antigravity “vét lông cừu” hết gói đăng ký Google, không tốn thêm tiền vẫn tự sinh video kiểu ăn khách https://t.co/p4yyEXh4PA

## Nội dung bài (bản dịch đầy đủ)

Nhiều người không biết: Antigravity thực ra không sinh được video.
Bài trước tôi viết nó có thể suy ngược prompt của video ăn khách; cuối bài than một câu: cả họ nhà Google, chỉ thiếu đúng khâu ra phim cuối cùng.
Mấy hôm nay tôi đã nối khâu đó vào.

Giờ trong cùng một hội thoại, nó xem xong video tham chiếu, vẽ xong ảnh định trang nhân vật, viết xong prompt, gọi thẳng model video để ra phim, rồi tải về, gắn lại âm thanh gốc, tách khung cho tôi nghiệm thu. Tôi chỉ việc gật đầu trước khi tốn tiền và xem phim lúc cuối.

Tổng cộng chạy thông ba đường, hai đường đầu dùng toàn hạn mức mà hội viên Google AI vốn đã tặng. Pro, Ultra 5x, Ultra 20x đều dùng được.
Tôi là hội viên Pro, hạn mức và hóa đơn dưới đây đều theo thực đo trên Pro; Ultra có hạn mức nhiều hơn, cách làm hoàn toàn giống.

Cuối mỗi mục đều có một đoạn lệnh, copy cho Antigravity là chạy được.

Mục lục nhỏ
Một, mảnh Antigravity còn thiếu: xem hiểu, nhưng ra không được phim
Hai, trong gói hội viên của bạn, đang giấu hai suất hạn mức ra phim
Ba, đường thứ nhất · Gemini API: dùng tiền tặng của hội viên, xuất thẳng dưới nền
Bốn, đường thứ hai · Google Flow: dùng depth map xám để qua duyệt, tiêu điểm hội viên
Năm, đường thứ ba · dòng lệnh video bên ngoài: LibTV, Jimeng, Tiểu Vân Tước đều nối được
Sáu, Pro có đủ dùng không: hóa đơn thật của tôi
Viết ở cuối
───
Một, mảnh Antigravity còn thiếu: xem hiểu, nhưng ra không được phim
Trước hết nói lại chuyện trước. Bài trước nói: lướt phải một video ăn khách, tác giả không cho prompt, thì ném cho Antigravity xem, nó suy ngược được ống kính, cách máy chạy, nhịp điệu thành prompt.

Suy ngược được là vì bộ não của Antigravity là Gemini. GPT, Claude xem video là tách khung xem ảnh chụp, còn Gemini là thật sự xem hiểu động tác và nhịp. Giờ đổi sang Gemini 4, bước xem phim còn chắc hơn.
Nhưng viết xong bài đó tôi rất khó chịu: phía trước xem phim, suy ngược, vẽ ảnh định trang, nó làm hết; tới lúc ra phim, tôi vẫn phải tự mở web, tải ảnh, bấm sinh, chờ, tải về, rồi ném lại cho nó kiểm.
Phiền nhất không phải vài cái bấm chuột, mà là vòng khép kín bị đứt.
Nó không thấy thành phẩm thì không đối chiếu bản gốc để bắt lỗi, sửa prompt, rồi chạy thêm một bản. Mỗi lần chuyển qua chuyển lại, tôi lại phải có mặt một lần.

Sau khi nối vào, phân công thành như thế này:
Tôi: nói rõ muốn làm đoạn phim gì, gật đầu trước khi tốn tiền, xem bản mẫu, chốt.
Antigravity: xem bản gốc, chốt nhân vật, viết prompt, chọn kênh, gửi, tải về, gắn lại âm thanh gốc, tách khung đặt cạnh bản gốc để so, không đạt thì tự sửa một bản rồi nộp lại.
Bài này nói đúng mảnh “ra phim” đó, cách nối ra sao.
───
Hai, trong gói hội viên của bạn, đang giấu hai suất hạn mức ra phim
Nhiều người đăng ký Google AI Pro hoặc Ultra chỉ để chat trên web. Thực ra trong hội viên có hai suất hạn mức làm được video, khớp ngay với Antigravity.
Suất thứ nhất: tiền tặng Gemini API (USD).
Từ năm nay, Google gộp phúc lợi chương trình nhà phát triển vào hội viên AI, mỗi tháng tặng một khoản credit Google Cloud, dùng để gọi Gemini API, gồm cả model video. Theo FAQ chính thức của Google Developer Program:
Pro: 10 USD/tháng
Ultra 5x: 40 USD/tháng
Ultra 20x: 100 USD/tháng
Credit phải tự đi nhận, nhận rồi mới có; mỗi khoản hạn dùng một năm. Mục ba có bước kèm hình.
Suất thứ hai: điểm Google Flow.
Google Flow là trang tạo video AI chính thức của Google (flow.google.com). Có thể hiểu đây là bản “Jimeng” của Google: tải ảnh, tải video, viết một câu, nó ra video giúp bạn.
Hội viên mỗi tháng được tặng điểm Flow, Pro là 1000 điểm, Ultra nhiều hơn nhiều. Ra video trừ điểm, sinh ảnh cơ bản không trừ.

Nhân tiện nói rõ vài cái tên sẽ xuất hiện đi xuất hiện lại:
Omni, Veo: hai dòng model video của Google. Omni giỏi “nhìn video tham chiếu và ảnh tham chiếu rồi sinh”, bài này chủ yếu dùng nó (Omni 1.2 Flash); Veo nghiêng về chất lượng kiểu điện ảnh.
Nano Banana 2 (trong Flow gọi tắt Nano 2): model sinh ảnh của Google, chính cái “chuối” đang hot trên mạng. Trong Flow dùng nó vẽ ảnh nhân vật, thực đo không trừ điểm.
Antigravity: AI Agent dòng lệnh chính thức của Google, bộ não là Gemini. Đọc được file, chạy lệnh, mở trình duyệt; trong bài này nó là tổng đạo diễn.
Ba đường, một câu nói rõ khác biệt:
Gemini API: ăn credit tặng, chạy thuần dưới nền, nhàn nhất; video tham chiếu dài nhất 10 giây.
Google Flow: ăn điểm, có thể cho thẳng video tham chiếu 15 giây; nhưng nó không có API, phải để Agent thao tác web, duyệt cũng chặt.
Dòng lệnh video bên ngoài: ăn điểm nền tảng bên thứ ba; khi hai đường Google bị kẹt thì dùng làm đường dự phòng, cảnh dài, nhiều người phức tạp thì chắc hơn.
───
Ba, đường thứ nhất · Gemini API: dùng tiền tặng của hội viên, xuất thẳng dưới nền
Nguyên lý: Agent gửi thẳng yêu cầu tới model video của Google
API chính là “cửa sổ” giữa các chương trình. Antigravity đóng gói “video tham chiếu + ảnh nhân vật + prompt” gửi tới model video của Google, model sinh trên cloud, Antigravity cách một lúc hỏi một lần đã xong chưa, xong thì tải về.
Suốt quá trình không mở web, không chiếm màn hình. Đây là đường giống “toàn tự động” nhất trong ba đường.
Thực hành bước 1: nhận credit hội viên ra
Mở Google AI Studio (aistudio.google.com), góc dưới trái có thẻ «Nhận credit API miễn phí», bấm vào.

Sẽ hiện thẳng cửa sổ nhận, chọn tài khoản thanh toán, bấm «Đổi và tiếp tục». Hội viên Ultra ở đây hiện số tiền cao hơn.

Nhận xong, tại trang «Thanh toán → Credit» của Google Cloud thấy một dòng Google Developer Program premium benefit, trạng thái «Khả dụng», là đã nhận được.

Thực hành bước 2: nạp trước 5 USD, credit mới dùng được
Tôi nhận xong credit rồi gọi API, trang thanh toán AI Studio bật một dòng nhắc màu vàng: tài khoản này đã chuyển sang hình thức thanh toán trả trước, số dư phải lớn hơn 0 USD mới khôi phục dịch vụ, credit GCP đủ điều kiện sẽ được trừ ưu tiên.

Bước này nhiều người bị kẹt: credit đã nhận, API vẫn gọi không được. Tôi đã nạp trước mức thấp nhất 5 USD, dịch vụ mới khôi phục. Nạp xong, phí gọi sẽ ưu tiên trừ từ credit.

Thực hành bước 3: lấy khóa API, giao cho Antigravity
Trong «API key» bên trái AI Studio, tạo một khóa mới, chọn đúng project vừa gắn credit.
Đừng dán khóa thẳng vào hội thoại. Cất thành một file trên máy (ví dụ ~/.config/video-gen/.env, quyền chỉ mình đọc được), rồi nói cho Antigravity file nằm ở đâu.
Ranh giới sử dụng: 4 điều này phải bước vào mới biết
① Video tham chiếu dài nhất 10 giây.
Model có thể xuất 15 giây, nhưng video gốc bạn đưa làm tham chiếu, quá 10 giây là bị trả lại ngay.
Muốn nhái đoạn 15 giây thì cắt thành hai khúc (ví dụ 0-8 giây, 7-15 giây) chạy riêng, rồi ghép. Chỗ ghép quần áo, thế đứng nhân vật có thể lệch, phần Tips phía sau nói cách phòng.

② Video tham chiếu phải bỏ tiếng trước.
Video còn audio đưa lên là bị từ chối trong giây lát, lý do cũng không nói kỹ. Hãy bỏ tiếng rồi mới tải; ra phim xong hãy gắn nhạc của video gốc trở lại. Hai bước này Antigravity dùng ffmpeg một câu lệnh là xong.
③ Video tham chiếu không được ngắn hơn thành phẩm bạn muốn.
Bạn muốn thành phẩm 8 giây thì video tham chiếu phải ≥ 8 giây, lệch ngắn hơn 0,5 giây cũng bị từ chối. Khi cắt, chừa thêm 0,1–0,2 giây là chắc nhất.
④ Không nói độ phân giải, nó mặc định cho 720p, rất đắt.
Lần đầu tôi không để ý, hai clip 9,5 giây 720p hết thẳng 3,16 USD, một clip 1,58. Pro một tháng mới 10 USD.
Hãy thử 360p trước, bố cục và động tác đã đúng rồi mới ra bản nét.
Tips: viết prompt thế nào thì đổi nhân vật mới không loạn
Nhận người theo quần áo, đừng nhận theo vị trí. Sân khấu nhiều người vừa đổi chỗ, “thứ nhất bên trái đổi thành A, thứ hai bên trái đổi thành B” chắc chắn loạn. Phải viết “người mặc áo sơ mi trắng tay đen đổi thành A”, model sẽ bám theo quần áo.
Nói rõ ảnh nhân vật chỉ lo diện mạo. Ảnh định trang nhân vật thường là đứng tạo dáng; không nói rõ, người trong thành phẩm sẽ đứng chôn chân theo tư thế ảnh định trang. Thêm một câu “ảnh nhân vật chỉ khóa diện mạo và trang phục, động tác hoàn toàn theo bản gốc”.
Phải khóa chết nền. Không viết thì model sẽ đưa nền trong ảnh định trang vào. Viết rõ “giữ sân khấu, ánh sáng và vị trí máy của bản gốc, chỉ đổi người trên sân khấu”.
Prompt ngắn hơn lại tốt. Tôi từng chồng một tràng “phải, cấm”, kết quả request kiểm tra thất bại luôn; cắt còn gọn và rõ, một lần qua, động tác còn tự nhiên hơn.
Ra phim xong phải tách khung để so. Để Antigravity từ bản gốc và thành phẩm mỗi bên tách 6 khung, ghép một tấm đặt cạnh nhau mà xem, nhanh hơn nhiều so với tự kéo thanh tiến độ.
Một lệnh phủi cho Antigravity

*(Tại vị trí “一键甩给 Antigravity” này, `plain_text` để trống. Các lệnh đầy đủ do API trả riêng ở mục “Khối code / prompt” cuối bài; Khối 2 tương ứng đường Gemini API.)*

───
Bốn, đường thứ hai · Google Flow: dùng depth map xám để qua duyệt, tiêu điểm hội viên
Nguyên lý: Flow làm được việc, nhưng nó không có cửa
Flow có ba cái hay mà API không có:
Cho thẳng được video tham chiếu 15 giây, không cần cắt đoạn;
Trừ điểm hội viên, không tiêu credit tặng;
Sau khi ra phim, lúc tải có thể bỏ thêm 5 điểm để lên 1080p, rẻ hơn nhiều so với sinh lại bản nét.
Trong Flow, Omni 1.2 Flash ra một clip 15 giây: 360p là 20 điểm, 720p là 60 điểm. Tấm dưới là báo giá khi tôi bật 720p, một lần ra 2 clip.

Vấn đề là: Flow là trang web cho người dùng, không có API cho chương trình. Agent muốn dùng thì chỉ có thể thao tác web như người. Ở đây có ba ải:
Không có API chính thức, chỉ mô phỏng thao tác trình duyệt;
Có xác minh người-máy, Google sẽ chặn trình duyệt headless “nhìn phát biết là máy”, phải là cửa sổ Chrome thật;
Tải file đi qua hộp thoại chọn file gốc của hệ thống, script bấm không vào, video local tải không lên.
Hai cách nối, mỗi cách một vẻ
Cách một: công cụ mã nguồn mở gflow-cli.
Có người đóng các API phía sau trang Flow thành dòng lệnh, còn kèm MCP (giao diện plugin để Agent gọi trực tiếp):
https://github.com/ffroliva/gflow-cli
Cái hay: một câu lệnh là sinh ảnh, sinh video, xem điểm, gần như không tốn sức tính của Agent;
Cái thiếu: chỉ tải được ảnh, không tải được video tham chiếu; mặc định chỉ tải 360p; mỗi lần bật một cửa sổ Chrome riêng giành màn hình (tôi viết một script nhỏ để nó tự thu nhỏ);
Rủi ro: không chính thức, gọi API nội bộ của Google, Google có thể đổi bất cứ lúc nào, rủi ro tài khoản tự chịu.
Cách hai: skill trình duyệt kiểu web-access.
Để Antigravity tiếp quản thẳng cửa sổ Chrome hàng ngày đã đăng nhập Google, bấm nút như người.
Cái hay: trên web bấm được gì thì nó bấm được, gắn video, đổi độ phân giải, bấm tải 720p đều được;
Cái thiếu: mỗi bước phải xem trang, chụp màn hình, phán đoán, rất tốn sức tính và cũng chậm; video tham chiếu lần đầu vào project vẫn phải bạn kéo tay một cái (chính là hộp thoại chọn file hệ thống nói ở trên).
Tổ hợp của tôi: việc nhẹ như sinh ảnh, bơm ảnh nhân vật, xem điểm thì giao cho gflow; gắn video tham chiếu, gửi, tải 720p thì giao cho skill trình duyệt. Bạn chỉ cần kéo video một lần lúc đầu.
Ải lớn nhất: video người thật không qua được duyệt
Lần đầu tôi kéo thẳng bản gốc biểu diễn của girl group vào, tiến độ chạy tới 83% thì thẻ biến mất. Một clip khác thậm chí không ra thẻ. Không báo lỗi, cũng không trừ điểm.
Flow duyệt rất chặt với khuôn mặt người thật và khung hình có bản quyền, sẽ hủy thầm ở dưới nền.

Cách gỡ là depth map xám.
Depth map xám (trong ngành gọi là depth map) là “giặt” video màu thành bóng xám “gần ống kính thì trắng, xa thì đen”: ngũ quan, hoa văn quần áo, logo đài đều mất, chỉ còn người đứng đâu, chuyển động ra sao, ống kính đẩy-kéo thế nào.

Bộ duyệt không thấy người thật và nội dung bản quyền thì cho qua; model vẫn đọc được vị trí đứng và cách máy chạy. Hai clip 15 giây của tôi đều ra phim một lần.

Các bước thực hành
① Trên máy, chuyển bản gốc thành depth map xám.
Để Antigravity dùng model mã nguồn mở Depth-Anything-V2 để chuyển. Chạy local không tốn tiền, chỉ chậm: video 15 giây 720p, chiếc Mac cũ của tôi chạy CPU khoảng 20 phút.
② Trong Flow tạo project mới, kéo video depth map vào.
Đây là bước duy nhất trong cả quy trình bạn phải tự làm.
③ Để Agent bơm ảnh nhân vật vào cùng project.
Dùng gflow gọi Nano Banana 2, đưa ảnh định trang nhân vật vào cùng project. Lần đầu tải ảnh, Flow sẽ bật cửa sổ “xác nhận bạn có quyền dùng tấm này”, bạn bấm xác nhận một lần trên web là được.
④ Để Agent gắn tư liệu, rồi gửi.
Bấm «+» bên trái ô nhập, trước hết sang tab «Video» để gắn depth map, rồi sang tab «Ảnh»tick ảnh nhân vật, viết prompt, gửi.

⑤ Ra phim xong thì tải, gắn lại âm thanh gốc.
Clip nào ưng, lúc tải chọn 1080p, tốn thêm 5 điểm.
Ranh giới sử dụng
Depth map xám mất đi những chi tiết như biểu cảm và ngón tay. Phù hợp làm bản phái sinh “cùng bố cục, cùng nhịp”; muốn nhái vũ đạo 1:1 từng khung thì không bằng đường thứ nhất.
Chỉ dùng khi điểm hội viên còn đủ. Hết điểm thì đường này dừng, tháng sau hãy hay.
gflow là công cụ không chính thức. Google đổi bản là có thể hỏng, đừng biến nó thành con đường duy nhất.
Tips: tiết kiệm điểm, ít lật xe
Trước khi gửi, nhìn một cái đáy có phải “15 giây” không. Cửa sổ «+» mặc định đứng ở “Tất cả/Gần đây”, ảnh mới sinh sẽ đẩy video xuống dưới. Tôi đã vì thế, một việc lẽ ra phải gắn video lại gửi như 8 giây chỉ có ảnh, trừ điểm oan.
Đừng gắn cùng lúc “tấm ghép nhiều người cùng khung”. Clip mèo tôi gắn thêm một tấm ghép chính diện, kết quả ống kính suốt một máy chính diện, các cú cắt của bản gốc mất hết. Chỉ gắn depth map + ảnh nhân vật đơn.
Thử động tác ở 360p trước. 20 điểm một clip, động tác đúng rồi mới ra 720p, hoặc lúc tải nâng thẳng 1080p.
Sinh ảnh cố gắng làm trong Flow. Nano Banana 2 sinh ảnh, thực đo không trừ điểm.
Một lệnh phủi cho Antigravity

*(Vị trí này trong `plain_text` để trống. Lệnh tương ứng là Khối 1 ở cuối bài, đường Google Flow.)*

───
Năm, đường thứ ba · dòng lệnh video bên ngoài: LibTV, Jimeng, Tiểu Vân Tước đều nối được
Nguyên lý: cắm thêm một phích mới cho Agent
Hai đường Google mỗi đường một chỗ kẹt: API video tham chiếu chỉ 10 giây, Flow duyệt chặt. Gặp cảnh dài trên 15 giây, bốn-năm người đổi chỗ qua lại, tôi đổi sang nền tảng bên thứ ba.
Nhiều nền tảng video giờ đã có công cụ dòng lệnh (CLI) hoặc MCP, vốn dành cho Agent. Antigravity chạy được lệnh; bạn ném tài liệu cho nó, nó tự học cách dùng.
Đường này không kén nền tảng. Tôi đúng lúc có điểm LibTV nên lấy nó làm ví dụ; bạn có điểm nhà nào thì nối nhà đó.

Nối được những nhà nào? Tài liệu ở đâu
LibTV: dòng lệnh chính thức libtv; tài liệu CLI trong nền tảng; cài xong gõ libtv --help
Jimeng (bản hải ngoại Dreamina): dòng lệnh chính thức dreamina; dreamina.capcut.com/tools/dreamina-cli
Tiểu Vân Tước (do CapCut làm): dòng lệnh pippit-tool-cli; gói npm @pippit-dev/cli
MiniMax Hailuo: MCP chính thức; github.com/MiniMax-AI/MiniMax-MCP
Kling: API nền tảng mở chính thức (MCP hiện là bản cộng đồng); tài liệu nhà phát triển nền tảng mở Kling
Trong cùng một nền tảng, thường còn chọn được model khác nhau. Trong LibTV đã có vài cái như Seedance 2.5, Seedance 2.0, Wan 3.0.
Model không có chuyện tuyệt đối hơn kém, phải xem việc. Việc “bốn nhân vật ảo thế chỗ thành viên girl group” của tôi:
Seedance 2.5: 25 giây một clip, bốn nhân vật từ đầu tới cuối không lẫn, không biến dạng, nhịp chắc. Trong việc này mạnh nhất.
Wan 3.0: 15 giây, nhiều người thật trong bản gốc không bị đổi, vẫn nằm trong khung.
Đổi sang việc đơn giản hơn, kết luận có thể khác.
Các bước thực hành (lấy LibTV làm ví dụ)
① Đăng nhập. Để Antigravity chạy libtv login web, đăng nhập một lần trên trang hiện ra, sau đó dùng tiếp được.
② Tạo canvas, tải tư liệu. Nó sẽ tạo một canvas, tải lên video tham chiếu (che mờ logo góc trước) và ảnh nhân vật.
③ Chọn chế độ “tham chiếu hỗn hợp” để ra phim. Video tham chiếu + ảnh nhân vật cùng nối vào node sinh, nhớ bật tiếng, ra 480p trước để xem hiệu quả.
④ Ưng rồi mới nâng nét. Trong canvas LibTV chọn đúng clip đó, bấm tái tạo độ nét là được; bước này tôi tự bấm trên web.
Ranh giới sử dụng
Tiêu điểm của bên thứ ba, không phải quyền lợi hội viên Google. Seedance 2.5 480p một clip 25 giây khoảng 500 điểm, không rẻ.
Mỗi model có trần thời lượng khác nhau. Seedance 2.5 một clip dài nhất 30 giây; Wan 3.0 tham chiếu hỗn hợp dài nhất 15 giây, vượt là thất bại và hoàn điểm.
Lấy --help làm chuẩn. Nền tảng cập nhật nhanh, hướng dẫn trên mạng có thể đã cũ.
Tips: phim dài nối thế nào cho khớp
Viết tiếp bằng khung cuối. Điểm không đủ chạy một lần hết, hoặc muốn nối thêm một đoạn phía sau, thì cắt khung cuối của thành phẩm đoạn trước làm ảnh tham chiếu, cùng với đoạn tiếp theo của bản gốc, đưa vào rồi ra thêm 10 giây.
Tôi dùng cách này nối 25 giây thành 34,5 giây, quần áo, ánh sáng, thế đứng đều khớp, ghép lại không thấy đường nối.
Đừng tắt tiếng. Vì tiết điểm mà tắt tiếng, thành phẩm không có tiếng là bỏ đi một nửa. Cắt chi phí thì chỉ cắt độ phân giải và thời lượng.
Một lệnh phủi cho Antigravity

*(Vị trí này trong `plain_text` để trống. Lệnh tương ứng là Khối 3 ở cuối bài, đường CLI bên ngoài.)*

───
Sáu, Pro có đủ dùng không: hóa đơn thật của tôi
Nói kết luận trước: để chạy thông quy trình, Pro đủ; để lấy ra sản xuất số lượng, Pro không đủ.
Mấy hôm nay tôi chỉ làm hai việc nhái (một sân khấu girl group, một clip mèo), qua lại hơn mười bản. Hóa đơn như sau:

Credit Gemini API: 10 USD, vùng vẫy xong vòng này chỉ còn 3,95 USD.
Phần lớn là lúc đầu không đặt độ phân giải, hai clip 720p đã hết 3,16 USD;
Sau đổi hết sang 360p để thử, tiêu chậm hơn nhiều, nhưng hơn mười bản qua lại vẫn hết hơn một nửa;
Ngoài ra hóa đơn có độ trễ: số dư Agent tra được lúc đó cao hơn thực tế, đừng tin hết số realtime, hôm sau xem lại một cái;
Tính 720p một clip 1,58 USD thì 10 USD được khoảng 6 clip. Đủ để chỉnh, rất chặt nếu lấy ra thành phẩm.
Điểm Flow: từ 1047 xuống 779 điểm, dùng 268 điểm.
15 giây 720p một clip 60 điểm, 1000 điểm tính tối đa 16 clip;
360p một clip 20 điểm, chạy được 50 clip, nhưng 360p chỉ xem động tác, không đăng được;
Còn một lần trừ điểm oan vì không gắn được video, đã nói ở Tips trên.
Điểm bên thứ ba: Seedance 2.5 một clip 25 giây 480p, khoảng 500 điểm.
Hiệu quả tốt nhất, cũng đắt nhất; điểm của tôi chạy xong ba clip 25 giây, 20 giây, 10 giây, chỉ còn hơn 400, còn phải để dành làm bản nét.
Vì vậy phán của tôi:
Muốn chạy thông quy trình trước, thỉnh thoảng làm một-hai clip cho vui: Pro đủ, năng lực ra phim sẵn có của Antigravity là có cả;
Muốn lấy nó đăng hằng ngày, dựng kênh: hạn mức Pro không chịu nổi. Cùng cách đó, Ultra 5x 40 USD credit/tháng, Ultra 20x 100 USD/tháng, điểm Flow cũng nhiều hơn nhiều.
Nói thật, chạy xong vòng này, bản thân tôi cũng muốn lên Ultra.
Ai muốn lên Ultra 5x, có thể xem bài của @xueyu1125, bước đăng ký viết rất rõ:

───
Viết ở cuối
Cuối bài trước tôi nói, cả họ nhà Google chỉ thiếu đúng khâu ra phim.
Giờ khâu đó đã bù: Gemini 4 chịu trách nhiệm xem hiểu video, Antigravity chịu trách nhiệm điều phối, ba kênh ra phim chịu trách nhiệm làm việc. Credit tặng, điểm Flow, điểm bên thứ ba, cái nào hết trước thì chuyển sang đường tiếp.
Nếu bạn cũng là hội viên Google, hạn mức ra phim trong gói rất có thể chưa nhận. Làm theo mục ba để nhận ra, phủi ba đoạn lệnh trên cho Antigravity, tối nay đã ra được clip đầu.
Thấy hữu ích thì chuyển giúp cho bạn bè cũng đang đăng ký hội viên Google 🙏

## Khối code / prompt (API trả về trong `article.entities.code`, không nằm trong `plain_text`)

Ba chỗ “Một lệnh phủi cho Antigravity” trong `plain_text` bị để trống. Các khối dưới đây do API trả riêng, chép nguyên văn theo thứ tự API (thứ tự này không trùng thứ tự ba đường trong bài: Khối 1 = Flow, Khối 2 = Gemini API, Khối 3 = CLI bên ngoài).

### Khối 1 (language: text)

```text
帮我用 Google Flow 出一条视频（Flow 网址：https://flow.google.com/）。
1. 先用 Depth-Anything-V2 把 <原视频路径> 转成深度灰模视频，转好告诉我，我来拖进 Flow 新项目；
2. 用 gflow-cli（https://github.com/ffroliva/gflow-cli）把 <角色图路径们> 注入同一个项目，用 Nano Banana 2，不要扣视频点数；
3. 用浏览器 skill 打开我的 Chrome：点「+」，先在「视频」标签挂灰模，确认底部显示 15 秒，再在「图片」标签勾单人角色图，不要挂多人合成图；
4. 先选 360p 跑一条，下载后配回原音轨，抽帧和原片对比给我看；
5. 每次提交前报一下要扣多少点、还剩多少点。
```

Bản dịch tiếng Việt:
“Giúp tôi dùng Google Flow ra một video (địa chỉ Flow: https://flow.google.com/).
1. Trước hết dùng Depth-Anything-V2 chuyển <đường dẫn video gốc> thành video depth map xám, chuyển xong thì báo tôi, tôi sẽ kéo vào project Flow mới;
2. Dùng gflow-cli (https://github.com/ffroliva/gflow-cli) bơm <các đường dẫn ảnh nhân vật> vào cùng project, dùng Nano Banana 2, đừng trừ điểm video;
3. Dùng skill trình duyệt mở Chrome của tôi: bấm «+», trước hết ở tab «Video» gắn depth map, xác nhận đáy hiện 15 giây, rồi ở tab «Ảnh» tick ảnh nhân vật đơn, đừng gắn ảnh ghép nhiều người;
4. Chọn 360p chạy một clip trước, tải về rồi gắn lại audio gốc, tách khung so với bản gốc cho tôi xem;
5. Mỗi lần gửi, báo trước sẽ trừ bao nhiêu điểm, còn bao nhiêu điểm.”

### Khối 2 (language: text)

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

Bản dịch tiếng Việt:
“Giúp tôi dùng model video của Gemini API (trước hết liệt kê model khả dụng, ưu tiên gemini-omni-1.2-flash) làm một đoạn video:
Video tham chiếu: <đường dẫn video gốc>, ảnh nhân vật: <các đường dẫn ảnh định trang>, khóa API nằm ở <đường dẫn file khóa>.
Quy tắc:
1. Video tham chiếu bỏ audio trước; quá 10 giây thì cắt theo shot thành vài đoạn ≤10 giây, thời lượng mỗi đoạn ≥ thời lượng cần sinh;
2. Ra 360p trước, xác nhận bố cục và động tác ổn rồi mới hỏi tôi có muốn ra bản nét không;
3. Trong prompt, khóa nhân vật thay thế theo đặc trưng trang phục, ghi rõ “ảnh nhân vật chỉ khóa diện mạo và trang phục, động tác và nền theo bản gốc”;
4. Gửi theo kiểu bất đồng bộ, poll tới khi xong rồi mới tải;
5. Ra phim xong gắn lại audio của video gốc, bản gốc và thành phẩm mỗi bên tách 6 khung, ghép ảnh cho tôi xem;
6. Mỗi lần gửi, nói trước khoảng tốn bao nhiêu tiền.”

### Khối 3 (language: text)

```text
我本机装了 <平台> 的视频命令行（或 MCP），文档在 <文档链接或本地路径>。
请先读文档、跑 --help，确认登录状态和可选模型，再帮我出片：
1. 参考视频 <路径>（先把四角台标糊掉），角色图 <路径们>；
2. 用"参考视频 + 参考图"的混合模式，先出 480p、打开声音；
3. 提交前告诉我要扣多少积分；
4. 需要接续上一段时，截上一段成片的最后一帧当参考图一起传；
5. 出片后下载，抽帧和原片对比给我看。
```

Bản dịch tiếng Việt:
“Máy tôi đã cài dòng lệnh video (hoặc MCP) của <nền tảng>, tài liệu ở <link hoặc đường dẫn local>.
Hãy đọc tài liệu, chạy --help, xác nhận trạng thái đăng nhập và các model có thể chọn, rồi giúp tôi ra phim:
1. Video tham chiếu <đường dẫn> (che mờ logo bốn góc trước), ảnh nhân vật <các đường dẫn>;
2. Dùng chế độ hỗn hợp “video tham chiếu + ảnh tham chiếu”, ra 480p trước, bật tiếng;
3. Trước khi gửi, nói sẽ trừ bao nhiêu điểm;
4. Khi cần nối tiếp đoạn trước, cắt khung cuối của thành phẩm đoạn trước làm ảnh tham chiếu, tải kèm;
5. Ra phim xong thì tải về, tách khung so với bản gốc cho tôi xem.”

## Ảnh

- `image_01.jpg` — cover, 1500x600, nguồn: https://pbs.twimg.com/media/HXU-b7_bgAAnM6e?format=jpg&name=orig
- `image_02.jpg` — article media, 2702x1570, nguồn: https://pbs.twimg.com/media/HXU-WNZagAAnjE1?format=jpg&name=orig
- `image_03.jpg` — article media, 2318x1384, nguồn: https://pbs.twimg.com/media/HXU-VEGawAAe6om?format=jpg&name=orig
- `image_04.jpg` — article media, 2658x1280, nguồn: https://pbs.twimg.com/media/HXU-UU1aIAAq_3n?format=jpg&name=orig
- `image_05.jpg` — article media, 1672x941, nguồn: https://pbs.twimg.com/media/HXU-afeasAASb8w?format=jpg&name=orig
- `image_06.jpg` — article media, 2492x1278, nguồn: https://pbs.twimg.com/media/HXU-WyPawAE6L20?format=jpg&name=orig
- `image_07.jpg` — article media, 1672x941, nguồn: https://pbs.twimg.com/media/HXU-bJyaEAEVwlY?format=jpg&name=orig
- `image_08.jpg` — article media, 1191x670, nguồn: https://pbs.twimg.com/media/HXU-YHUbkAAvfjN?format=jpg&name=orig
- `image_09.jpg` — article media, 1500x600, nguồn: https://pbs.twimg.com/media/HXU-SxKaUAEEshi?format=jpg&name=orig
- `image_10.png` — article media, 1280x720, nguồn: https://pbs.twimg.com/media/HXU-YfhboAAWGJT?format=png&name=orig
- `image_11.jpg` — article media, 1672x941, nguồn: https://pbs.twimg.com/media/HXU-XZAaEAIkCk2?format=jpg&name=orig
- `image_12.jpg` — article media, 2670x1306, nguồn: https://pbs.twimg.com/media/HXU-Voba4AAjujC?format=jpg&name=orig
- `image_13.jpg` — article media, 1672x941, nguồn: https://pbs.twimg.com/media/HXU-ZFpbQAAGZkK?format=jpg&name=orig
- `image_14.jpg` — article media, 1672x941, nguồn: https://pbs.twimg.com/media/HXU-TSwbcAA9AmX?format=jpg&name=orig
- `image_15.jpg` — article media, 2702x1284, nguồn: https://pbs.twimg.com/media/HXU-Zxwa0AAA8iY?format=jpg&name=orig
