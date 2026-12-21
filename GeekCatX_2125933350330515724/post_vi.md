# Cẩm nang thực chiến vắt kiệt toàn bộ hệ sinh thái Google AI Pro

- **Tác giả:** 知识猫 (@GeekCatX)
- **Thời gian:** 2026-11-26 19:43:03 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/GeekCatX/status/2125933350330515724
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Anh em ơi, đợt Black Friday này của Google, một số người dùng cũ đủ điều kiện chỉ cần $99.99 là mở được một năm Google AI Pro, tính ra mỗi tháng $8.33. Giá thường theo năm ở khu vực Mỹ là $199.99. Ai đã có gói đăng ký Google AI hoặc lưu trữ Google One thì đăng nhập để xem báo giá và giá gia hạn của riêng mình. [Lối vào chương trình Google One](https://one.google.com/ai)

99 đô này vắt kiệt thế nào? Lấy 200 điểm sức mạnh tính toán mỗi tháng của Colab để chạy xử lý video hàng loạt, dùng Flow làm phân cảnh và phim ngắn, rồi nhận luôn khoản tín dụng Gemini API $10 mỗi tháng.

Dưới đây tách thành 7 cách dùng, từ sản xuất video, nghiên cứu bằng NotebookLM, đến tự động hóa văn phòng và chia sẻ cho gia đình. Script, prompt và các bước nhận ưu đãi đều ở dưới, chọn một cái đang dùng được ngay rồi chạy luôn.

---

## Part 1: 200 điểm sức mạnh tính toán Colab + CLI → dựng một "nhà máy sửa chất lượng video hàng loạt thay thế Wink"

![](image_02.jpg)

Google AI Pro mỗi tháng tự động tặng 200 điểm sức mạnh tính toán Colab (Compute Units), đăng nhập cùng tài khoản vào colab.research.google.com là vào tài khoản ngay (sức mạnh tính toán Colab trả phí sẵn có còn cộng dồn được), cộng thêm 5 TB Google Drive đi kèm, tự nhiên thành một nông trại sửa chất lượng video offline miễn phí.

Cách dùng thực tế đáng tiền nhất là chuyển bốn năng lực công cụ đốt phí hội viên nhất trong Wink về tay mình để làm việc offline hàng loạt:

• Siêu phân giải 2K/4K: tích hợp Real-ESRGAN RRDBNet (suy luận chia khối fp16, hỗ trợ x4plus / x2plus / anime)

• Bù khung hình: ffmpeg minterpolate (phương án dự phòng, CPU chạy được) / tùy chọn nâng cấp RIFE

• Khử nhiễu: ffmpeg hqdn3d + atadenoise (ba mức độ mạnh)

• Tách người khỏi nền: RobustVideoMatting (kéo qua torch.hub, xuất thẳng ProRes 4444 .mov có kênh trong suốt)

Quy trình làm việc của cả dây chuyền cực kỳ đơn giản: tải nguyên liệu lên MyDrive/wink-batch/in/ → điền hàng đợi tác vụ → chạy xử lý hàng loạt → vào out/ lấy thành phẩm.

Ba cái bẫy kỹ thuật dễ làm Colab sập nhất (đã vòng tránh)

1. Cố ý không cài basicsr và realesrgan: đây là nguồn báo lỗi số một trên Colab — chúng sẽ import torchvision.transforms.functional_tensor, mà module này đã bị xóa từ torchvision ≥ 0.17. Cách đúng là chỉ cài opencv-python-headless và numpy, viết thẳng định nghĩa mạng RRDBNet vào script, trọng số dùng torch.hub.download_url_to_file kéo từ bản Release chính thức.

2. Cắt cửa sổ thời gian theo SEG_SEC (12~30 giây), làm tiếp tục từ điểm ngắt theo từng cửa sổ: phiên Colab có thể bị thu hồi bất cứ lúc nào. Cắt video dài thành các cửa sổ thời gian, thực thi từng cửa sổ theo trình tự "trích khung hình → suy luận → mã hóa", cuối cùng ghép không mất dữ liệu rồi đóng gói lại âm thanh gốc, tiến độ ghi xuống MyDrive/wink-batch/state/<job>.json. Giữa chừng đứt kết nối, chạy lại cùng một ô, các cửa sổ và tác vụ đã hoàn thành tự động bị bỏ qua.

3. Hai Bug thật trong chuỗi tách nền: thực tế kiểm tra dẫm phải hai cái bẫy khiến bước cuối sập thẳng — trước khi ghi mặt nạ alpha, nếu chưa os.makedirs(adir, exist_ok=True) trước thì cv2.imwrite sẽ thất bại lặng lẽ; ngoài ra prores_ks (yuva444p10le) không ghép được vào container .mp4, đoạn trung gian và sản phẩm sau khi hợp nhất bắt buộc thống nhất dùng .mov.

Quy ước thư mục và hàng đợi tác vụ cốt lõi cứ sao chép thẳng (Notebook đầy đủ 12 mục đã tải lên [GitHub Gist](ht[tps://gist.github.co](https://colab.research.google.com/gist/gnipbao/2095393c74f6870fb596f247ea8ee871/wink_batch_colab.ipynb)m/gnipbao/2095393c74f6870fb596f247ea8ee871), cũng có thể mở trong Google Colab bằng một cú nhấp):

```python
# Google Drive 目录结构
# MyDrive/wink-batch/
# ├── in/      ← 上传原始素材（.mp4 等）
# ├── out/     ← 成片输出目录
# └── state/   ← JSON 断点续跑状态
# /content/work/ ← 临时帧目录（会话结束即清空）

SEG_SEC = 20  # 每段窗口秒数，长视频设 12~30 更稳

JOBS = [
    # 1. 降噪 + 4 倍超分（对应 Wink「噪点消除 + 4K 极致」）
    {"id": "j1", "in": "clip_a.mp4", "out": "clip_a_4k.mp4",
     "ops": [("denoise", "light"),
             ("upscale", {"kind": "x4plus", "tile": 256})]},

    # 2. 2 倍补帧（原音轨自动回封）
    {"id": "j2", "in": "clip_b.mp4", "out": "clip_b_60fps.mp4",
     "ops": [("interpolate", {"mul": 2})]},

    # 3. 视频抠像，输出带 alpha 透明通道的 ProRes 4444 .mov（必须放最后一步）
    {"id": "j3", "in": "clip_c.mp4", "out": "clip_c_matte.mov",
     "ops": [("matting", {"variant": "mobilenetv3"})]},
]

# 跑全部任务；只想单跑某一条写 run_jobs(JOBS, only={"j1"})
run_jobs(JOBS)
```

> Bản dịch tiếng Việt: Cấu trúc thư mục Google Drive: MyDrive/wink-batch/ gồm in/ ← tải nguyên liệu gốc lên (.mp4 v.v.), out/ ← thư mục xuất thành phẩm, state/ ← trạng thái JSON để chạy tiếp từ điểm ngắt; /content/work/ ← thư mục khung hình tạm (phiên kết thúc là xóa sạch). SEG_SEC = 20 là số giây mỗi cửa sổ đoạn, video dài đặt 12~30 sẽ ổn định hơn. JOBS: 1. Khử nhiễu + siêu phân giải 4 lần (tương ứng "khử nhiễu + 4K cực hạn" của Wink); 2. Bù khung hình 2 lần (âm thanh gốc tự động đóng gói lại); 3. Tách người trong video, xuất ProRes 4444 .mov có kênh trong suốt alpha (bắt buộc đặt ở bước cuối cùng). Chạy toàn bộ tác vụ; chỉ muốn chạy riêng một cái thì viết run_jobs(JOBS, only={"j1"}).

### Nâng cao:

### Dùng google-colab-cli / VS Code chính thức, không mở trình duyệt vẫn điều khiển GPU đám mây

Năm 2026 Google đã tung ra công cụ dòng lệnh chính thức google-colab-cli (hỗ trợ macOS / Linux, Windows đi qua WSL2, cần Python 3.12+), còn có tiện ích mở rộng VS Code chính thức googlecolab.colab-vscode. Ai không muốn mỗi lần mở trang web bấm từng ô, hoặc muốn nối GPU đám mây vào script tự động hóa cục bộ và AI Agent, thì lên thẳng dòng lệnh:

```
# 推荐用 uv 独立安装（也可用 pip install google-colab-cli）
uv tool install google-colab-cli

# 起一台云端 GPU 实例（可选 T4 / L4 / A100）
colab new --gpu L4

# 直接把本地视频处理脚本推上去跑
colab exec -f run_wink_batch.py

# 跑完立刻释放，省 Compute Units
colab stop
```

> Bản dịch tiếng Việt: Khuyến nghị dùng uv cài độc lập (cũng có thể dùng pip install google-colab-cli); khởi tạo một máy GPU đám mây (tùy chọn T4 / L4 / A100); đẩy thẳng script xử lý video cục bộ lên chạy; chạy xong giải phóng ngay, tiết kiệm Compute Units.

Lưu ý: khi dùng tiện ích mở rộng VS Code hoặc CLI thuần để chạy nhân từ xa, google.colab.drive.mount có thể gặp ma sát tương thích tương tác; xử lý hàng loạt hoàn toàn tự động khuyến nghị dùng thẳng Google Drive API / rclone để đồng bộ nguyên liệu, hoặc tác vụ nhẹ chạy trên Notebook trang web, script định kỳ nặng đi qua CLI.

![](image_03.jpg)

### Trạng thái kiểm chứng và giới hạn tốc độ bắt buộc phải bày rõ trên bàn

• Phần đã kiểm chứng: cắt cửa sổ thời gian/trích khung hình/mã hóa/ghép/trộn luồng, khung toán tử từng khung hình, đóng gói tách nền alpha ProRes 4444 (yuva444p12le/10le), chuỗi bộ lọc khử nhiễu + bù khung hình đều đã chạy thông thực tế trên CPU cục bộ.

• Động tác khi dùng lần đầu: suy luận siêu phân giải Real-ESRGAN và suy luận tách nền RVM bị giới hạn bởi việc kéo trọng số và môi trường GPU, trước khi ném video dài vào nhất định phải chạy trước bài kiểm tra khói bằng phim tổng hợp 2 giây ở mục 11 của Notebook (tạo 160×120 → 640×480, 1~3 phút kiểm chứng thông toàn bộ chuỗi GPU).

• Kỳ vọng tốc độ (ước tính trên T4): 480p → siêu phân giải 4x (330 khung hình) cần khoảng 8~19 phút, 1080p → 2x khoảng 15~35 phút, bù khung hình hoặc tách nền cho phim 1 phút khoảng 1~4 phút. So với thuật toán cùng loại 480p→4x phía máy chủ Wink tốn khoảng 19 giây, chênh nhau một bậc độ lớn — nên định vị của nó rất rõ ràng: hợp với việc gia công nguyên liệu tự truyền thông kiểu "không vội, muốn tiết kiệm tiền, treo máy chạy hàng loạt", đừng dùng như API thời gian thực trực tuyến.

![](image_04.jpg)

---

## Part 2: Google Flow + Flow Music + plugin tự động hóa → sinh ảnh hàng loạt, cố định nhân vật làm phim ngắn mạch lạc

Trước đây Google chia công cụ trộn ảnh (Whisk), sinh ảnh (ImageFX) và video nát vụn, giờ thu hết vào [Google Flow](https://flow.google), phối hợp mô hình video Veo 3 / 3.1, công cụ [cắt ghép hội thoại của Nano Banana và Omni Flash](https://flowmusic.google), rồi nối Google Flow Music (bên dưới là Lyria 3 Pro / 3.5 sáng tác tách track), một tài khoản AI Pro là chạy thông toàn bộ quy trình phim ngắn.

### Cách chơi 1: dùng Ingredients + Scenebuilder làm ra thành phẩm nhiều cảnh quay "nhân vật không vỡ mặt"

Viết thẳng văn bản sinh video, giây tiếp theo nhân vật chính đã đổi mặt đổi quần áo. Trong Flow cách làm đúng là dựng thư viện tài sản trước, rồi vào dòng thời gian nối cảnh:

1. Làm bảng tài sản nhân vật (Ingredients): trước tiên dùng tính năng sinh ảnh tích hợp trong Flow (Nano Banana) tạo ảnh thiết lập mặt chính diện, mặt nghiêng và toàn thân của nhân vật (nền trung tính màu trơn), kiểm duyệt đạt rồi lưu vào Ingredients (thư viện tài sản/nhân vật), khóa ngũ quan, kiểu tóc, trang phục và bảng màu.

2. Cảnh quay đầu tiên định tông: chuyển mô hình sang Veo 3 / 3.1, kéo ảnh tham chiếu nhân vật từ Ingredients vào, theo công thức "chủ thể + hành động + chuyển động máy quay/bố cục + ánh sáng môi trường + âm thanh môi trường gốc/lời thoại" tạo cảnh mở đầu.

3. Scenebuilder kể chuyện liên tục: nhấp Add to Scene ghim cảnh quay lên dòng thời gian.

   • Cùng một cảnh tiếp tục hành động hoặc đổi vị trí máy: dùng Extend, để Veo thừa hưởng ký ức thị giác ngắn hạn của khung hình trước, quần áo và ánh sáng sẽ không đột ngột nhảy biến;

   • Cắt cứng sang cảnh mới (ví dụ từ đầu phố cắt vào quán cà phê): dùng Jump To, đồng thời giữ nguyên tham chiếu cùng một nhân vật đã chọn trong Ingredients để khóa mặt.

4. Nhạc nền + chất lượng hình kéo hết cỡ khép vòng: vào flowmusic.google dùng Lyria 3 Pro theo từng đoạn điều ra BGM không bản quyền; nếu thấy độ phân giải hoặc tốc độ khung hình của cảnh xuất ra chưa đủ đỉnh, ném thẳng vào dây chuyền Colab ở Part 1 chạy một lượt siêu phân giải 2x/4x + bù khung hình, đả thông hoàn toàn vòng khép thành phẩm.

![](image_05.jpg)

### Cách chơi 2: treo plugin tự động hóa hàng loạt trên Chrome, biến việc rút thẻ thủ công thành sản xuất theo hàng đợi

Điểm đau lớn nhất của trang web Google Flow là chỉ có thể dán prompt từng cái một thủ công, chờ kết xuất, rồi nhấp tải xuống. Làm phim ngắn câu chuyện, phân cảnh truyện tranh, tài khoản phổ cập khoa học không lộ mặt thì cực kỳ tốn tay.

Giải pháp thực chiến là cài trên Chrome Web Store tiện ích mở rộng thanh bên tự động hóa hàng loạt hướng tới Google Flow / Whisk (tìm từ khóa như Flow Automation, VeoBulk, AutoFlow v.v., những công cụ hỗ trợ hàng đợi Flow):

1. Trước tiên dùng Gemini hoặc bảng tính viết 20~50 phân cảnh của cả bộ phim thành.csv hoặc.txt (mỗi dòng khóa cùng một thẻ tham chiếu nhân vật và từ ngữ phong cách hình thống nhất);

2. Mở trang web Flow và thanh bên plugin, nhập danh sách tác vụ, chọn chế độ (Text-to-Image / Image-to-Video / Ingredients-to-Video) và tỉ lệ khung hình (16:9 hoặc 9:16);

3. Cài đặt kiểm soát rủi ro then chốt: ép số lượng đồng thời xuống thấp (1~2 luồng), bật khoảng chờ ngẫu nhiên mô phỏng nhịp thủ công, tích chọn tự động tải xuống theo số thứ tự vào thư mục cục bộ, treo máy uống cà phê là được.

Mẫu CSV phân cảnh hàng loạt sao chép thẳng được:

```
shot_id,mode,ingredient_ref,camera,prompt
01,ingredients_to_video,@char_lin,medium tracking shot,"@char_lin walking down a rainy neon-lit alley at night, wet reflections on asphalt, shallow depth of field, subtle rain ambience"
02,ingredients_to_video,@char_lin,slow push-in close-up,"@char_lin stopping under a flickering convenience store awning, looking down at a glowing phone screen, cool blue rim light"
03,ingredients_to_video,@char_lin,over-the-shoulder shot,"@char_lin opening a wooden door into a warm dimly lit coffee shop, steam rising from espresso machine, soft jazz background"
```

> Bản dịch tiếng Việt: các cột là mã cảnh, chế độ, tham chiếu tài sản, máy quay, prompt. Cảnh 01: cảnh quay trung theo dõi, "@char_lin đi dọc một con hẻm mưa đêm đèn neon, phản chiếu ướt trên mặt nhựa đường, độ sâu trường ảnh nông, không khí mưa nhẹ". Cảnh 02: cận cảnh đẩy vào chậm, "@char_lin dừng dưới mái hiên cửa hàng tiện lợi nhấp nháy, cúi nhìn màn hình điện thoại phát sáng, ánh sáng viền xanh lạnh". Cảnh 03: cảnh qua vai, "@char_lin mở cánh cửa gỗ bước vào quán cà phê ấm áp ánh sáng mờ, hơi nước bốc lên từ máy espresso, nhạc jazz nhẹ làm nền".

![](image_06.jpg)

Tiện tay có thể ăn theo luôn cả Photo-to-Video / Remix bản tăng lượng trong Google Photos, cùng Stitch trong Google Labs (dùng ngôn ngữ tự nhiên vẽ nguyên mẫu UI App/Web) và Pomelli (nhập địa chỉ trang web chính thức tự động rút màu thương hiệu và phông chữ, xuất hàng loạt ảnh marketing mạng xã hội).

> Tránh một cái bẫy: Project Genie (Genie 3) có thể dùng văn bản tạo thế giới ảo 3D tương tác được hiện chủ yếu thuộc về Google AI Ultra cao cấp hơn, tài khoản Pro không tìm thấy là hiện tượng bình thường.

---

## Part 3: NotebookLM (Gemini Notebook) + plugin cào dữ liệu → dây chuyền nghiên cứu sâu và bài dài mật độ cao

![](image_07.jpg)

NotebookLM gốc đã tiến hóa thành Gemini Notebook, là siêu vũ khí trong AI Pro hợp nhất với người làm tự truyền thông, nhà nghiên cứu và nhà sáng tạo nội dung:

• Dung lượng tăng thẳng gấp 6 lần: tối đa dựng 500 sổ tay, một sổ tay nhét được 300 nguồn (bản miễn phí chỉ có 50), giới hạn một tệp 200 MB hoặc 500 nghìn chữ;

• Hạn mức sức mạnh tính toán gấp 4 lần: cũng đi theo chu kỳ làm mới cuộn mỗi 5 giờ; nếu một lần tạo nhiều bản podcast âm thanh (Audio Overviews) hoặc tổng quan video dùng cạn cửa sổ hiện tại, trên trang web nhấp thẳng Generate later xếp vào hàng đợi nền, hạn mức vừa khôi phục là tự động chạy xong.

![](image_08.jpg)

### Đừng dán liên kết thủ công từng cái: dùng plugin cào dữ liệu Chrome 3 phút rót đầy kho sự thật

Giao diện gốc của NotebookLM phản nhân loại nhất là chỉ thêm được nguồn từng cái một. Nhà sáng tạo chạy thật sự thông suốt đều treo tiện ích mở rộng nhập hàng loạt trong Chrome:

• NotebookLM Web Importer: khi làm nghiên cứu ngành mở hai ba mươi thẻ trang web, thanh bên một cú nhấp rót toàn bộ thẻ đang mở, danh sách URL hàng loạt, đăng ký RSS hoặc cả danh sách phát YouTube vào sổ tay chỉ định.

• YouTube to NotebookLM: khi mổ xẻ một blogger, khóa học công khai hoặc kênh podcast nào đó, nhập thẳng cả kênh/danh sách phát hàng loạt vào, trong nháy mắt có được một "kho tri thức bậc thầy ngành" truy xuất chéo được.

• NotebookLM Tools / WebSync: khi cần cào trang web động có trạng thái đăng nhập, xuất hàng loạt ghi chú thành ZIP, hoặc dùng lệnh gạch chéo tái sử dụng mẫu câu hỏi thường dùng thì rất thuận tay.

### Nghiên cứu sâu → bài dài mật độ cao, 4 bước đánh thực tế

1. Chỉ rót hàng cứng tay đầu: dùng plugin một lần rót tài liệu chính thức, PDF báo cáo tài chính/sách trắng, thẻ bài dài uy tín, danh sách phát YouTube phỏng vấn chất lượng cao vào sổ tay mới dựng (kiểm soát trong 20~80 nguồn tỉ lệ tín hiệu trên nhiễu cao, thà thiếu còn hơn thừa).

2. Trước tiên làm "kiểm tra sự thật và trích xuất phản đồng thuận", tuyệt đối không để nó viết thay toàn văn trực tiếp: để AI viết thẳng cả bài dài ắt ra mùi nước nồng nặc. Trước tiên dùng prompt dưới đây moi hết dữ liệu mâu thuẫn, con số thật và hiểu biết sâu phản trực giác ra, đồng thời bắt buộc kèm số thứ tự nguồn.

3. Dùng Audio Overviews + sơ đồ tư duy vuốt thuận mạch kể: tạo một đoạn podcast âm thanh 10 phút nghe trên đường đi làm, tiện tay mở sơ đồ tư duy Studio kiểm tra xem có sót chiều kích then chốt nào không.

4. Mang bảng sự thật đã kiểm tra viết chính văn: lấy bảng sự thật cứng đã trích ra làm nguyên liệu nền, theo giọng của mình phác thảo từng đoạn — vừa giữ được giọng người sống, vừa đè chết hoàn toàn ảo giác của mô hình lớn.

Prompt "trích xuất sự thật + khung xương bài dài" dán thẳng vào hộp thoại NotebookLM:

```
请严格基于本笔记本中的全部来源（禁止引入来源之外的猜测），为我整理一份长文写作事实库：
1. 【硬核数据与版本】：列出所有可验证的具体数字、定价、配额、日期与版本号，每条必须附来源引用编号。
2. 【来源冲突与边界】：指出不同来源之间说法矛盾的地方，以及各工具/方案明确做不到的限制和坑点。
3. 【3 个反共识切入点】：找出大多数人容易误解、但一手资料里明确反转的 3 个观点，配原文证据。
4. 【实战长文大纲】：基于以上事实，给出一个 4~5 节的实战型长文提纲，每一节标明「核心结论 + 对应的事实编号 + 建议做成速查表还是代码块」。
```

> Bản dịch tiếng Việt: Hãy dựa nghiêm ngặt vào toàn bộ nguồn trong sổ tay này (cấm đưa vào phỏng đoán ngoài nguồn), sắp xếp cho tôi một kho sự thật để viết bài dài: 1. [Dữ liệu cứng và phiên bản]: liệt kê mọi con số cụ thể, định giá, hạn mức, ngày tháng và số phiên bản kiểm chứng được, mỗi mục bắt buộc kèm số thứ tự trích dẫn nguồn. 2. [Xung đột nguồn và ranh giới]: chỉ ra chỗ các nguồn khác nhau nói mâu thuẫn, cùng những giới hạn và bẫy mà mỗi công cụ/phương án rõ ràng không làm được. 3. [3 điểm cắt vào phản đồng thuận]: tìm 3 quan điểm đa số dễ hiểu lầm nhưng tài liệu tay đầu rõ ràng đảo ngược, kèm bằng chứng nguyên văn. 4. [Dàn ý bài dài thực chiến]: dựa trên sự thật trên, đưa ra một dàn ý bài dài kiểu thực chiến 4~5 mục, mỗi mục ghi rõ "kết luận cốt lõi + số thứ tự sự thật tương ứng + khuyến nghị làm thành bảng tra nhanh hay khối mã".

---

## Part 4: Tín dụng Cloud / API $10 mỗi tháng + Antigravity / agy CLI → chạy thông hạ tầng tự động hóa cá nhân với chi phí bằng không

Google đã đóng gói thẳng quyền lợi cao cấp của Google Developer Program vốn độc lập vào AI Pro. Trong đó hàm lượng vàng cao nhất nhưng 90% người hoàn toàn chưa nhận, là khoản tín dụng Google Cloud / Gemini API $10 đô la Mỹ mỗi tháng.

Số tiền này hỗ trợ tích lũy cuộn 12 tháng (một năm $120, không hết hạn cuối tháng), trừ thẳng vào lời gọi API trả phí của Google AI Studio và hóa đơn Google Cloud.

### 5 bước nhận đủ (bắt buộc dùng tài khoản chính trả phí tự tay nhấp một lần)

1. Mở [Google AI Studio](https://aistudio.google.com/), ở [menu bên trái nhấp Claim free API credits (hoặc đi thẳng tới G](https://me.developers.google.com/benefits)oogle Developer Program Benefits).

2. Chọn dự án đã có hoặc Default Gemini Project được tạo mặc định.

3. Nhấp Set up billing liên kết hoặc tạo mới tài khoản thanh toán Cloud Billing (tạo mới tài khoản trả trước Prepay có thể cần nạp trước $5 tiền đặt cọc kích hoạt, sau khi kích hoạt gọi API thực tế ưu tiên trừ tín dụng tặng).

4. Xác nhận điều khoản và nhấp Redeem and Continue.

5. Nhất định tích chọn Auto-apply future Google Developer Program credits to this billing account, về sau mỗi tháng tự động nhận tiếp.

![](image_09.jpg)

### Cầm $10/tháng này + bộ công cụ nhà phát triển, 3 cách tiêu thực tế đáng tiền nhất

• Chạy script tự động hóa cá nhân gần như không hóa đơn: dùng Key trả phí của AI Studio gọi mô hình flagship nhẹ/Flash, đánh phụ đề cấp từ hàng loạt cho video cục bộ, làm sạch cấu trúc JSON cho tweet/tin tức cào mỗi ngày, chạy script tổng hợp tình báo định kỳ, với lượng dùng cá nhân $10/tháng thừa sức.

• Lấy Google Antigravity và agy CLI làm đài kỹ thuật agent chủ lực: Gemini CLI gốc đã nâng cấp tích hợp thành Antigravity CLI (agy) viết lại bằng Go, năng lực Jules thời kỳ đầu làm sửa mã bất đồng bộ trên GitHub phát PR cũng nhập vào hệ thống agent đám mây của Antigravity. Tài khoản AI Pro hưởng hạn mức đa agent cao hơn, ưu tiên lưu lượng và quyền mô hình flagship, có thể trực tiếp ở cục bộ để nó viết xong script xử lý video, rồi liên động colab-cli ở Part 1 đẩy lên GPU đám mây chạy.

• Trợ lý agent Gemini tích hợp trong Android Studio: viết ứng dụng khách hoặc tra tài liệu chính thức nhúng thẳng vào, khỏi mua thêm plugin bổ sung mã.

---

## Part 5: Gemini App, agent tự động Chrome và Workspace → ủy thác việc vặt hằng ngày, hủy các SaaS trùng lặp

Khối này dễ bị coi là "phần phụ tặng kèm" nhất, thực ra tính theo phần mềm trả phí độc lập, tùy tiện bật hai ba cái là tiết kiệm ra phí năm.

![](image_10.jpg)

### 1. Gemini App: từ hỏi đáp bị động chuyển thành chủ động làm việc

Trước tiên nhớ cơ chế hạn mức năm 2026: Gemini App đổi thành đo lường động theo sức mạnh tính toán (Compute-based) + làm mới cuộn mỗi 5 giờ + giới hạn mỗi tuần, AI Pro hưởng hạn mức gấp 4 lần bản miễn phí + ngữ cảnh siêu dài 1 triệu Token, dùng nổ còn mua bổ sung AI Credits theo nhu cầu được.

Hai chiêu kết hợp nên triển khai ngay nhất:

• Scheduled Actions (tác vụ định giờ/định kỳ). Mở mục Scheduled bên trái bản web Gemini, dán prompt dưới đây vào hộp nhập Describe a task. Mỗi ngày khoảng 7:30 sáng, Gemini sẽ tổng hợp email Gmail chưa đọc trong 24 giờ qua và lịch trình hôm đó.

```
请帮我创建一个名为「晨间简报」的 Scheduled Action。
从下一次北京时间早上 7:30 开始，每天执行一次。
检查我过去 24 小时的 Gmail 未读邮件和今天的 Google Calendar 日程，输出一份 3 分钟能看完的晨间简报：
1. 今天必须回复或处理的紧急邮件（最多 5 条，附发件人和一句话核心诉求）
2. 今天所有会议的时间、参会人及会前要准备的资料
3. 其他低优先级通知邮件合并成一句话带过
```

> Bản dịch tiếng Việt: Hãy giúp tôi tạo một Scheduled Action tên là "Bản tin buổi sáng". Bắt đầu từ 7:30 sáng giờ Bắc Kinh lần tới, mỗi ngày thực thi một lần. Kiểm tra email Gmail chưa đọc trong 24 giờ qua của tôi và lịch trình Google Calendar hôm nay, xuất ra một bản tin buổi sáng đọc xong trong 3 phút: 1. Email khẩn cấp hôm nay bắt buộc phải trả lời hoặc xử lý (tối đa 5 cái, kèm người gửi và yêu cầu cốt lõi một câu) 2. Thời gian, người tham dự của mọi cuộc họp hôm nay cùng tài liệu cần chuẩn bị trước họp 3. Các email thông báo ưu tiên thấp khác gộp thành một câu lướt qua.

![](image_11.jpg)

• Deep Research đả thông đĩa mạng cá nhân + Personal Intelligence: khi làm phương án khách hàng hoặc rà soát đối thủ, để thẳng Deep Research đồng thời truy xuất thư mục Google Drive của bạn + Gmail liên quan 30 ngày gần nhất + thông tin toàn mạng công khai 2026, một bước xuất ra bản tin quyết sách kèm trích dẫn nguồn kép trong ngoài.

### 2. Chrome Auto Browse: để trình duyệt tự chạy việc xuyên trang

Gemini in Chrome giờ thường trú ở thanh bên phải trình duyệt, đả thông thẳng Gmail, lịch, YouTube, bản đồ và Drive. Sau khi bật Auto Browse (agent duyệt tự động), ném thẳng việc trang web nhiều bước rườm rà cho nó — ví dụ theo ngân sách so giá xuyên trang đặt khách sạn, chọn hàng thương mại điện tử thêm giỏ gom giảm giá, điền hàng loạt biểu mẫu lặp lại. Nó sẽ tự động chuyển thẻ thao tác, dưới sự ủy quyền phối hợp trình quản lý mật khẩu đi quy trình, kế hoạch thực thi minh bạch toàn trình, bất cứ lúc nào cũng tạm dừng tiếp quản được hoặc để nền chạy xong chờ thông báo (mở dần theo khu vực, khu vực Mỹ khả dụng đầy đủ sớm nhất).

### 3. 4 hạng mục triển khai ẩn đáng tiền nhất trong bộ văn phòng Workspace

• Google Meet (thay thế thẳng Zoom trả phí): tài khoản miễn phí họp nhiều người 60 phút cưỡng chế ngắt kết nối; AI Pro bên dưới thừa hưởng quyền lợi cao cấp Google One, mở khóa thẳng họp nhiều người tối đa 24 giờ + ghi màn hình đám mây lưu Drive + khử nhiễu thông minh + đẩy luồng phát trực tiếp YouTube, lại chồng thêm Take notes for me của AI (tự động ghi biên bản và gửi việc cần làm vào Gmail/Tasks) và phụ đề dịch thời gian thực.

• Lịch hẹn đặt chỗ tăng cường của Google Calendar (thay thế thẳng Calendly): bản miễn phí chỉ dựng được 1 trang đặt chỗ và không nhắc tự động; AI Pro mở khóa nhiều trang đặt chỗ đối ngoại + tự động gửi email nhắc + kiểm tra xung đột thời gian xuyên nhiều lịch, hẹn khách hàng, hẹn phỏng vấn, làm tư vấn dùng thẳng nó.

• Google Sheets Canvas: không cần viết tay công thức phức tạp và bảng tổng hợp, một câu biến bảng gốc thành bảng điều khiển tương tác. Ném một bảng lưu lượng/doanh thu/chi tiêu vào, gửi thẳng đoạn này:

```
基于当前表格数据，用 Sheets Canvas 生成一个交互式月度复盘面板：
1. 顶部放 4 张核心 KPI 卡片（总计、环比变化、最高项、异常项）
2. 中间加一个按「类别」和「月份」联动筛选的趋势图
3. 底部列出 Top 5 贡献项和低于均值 20% 的预警行
所有汇总绑定原表公式，后续追加新行时面板自动更新。
```

> Bản dịch tiếng Việt: Dựa trên dữ liệu bảng hiện tại, dùng Sheets Canvas tạo một bảng rà soát hằng tháng tương tác: 1. Trên cùng đặt 4 thẻ KPI cốt lõi (tổng cộng, thay đổi so với kỳ trước, hạng mục cao nhất, hạng mục bất thường) 2. Ở giữa thêm một biểu đồ xu hướng lọc liên động theo "danh mục" và "tháng" 3. Dưới cùng liệt kê Top 5 hạng mục đóng góp và các dòng cảnh báo thấp hơn giá trị trung bình 20%. Mọi tổng hợp liên kết công thức bảng gốc, về sau thêm dòng mới bảng tự động cập nhật.

• Google Vids: biến Google Slides có sẵn một cú nhấp thành video thuyết trình có lồng tiếng, BGM và kiểm soát nhịp tự động, hỗ trợ gọi thẳng Veo bổ sung cảnh quay hoặc treo hình tượng ảo AI xuất hiện, làm khóa học và trình diễn sản phẩm cực nhanh.

---

## Part 6: 5 TB, YouTube, sức khỏe, nhà ở, hoàn tiền 10% và 4 cái bẫy lớn khi chia sẻ gia đình

Năm 2026 gói quà đời sống và phần cứng của Google AI Pro cũng tăng lực toàn diện:

• Lưu trữ đám mây 5 TB (2 TB thời kỳ đầu đã nâng cấp thành 5 TB, Drive / Gmail / Photos dùng chung, vừa hay lấy làm kho nguyên liệu cho xử lý video hàng loạt bằng Colab ở Part 1)

• YouTube Premium Lite (bản cá nhân): tặng theo khu vực (Mỹ, Nhật, Đài Loan và nhiều nước châu Âu v.v.), đa số video không quảng cáo, phát nền, tải offline (không gồm YouTube Music độc lập và Shorts)

• Google Health Premium (bản nâng cấp của Fitbit Premium gốc): Google Health Coach do Gemini điều khiển, tích hợp dữ liệu giấc ngủ, hồi phục và vận động của Pixel Watch / Fitbit đưa ra kế hoạch cá nhân hóa

• Google Home Premium (bản nâng cấp của Nest Aware gốc): dùng ngôn ngữ tự nhiên truy xuất video giám sát, nhận diện cảnh báo âm thanh như kính vỡ/chó sủa, kéo dài thời gian lưu video

• Hoàn tiền phần cứng 10% Google Store: mua điện thoại/đồng hồ/tai nghe Pixel/Nest ở cửa hàng chính thức hoàn 10% tín dụng cửa hàng

Nhưng mấy khối này cũng là nơi dễ dẫm bẫy nhất, nhìn chết ranh giới từ trước:

![](image_12.jpg)

Nhớ 4 ranh giới cứng là được:

1. Chia sẻ gia đình sẽ không tự động có hiệu lực: tối đa kéo 5 thành viên gia đình (tổng cộng 6 người), bắt buộc quản trị viên gia đình vào cài đặt Google One tự tay mở "Chia sẻ Google One với gia đình". Khi chia sẻ không gian 5 TB, album, email, tệp của mỗi người hoàn toàn cách ly riêng tư.

2. Gia đình dùng AI cao cấp kẹt cứng 18 tuổi: Deep Research, Google Flow, Workspace AI yêu cầu sinh nhật tài khoản thành viên gia đình đủ 18 tuổi, chưa đủ sẽ chặn thẳng.

3. Phúc lợi nhà phát triển và YouTube Lite chỉ nhận tài khoản chính: tín dụng Cloud $10 mỗi tháng, 200 sức mạnh tính toán Colab, hạn mức cao Antigravity và YouTube Premium Lite bản cá nhân đều không theo chia sẻ gia đình (YouTube Premium bản đầy đủ dùng chung cả nhà là quyền lợi của Google AI Ultra).

4. Thời kỳ dùng thử không có hoàn tiền 10%, gói đời sống nhìn mạnh vào khu vực thanh toán: thời kỳ dùng thử miễn phí 12 tháng tặng khi mua Pixel đặt hàng thường không kích hoạt hoàn tiền 10%, cần thời kỳ trả phí chính thức và ở quốc gia hỗ trợ (Mỹ/Canada/Anh/Đức/Úc v.v.). Tài khoản của bạn rốt cuộc sáng mấy hạng mục, mở thẳng one.google.com/benefits nhìn một cái kiểm tra là ổn nhất.

---

## Part 7: Danh sách thực thao 10 phút "nhận đủ toàn bộ hệ sinh thái + chạy thông"

Theo 8 bước dưới đây đánh dấu lần lượt, 10 phút nối hết tài sản ngủ đông vào quy trình làm việc:

```
[ ] 1. 核对本地全量福利
       https://one.google.com/benefits
       → 激活当前地区已开放的 YouTube Lite / Health / Home / Store 10% 返现

[ ] 2. 领走每月 $10 Cloud & API 抵用金（一年 $120，必领）
       https://aistudio.google.com/ （左侧 Claim free API credits）
       或 https://me.developers.google.com/benefits
       → 绑定结算账号，务必勾选 Auto-apply future credits

[ ] 3. 打开家庭共享（1+5 人）
       https://one.google.com/settings
       → 管理员手动开启共享，拉入家人/副号（确认年龄 18+）

[ ] 4. 点亮 Colab 200 算力 + 装好 CLI
       https://colab.research.google.com/
       → 主账号确认算力到账；终端跑 uv tool install google-colab-cli
       → 建 MyDrive/wink-batch/{in,out,state}，先跑 2 秒冒烟测试再扔正片

[ ] 5. 装好 NotebookLM 批量抓取插件，建第一个 300 来源事实库
       https://notebooklm.google.com/
       → Chrome 装 NotebookLM Web Importer / YouTube to NotebookLM
       → 一键灌入标签页与播单，用 Part 3 提示词抽事实库写大纲

[ ] 6. 跑通 Google Flow 固定角色 + 批量队列出片
       https://flow.google 与 https://flowmusic.google/
       → 先在 Ingredients 锁角色，用 Scenebuilder（Extend/Jump To）串镜头
       → 批量出图/分镜可挂 Chrome Flow 自动化队列扩展

[ ] 7. 给 Gemini 配 1 条 Scheduled Action 晨间简报
       https://gemini.google.com/
       → 粘贴 Part 5 提示词，让它每天 7:30 自动扫邮件和日程

[ ] 8. 退掉重复的外部办公订阅
       https://meet.google.com/ 与 https://calendar.google.com/
       → 长会议切回 Meet（24 小时 + 纪要），对外预约切回 Calendar 多预约页
```

> Bản dịch tiếng Việt:
> [ ] 1. Kiểm tra toàn bộ phúc lợi tại địa phương — https://one.google.com/benefits → kích hoạt YouTube Lite / Health / Home / hoàn tiền Store 10% đã mở ở khu vực hiện tại.
> [ ] 2. Nhận tín dụng Cloud & API $10 mỗi tháng (một năm $120, bắt buộc nhận) — https://aistudio.google.com/ (bên trái Claim free API credits) hoặc https://me.developers.google.com/benefits → liên kết tài khoản thanh toán, nhất định tích chọn Auto-apply future credits.
> [ ] 3. Mở chia sẻ gia đình (1+5 người) — https://one.google.com/settings → quản trị viên tự tay bật chia sẻ, kéo gia đình/tài khoản phụ vào (xác nhận tuổi 18+).
> [ ] 4. Thắp sáng 200 sức mạnh tính toán Colab + cài xong CLI — https://colab.research.google.com/ → tài khoản chính xác nhận sức mạnh tính toán vào tài khoản; terminal chạy uv tool install google-colab-cli → dựng MyDrive/wink-batch/{in,out,state}, chạy kiểm tra khói 2 giây trước rồi mới ném phim chính.
> [ ] 5. Cài xong plugin cào hàng loạt NotebookLM, dựng kho sự thật 300 nguồn đầu tiên — https://notebooklm.google.com/ → Chrome cài NotebookLM Web Importer / YouTube to NotebookLM → một cú nhấp rót thẻ và danh sách phát vào, dùng prompt Part 3 trích kho sự thật viết dàn ý.
> [ ] 6. Chạy thông cố định nhân vật Google Flow + hàng đợi hàng loạt xuất phim — https://flow.google và https://flowmusic.google/ → trước tiên khóa nhân vật trong Ingredients, dùng Scenebuilder (Extend/Jump To) nối cảnh quay → sinh ảnh/phân cảnh hàng loạt có thể treo tiện ích mở rộng hàng đợi tự động hóa Flow trên Chrome.
> [ ] 7. Cấu hình cho Gemini 1 Scheduled Action bản tin buổi sáng — https://gemini.google.com/ → dán prompt Part 5, để nó mỗi ngày 7:30 tự động quét email và lịch trình.
> [ ] 8. Hủy các gói đăng ký văn phòng bên ngoài trùng lặp — https://meet.google.com/ và https://calendar.google.com/ → họp dài chuyển về Meet (24 giờ + biên bản), đặt chỗ đối ngoại chuyển về nhiều trang đặt chỗ Calendar.

---
