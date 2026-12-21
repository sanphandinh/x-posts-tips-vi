# Tất cả bài gốc (tiếng Việt, mới nhất trước)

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

---

# Cách cho AI livestream TikTok để kiếm tiền quảng cáo

- **Tác giả:** えんま (@enma_fire)
- **Thời gian:** 2026-11-25 10:07:01 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/enma_fire/status/2125426000729440604
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Trước hết hãy xem cái này👇

[![Video](image_04.jpg)](https://x.com/enma_fire/status/2125426000729440604)

*Video — bấm vào ảnh để xem trên X.*

Bây giờ, cô gái AI
vừa trả lời bình luận
vừa tự phát sóng luôn.

Cô gái trên màn hình nhìn bình luận,
nói chuyện và miệng cũng cử động khớp theo.

Quá đỉnh đúng không????

Cách làm gồm 4 bước này👇

1. Chuẩn bị video làm khuôn mặt
2. Cài bộ công cụ vận hành vào máy tính
3. Viết tính cách và quy tắc trả lời
4. Đưa lên livestream và chuyển bình luận vào

Làm theo thứ tự này
là bạn cũng vận hành được tương tự.

### 1. Tạo ảnh khuôn mặt rồi biến thành video

Thứ đầu tiên cần chuẩn bị
là khuôn mặt hiển thị trên màn hình.

Trước hết dùng ChatGPT
để tạo ảnh khuôn mặt.

![](image_02.jpg)

Mở màn hình tạo ảnh,
rồi gửi nguyên văn đoạn này👇

```
写実的な日本人の若い女性のライブ配信者。16:9、胸から上。カメラ目線で正面を向いている。口は自然に閉じたまま、歯は見せない。穏やかで落ち着いた表情。シンプルな部屋の背景。やわらかい室内光。写真のようなリアルさ。文字、ロゴ、透かしは入れない。
```

> Bản dịch: Một nữ streamer người Nhật trẻ, tả thực. Tỉ lệ 16:9, từ ngực trở lên. Nhìn thẳng vào camera, hướng mặt về phía trước. Miệng khép tự nhiên, không lộ răng. Biểu cảm dịu dàng, điềm tĩnh. Phông nền phòng đơn giản. Ánh sáng trong nhà mềm mại. Chân thực như ảnh chụp. Không chèn chữ, logo hay watermark.

Lưu lại một tấm bạn ưng ý.

Tiếp theo, biến ảnh đó thành video.
Công cụ dùng là Kling.

![](image_03.jpg)

https://kling.ai/

Mở màn hình tạo video từ ảnh,
rồi nạp ảnh vừa tạo vào.

Ở frame đầu và frame cuối,
đặt cùng một ảnh.
Độ dài 10 giây là OK.

Đoạn văn gửi vào là đoạn này👇

```
写実的なライブ配信。カメラ目線のまま、正面を向き続ける。口は最初から最後まで自然に閉じたまま。しゃべらない。大きく笑わない。動きはごく小さく、自然なまばたき、肩のわずかな呼吸、頭の微かな動きだけ。表情は穏やか。カメラは完全に固定。ズームしない。パンしない。画角は最初のフレームと同じ。カットなし。文字や透かしは出さない。
```

> Bản dịch: Livestream tả thực. Giữ nguyên ánh mắt nhìn vào camera, tiếp tục hướng mặt về phía trước. Miệng khép tự nhiên từ đầu đến cuối. Không nói. Không cười lớn. Chuyển động cực kỳ nhỏ, chỉ chớp mắt tự nhiên, vai phập phồng nhẹ theo nhịp thở, đầu cử động rất khẽ. Biểu cảm dịu dàng. Camera cố định hoàn toàn. Không zoom. Không lia máy. Góc máy giống frame đầu tiên. Không cắt cảnh. Không hiện chữ hay watermark.

Ra video rồi thì lưu video lại.

Chỉnh về 25fps
cho khớp với chuyển động chính thức.
FFmpeg cài từ đây👇
https://ffmpeg.org

Lệnh để chỉnh là👇

```
ffmpeg -y -i kling.mp4 -vf fps=25 -an -c:v libx264 -pix_fmt yuv420p face.mp4

```

File face.mp4 làm xong
sẽ là khuôn mặt của buổi livestream.

### 2. Cài bộ công cụ vận hành vào máy tính

Công cụ dùng là LiveTalking.
Từ khớp miệng (lip-sync) đến cách xuất hình ảnh,
đều có đủ cả bộ.

Hãy làm trên máy tính
có card đồ họa NVIDIA.
Với wav2lip, tài liệu chính thức ghi
từ RTX 3060 trở lên.

Trước hết cài phần mềm phát sóng OBS
từ đây👇
https://obsproject.com/ja/download

Cài xong, mở OBS một lần
rồi cứ thế đóng lại là OK.
Camera ảo sẽ được đăng ký.

Tiếp theo, cài phần chính.
Repo👇
https://github.com/lipku/LiveTalking

Cách xuất ra camera ảo
https://doc.livetalking.ai/docs/virtualcam/

Việc dựng môi trường làm theo tài liệu chính thức.
https://docs.conda.io/en/latest/miniconda.html

Cài xong, chạy các lệnh này từ trên xuống👇

```
git clone https://github.com/lipku/LiveTalking.git
conda create -n livetalking python=3.12
conda activate livetalking
pip install torch==2.9.1 torchvision==0.24.1 torchaudio==2.9.1 --index-url https://download.pytorch.org/whl/cu128
cd LiveTalking
pip install -r requirements.txt
pip install pyvirtualcam pyaudio
```

Nếu phiên bản CUDA không phải 12.8,
hãy kiểm tra bằng nvidia-smi
rồi làm theo cách cài chính thức👇
https://pytorch.org/get-started/previous-versions

Model thì tải từ
Google Drive xuống.
https://drive.google.com/drive/folders/1FOC_MD6wdogyyX_7V1d4NDIO7P9NlSAJ?usp=sharing

Đặt wav2lip256.pth
vào models/
rồi đổi tên.
Tên mới là thế này👇

```
wav2lip.pth
```

Còn s3fd.pth đặt vào vị trí này👇

```
wav2lip/face_detection/detection/sfd/s3fd.pth

```

File nén khuôn mặt mẫu
thì giải nén, rồi đưa cả thư mục
vào data/avatars/.

Tên file là thế này👇

```
wav2lip256_avatar1.tar.gz

```

Dùng video vừa tạo
để tạo hình tượng (avatar).
Hãy chạy lệnh này👇

```
python -m avatars.wav2lip.genavatar --video_path face.mp4 --img_size 256 --avatar_id myavatar

```

img_size giữ nguyên 256.
File tạo ra
nằm trong data/avatars.

Phần "bộ não" trả lời bình luận
dùng Qwen của DashScope
theo tài liệu chính thức.

API key
lấy từ đây👇
https://bailian.console.aliyun.com/

Key lấy được đừng dán vào chat,
hãy ghi vào .env.

```
DASHSCOPE_API_KEY=ここにキー

```

> Bản dịch: DASHSCOPE_API_KEY=key của bạn ở đây

Đến đây là xong phần cài đặt.

### 3. Viết sẵn tính cách và quy tắc trả lời

Tiếp theo, quyết định tính cách của cô gái.

Cài đặt ban đầu chính thức
là một trợ lý kiến thức ngắn gọn.
Hãy đổi chỗ này thành nhân vật (persona) của cô gái livestream.

Chỗ cần sửa là llm.py.
Hãy thay đoạn văn system
bằng đoạn này👇

```
あなたはライブ配信中の女の子です。名前はひな。日本語で、短く、会話するように話します。明るくて、ちょっと軽い感じ。視聴者を置いてけぼりにしない。知らないことは作らない。攻撃的なコメントには乗らず、やんわり話を戻す。

```

> Bản dịch: Bạn là một cô gái đang livestream. Tên là Hina. Nói tiếng Nhật, ngắn gọn, như đang trò chuyện. Vui vẻ, hơi nhẹ nhàng thoải mái. Không để người xem bị bỏ lại phía sau. Không bịa những điều mình không biết. Không hưởng ứng bình luận công kích, nhẹ nhàng đưa câu chuyện trở lại.

Quy tắc trả lời cũng
thêm vào cùng chỗ đó👇

```
返事は1回あたり1〜2文まで。コメントしてくれた人の名前があれば、先に呼ぶ。スーパーチャットやメンバー加入が来たら、先にお礼を言う。質問には短く答えて、最後に会話が続く一言を添える。長く説明しない。同じ言い回しを連続で使わない。
```

> Bản dịch: Mỗi lần trả lời tối đa 1–2 câu. Nếu có tên người bình luận, hãy gọi tên họ trước. Nếu có Super Chat hoặc người đăng ký thành viên, hãy cảm ơn trước. Trả lời câu hỏi ngắn gọn, cuối câu thêm một lời để cuộc trò chuyện tiếp tục. Không giải thích dài dòng. Không dùng cùng một cách diễn đạt liên tiếp.

Tên giữ nguyên là Hina cũng được,
đổi thành tên bạn thích cũng OK.
Khi muốn đổi giọng điệu,
sửa cùng chỗ đó là đủ.

Giọng nói dùng Edge TTS
đã có sẵn từ đầu.
Nếu là giọng tiếng Nhật,
hãy chỉ định giọng này👇

```
ja-JP-NanamiNeural

```

Khởi động👇

```
python app.py --transport virtualcam --model wav2lip --avatar_id myavatar --tts edgetts --REF_FILE ja-JP-NanamiNeural

```

Nếu muốn thử trước bằng khuôn mặt mẫu,
hãy đổi chỉ định thành thế này👇

```
wav2lip256_avatar1

```

Khởi động được rồi thì mở trang này
bằng trình duyệt.
http://localhost:8010/virtualcam.html

Nhập chữ vào đây rồi gửi,
cô gái sẽ nói nguyên văn như vậy.
Đến cả phần miệng cử động
cũng kiểm tra được ở đây.

Trước hết hãy thử cho đọc
một câu ngắn một lần.
Nếu cô gái trên màn hình mở miệng
và cử động cùng lúc với giọng nói là OK.

### 4. Đưa lên livestream và chuyển bình luận vào

Hình ảnh xuất ra từ camera ảo.

Mở OBS,
thêm một source.
Thứ cần thêm là
"Thiết bị ghi hình" (Video Capture Device).

Âm thanh thì để thu
tiếng của máy tính.

Ở góc màn hình,
hãy hiện dòng chữ
"Phát sóng bằng AI" (AIによる配信).

Livestream YouTube
tạo được từ đây👇
https://studio.youtube.com

Khi tạo buổi phát sóng,
mục sử dụng AI chọn "Có".

Kết nối từ OBS tới YouTube,
rồi bắt đầu phát sóng.

Từ đây mới là phần chính.

Ô nhập trên màn hình
sẽ đọc nguyên văn lời bạn viết.
Khi muốn cho đọc một câu lấp khoảng trống,
dùng cái này là đủ.

Khi muốn cô gái trả lời bình luận,
hãy gửi bằng chat.
sessionid là 0.

Nếu dùng terminal thì thế này👇

Sao chép

curl -X POST http://localhost:8010/human \
  -H "Content-Type: application/json" \
  -d "{\"sessionid\":\"0\",\"type\":\"chat\",\"text\":\"ひなさん、はじめまして\"}"

Nếu chuyển vào nhiều lần, dùng cách này cũng được👇

Sao chép

import requests

comment = input("コメント: ")
requests.post(
    "http://localhost:8010/human",
    json={
        "sessionid": "0",
        "type": "chat",
        "text": comment,
    },
)

Vừa phát sóng vừa xem chat,
bình luận nào đến thì chuyển sang đây.

Câu trả lời không cần tự nghĩ.

Chuyển bình luận vào,
"bộ não" sẽ tạo câu văn,
giọng nói phát ra, miệng cử động.

Màn hình livestream
cứ thế chạy mãi.

Dễ quá đi mất??w

### Tóm tắt sơ qua

Việc cần làm chỉ có thế này.

✅ Tạo ảnh khuôn mặt, biến thành video
✅ Cài cả bộ công cụ, viết nhân vật
✅ Đưa lên livestream, chuyển bình luận vào

Mỗi khi có bình luận đến,
cô gái trên màn hình sẽ trả lời.

Không cần tự quay,
vẫn tạo được cô gái trên màn hình.

Giao trước việc trả lời cho AI.
Chỗ này mới là điểm lớn.

Lần này mình xin kết thúc ở đây.

Vậy nhé!

---

# 20 cách kiếm tiền bằng Muse

- **Tác giả:** Kくんサブ (@kei_monn)
- **Thời gian:** 2026-11-25 05:00:02 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/kei_monn/status/2125348745474605411
- **Loại:** thread (7 bài)

## Bài 1/7

20 cách kiếm tiền bằng Muse

Chỉ cần cài Muse vào máy tính,
đăng ký miễn phí mấy chỗ như A8・afb・Rakuten
là bắt đầu được "cách kiếm tiền giao việc cho AI",
mình đã làm thành bộ sưu tập 20 tấm hình, mỗi tấm một cách

・Affiliate hoa hồng cao (đăng ký miễn phí chuyển việc・app hẹn hò)
・Affiliate tình yêu afb／affiliate Rakuten／Rakuten ROOM
・Amazon／đăng ảnh TikTok／Instagram
・Video ngắn／vận hành X・nhận vận hành thuê
・note／Tips・Brain／Kindle／sticker LINE
・Coconala／Mercari／đăng bài về thẻ Pokémon

Tất cả đều kèm "câu lệnh copy-paste dùng ngay",
những thất bại thường gặp, và thời gian làm việc mỗi ngày

Nói kết luận trước thì
cái đầu tiên nên làm là "affiliate hoa hồng cao"

Lý do là sức nặng của mỗi đơn
Rakuten 4% với sản phẩm 3,000 yên → mỗi đơn 120 yên
Chiến dịch đăng ký miễn phí → cũng có ví dụ mỗi đơn 3,000 yên
Cùng một đơn mà chênh nhau 25 lần

Số đơn cần để đạt 30,000 yên/tháng (ví dụ tính toán)
Rakuten: 250 đơn
Kindle (mỗi cuốn 350 yên): khoảng 86 cuốn
Hoa hồng cao (mỗi đơn 3,000 yên): 10 đơn

Hơn nữa không tồn kho, không nhập hàng, không gửi hàng
Đăng ký cũng miễn phí

Ngược lại cũng có điểm yếu
Vì là thể loại nỗi lo sâu, không có uy tín thì người ta không đăng ký
Mỗi chiến dịch còn có điều kiện cấm đăng SNS hay điều kiện độ tuổi
→ Nên để Muse tra cứu, còn việc kiểm tra điều kiện thì con người làm

Vai trò của Muse là "tra cứu・so sánh・viết nháp"
Việc chọn dùng và kiểm tra là của mình
Chỉ cần giữ đúng cách phân chia này là OK

Thù lao và tỉ lệ hoa hồng tất cả đều là "mốc tham khảo・ví dụ"
Cuối cùng hãy kiểm tra ở trang chính thức và màn hình quản lý nhé

Lưu lại rồi xem lần lượt từ trên xuống trong thread↓

![](image_01.jpg)

![](image_02.jpg)

![](image_03.jpg)

![](image_04.jpg)

## Bài 2/7

Tấm 5〜8
dành cho người "không giỏi viết" "muốn thể hiện bằng hình ảnh"

■Rakuten ROOM
Chỉ cần xếp sản phẩm trên điện thoại thành "コレ" (món mình chọn)
Không cần đăng bài trên X, vẫn được tìm thấy ngay trong ROOM
2,000 yên×4%＝80 yên
Muốn 10,000 yên/tháng thì 125 đơn, khoảng 4 đơn/ngày (ví dụ)
3 tháng đầu cứ xác định là "giai đoạn gom đủ số lượng"

Điểm tạo khác biệt là lời giới thiệu
Trước: "Hộp đựng đồ dung lượng lớn, tiện lợi"
Sau: "Dành cho người ở phòng 6 chiếu mà đồ đạc cứ để nguyên trên sàn. Chiều cao vừa lọt dưới gầm giường (PR)"
Chỉ cần viết nỗi lo ở dòng đầu là đã khác

■Amazon (Moshimo Affiliate)
Dành cho độc giả không thuộc phe Rakuten
Mạnh nhất là bài so sánh "A và B, chọn cái nào?"
Ghế bàn làm việc 10,000 yên×3%＝300 yên×30 đơn/tháng＝9,000 yên (ví dụ)
Chưa kiểm tra thì đừng viết "giá rẻ nhất"

■Đăng ảnh TikTok
Không video, không lộ mặt, 6 tấm ảnh
Tấm 1 "Những thứ chỉ cần bỏ đi là tiết kiệm 5,000 yên/tháng"
Tấm 2〜5 mỗi tấm một thứ
Tấm 6 "Chi tiết xem ở profile"
Phần giới thiệu sản phẩm chỉ để ở một trong các tấm 2〜5
Chữ 15 phút＋ảnh 20 phút＝mỗi bài khoảng 35 phút

■Instagram
Carousel 10 tấm được người ta lưu lại
10,000 lượt tiếp cận×tỉ lệ chuyển sang profile 1%＝100 người
100 người×tỉ lệ click link 20%＝20 click (ví dụ)
Mỗi tuần ghi lại xem 20 click này thành bao nhiêu đơn

Ví dụ copy-paste cho Muse
"Tôi sẽ đăng bài ảnh TikTok (5〜7 tấm) chia sẻ mẹo tiết kiệm khi sống một mình. Hãy đưa ra 30 ý tưởng bài đăng, cân bằng giữa dạng tuyển chọn 〇〇, những thứ bỏ đi thấy tốt, và so sánh. Khi giới thiệu sản phẩm hãy ghi rõ PR, đừng viết phóng đại hiệu quả"

Cái nào thì đầu ra cuối cùng cũng là chiến dịch của Rakuten・Amazon・A8 thôi

![](image_05.jpg)

![](image_06.jpg)

![](image_07.jpg)

![](image_08.jpg)

## Bài 3/7

Tấm 9〜12
dành cho người "muốn biến việc đăng bài thành tài sản"

■Video ngắn
Không lộ mặt, chỉ cần phụ đề＋tư liệu＋giọng đọc là OK
Kịch bản làm bằng Muse 5 phút, dựng 25 phút
Cùng một video đăng lên YouTube・TikTok・Reels
Một lần làm, ba nơi

Ví dụ kịch bản 50 giây
0〜2 giây "Tiền điện thoại, bạn vẫn đang trả 8,000 yên/tháng à?"
3〜42 giây 3 lý do
43〜50 giây "Hợp đồng của bạn, hôm nay dành 5 phút xem thử đi"

10,000 lượt xem×tỉ lệ click phần mô tả 0.3%＝30 click
×tỉ lệ chốt đơn 3%≒1 đơn (số liệu giả định)
Dùng 3 giây đầu để chào hỏi là bị vuốt qua ngay

■Vận hành X (＋nhận vận hành thuê)
Profile quyết định trong 1 dòng
"Đưa 〇〇 tới những người 〇〇 bằng 〇〇"
Bài đăng: kiến thức 8 phần・giới thiệu 2 phần
Khi tài khoản của mình đã có khuôn mẫu, đó sẽ thành thành tích để nhận vận hành thuê
30,000 yên/tháng×2 công ty＝60,000 yên, công việc khoảng 20 giờ/tháng (ví dụ)
Nhận vận hành thuê trước khi tài khoản lớn lên thì không có thành tích nào để giải thích

■note
Thứ bán không phải khả năng viết mà là "quy trình đi trước một bước"
"Đã ghi sổ chi tiêu 5 năm" → "Template ghi chép cho người ghi sổ chi tiêu 3 ngày là bỏ"
Không cần thành tích ghê gớm
980 yên×khoảng 21 bản, 1,980 yên×khoảng 11 bản là được 20,000 yên/tháng (ví dụ・trước khi trừ phí)

■Claude×note
Muse: tra 10 bài note trả phí cùng thể loại rồi lập bảng
Claude: từ mục lục viết nháp chương 1 khoảng 1,500 ký tự
Mình: điền vào chỗ
Tự làm hết 20〜30 giờ → mốc tham khảo là 8〜12 giờ

Một câu dán vào Claude
"Đừng bịa trải nghiệm không có trong ghi chú, phần còn thiếu hãy để trống là "

Cho AI bịa cả trải nghiệm là nội dung mỏng đi ngay

![](image_09.jpg)

![](image_10.jpg)

![](image_11.jpg)

![](image_12.jpg)

## Bài 4/7

Tấm 13〜16
là nhóm "tự làm rồi bán"

■Tips・Brain
Không chỉ tự bán,
còn có tính năng giới thiệu nội dung của người khác để nhận thù lao (có hay không và tỉ lệ tùy từng sản phẩm)
9,800 yên×phí giới thiệu 30%＝2,940 yên/đơn (ví dụ)

Tuy nhiên chỉ giới thiệu
những thứ mình đã tự mua và đọc
Bài review theo khuôn "3 điểm tốt＋người không hợp"
Viết cả người không hợp lại càng được tin hơn
Đừng viết "chỉ với cái này kiếm 〇〇 yên/tháng" "để yên cũng kiếm được tiền"

■Xuất bản Kindle
Không tồn kho, không in ấn
500 yên×70%＝khoảng 350 yên/cuốn
Muốn 10,000 yên/tháng thì khoảng 29 cuốn
Ra 5 cuốn, mỗi cuốn bán 6 cuốn/tháng cũng khoảng 10,000 yên (ví dụ)
Tuần 1 nghiên cứu và mục lục, tuần 2〜3 mỗi ngày 1 chương, tuần 4 bìa và xuất bản
Cho AI viết toàn bộ thì sẽ bị chặn lại bởi review đánh giá thấp

■Sticker LINE
Quan trọng hơn vẽ đẹp là "ai×gửi cho ai×khi nào"
Nhân viên kinh doanh×cấp trên×đang đi gặp khách bên ngoài
"Tôi sẽ kiểm tra" "Tôi đang di chuyển" "Về đến nơi tôi sẽ liên lạc ngay"
Tình huống sử dụng càng rõ ràng càng có lý do để mua
Đừng phán xét chỉ bằng 1 bộ, hãy xác định là sẽ ra số lượng

■Coconala
"Việc gì tôi cũng làm" thì không được chọn
Trước: "Tôi hỗ trợ vận hành X"
Sau: "Tôi biên tập lại câu profile X của bạn thành dòng đầu tiên khiến người ta muốn đọc｜Giao trong 24 giờ"
2,000 yên×15 đơn/tháng＝30,000 yên (ví dụ trước khi trừ phí)
5 đơn đầu để giá rẻ lấy đánh giá, đủ 5 đơn thì tăng một chút, đủ 20 đơn thì thêm gói cao cấp

Ví dụ copy-paste cho Muse
"Tôi muốn đăng bán 〇〇 trên Coconala. Hãy tra 15 listing cùng danh mục, lập bảng tiêu đề・giá・thời hạn giao・nội dung・số đánh giá. Sau đó tạo 10 phương án tiêu đề và phần mô tả 800 ký tự. Đừng dùng cách diễn đạt hứa hẹn kết quả"

![](image_13.jpg)

![](image_14.jpg)

![](image_15.jpg)

![](image_16.jpg)

## Bài 5/7

Tấm 17〜20
Đây là chỗ quan trọng nhất

■Mua đi bán lại trên Mercari
Lợi nhuận＝giá bán−giá nhập−phí−phí gửi hàng
Áo sơ mi đồ cũ: 2,800−800−280−210＝1,510 yên (ví dụ)
Trước khi nhập hàng, thứ cần xem không phải giá "đang bán" mà là giá "đã bán hết"
Trước hết bắt đầu từ 10 món đồ không dùng trong nhà thì không có rủi ro nhập hàng
Nếu nhập hàng liên tục thì có trường hợp cần giấy phép kinh doanh đồ cũ (kiểm tra ở trang chính thức)

■Đăng bài về thẻ Pokémon
Không dự đoán giá thị trường
Chỉ "sắp xếp" ngày phát hành・sự kiện・cách bảo quản・diễn biến trong quá khứ
Sleeve 32 yên, loader 60 yên, case 120 yên (ví dụ mỗi món 4%)
Đơn giá nhỏ nên gom vào bài đăng về cách bảo quản để giới thiệu

■Affiliate hoa hồng cao, ứng dụng
Dù thu hút người bằng cách nào ở trên,
cuối cùng cũng đặt một đầu ra hoa hồng cao

Đồ dùng sống một mình → báo giá chuyển nhà, đường truyền internet
Tiết kiệm → SIM giá rẻ, tư vấn miễn phí về tài chính gia đình
Tình yêu・làm đẹp bản thân → app hẹn hò, tìm bạn đời kết hôn
Việc phụ・AI → đăng ký nhận tài liệu khóa học chứng chỉ, trải nghiệm miễn phí trường học

Chỉ Rakuten: 100 đơn×120 yên＝12,000 yên
Rakuten＋hoa hồng cao 5 đơn×3,000 yên＝27,000 yên
Số độc giả như nhau nhưng chỉ một đầu ra là đã khác (ví dụ tính toán)

Bài ghim làm theo 3 tầng
Tầng 1 Bài tổng hợp hữu ích nhất
Tầng 2 Quy trình trả lời nỗi lo tiếp theo của độc giả
Tầng 3 Chỉ một chiến dịch hoa hồng cao hợp với nỗi lo đó (PR)

■Tóm tắt
Bảng xếp hạng độ khó・đơn giá của 17 cách
Hạng 1 là affiliate hoa hồng cao (A8)
Đăng ký miễn phí・không tồn kho・mỗi đơn lớn

Tiêu chí quyết định có nên nối vào hay không là
"Bạn có giới thiệu cái này cho bạn bè không"
Chiến dịch chỉ vì thù lao cao mà không liên quan đến nỗi lo thì đừng dán vào

![](image_17.jpg)

![](image_18.jpg)

![](image_19.jpg)

![](image_20.jpg)

## Bài 6/7

Cuối cùng nếu chỉ chọn một cái
thì vẫn là affiliate hoa hồng cao

Việc làm trong 24 giờ đầu tiên
①Đăng ký miễn phí A8 (nếu thể loại tình yêu thì thêm afb)
②Nhờ Muse so sánh các chiến dịch
③Chọn một thể loại, viết profile trong 1 dòng
④Đăng một bài về nỗi lo (chưa cần giới thiệu)

Câu copy-paste cho bước ②
"Hãy so sánh các chiến dịch công ty giới thiệu việc làm và app hẹn hò có thể giới thiệu trên http://A8.net, trong phạm vi kiểm tra được ở trang chính thức. Hãy lập bảng tên dịch vụ・dành cho người như thế nào・có đăng ký miễn phí được không・nỗi lo chính của người dùng・góc giới thiệu trên SNS. Số tiền thù lao và điều kiện ghi nhận kết quả tôi sẽ kiểm tra ở màn hình quản lý nên để trống. Thông tin không kiểm tra được hãy viết là 『cần kiểm tra』"

Mốc tham khảo 30 ngày đầu
Ngày 1〜7: mỗi ngày 2 bài về nỗi lo
Ngày 8〜14: đặt một chiến dịch vào bài ghim (ghi rõ PR)
Ngày 15〜30: tăng những nỗi lo đang lên

Phân rã con số (ví dụ)
Chiến dịch 5,000 yên/đơn, muốn 50,000 yên/tháng thì 10 đơn
Tỉ lệ đăng ký 2% thì 500 click
Tính ra khoảng 1,700 lượt hiển thị/ngày là tới (giả định)

SNS có được đăng không・điều kiện ghi nhận・điều kiện độ tuổi khác nhau theo từng chiến dịch nên
cuối cùng hãy kiểm tra ở trang chính thức và màn hình quản lý
Khi giới thiệu nhớ ghi rõ PR nhé

Quy trình chi tiết hơn mình đã tổng hợp ở bài ghim↓

🔗 [A8.net của affiliate](https://t.co/Mrf8zvyr7H)

> A8.net là dịch vụ affiliate hỗ trợ PC・điện thoại thông minh, được khoảng 27,000 nhà quảng cáo・3.7 triệu trang affiliate tin dùng, là quảng cáo internet theo kết quả quy mô lớn nhất Nhật Bản, nơi ngay cả người mới cũng dễ dàng kiếm thu nhập phụ.

## Bài 7/7

Ai muốn quyết định cái đầu tiên thì chỉ cần xem bài ghim trên profile của mình thôi https://x.com/kei_monn/status/2125426789464096961/photo/1

![](image_21.jpg)

---

# Người này thu nhập mỗi tháng 130 nghìn đô la

- **Tác giả:** 陆小浩 (@pietehao)
- **Thời gian:** 2026-11-23 14:10:00 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/pietehao/status/2124762371914670573
- **Loại:** post

Người này thu nhập mỗi tháng 130 nghìn đô la

Video 25 phút, anh ấy triển khai chi tiết từng bước thao tác

Học đi, anh em https://x.com/pietehao/status/2124762371914670573/video/1

[![Video](image_01.jpg)](https://x.com/pietehao/status/2124762371914670573)

*Video (1520s) — bấm vào ảnh để xem trên X.*

---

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

---

# Cách điều khiển X bằng Muse｜Cài Grok Build xong thì dùng được tìm kiếm X và Grok Imagine

- **Tác giả:** 聖星あい＠AI愛好家 (note.com/seisei_ai_1st)
- **Thời gian:** 2026-11-01 20:20:10 (Asia/Saigon, UTC+7)
- **URL:** https://note.com/seisei_ai_1st/n/n955868a90fc7
- **Nền tảng:** note.com
- **Giá / paywall:** price=0, is_limited=False, can_read=True
- **Ghi chú:** Bài này **miễn phí**, `price=0`, `is_limited=false`, `can_read=true`. Đã lấy được toàn bộ body từ API công khai note.com (không bị chặn paywall).
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc bằng tiếng Nhật. Các đoạn prompt copy-paste được giữ nguyên tiếng Nhật, kèm bản dịch ngay bên dưới.

## Tóm tắt (tiếng Việt)

Bài miễn phí trên note.com của 聖星あい hướng dẫn cài Grok Build vào máy tính của Muse bằng ngôn ngữ tự nhiên, nhờ đó Muse tìm kiếm được trên X và dùng Grok Imagine tạo ảnh/video chất lượng cao hơn. Muse có gói miễn phí, nhưng phần Grok vẫn dùng hạn mức tài khoản Grok của người dùng.

## Media

- `cover.png`: https://assets.st-note.com/production/uploads/images/330961517/rectangle_large_type_2_baa6b4ec85812ee969ab64a842d2efe5.png
- `image_01.png`: https://assets.st-note.com/img/1793522899-UbvPtsANXulBycGRKaLwiegT.png
- `image_02.png`: https://assets.st-note.com/img/1793522906-YQzWCJP2D6gFTR3huxINj1ql.png
- `image_03.png`: https://assets.st-note.com/img/1793522913-D5gjl8EOxIh1JBGreNKdz3ma.png
- `image_04.png`: https://assets.st-note.com/img/1793522919-daAozGrKkiJCqntOhBT2c5wP.png
- `image_05.png`: https://assets.st-note.com/img/1793522935-eIVdB5CzYhZFfrLSM8t6H720.png

## Nội dung đầy đủ

Mình là [聖星あい＠AI愛好家](https://note.com/seisei_ai_1st).

Đã được một thời gian kể từ khi mình bắt đầu dùng agent AI cá nhân “Muse”.

Phần giới thiệu về bản thân Muse (làm được gì, phí, cách bắt đầu, lưu ý) mình đã viết ở bài trước, mời các bạn xem.

Nhờ chat là Muse tra cứu giúp, viết bài giúp. Nhưng có một “không làm được” khá lớn.

**Không tìm kiếm được trên X (Twitter cũ).**

Tìm kiếm mạng xã hội của Muse chỉ gồm Instagram / Threads / Facebook, không có X. Mình cũng đã thử kết nối MCP chính thức của X (quy tắc để AI dùng công cụ của dịch vụ bên ngoài), nhưng vì cơ chế xác thực nên không khớp với luồng liên kết của Muse.

Nói thật, việc tạo ảnh và video thì Muse vẫn làm được. Mình cũng đã làm vài sản phẩm. Chỉ là chất lượng, thành thật mà nói, vẫn chưa ổn; nhiều khi không ra được đúng hình và chuyển động như ý. Mình cũng muốn có một cách tạo chất lượng cao hơn một bậc.

![image](https://assets.st-note.com/img/1793522899-UbvPtsANXulBycGRKaLwiegT.png)

![image](https://assets.st-note.com/img/1793522906-YQzWCJP2D6gFTR3huxINj1ql.png)

## Đổi hướng suy nghĩ: cài Grok Build vào máy tính của Muse

Vì vậy mình đổi cách nghĩ. **Grok vốn đã có sẵn tìm kiếm X (x_search) và Grok Imagine để tạo ảnh/video. Vậy thì cứ cài CLI chính thức của Grok là “Grok Build” vào máy tính của Muse là được.**

CLI là công cụ điều khiển bằng cách gõ lệnh chữ.

……Dù nói vậy, không phải mình tự gõ lệnh. **Toàn bộ phần cài đặt mình giao cho Muse bằng ngôn ngữ tự nhiên.** Không cần kiến thức terminal. Bài này đọc miễn phí toàn văn.

![image](https://assets.st-note.com/img/1793522913-D5gjl8EOxIh1JBGreNKdz3ma.png)

## Trước hết: Muse có thể bắt đầu miễn phí

Nói trước luôn, bản thân Muse **dùng được gói miễn phí**.

Grok Bot mà mình vẫn dùng hằng ngày để vận hành Instagram là cơ chế lấy hợp đồng trả phí của Grok làm tiền đề. So với đó, Muse cho phép “cứ dùng thử miễn phí trước”, nên dễ bắt tay hơn.

Nhưng viết thật thì, tìm kiếm X và tạo Imagine trong bài này dùng hạn mức gói Grok của mình. Muse thì miễn phí, nhưng phần mượn tính năng Grok vẫn cần tài khoản và hạn mức bên phía Grok.

- Cần có: tài khoản Grok. Mình dùng gói trả phí Grok của chính mình. Grok Build, theo trang giá chính thức (kiểm tra ngày 1/11/2026), được ghi là gói miễn phí cũng dùng được với giới hạn số lần.

- Việc sử dụng sẽ tiêu hạn mức của gói. Tìm kiếm X và tạo nội dung đều không phải không giới hạn, nên hãy kiểm tra hạn mức gói của bạn.

## Cài đặt: chỉ cần gửi cho Muse một đoạn này

Lời mình gửi trong chat của Muse roughly là nội dung như dưới. Có thể copy-paste dùng luôn.

```
Grok Buildをインストールして、ログインまで済ませたい。進め方は任せるけど、ルールは守って。
①インストーラーは実行する前に中身を確認して、配布元・インストール先・管理者権限（sudo）の有無を報告して
②ログインやパスワード入力が必要になったら、私が公式画面で自分でやるので、その手前で止まって、どの画面で何をするかだけ教えて
③お金がかかる操作は、私の許可なしにやらないで
④各ステップが終わったら、成功／失敗／スキップを一言で報告して。失敗したら原因と対策案も付けて
```

> Bản dịch prompt:
>
> Mình muốn cài Grok Build và hoàn tất luôn phần đăng nhập. Cách làm thì giao cho bạn, nhưng phải giữ các quy tắc sau.
> ① Trước khi chạy trình cài, hãy kiểm tra nội dung, rồi báo nguồn phân phối, thư mục cài, và có dùng quyền quản trị (sudo) hay không
> ② Nếu cần đăng nhập hoặc nhập mật khẩu, mình sẽ tự làm trên màn hình chính thức, nên hãy dừng ngay trước bước đó và chỉ nói rõ đang ở màn nào, phải làm gì
> ③ Thao tác phát sinh chi phí thì không làm nếu chưa có phép của mình
> ④ Mỗi bước xong, hãy báo một câu: thành công / thất bại / bỏ qua. Nếu thất bại thì kèm nguyên nhân và hướng xử lý

Chỉ vậy thôi. Phần còn lại Muse tự làm trên máy tính của mình.

## Việc Muse đã làm (3 bước)

Thực tế Muse đã làm những việc như sau. Tất cả là việc phía Muse, mình không làm gì cả.

**Bước 1: Kiểm tra nội dung trình cài chính thức**

Muse lưu trình cài chính thức thành file rồi kiểm tra nội dung. Nó xem nguồn phân phối có phải domain chính thức của x.ai không, thư mục cài có nằm dưới home không, và có dùng sudo (quyền quản trị) không.

**Bước 2: Báo “không vấn đề” rồi mới cài**

Báo không vấn đề xong mới chạy trình cài.

**Bước 3: Chạy tới bước kiểm tra phiên bản**

Nó chạy luôn tới bước xác nhận đã cài được hay chưa, kiểm tra phiên bản. Trên máy mình, đã vào được grok 1.0.70.

![image](https://assets.st-note.com/img/1793522919-daAozGrKkiJCqntOhBT2c5wP.png)

## Việc mình làm chỉ là phê duyệt đăng nhập

**Phần mình phải tự làm chỉ là phê duyệt đăng nhập lúc cuối.** Muse đưa URL và mã “xác thực thiết bị”. Xác thực thiết bị là cơ chế để chính chủ xác nhận đăng nhập trên một máy khác với máy đang được điều khiển.

- Mở URL được đưa ra trên điện thoại hoặc PC của mình

- Đăng nhập bằng tài khoản Grok của mình

- Kiểm tra mã rồi phê duyệt

Xong thì phía Muse hiện “Signed in”, hoàn tất.

**Không có lần nào mình đưa mật khẩu cho Muse.** Mình nghĩ đây là điểm hay nhất của cách làm này.

## Thử nghiệm 1: nhờ tìm kiếm X

Cài xong thì lúc dùng vẫn chỉ cần ngôn ngữ tự nhiên.

```
X Searchを使って、「Grok Build」に関する直近7日の公開投稿を5件、日付・アカウント・URL付きで教えて
```

> Bản dịch prompt:
>
> Dùng X Search, cho mình 5 bài đăng công khai về “Grok Build” trong 7 ngày gần nhất, kèm ngày, tài khoản và URL

Kết quả trả về là 5 bài thật. Có cả bài đăng khoảng 16 giờ cùng ngày, mọi URL đều là post thật. Mình dùng ở chế độ chỉ đọc, không đăng bài hay like.

Như vậy, chỉ một lượt chat là đã tra được “X lúc này”.

## Thử nghiệm 2: nhờ Grok Imagine tạo ảnh và video

Tạo nội dung cũng nhờ theo cách tương tự.

```
夕日の海岸を写した写真風の画像を1枚作って
```

> Bản dịch prompt: Hãy tạo 1 tấm ảnh kiểu ảnh chụp bãi biển lúc hoàng hôn

→ Trả về một tấm phong cảnh hoàng hôn trông như ảnh thật (1248×832).

```
夕日の海岸で波が静かに打ち寄せる短い動画を作って
```

> Bản dịch prompt: Hãy tạo một video ngắn, sóng lặng lẽ vỗ vào bãi biển lúc hoàng hôn

→ Tạo được video 6 giây (có tiếng).

![image](https://assets.st-note.com/img/1793522935-eIVdB5CzYhZFfrLSM8t6H720.png)

## Chỗ mình vướng

Chỉ vướng đúng một điểm. Việc tạo nội dung là thao tác cần phê duyệt “có được chạy không”, nên trong môi trường chạy phía sau như Muse, nếu để nguyên thì sẽ dừng vì chờ duyệt. Lần này mình để phía Muse tự duyệt rồi đi tiếp thì mới thông. Nếu dùng trên màn hình thông thường thì chỉ cần trả lời bước xác nhận, không phải chuyện khó.

## Tóm lại

- Cài đặt **chỉ cần nhờ Muse trong chat bằng ngôn ngữ tự nhiên**. Không cần nhớ từng bước cài chi tiết

- Nhờ cài Grok Build, **Muse tìm kiếm được trên X, và tạo được nội dung bằng Grok Imagine chất lượng cao hơn bản tiêu chuẩn của Muse**

- Việc của mình chỉ là phê duyệt đăng nhập (tự kiểm tra URL và mã trên máy mình). Không đưa mật khẩu

- Mẹo là ghi sẵn luật an toàn vào lời nhờ ban đầu (không lộ thông tin bí mật / thao tác tốn tiền phải hỏi trước / mỗi bước báo kết quả)

- Bản thân Muse bắt đầu được miễn phí. Cửa vào thấp hơn Grok Bot

Những thứ mình tưởng “không làm được”, chỉ cần cách đưa công cụ vào là gần như giải quyết được.

## Báo trước kỳ sau: chế độ Muse “mặt trái”

Thực ra phía trước còn nữa.

Nếu dùng một mẹo, Muse sẽ vào “chế độ mặt trái” do mình tự đặt tên, và **có thể tạo cả ảnh, video dành cho người lớn một cách tự do**. Đây là cơ chế khác hệ thống so với phần tạo qua Grok lần này, tầm những thứ làm được khác hẳn.

Cách làm mình đã viết ở bài riêng “裏Museモード” (chế độ Muse mặt trái).

## Mã mời Muse

Hãy thử agent AI cá nhân “Muse”. Nếu trong 48 giờ sau khi tham gia, bạn dùng mã của mình trong [Cài đặt], cả hai chúng ta sẽ nhận 1 tỷ Muse token.

Mã: YAHZWF

Đăng ký tại 👇
Sau khi đăng ký, vào phần cài đặt nhập mã trên để nhận token!

[Muse — Your Personal AI Agent Try Muse, your personal AI agent that gets things done. Give muse.ai](https://muse.ai/join)https://muse.ai/join

Cảm ơn đã đọc đến cuối. Mình là 聖星あい.

> 📣
> Gửi những bạn muốn biết thêm kinh nghiệm thực chiến với công cụ AI

Tại Studio Notes｜Phòng thí nghiệm creator AI, mình chia sẻ kinh nghiệm thực chiến về tạo ảnh/video AI, vận hành SNS, agent AI và tự động hóa. Các bài trả phí như “裏Museモード” thì thành viên đọc được mà không mất thêm tiền.

Gói Standard 1.480 yên/tháng, đọc không giới hạn.

[Xem membership](https://note.com/seisei_ai_1st/membership)

[Studio Notes｜AIクリエイター実験室｜聖星あい＠AI愛好家 AI画像・動画生成、SNS運用、自動化、AIエージェント構築など、私が実際に課金・検証しながら得た知見を共有するメンバーシ note.com](https://note.com/seisei_ai_1st/membership)https://note.com/seisei_ai_1st/membership

---

# Khám phá thiết kế Super-agent: Hướng tới một hệ thống agent tự chủ hơn

- **Tác giả:** DeepSeek Harness (@DeepSeekHarness)
- **Thời gian:** 2026-11-01 18:37:54 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/DeepSeekHarness/status/2116857257245987236
- **Loại:** article

![Ảnh bìa](image_01.jpg)

> Bài viết gốc bằng tiếng Trung. Đây là bản dịch máy.

> Bài viết này bàn về các ý tưởng kiến trúc. Đây không phải là bài giới thiệu các tính năng hiện có của DeepSeek Harness.

### 1. Super-agent

Trong năm qua, các coding agent và những agent làm một nhiệm vụ đơn lẻ khác đã cho thấy model có thể dùng công cụ để giải quyết các vấn đề phức tạp, trong khi ngày càng ít cần con người giám sát liên tục và can thiệp từng bước. Model cũng đã giỏi hơn trong việc điều phối nhiều agent, giúp việc tổ chức và lên lịch công việc xuyên qua nhiều session trở nên khả thi. Khi con người ít tham gia vào khâu thực thi cấp thấp hơn, vai trò của họ dần chuyển lên các quyết định và phê duyệt ở cấp cao hơn.

Model tốt hơn cũng mở ra những ứng dụng mới. Gần đây, nhiều personal agent đã xuất hiện. Chúng kết nối trực tiếp với các nền tảng nhắn tin, lịch, email và công việc hằng ngày, theo dõi các luồng thông tin và hỗ trợ các nhiệm vụ. Personal agent chỉ là một ứng dụng của cách làm việc luôn trực tuyến, hướng sự kiện này. Cách làm việc này không riêng cho nhu cầu cá nhân, mà cũng có giá trị trong công việc thương mại như phát triển phần mềm.

Tuy nhiên, các thiết kế agent phổ biến hiện nay khó hỗ trợ cách làm việc này trên nhiều nhiệm vụ hoặc cả một đội. Agent vẫn dùng một session duy nhất làm đơn vị công việc cơ bản, và các session tách biệt với nhau. Một người dùng chạy nhiều nhiệm vụ song song phải tự chuyển qua lại giữa các session và ghi nhớ mỗi session chứa gì. Theo kinh nghiệm của chúng tôi, một người thường chỉ có thể theo dõi từ 3 đến 5 session đang hoạt động cùng lúc. Với những thiết kế này, một nhiệm vụ đơn lẻ bị giới hạn bởi năng lực của model, nhưng việc làm nhiều nhiệm vụ cùng lúc bị giới hạn bởi sự chú ý của con người.

Việc bổ sung CLI, MCP hoặc các connector bên ngoài vào một agent một session chạy cục bộ sẵn có giúp nó nhận được tin nhắn từ bên ngoài, nhưng những giới hạn cơ bản của nó vẫn còn. Nó vẫn chạy trong một session đồng bộ, bị chặn ở các thao tác dài, context của các nhiệm vụ khác nhau bị trộn lẫn với nhau, và mọi thứ dừng lại mỗi khi thiết bị cục bộ mất mạng. Việc duy trì một hệ thống như vậy đòi hỏi rất nhiều công sức thủ công.

Vượt qua những giới hạn này đồng nghĩa với việc tách agent khỏi bất kỳ session đơn lẻ nào do con người điều khiển thủ công. Thay vào đó, agent nên là một thực thể liên tục duy nhất, giữ context của mình xuyên qua các session và làm việc trên nhiều nhiệm vụ phức tạp cùng lúc, mà các nhiệm vụ không can thiệp lẫn nhau. Chúng tôi gọi loại agent này và kiến trúc hệ thống của nó là Super-agent.

Ví dụ, instance Super-agent nội bộ của chúng tôi, chạy trên DeepSeek Harness, có thể tiếp tục cùng một nhiệm vụ phát triển xuyên qua IM và GitHub. Nó cũng theo dõi phản hồi trong các nhóm chat công khai và, ngay cả khi không ai @-mention nó, tự tìm nguyên nhân gốc rễ và mở Pull Request để sửa chúng:

![](image_02.jpg)

![](image_03.jpg)

Chúng tôi tin rằng một Super-agent có bốn đặc điểm cơ bản:

- Liên tục: Người dùng có thể tương tác trực tiếp với nó ở nơi họ đã làm việc, như chat IM và bình luận GitHub, và nó luôn tạo cảm giác là một agent duy nhất. Họ không bao giờ phải băn khoăn liệu session X có thông tin Y trong context của nó hay không. Ví dụ, nếu người dùng yêu cầu Plan A trong IM và sau đó chuyển sang Plan B trong một bình luận Pull Request trên GitHub, agent hiểu sự thay đổi và điều chỉnh việc nó đang làm.

- Hiệu quả: Nó phản hồi nhanh và hoàn thành nhiều nhiệm vụ phức tạp song song, mỗi nhiệm vụ ở tiêu chuẩn cao. Nó có thể nhận chỉ thị tiếp theo trước khi lệnh hoặc nhiệm vụ trước đó kết thúc.

- Chủ động: Nó không chờ chỉ thị từng bước. Nó theo dõi các sự kiện trong môi trường của mình, xử lý bất cứ điều gì đáng xử lý, và im lặng trong các trường hợp còn lại.

- Bền bỉ: Nó luôn trực tuyến, kết nối trực tiếp với các môi trường làm việc thật của người dùng, và tự động phục hồi khỏi các bất thường trong quá trình vận hành dài hạn.

Không một vòng lặp ReAct đơn lẻ nào có thể cung cấp cả bốn đặc điểm này cùng lúc, vì vậy chúng phải đến từ kiến trúc hệ thống xung quanh nó. Những ràng buộc thiết kế tương tự thường tạo ra những kiến trúc tương tự. Khi mục tiêu là một hệ thống luôn trực tuyến, phản hồi đồng thời với các sự kiện từ môi trường, chúng tôi kỳ vọng personal agent và agent cho công việc thương mại như phát triển phần mềm sẽ đi đến những thiết kế tương tự. Việc xây dựng một hệ thống như vậy cũng đặt ra nhiều vấn đề giống với những vấn đề đã được nghiên cứu lâu trong lĩnh vực hệ thống máy tính, vì vậy nhiều ý tưởng thiết kế kinh điển từ lĩnh vực đó cũng áp dụng được ở đây.

Cách triển khai sẽ khác nhau, nhưng chúng tôi cho rằng năm module tạo thành khung cơ bản hỗ trợ những đặc điểm này. Kiến trúc hai lớp (Mục 2) cung cấp cả tương tác liên tục lẫn khả năng xử lý đồng thời hiệu quả. Thiết kế hướng sự kiện (Mục 3) giúp agent trở nên chủ động. Tương tác đa kênh song công toàn phần (Mục 4) giữ cho mỗi lần trao đổi với người dùng vừa liên tục vừa hiệu quả. Việc tách compute, state và môi trường (Mục 5), cùng với một Watchdog (Mục 6), giữ cho agent luôn trực tuyến bền bỉ trên nhiều thiết bị và giúp nó tự phục hồi khỏi các bất thường.

Sơ đồ dưới đây đưa ra cái nhìn tổng quan về kiến trúc Super-agent. Các module được đánh dấu [2] đến [6] được trình bày trong Mục 2 đến Mục 6:

![](image_04.jpg)

## 2. Kiến trúc hai lớp

Việc hỗ trợ cả tương tác liên tục xuyên kênh lẫn xử lý đồng thời hiệu quả xuyên nhiệm vụ buộc phải có một sự đánh đổi cơ bản giữa tính liên tục và thông lượng trong cách hệ thống tổ chức các session của mình.

Việc định tuyến mọi sự kiện đến một session duy nhất mang lại context liên tục nhất, vì session đó nhìn thấy mọi thứ. Nhưng một vòng lặp ReAct chạy từng bước một, điều này giới hạn tốc độ làm việc của một session duy nhất: nhiệm vụ mất nhiều thời gian và thông lượng vẫn thấp. Các chi tiết trung gian của những nhiệm vụ khác nhau cũng bị đan xen trong một context, làm giảm chất lượng kết quả.

Việc cấp cho mỗi sự kiện một session mới riêng của nó đảo ngược sự đánh đổi. Nó tối đa hóa thông lượng đồng thời, nhưng khi các nhiệm vụ không hoàn toàn độc lập, việc thiếu một context toàn cục dùng chung khiến kết quả của chúng rời rạc. Nhiều session trả lời người dùng riêng rẽ cũng khiến tương tác trở nên khó hiểu.

Để có cả tính liên tục lẫn thông lượng, chúng ta có thể chia công việc giữa hai lớp. Một lớp Router sống lâu dài (Mục 2.1) duy trì tính liên tục toàn cục bằng cách xử lý mọi tương tác với con người và điều phối toàn cục, trong khi một lớp Worker với context tách biệt (Mục 2.2) chạy các nhiệm vụ với mức đồng thời cao, như minh họa dưới đây:

![](image_05.jpg)

Với kiến trúc hai lớp, hệ thống đảm nhận việc quản lý context và thực thi đồng thời, vì vậy người dùng hiếm khi phải nghĩ về session và luôn làm việc với cùng một Super-agent. Do đó, việc bắt người dùng tự quản lý session phần lớn là một thói quen thiết kế mang theo từ các LLM API cấp thấp. Session nên là một chi tiết triển khai của hệ thống, không phải gánh nặng tinh thần cho người dùng của nó.

Trong các thiết kế hiện có, một session làm hai việc: nó quản lý context của model, và nó là đơn vị quản lý dự án của người dùng. Một khi sản phẩm được tách khỏi các session nền tảng, việc quản lý dự án không còn phải tuân theo ranh giới session nữa. Việc cung cấp tương tác và quản lý nhiệm vụ nào cho người dùng trở thành một câu hỏi sản phẩm riêng, mà chúng tôi sẽ quay lại sau.

Hai lớp là một sự phân chia trách nhiệm về mặt logic. Không lớp nào phải được triển khai dưới dạng một session duy nhất, và mỗi lớp có thể có cấu trúc nội bộ riêng. Hai tiểu mục tiếp theo lần lượt mô tả hai lớp này.

### 2.1 Lớp Router

Lớp Router là một lớp định tuyến toàn cục sống lâu dài, nhận tương tác của con người từ mọi điểm vào. Mọi thông tin và quyết định xuyên nhiệm vụ đều hội tụ ở đó, vì vậy nó đóng vai trò là điểm tuần tự toàn cục, điểm điều phối và bộ nhớ của hệ thống. Để nút toàn cục duy nhất này không trở thành nút thắt cổ chai về hiệu năng, lớp Router được thiết kế để không tự thực thi nhiệm vụ. Nó chỉ tương tác với con người và điều phối nhiệm vụ, và nó có thể chạy mà không cần công cụ Bash chút nào.

Với một nút trung tâm điều phối nhiệm vụ đến nhiều nút thực thi, cấu trúc này trông giống một Agent Team điển hình, nhưng hai thứ tập trung vào những điều khác nhau. Một Agent Team thường chia một nhiệm vụ phức tạp thành các bước và điều phối các vai trò làm việc trên chúng. Vì những bước đó thường gắn kết chặt chẽ, Team Lead thường phải hiểu sâu nhiệm vụ, lên kế hoạch các nhiệm vụ con và điều phối thành viên thường xuyên, điều này cộng lại thành một gánh nặng suy luận nặng. Trong một Super-agent, lớp Router chỉ điều phối nhiệm vụ và theo dõi cách chúng liên quan với nhau ở cấp cao. Nó không chia nhỏ từng nhiệm vụ riêng lẻ. Ngược lại, một Agent Team cũng có thể hoạt động như một kiến trúc hai lớp. Để làm vậy, prompt của nó phải giữ cho session chính không tự thực thi nhiệm vụ và giới hạn nó ở tương tác bên ngoài cùng việc điều phối các nhiệm vụ riêng biệt cho các thành viên, những người làm việc trên chúng một cách độc lập. Theo kinh nghiệm của chúng tôi, công việc của lớp Router thường đơn giản hơn dự kiến, và một model nhẹ hơn thường có thể cung cấp cả tốc độ lẫn chất lượng.

Về mặt nội bộ, lớp Router cũng không phải là một session duy nhất, và một phần logic của nó có thể không cần LLM chút nào. Chúng tôi đã chọn thiết kế trực tiếp nhất, một session LLM sống lâu dài duy nhất, và thấy rằng nó ít có khả năng trở thành nút thắt cổ chai về thông lượng hơn vẻ ngoài của nó. Lý do là các sự kiện từ môi trường (các Trigger của Mục 3) đến trong một lượt suy luận sẽ xếp hàng và được xử lý cùng nhau trong lượt tiếp theo. Kết quả là việc gom lô (batching), và việc xử lý các sự kiện cùng nhau hầu như không thêm chi phí phụ:

- Khi các sự kiện bên ngoài đến với tốc độ ổn định, các Trigger đến Router Session từng cái một, và mỗi phản hồi trở lại nhanh chóng.

- Khi các sự kiện đến dồn dập và bắt đầu xếp hàng tại Router Session, các Trigger tích tụ trong lượt trước được tự động gộp lại và đưa cùng nhau vào lần gọi LLM tiếp theo. Vì Router Session chỉ làm tương tác và điều phối nhẹ, mỗi bước thường có đầu vào dài và đầu ra ngắn. Các Trigger được gộp vào một lần gọi LLM API được tính toán song song trong giai đoạn Prefill, vì vậy thời gian cho mỗi yêu cầu tăng chậm hơn nhiều so với kích thước lô. Do đó, đến một mức nhất định, lượng tồn đọng càng lớn, thời gian suy luận khấu hao cho mỗi quyết định càng thấp. Giới hạn phụ thuộc vào độ dài context và số Trigger mà model có thể xử lý chính xác trong một lượt.

Mục 7.2 định lượng hiệu quả của việc gom lô bằng một thí nghiệm. Kết hợp với cơ chế đăng ký và truyền thẳng (Mục 3.2) cùng Chain of Recall (Mục 3.3), một Router Session sống lâu dài duy nhất giữ cho context liên tục và đã đủ cho một đội có quy mô hiện tại của chúng tôi.

Nếu hệ thống phát triển đến mức một session thực sự không theo kịp, lớp Router có thể dùng cấu trúc lọc nhiều giai đoạn ở bên trong, hoặc được chia thành nhiều session bằng cách phân mảnh ngang (horizontal sharding). Thiết kế nội bộ của nó khi đó lại quy về cùng một sự đánh đổi giữa tính liên tục và thông lượng. Việc phân mảnh càng mịn, lớp Router càng có thông lượng đồng thời cao, nhưng các mảnh càng chia sẻ ít bộ nhớ và context. Sự đánh đổi này sẽ còn tồn tại cho đến khi bài toán bộ nhớ toàn cục được giải quyết.

### 2.2 Lớp Worker

Lớp Worker gồm các session thực thi nhiệm vụ. Mỗi Worker có một context tách biệt và một bộ công cụ thực thi đầy đủ, và được dành riêng cho một nhiệm vụ duy nhất. Các Worker Session trực tiếp quyết định kết quả của mỗi nhiệm vụ và chất lượng code của nó, vì vậy chúng thường cần những model có năng lực nhất.

Worker không bao giờ tương tác trực tiếp với con người. Quá trình suy luận và các lần gọi công cụ của chúng không xuất hiện trên các kênh bên ngoài. Thay vào đó, mỗi Worker báo cáo trạng thái của mình cho lớp Router, nơi xử lý mọi phản hồi cho người dùng. Bằng cách này, hệ thống giữ được cả tính đồng thời lẫn chất lượng đầu ra, mà không gây khó hiểu do nhiều session trả lời riêng rẽ.

Khi các nhiệm vụ chạy đồng thời, mỗi Worker làm nhiệm vụ riêng của mình, và các Worker ngang hàng thường không cần giao tiếp trực tiếp. Xung đột giữa các Worker thường phát sinh trong một môi trường làm việc dùng chung, như cùng một Pull Request. Miễn là các Worker liên quan đều đăng ký Thread của môi trường đó, chúng nhận được cùng các thông báo sự kiện (Mục 3.2) và có cơ hội tự phát hiện, giải quyết xung đột. Lớp Router chuyển tiếp số ít trường hợp cần điều phối xuyên nhiệm vụ.

Giống như lớp Router, một Worker không phải là một session duy nhất về mặt nội bộ. Đối với một nhiệm vụ phức tạp, một Worker có thể tạo subagent hoặc tự nó là một Agent Team, và điều này minh bạch đối với lớp Router ở trên nó. Cùng một cấu trúc phù hợp với cộng tác code, nơi các nhiệm vụ độc lập như tái hiện issue, review Pull Request và phát triển tính năng có thể tiến hành cùng lúc mà không chặn lẫn nhau. Nó cũng phù hợp với các kịch bản personal agent, dù một personal agent thường chỉ cung cấp một trang chat duy nhất. Khi người dùng thảo luận nhiều chủ đề cùng lúc trong cuộc chat đó, trang giữ cho cuộc trò chuyện liên tục. Trong khi đó, backend có thể điều phối một Worker riêng cho mỗi chủ đề để làm nhiệm vụ và soạn thảo phản hồi song song.

## 3. Trigger hướng sự kiện

Để làm cho một Super-agent trở nên chủ động, trước hết chúng ta cần thay đổi thứ điều khiển hệ thống. Đầu vào chính của agent không còn là prompt mà con người gõ vào một session từng cái một, mà là các sự kiện bán cấu trúc từ môi trường. Trong một Super-agent, những sự kiện từ môi trường này, như tin nhắn nhóm chat, email, nhắc lịch, bình luận review code và kết quả CI, được gọi là Trigger. Vì agent lắng nghe và phản hồi các Trigger, nó không còn phải chờ lệnh của con người trước mỗi lần chạy, như một agent một session buộc phải làm.

Các tiểu mục dưới đây theo dõi một sự kiện từ môi trường từ lúc đến cho đến lúc được xử lý, qua bốn bước xây dựng lẫn nhau. Đầu tiên, các chính sách hai giai đoạn kết hợp code và model lọc bỏ khối lượng nhiễu lớn (Mục 3.1). Tiếp theo, cơ chế đăng ký và truyền thẳng định tuyến các sự kiện đến Worker (Mục 3.2). Inline & Spill và Chain of Recall sau đó đưa context dày đặc vào model và truy hồi thêm context theo nhu cầu (Mục 3.3). Cuối cùng, thực thi suy đoán (speculative execution) cho phép agent hành động trước ở chế độ nền dựa trên các tín hiệu từ môi trường (Mục 3.4).

### 3.1 Lọc sự kiện

Một khi kết nối với các nhóm chat và nền tảng code thật, hệ thống nhìn thấy một luồng sự kiện ồn ào với tỉ lệ kích hoạt thấp: phần lớn áp đảo các tin nhắn hằng ngày không cần agent hành động. Việc để một model lớn phán đoán mọi sự kiện từ đầu sẽ thêm quá nhiều độ trễ và dùng quá nhiều compute. Mượn ý tưởng Fast Path / Slow Path từ lĩnh vực hệ thống máy tính, chúng tôi coi suy luận của model lớn là một Slow Path linh hoạt nhưng đắt đỏ. Những phán đoán thường xuyên, được định nghĩa rõ ràng và ổn định thay vào đó có thể trở thành code xác định, đóng vai trò Fast Path có độ trễ thấp, chi phí thấp.

Vì vậy hệ thống lọc mọi sự kiện đến trước. Các chính sách xác định loại bỏ nhiễu trước khi bất kỳ model lớn nào được gọi, và chỉ những sự kiện ứng viên cần hiểu ngữ nghĩa mới đến model. Chúng tôi dùng việc lọc hai giai đoạn kết hợp các chính sách lập trình với một model lớn:

- Chính sách lập trình (Fast Path): Code chạy các kiểm tra tiếp nhận nhanh trên những điều kiện xác định như nguồn sự kiện, nhóm, và danh sách cho phép người dùng hoặc bot. Ví dụ, mỗi nguồn có thể được đặt thành "chỉ phản hồi các yêu cầu rõ ràng", "coi là sự kiện ứng viên", hoặc "bỏ qua". Những kiểm tra này loại bỏ hầu hết tin nhắn không liên quan trước khi bất kỳ model nào được gọi.

- Chính sách ngữ nghĩa (Slow Path): Các sự kiện ứng viên vượt qua kiểm tra lập trình sẽ đến LLM, nơi quyết định có hành động hay không dựa trên context và các chính sách được viết dưới dạng prompt. Giai đoạn ngữ nghĩa cũng đóng vai trò là một điểm mở rộng bằng ngôn ngữ tự nhiên, vì vậy con người có thể bật hoặc tắt chính sách, hoặc thêm chính sách mới, thông qua prompt bất cứ lúc nào, như minh họa dưới đây:

![](image_06.jpg)

### 3.2 Định tuyến sự kiện

Lớp Router toàn cục từ Mục 2 giữ cho tương tác liên tục xuyên kênh. Nhưng nếu mọi sự kiện tiếp nối cho một nhiệm vụ đã được giao vẫn phải đi qua lớp Router, nút toàn cục duy nhất này sẽ gánh một tải nặng và làm chậm phản hồi. Vì vậy sự phân chia Fast / Slow Path cũng áp dụng cho việc định tuyến các sự kiện đã lọc. Lớp Router chỉ xử lý khởi đầu lạnh của các nhiệm vụ mới và điều phối xuyên nhiệm vụ, trong khi code gửi các sự kiện tiếp nối trực tiếp đến Worker Session sở hữu chúng.

Trong một workflow thật, các sự kiện liên tiếp trên cùng một Pull Request GitHub, chủ đề IM, hoặc chuỗi email tạo thành một luồng sự kiện, mà chúng tôi gọi là Thread:

![](image_07.jpg)

Khi lớp Router tạo một Worker Session cho sự kiện đầu tiên trong một Thread, Worker đó đăng ký Thread trực tiếp. Từ đó trở đi, việc định tuyến sự kiện đi theo một trong hai đường minh họa dưới đây:

- Đã đăng ký (Fast Path): Code truyền thẳng các sự kiện tiếp nối trong Thread đến Worker đã đăng ký, vì vậy lớp Router không cần một lần gọi công cụ nữa để chuyển tiếp chúng. Nếu một sự kiện mới nằm ngoài nhiệm vụ hiện tại, Worker có thể hủy đăng ký hoặc trả sự kiện lại cho lớp Router để được điều phối lại.

- Chưa đăng ký (Slow Path): Lớp Router vẫn có thể nhìn thấy mọi sự kiện, điều này cho phép nó theo dõi trạng thái toàn cục, nhưng nó chỉ đánh giá và điều phối những sự kiện mới chưa có người đăng ký.

![](image_08.jpg)

Đăng ký giữa Thread và Worker là nhiều-nhiều. Một Worker có thể đăng ký nhiều Thread liên quan, và một Thread có thể có nhiều Worker đã đăng ký. Khi các Worker chồng lấn trong cùng một môi trường làm việc hoặc cuộc thảo luận, mỗi sự kiện mới trong Thread dùng chung được truyền thẳng đến tất cả người đăng ký của nó cùng lúc. Các Worker khi đó có cơ hội biết những Worker khác đang làm gì và tự giải quyết xung đột, mà không cần giao tiếp điểm-điểm. Ở phía đầu ra, Worker vẫn báo cáo các kết luận chính cho lớp Router, nơi xử lý mọi phản hồi cho người dùng và giữ bộ nhớ toàn cục đồng bộ.

### 3.3 Tổ chức context

Sau khi một sự kiện đã được lọc và định tuyến đến session đích của nó, câu hỏi tiếp theo là đưa bao nhiêu thông tin vào cửa sổ context của model. Đầu vào không còn là một số lượng giới hạn prompt của con người mà là các sự kiện bán cấu trúc mà môi trường tạo ra liên tục, vì vậy thiết kế của các lần gọi công cụ và việc đưa sự kiện vào trở nên quan trọng hơn. Đưa vào quá nhiều, cửa sổ sẽ đầy, làm loãng sự chú ý của model. Đưa vào quá ít, model phải gọi công cụ hết lần này đến lần khác để đọc context, điều này thêm các bước thực thi. Lãng phí cửa sổ context là lãng phí trí tuệ của model.

Do đó chúng ta có thể coi cửa sổ context giới hạn như một cache. Theo thuật ngữ mượn từ tối ưu hóa trình biên dịch và hệ thống máy tính, việc đưa context vào quy về hai thao tác cơ bản. Inline đặt thông tin có khả năng cần sớm trực tiếp vào cửa sổ context hiện tại, tiết kiệm các vòng gọi công cụ phụ thêm. Spill giữ thông tin đầy đủ bên ngoài cửa sổ khi nó vượt quá ngân sách hoặc hiếm khi được dùng, và chỉ để lại một tham chiếu hoặc bản tóm tắt trong cửa sổ, qua đó model có thể đọc thông tin đầy đủ theo nhu cầu.

Kết hợp với tính cục bộ (locality), một ý tưởng kinh điển trong thiết kế hệ thống máy tính, Inline & Spill có thể cải thiện việc đưa sự kiện vào và các lần gọi công cụ từng bước một:

1. Bắt đầu với thông tin tối thiểu: Ban đầu, chỉ đưa cho model ID của đối tượng hiện tại và một bản tóm tắt nội dung của nó.

1. Dần dần Inline thông tin liên quan qua tính cục bộ: Inline những gì model có khả năng cần sớm. Bắt đầu với ID của các đối tượng liên quan chặt chẽ, sau đó thêm nội dung kề cận về không gian hoặc thời gian. Ví dụ là 50 ký tự đầu tiên của nội dung, các tin nhắn IM xung quanh một tin nhắn và tin nhắn mà nó trả lời, và các bình luận kề bên trong cùng một cuộc thảo luận review code.

1. Spill nội dung vượt quá giới hạn: Đặt một giới hạn độ dài nhỏ cho nội dung dài không thể inline đầy đủ, và Spill phần vượt quá ra ngoài cửa sổ. Một cách đơn giản để làm điều này là cắt ngắn nội dung và để lại một con trỏ đến nơi nó tiếp tục, để model có thể gọi một công cụ để đọc phần còn lại khi cần.

Lớp Router có một vấn đề context riêng. Nhiều sự kiện tiếp nối truyền thẳng đến Worker, và các nhiệm vụ quá khứ tích tụ trong quá trình vận hành dài hạn, vì vậy lớp Router không thể giữ toàn bộ lịch sử của mọi nhiệm vụ trong cửa sổ context của mình. Tuy vậy khi người dùng nhắc đến một nhiệm vụ cũ trong một kênh khác, lớp Router vẫn phải khôi phục context của nhiệm vụ đó. Việc áp dụng Inline & Spill nhất quán cho mọi loại đối tượng trong hệ thống tạo ra một cơ chế truy hồi nhiều bước nhảy theo nhu cầu: Chain of Recall. Nó giảm lượng thông tin trước đó mà lớp Router đánh mất trong các lần chạy dài, như minh họa dưới đây:

![](image_09.jpg)

Hệ thống cấp cho các đối tượng như Trigger, Thread và Worker Session những ID duy nhất, và inline ID của các đối tượng liên quan chặt chẽ khi nó đưa một đối tượng vào. Những ID này liên kết các đối tượng thành một đồ thị tham chiếu. Mỗi đối tượng được truy hồi qua một lần gọi công cụ cũng tuân theo Inline & Spill, vì vậy kết quả trả về inline bản tóm tắt và ID của các đối tượng ở bước nhảy tiếp theo. Bắt đầu từ sự kiện hiện tại, model khi đó có thể theo các tham chiếu này và truy hồi context từng bước nhảy một, xa đến mức nó cần.

Ví dụ, model có thể bắt đầu từ Thread của tin nhắn hiện tại, theo một ID đã inline đến một Worker Session liên quan, và sau đó tìm một Thread review code khác được liên kết với Worker đó.

### 3.4 Hành động trước

Chúng tôi cũng mượn thực thi suy đoán từ hệ thống máy tính. Dựa trên các tín hiệu từ môi trường, agent bắt đầu làm việc ở chế độ nền trước khi biết kết quả có được dùng hay không. Nó dùng compute nền dư thừa để con người chờ ít hơn và cần can thiệp ít thường xuyên hơn. Những kết quả hóa ra hữu ích được gửi đi, phần còn lại bị loại bỏ.

Trong các kịch bản personal agent, khi một email mời họp hoặc một tin nhắn việc cần làm đến, agent có thể kiểm tra xung đột lịch, thu thập thông tin nền và soạn thảo một phản hồi ở chế độ nền. Người dùng khi đó chỉ cần xem qua bản soạn thảo và gửi nó. Cùng một cách tiếp cận hoạt động cho cộng tác R&D. Trong nhóm người dùng DeepSeek Harness nội bộ của chúng tôi, ví dụ, chúng tôi đã cấu hình một chính sách "âm thầm tái hiện và sửa". Khi ai đó báo cáo một issue hoặc thảo luận một thay đổi được đề xuất, agent trước tiên cố gắng tái hiện issue và tìm cách sửa ở chế độ nền. Nó chỉ gửi kết quả sau khi đã xác nhận issue và tìm thấy một cách sửa đơn giản. Nếu không, nó im lặng suốt thời gian.

![](image_10.jpg)

## 4. Tương tác đa kênh song công toàn phần

Kiến trúc hai lớp trong Mục 2 giữ cho tương tác liên tục xuyên kênh ở cấp độ context. Nhưng để tương tác hằng ngày vừa liên tục vừa hiệu quả, cần giải quyết thêm hai vấn đề: tương tác hoạt động như thế nào và nó diễn ra ở đâu. Vấn đề thứ nhất là giữ cho các thao tác nền tốn thời gian không chặn cuộc trò chuyện ở tiền cảnh. Một vòng lặp ReAct bất đồng bộ giải quyết điều này, vì vậy session có thể nhận chỉ thị mới bất cứ lúc nào mà không chờ một lệnh hoặc nhiệm vụ trước đó kết thúc (Mục 4.1). Vấn đề thứ hai là điều chỉnh nội dung và mức độ chi tiết của các phản hồi của agent cho phù hợp với mỗi kênh giao tiếp và cách con người giao tiếp ở đó (Mục 4.2).

### 4.1 Song công toàn phần

Trong một vòng lặp ReAct kinh điển, khi model thực hiện một lần gọi công cụ run() đồng bộ, vòng lặp bị chặn cho đến khi công cụ kết thúc và trả về kết quả cuối cùng của nó. Cho đến lúc đó, session không thể phản hồi bất cứ điều gì mới từ người dùng. Để loại bỏ sự chặn này, cuộc trò chuyện phải chuyển từ chế độ theo lượt, bán song công sang chế độ song công toàn phần, như minh họa dưới đây:

![](image_11.jpg)

Để làm điều này, chúng tôi thay thế các lần gọi lệnh và công cụ tốn thời gian bằng các lần gọi start() và stop() bất đồng bộ, biến vòng lặp thành một vòng lặp ReAct bất đồng bộ. Một lần gọi start() trả về "Started" ngay lập tức, và vòng lặp không chờ công cụ. Khi công cụ kết thúc ở chế độ nền, hệ thống gửi kết quả cuối cùng của nó đến session dưới dạng một tin nhắn sự kiện mới. Dựa trên context, model cũng có thể gọi stop() để kết thúc một lệnh nền chạy quá lâu.

Với cuộc trò chuyện tiền cảnh được tách khỏi các nhiệm vụ nền, agent có thể phản hồi con người trong khi các nhiệm vụ tốn thời gian chạy ở chế độ nền. Đầu vào mới được xử lý ngay khi bước suy luận hiện tại kết thúc, thay vì sau khi các công cụ nền kết thúc.

DeepSeek Harness đã triển khai cơ chế nhiệm vụ bất đồng bộ này, nhưng nó chưa được bật theo mặc định.

### 4.2 Đa kênh

Con người giao tiếp khác nhau trong nhóm chat, email và thảo luận GitHub. Agent cần điều chỉnh cả mức độ chi tiết lẫn cách nó phản hồi cho phù hợp với mỗi kênh. Suy luận chi tiết và nhật ký gọi công cụ có thể phù hợp với một terminal một người dùng, nhưng việc đăng chúng nguyên trạng trong một nhóm chat có thể làm người tham gia bị ngập thông tin.

Trong một Super-agent, kiến trúc hai lớp đã giải quyết một phần vấn đề này. Quá trình suy luận dài dòng và các lần gọi công cụ thường xuyên của mỗi nhiệm vụ ở lại bên trong Worker Session của nó và không bao giờ đi thẳng đến một kênh bên ngoài, trong khi lớp Router xử lý mọi tương tác bên ngoài. Ngoài ra, hệ thống cần kết nối với các môi trường làm việc mà người dùng dựa vào hằng ngày và dùng prompt để đặt các chuẩn mực tương tác cho mỗi kênh:

- IM và các kênh nhắn tin tức thời khác: Giữ giao tiếp nhẹ nhàng và làm phiền con người càng ít càng tốt. Như một đồng nghiệp con người, chỉ thông báo cho mọi người khi cần một quyết định hoặc phê duyệt, chỉ hỏi những câu hỏi trực tiếp, và đưa ra kết luận ngắn. Một quy tắc cứng đơn giản, hiệu quả mà chúng tôi đã xác minh là giới hạn 100 từ cho mỗi phản hồi.

- Các kênh bất đồng bộ như GitHub, email và tài liệu: Cung cấp đầu ra có cấu trúc, dày đặc thông tin. Ví dụ, khi tạo hoặc cập nhật một Pull Request, viết ra đầy đủ bối cảnh vấn đề, mô tả thay đổi và kết quả xác minh theo quy ước của dự án. Trong các kịch bản personal agent, soạn thảo trực tiếp các email có cấu trúc và bản tóm tắt tài liệu.

## 5. Tách compute, state và môi trường

Theo mặc định, các agent cục bộ gắn ba thứ vào một thiết bị: compute chạy Agent Loop, state của session phải tồn tại bền bỉ, và môi trường thực thi, như kho code và toolchain cục bộ. Agent dừng lại mỗi khi thiết bị ngủ hoặc mất mạng, và nó không thể tiếp cận các môi trường trên thiết bị khác. Để giữ cho một Super-agent luôn trực tuyến bền bỉ và kết nối với các môi trường làm việc thật mà nhiệm vụ của nó cần, chúng tôi mượn việc tách compute-storage từ hệ thống máy tính và tách ba thứ này trong hai bước. Đầu tiên, chúng tôi tách compute khỏi state của session, điều này giải phóng agent khỏi vòng đời của bất kỳ máy đơn lẻ nào và giữ nó luôn trực tuyến bền bỉ trên đám mây (Mục 5.1). Thứ hai, chúng tôi tách Agent Loop lưu trữ trên đám mây khỏi các môi trường thực thi nặng về state, những môi trường này khi đó có thể ở lại nơi chúng đang ở trong khi agent tiếp cận chúng xuyên thiết bị (Mục 5.2).

### 5.1 Tách compute khỏi state

Compute chạy Agent Loop có thể không có state, và chỉ state của session phải tồn tại bền bỉ. Vì vậy cấp độ tách thứ nhất chạy compute này trong các container đám mây không state, co giãn được và giữ các session cùng state bền bỉ khác trong một cơ sở dữ liệu. Các container có thể mở rộng, khởi động lại hoặc được thay thế, trong khi lưu trữ bền bỉ bảo toàn tính liên tục của các session và nhiệm vụ. Một thiết bị cục bộ ngủ hoặc mất mạng không còn làm agent dừng lại nữa, agent luôn trực tuyến bền bỉ trên đám mây.

### 5.2 Tách compute khỏi môi trường thực thi

Một khi Agent Loop và state của session ở trên đám mây, câu hỏi tiếp theo là agent tiếp cận các môi trường thực thi mà nhiệm vụ của nó cần như thế nào. Phần lớn context mà model làm việc cùng đến từ các lần gọi công cụ đối với kho code, tệp cục bộ, dịch vụ phụ thuộc và các môi trường thực thi khác. Do đó, theo định nghĩa rộng, context bao gồm chính môi trường thực thi.

Có hai cách tiếp cận phổ biến. Cách thứ nhất khởi động một sandbox trên đám mây, kéo code về, và cố gắng xây dựng lại và đồng bộ môi trường. Nhưng các môi trường làm việc thật thường bao gồm những thay đổi cục bộ chưa commit, thông tin xác thực riêng tư, sự phụ thuộc vào các dịch vụ intranet, và phần cứng hoặc toolchain cụ thể. Việc đồng bộ tất cả những thứ đó tốn kém, và dễ bỏ sót điều gì đó. Cách thứ hai yêu cầu người dùng từ bỏ môi trường cục bộ của họ và chuyển công việc lên đám mây, một việc di chuyển quá tốn kém đối với nhiều người dùng.

Vì phần khó sao chép và đồng bộ là chính môi trường, không cần phải chuyển nó lên đám mây cùng với Agent Loop. Cấp độ tách thứ hai chạy Agent Loop trên đám mây và để các môi trường thực thi nặng về state ở lại nơi chúng đang ở. Mỗi điểm cuối chỉ cần một daemon nhẹ, daemon này không giữ state của session và không làm gì ngoài thực thi lệnh và trả về kết quả. Môi trường thực thi ở lại bên ngoài đám mây, và agent đọc context từ nó theo nhu cầu.

Bài ["Tách bộ não khỏi đôi tay"](https://www.anthropic.com/research/managed-agents) của Anthropic đi theo cùng một cách tiếp cận: harness giữ không state, nhật ký session được lưu trữ bên ngoài nó, và các môi trường thực thi được kết nối theo nhu cầu thông qua một giao diện thống nhất. Sự khác biệt là kịch bản đích. Bài viết của Anthropic mô tả một dịch vụ được quản lý và chủ yếu thảo luận các sandbox được tạo theo nhu cầu và tài nguyên bên trong VPC của khách hàng. Chúng tôi trước tiên cần kết nối các máy cá nhân mà con người dùng hằng ngày, những máy giữ những thay đổi chưa commit và thông tin xác thực cục bộ và có thể chỉ trực tuyến không liên tục. Do đó thiết kế của chúng tôi hỗ trợ BYOM (Bring Your Own Machine), kết nối máy phát triển hoặc máy tính cá nhân của chính người dùng với agent đám mây. Nó cũng hỗ trợ các máy lưu trữ trên đám mây và môi trường compute được tạo theo nhu cầu.

Kết quả là, một agent không còn bị gắn với một máy duy nhất. Nó có thể chuyển đổi giữa các thiết bị thực thi, chạy lệnh và đọc context trong bất kỳ môi trường nào một nhiệm vụ cần. Nó thậm chí có thể làm việc với các thiết bị chỉ trực tuyến không liên tục: khi thiết bị cá nhân của người dùng kết nối lại, agent đám mây tự động khởi động và hoàn thành các nhiệm vụ cần chạy trên thiết bị đó. Sơ đồ dưới đây cho thấy cấu trúc kết quả, với compute, state bền bỉ và môi trường thực thi được tách ở hai cấp độ:

![](image_12.jpg)

## 6. Watchdog

Việc luôn trực tuyến bền bỉ đòi hỏi nhiều hơn việc tách compute-storage trong Mục 5: hệ thống cũng phải tự động phục hồi khỏi các bất thường trong quá trình vận hành dài hạn. Một hệ thống phân tán luôn trực tuyến bền bỉ hiếm khi duy trì độ tin cậy lâu nếu nó chỉ dựa vào logic nội bộ của mình. Nó cần một Control Loop độc lập bên ngoài hệ thống chính.

Các hệ thống agent cũng cần nhiều hơn các đầu dò liveness của tiến trình truyền thống hoặc script giám sát. Nhiều bất thường không phải là sự cố sập: tiến trình vẫn đang chạy, nhưng model bị kẹt trong một vòng lặp không hiệu quả hoặc đã đi lệch khỏi mục tiêu của mình. Do đó một hệ thống agent chạy dài hạn phải giám sát tiến độ nhiệm vụ cũng như liveness của hạ tầng.

Control Loop bên ngoài của chúng tôi là một Watchdog Session độc lập chạy bên ngoài hệ thống chính và được điều khiển bởi các tin nhắn theo lịch. Watchdog xử lý các sự cố hạ tầng như lỗi API và việc khôi phục state thất bại. Nó cũng dùng model để phán đoán liệu mỗi Worker có đang đạt tiến bộ thực chất hay đang đi lệch khỏi mục tiêu tổng thể. Nó sửa các bất thường kịp thời và tiếp tục kiểm tra lại các sự cố bên ngoài thoáng qua cho đến khi chúng được giải quyết.

Vì Watchdog tự nó là một session agent với một bộ công cụ đầy đủ, người bảo trì có thể hỏi nó bằng ngôn ngữ tự nhiên tại sao điều gì đó thất bại. Họ cũng có thể để nó sửa hành vi của hệ thống chính trong khi hệ thống chạy, ví dụ bằng cách thêm hoặc loại bỏ prompt hoặc điều chỉnh quy tắc trigger.

## 7. Thí nghiệm sơ bộ

Chúng tôi đã chạy các thí nghiệm sơ bộ trên các thiết kế lập lịch và định tuyến cốt lõi ở hai cấp độ: toàn bộ hệ thống, và riêng lớp Router. Thí nghiệm đầu-cuối so sánh kiến trúc hai lớp với các thiết kế một session và đo hiệu quả của cơ chế đăng ký và truyền thẳng (Mục 7.1). Thí nghiệm thứ hai kiểm tra việc gom lô trong lớp Router (Mục 7.2). Các thí nghiệm dùng tải công việc tổng hợp và môi trường đơn giản hóa, và một số phần của thiết lập có thể chặt chẽ hơn, vì vậy các kết quả dưới đây chỉ mang tính chỉ báo.

### 7.1 Nghiên cứu loại bỏ thành phần (ablation)

Bốn thiết kế đầu-cuối chạy cùng lúc, được điều khiển bởi một luồng tin nhắn nhóm chat và GitHub CI. Mỗi lần chạy có khoảng 300 tin nhắn, trong đó khoảng 20 là yêu cầu công việc. Phần còn lại là chat thông thường, tin nhắn tiếp nối, hủy bỏ và tin nhắn CI. Công việc code được mô phỏng bằng một công cụ chỉ đơn giản tiêu tốn thời gian, vì vậy thí nghiệm đo việc lập lịch và điều phối của hệ thống, không phải khả năng thực thi từng nhiệm vụ riêng lẻ của nó. Mỗi thiết kế được chạy 5 lần.

Bốn thiết kế là Super-agent, Super-agent không có Pass-through, và hai phiên bản của Single Session with Subagent tool dùng các prompt khác nhau.

Prompt trung lập viết "Dùng một subagent cho một phần công việc khi phù hợp...".

Prompt ưu tiên ủy quyền viết "Mọi tin nhắn của cuộc chat đều đến bạn, vì vậy công việc bạn tự chạy cứ liên tục dừng lại vì tin nhắn mới. Hãy ưu tiên giao mỗi phần công việc cho một subagent riêng của nó, và chỉ tự làm những việc nhỏ...".

![](image_13.jpg)

| **Thiết kế** | **Thời gian hoàn thành nhiệm vụ p50 / p95 (phút)** | **Token cache-read mỗi lần chạy (mọi session)** |
| --- | --- | --- |
| **Super-agent** | 12.4/15.7 | 23.2M |
| Super-agent không có Pass-through | 12.6/15.5 | 31.8M |
| Single Session with Subagent tool, prompt trung lập | 20.4/29.5 | 6.1M |
| Single Session with Subagent tool, prompt ủy quyền | 13.8/29.0 | 10.8M |

Lưu ý: mỗi thiết kế được chạy 5 lần. Thời gian hoàn thành nhiệm vụ được đo từ một yêu cầu công việc đến tin nhắn kết quả của nó.

Super-agent hoàn thành nhiệm vụ trong 12.4 phút ở p50 và 15.7 phút ở p95, nhanh hơn rõ rệt so với Single Session with Subagent tool. Thiết kế một session chậm hơn vì, trong thí nghiệm này, nó phụ thuộc nhiều vào prompt của mình: session chính thường quyết định tự làm công việc, điều này khiến thời gian hoàn thành dài và không ổn định. Với prompt trung lập, model không gọi subagent trong bất kỳ lần chạy nào trong 5 lần. Mọi công việc chạy trong session chính, tin nhắn mới cứ liên tục làm gián đoạn nó, và p95 đạt 29.5 phút. Với prompt ưu tiên ủy quyền, model ủy quyền trong 4 trong 5 lần chạy. Thời gian hoàn thành giảm phần nào, nhưng nhìn chung chúng vẫn dài hơn của Super-agent. Trong lần chạy còn lại, model phán đoán công việc là "nhỏ" và tự làm, điều này tạo ra đuôi dài màu tím trong hình. Một session duy nhất phải dựa vào prompt engineering và phán đoán tại chỗ của model để quyết định có ủy quyền hay không. Kiến trúc hai lớp giảm thiểu vấn đề này ở cấp độ hệ thống thay vào đó: Router không tự thực thi công việc, và mỗi Worker chỉ nhận tin nhắn từ các Thread mà nó đăng ký.

Vì Super-agent duy trì nhiều session độc lập, nó dùng nhiều token cache-read mỗi lần chạy hơn các thiết kế một session, đánh đổi token lấy thời gian hoàn thành ngắn hơn và ổn định hơn. Super-agent không có Pass-through hoàn thành nhiệm vụ trong khoảng thời gian tương tự như Super-agent, nhưng Router của nó thực hiện nhiều hơn khoảng 30% quyết định mỗi lần chạy, và tổng token cache-read tăng từ 23.2M lên 31.8M, nhiều hơn khoảng 37%. Vì vậy dưới tải công việc này, pass-through không làm nhiệm vụ hoàn thành nhanh hơn hoặc tốt hơn, nhưng nó cắt giảm đáng kể việc dùng token và chi phí suy luận của Router Session.

### 7.2 Gom lô ở lớp Router

Để tìm hiểu một Router Session sống lâu dài duy nhất có thể xử lý bao nhiêu tải với việc gom lô được mô tả trong Mục 2.1, chúng tôi đã kiểm tra sức chịu tải riêng lớp Router. Router gọi một model thật, trong khi các Worker dùng model giả lập (mock). Từng bước một, chúng tôi tăng tốc độ đến của các Trigger cần một quyết định từ khoảng 1 lên khoảng 40 mỗi phút. Ở mỗi tốc độ, chúng tôi đo kích thước lô trung bình, thời gian cho mỗi yêu cầu, và thời gian suy luận khấu hao cho mỗi quyết định. Một quyết định có thể trải qua nhiều yêu cầu LLM, vì Router có thể suy luận qua nhiều bước hoặc truy hồi context qua các lần gọi công cụ trước khi nó điều phối, vì vậy thời gian cho mỗi quyết định có thể vượt quá thời gian cho mỗi yêu cầu.

![](image_14.jpg)

Như hình trên cho thấy, khi tốc độ đến của các Trigger cần một quyết định tăng từ khoảng 1 lên khoảng 40 mỗi phút, kích thước lô trung bình tăng từ 1.0 lên 2.8. Thời gian cho mỗi yêu cầu chỉ tăng từ 2.5 s lên 3.9 s, chậm hơn kích thước lô, vì vậy thời gian suy luận khấu hao cho mỗi quyết định giảm từ 6.4 s xuống 1.6 s. Nói cách khác, khi các sự kiện bên ngoài đến dồn dập, lớp Router tăng thông lượng hiệu quả của mình bằng cách tự động gộp các sự kiện đã chất đống. Việc gom lô cũng giải thích kết quả trong Mục 7.1: việc loại bỏ pass-through làm tăng tải đỉnh của Router, tuy vậy một Router duy nhất vẫn không đạt giới hạn thông lượng của mình. Vì vậy ở quy mô đội hiện tại của chúng tôi, không cần phân mảnh lớp Router sớm với cái giá là tính liên tục của context toàn cục.

## 8. Các vấn đề còn mở

Mục 2 đến Mục 6 mô tả năm module tạo thành kiến trúc cơ bản của một Super-agent. Các thí nghiệm trong Mục 7 cho thấy các cơ chế lập lịch và định tuyến cốt lõi của nó hoạt động khi nhiều nhiệm vụ chạy đồng thời. Hệ thống có thể duy trì tương đối đơn giản phần lớn vì, ở giai đoạn này, chúng tôi đã đơn giản hóa cả thiết kế kỹ thuật lẫn các kịch bản chúng tôi hỗ trợ. Ngoài những đơn giản hóa đó, các vấn đề vẫn còn mở trong bốn lĩnh vực: mở rộng kiến trúc hai lớp (Mục 8.1), làm việc với một agent không có session (Mục 8.2), ranh giới context và giao tiếp agent-to-agent (A2A) (Mục 8.3), và bảo mật cùng quyền riêng tư (Mục 8.4).

### 8.1 Cách mở rộng kiến trúc hai lớp

Cho đến nay, một sự kết hợp đơn giản đã bao phủ hầu hết các nhiệm vụ hằng ngày của chúng tôi với chi phí kỹ thuật thấp: một Router Session sống lâu dài duy nhất, đăng ký và truyền thẳng, và không có giao tiếp trực tiếp giữa các Worker. Một khi các nhiệm vụ trở nên lớn hơn và gắn kết chặt chẽ hơn mức một Router Session có thể xử lý, cấu trúc đúng cho mỗi lớp vẫn chưa được xác định. Chúng tôi vẫn cần kiểm tra thêm nhiều kịch bản để tìm hiểu khi nào lớp Router nên được phân mảnh và phân mảnh mịn đến mức nào, và khi nào các Worker ngang hàng nên giao tiếp trực tiếp và theo cấu trúc cộng tác (topology) nào. Việc đồng thiết kế hệ thống và model là một hướng khác đáng khám phá. Việc huấn luyện model đặc biệt cho công việc của lớp Router, như phán đoán sự kiện, điều phối theo lô và truy hồi context, có thể cải thiện thêm thông lượng và chất lượng quyết định của lớp Router.

Bộ nhớ cũng giới hạn mức độ hệ thống có thể mở rộng. Lớp Router sống lâu dài, cùng với Chain of Recall trên đồ thị tham chiếu, chủ yếu xử lý việc truy hồi theo nhu cầu các nhiệm vụ gần đây và lịch sử session. Một khi hệ thống đã chạy trong nhiều tháng hoặc lâu hơn, bộ nhớ dài hạn trở thành nút thắt cổ chai chính.

### 8.2 Cách làm việc với một agent không có session

Vì kiến trúc hai lớp ẩn việc quản lý nhiều session khỏi người dùng, session ngừng là mối quan tâm chính của thiết kế sản phẩm. Nhưng một khi các session thực thi bên dưới không còn ánh xạ trực tiếp tới các cuộc trò chuyện trong giao diện, một câu hỏi mới nảy sinh: cách trình bày nhiệm vụ cho người dùng, và những hình thức tương tác và quản lý dự án nào cảm thấy tự nhiên. Chúng tôi cho rằng cửa sổ chat trở thành trung tâm của tương tác một phần do sự phụ thuộc vào con đường đã đi (path dependence). Nhiều tương tác hơn có thể chuyển vào các giao diện chuyên biệt theo lĩnh vực, như với instance Super-agent của chúng tôi, instance này làm việc trực tiếp trong GitHub Issues và Pull Requests. Session cũng có thể ở lại trong giao diện vì người dùng đã quen với chúng, nhưng một cuộc trò chuyện người dùng nhìn thấy không cần tương ứng với một session nền tảng.

Các mục trước chủ yếu bao quát tương tác của con người ở đầu một nhiệm vụ và khi phê duyệt. Nhưng trong quá trình chuyển đổi này, trong khi model đang cải thiện nhanh chóng, nhiều nhiệm vụ vẫn cần một người ở giữa chừng. Cũng đáng khám phá cách thiết kế sản phẩm có thể cho phép người dùng can thiệp từng bước vào các chi tiết chính mà không đánh mất hiệu quả của công việc nền tự chủ. Ví dụ, người dùng có thể bước vào, tiếp quản, hoặc làm việc với agent theo thời gian thực tại bất kỳ điểm nào trong quá trình thực thi nền.

Nhìn chung, việc quản lý dự án và tương tác mà người dùng cần phụ thuộc nhiều vào lĩnh vực công việc và phong cách cá nhân của họ, vì vậy thiết kế cuối cùng có khả năng được tùy chỉnh cao. DeepSeek Harness có một kiến trúc mở, điều này giúp việc hỗ trợ sự tùy chỉnh như vậy dễ dàng hơn.

### 8.3 Cách định nghĩa ranh giới context và cộng tác qua A2A

Cho đến nay chúng ta đã thảo luận thiết kế của một instance Super-agent duy nhất và giả định rằng mọi thông tin trong phạm vi của nó được tập hợp trong một context toàn cục. Khi việc sử dụng phát triển từ cá nhân và đội nhỏ đến các tổ chức lớn hơn, việc quyết định cách cấp phát Super-agent, trên thực tế, là quyết định context nào được chia sẻ và context nào bị tách biệt. Những bộ phận của một tổ chức cần context dùng chung chia sẻ một instance, và những bộ phận cần sự tách biệt mỗi bộ phận có instance riêng.

Một khi các instance tách biệt tồn tại bên trong hoặc xuyên qua các tổ chức, việc cộng tác xuyên qua ranh giới của chúng là giao tiếp A2A, ví dụ giữa personal agent của mỗi thành viên và Super-agent dùng chung của đội. Ở đây A2A có nghĩa là giao tiếp agent-to-agent nói chung, không phải một giao thức cụ thể. Chúng ta vẫn cần tìm ra cách các agent không chia sẻ context nền tảng và mỗi agent đại diện cho một ranh giới quyền khác nhau có thể giao tiếp và cộng tác một cách an toàn và đáng tin cậy.

### 8.4 Cách đảm bảo bảo mật và quyền riêng tư

Thiết kế hướng sự kiện trong Mục 3 cho phép một phạm vi môi trường rộng hơn điều khiển agent, nhưng nó cũng phơi bày agent trước nhiều đầu vào không đáng tin cậy hơn. Trừ khi bảo mật và quyền riêng tư được xử lý tốt, một Super-agent chỉ có thể làm việc trong một phạm vi rất nhỏ, đáng tin cậy.

Ví dụ, thiết kế trong Mục 5 chạy Agent Loop trên đám mây và cài đặt các daemon nhẹ trên thiết bị thực thi. Nó ngầm giả định rằng đám mây và các điểm cuối tin cậy lẫn nhau. Nhưng Agent Loop lưu trữ trên đám mây cứ tiếp tục tiếp nhận các sự kiện bên ngoài, trong khi các thiết bị điểm cuối giữ code riêng tư, dữ liệu nhạy cảm và thông tin xác thực cục bộ. Việc kết nối hai thứ tạo ra rủi ro bảo mật và quyền riêng tư đáng kể. Nếu một cuộc xâm nhập phía máy chủ hoặc một prompt injection làm tổn hại Agent Loop, mọi thiết bị điểm cuối kết nối với nó đều có thể bị chiếm quyền.

Thông tin xác thực có thể bị rò rỉ ngay cả khi đám mây không bao giờ bị tổn hại. Miễn là thông tin xác thực trên một điểm cuối có thể đi vào context của model, việc thực thi bình thường có thể phơi bày chúng. Do đó agent cần một cách sử dụng thông tin xác thực mà không bao giờ nhìn thấy chúng. Để kiến trúc này được sử dụng rộng rãi hơn, nó phải giải quyết những vấn đề bảo mật và quyền riêng tư này trong khi giữ khả năng truy hồi context từ nhiều môi trường khác nhau.

## 9. Kết luận

Thay vì đề xuất lý thuyết mới, thiết kế này áp dụng các ý tưởng kỹ thuật kinh điển từ hệ thống máy tính vào việc xây dựng hệ thống agent. Các triển khai cụ thể sẽ thay đổi khi công nghệ phát triển, nhưng chúng tôi tin rằng những ý tưởng thiết kế hệ thống đằng sau chúng sẽ vẫn hữu ích lâu hơn. Instance Super-agent nội bộ của chúng tôi, được xây dựng trên những ý tưởng này và trên DeepSeek Harness, đã đang chạy liên tục. Nó giúp đỡ hằng ngày trong việc tái hiện và sửa issue, phản hồi review code, và phát triển chính DeepSeek Harness.

Như chúng tôi đã lưu ý ở đầu, các model lớn ngày càng ít cần sự can thiệp của con người vào từng nhiệm vụ riêng lẻ, vì vậy nút thắt cổ chai đối với việc tăng năng suất hơn nữa đang chuyển sang sự chú ý của con người. Cùng nhau, kiến trúc hai lớp, thiết kế hướng sự kiện, tương tác đa kênh bất đồng bộ, việc tách compute-storage, và một Watchdog bên ngoài cho phép hệ thống đảm nhận công việc tẻ nhạt là quản lý session và đồng bộ context. Con người khi đó có thể chuyển lên cao hơn, từ chi tiết thực thi đến các quyết định và phê duyệt cấp cao hơn.

Được xây dựng theo cách này, một agent không còn chỉ là một cửa sổ chat chờ chỉ thị. Nó trở thành một cộng tác viên tự chủ luôn trực tuyến trong các môi trường số mà con người sử dụng. Đối với cá nhân, nó có thể là một personal agent giúp đỡ các nhiệm vụ hằng ngày xuyên thiết bị. Đối với các đội, nó trở thành một phần của workflow R&D, đảm nhận nhiệm vụ và thúc đẩy chúng tiến lên. Chúng tôi tin rằng khi model và kiến trúc hệ thống cùng phát triển, cách làm việc tự chủ hơn này có thể trở thành chuẩn mực trong cộng tác người-agent.

> Một phần thiết kế trong bài viết này được triển khai trong dsh-superagent-prototype. Plugin này chỉ là một nguyên mẫu để xác thực cách tiếp cận kỹ thuật, không phải sản phẩm chính thức của DeepSeek.

> Tác giả & Lời cảm ơn

> Bài viết này dựa trên công việc dùng chung của đội DeepSeek Harness. Yujia Qiao triển khai hệ thống và viết bài. Huanqi Cao, Zui Chen, Xieting Chu, Tianyi Cui, Shiyuan Feng, Yudong Han, Kexin Liu, Shichun Liu, Gesi Luo, Yifan Shi, Tongrui Xiong, Hanxiang Xu, C.C. Yu, Ziya Zhang, F. Zhou, và những người khác đã tham gia review và thảo luận và đưa ra phản hồi. Cả hệ thống lẫn bài viết này đều nợ nhiều những trao đổi hằng ngày của đội và kinh nghiệm đội đã tích lũy.

---

# Đừng dùng một câu để "quay số" nữa! 6 bước xây workflow làm video, để AI dùng code ra phim ổn định.

- **Tác giả:** Eian (@EianLu)
- **Thời gian:** 2026-10-29 18:03:23 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/EianLu/status/2115761407774118044
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Nếu tạm thời bạn chưa dùng được Claude, đổi sang model khác, ví dụ DeepSeek, đọc xong bài này tin là cũng sẽ thu hoạch được gì đó.

Trước hết nói một nhận thức cơ bản, tôi thấy bây giờ dùng AI làm video, tuyệt đối là một cửa gió [ghi chú dịch: "风口" — cơ hội/trào lưu lớn đang lên] rất lớn.

Dùng tốt năng lực này, bạn có thể dùng nó làm một loạt video, đi các nền tảng mạng xã hội khác nhau để dựng kênh.

Đợi video nổi rồi, tự nhiên sẽ có đơn hàng quảng cáo tìm đến, đồng thời còn tích luỹ được một lượng lớn người hâm mộ.

Hơn nữa hiện nay rất nhiều nền tảng trong nước cũng đang đẩy mảng video AI này.

Ví dụ Xiaohongshu có hoạt động 「AI 替我说」 (AI nói thay tôi), Douyin có 「vibe 知识大赏」 (giải thưởng kiến thức vibe), đều là chương trình khuyến khích cho loại video này.

Ví dụ cái tôi làm cách đây không lâu: 「一座城的年轮」 (Vòng tuổi của một thành phố) trên toàn mạng có hơn 20 vạn lượt xem, cũng thu hút rất nhiều bạn bè đi làm lại, đặc biệt là trên nền tảng X, trong 1 ngày tôi tăng hơn nghìn người theo dõi, cũng nhận được không ít lời tư vấn.

> Bài đăng được nhúng: https://x.com/i/status/2111662397278847478

Nhưng tôi phát hiện thực ra đối với việc dùng AI làm video, rất nhiều người vẫn còn hiểu lầm, ví dụ tôi nhận được rất nhiều tin nhắn riêng, hỏi tôi prompt của video là gì, nhưng thực ra thật sự không có loại prompt cấp thần nào có thể dùng một đoạn văn là khiến AI tạo ra một video rất kinh ngạc đâu, hơn nữa tôi thấy một video thật sự tốt, căn bản cũng không phải chỉ dựa vào một câu prompt là tạo ra được, ở giữa có rất nhiều quy trình, rất nhiều bước.

Tức là năng lực model của Claude có mạnh đến đâu, làm video vẫn phải coi trọng quy trình cơ bản.

Thứ chúng ta cần xây dựng là một bộ quy trình làm việc có hệ thống, vừa ra phim ổn định vừa nắm chắc chất lượng video.

Cho nên bài này, tôi sẽ đem bộ workflow "dùng code làm video" mà mình đã chạy thông, chia thành 6 bước nói rõ toàn bộ.

Nếu tạm thời chưa dùng được Claude, đổi sang model khác, ví dụ DeepSeek, tin là cũng sẽ có chỗ đáng tham khảo.

### Một, Cái hố tôi từng giẫm phải: một video sửa 8 phiên bản

Một sự thật rất đau lòng là:

Cách làm video của đa số người hiện nay là: cho Claude một đoạn prompt, rồi tạo ra một video, video không vừa ý, lại đối chiếu với video đã tạo ra để bắt lỗi.

Trước đây tôi cũng làm vậy, có một video tôi sửa 8 phiên bản mới cơ bản vừa ý, sau này tôi phát hiện thế này không đúng, trong này có một vấn đề rất nghiêm trọng là mấy bước quy trình ở giữa quyết định một bộ phim tốt hay dở, toàn bộ bị tôi bỏ qua rồi.

Tôi có quá nhiều kinh nghiệm xương máu rồi, bạn chỉ cần bắt nó một bước tới nơi, thứ nó cho bạn chính là mẫu template giống hệt đầy đường.

Sau này nghĩ thông rồi, nguyên nhân xuất hiện tình huống này cũng rất đơn giản, toàn bộ quá trình đều là model làm, nó vì muốn nộp bài cho xong, theo tiềm thức sẽ lấy chiêu mặc định an toàn nhất, đại chúng nhất để đối phó với bạn, đừng hỏi tôi sao biết, tôi chịu thiệt quá nhiều rồi haha.

Cho nên về sau tôi làm một lần rà soát toàn diện, phát hiện một bộ phim từ có ý tưởng đến thành phẩm, ở giữa thực ra có 6 bước:

1. Định nhu cầu: bộ phim này muốn nói gì, cho ai xem, những tư liệu nào bắt buộc phải dùng tư liệu thật

2. Tìm tham chiếu: xác định bộ phim này nên trông như thế nào

3. Ra storyboard: xác định mỗi đoạn diễn gì, câu chuyện và lời thuyết minh có đúng không

4. Phối nhạc: giải quyết nhạc đi thế nào, nhịp phách khớp ở đâu?

5. Khởi công: dùng code làm ra từng khung hình.

6. Nghiệm thu lưu trữ: khung hình nào không đúng, vì sao không đúng? Rồi lưu kinh nghiệm lần này lại.

Toàn bộ quy trình giống như sửa nhà vậy: trước tiên định phong cách, rồi đi xem nhà mẫu, sau đó ra bản vẽ thi công, rồi khởi công, cuối cùng nghiệm thu.

Không hiểu cũng không sao, 6 bước này Claude đều tự làm được, mấu chốt là làm sao để nó làm.

Thông thường mà nói 6 bước này là tách riêng, nên đi từng bước một, tuyệt đối không phải nén toàn bộ thành một bước đi hết.

Cho nên việc chúng ta phải làm, chính là trước khi nó chính thức bắt đầu render, đem mấy bước này từng bước một thực hiện đến nơi đến chốn.

Dưới đây tôi sẽ đem kinh nghiệm làm video của mình, từng bước một nói rõ.

### Hai, 6 bước làm ra một bộ phim

![](image_02.jpg)

Bước 1, định nhu cầu: viết phiếu lập dự án, đừng viết bài văn ngắn cảm xúc không khí

Trước hết nói một tình huống rất thường gặp, nói với AI "giúp tôi làm một video sản phẩm có chất cảm", đây chính là ví dụ sai điển hình, hơn nữa còn không tính là bài văn ngắn nữa.

Tuyệt đối đừng tin một câu ra thẳng, ra thì ra được, nhưng bạn ra được người khác cũng ra được,

đặc sắc của chính video của bạn hoàn toàn không có, mùi AI là từ đó mà ra.

Phiếu lập dự án chỉ làm một việc, tách sự thật trong video và chỗ có thể để model tự phát huy ra.

Nói đơn giản hơn nữa là, ống kính đẩy kéo thế nào, vị trí máy ở đâu, model có thể tự tư duy thiết kế, mở đầu nó cũng có thể giúp bạn thiết kế có hook hơn, nhưng tư liệu thật trong video không được tuỳ tiện phát huy.

Cách đúng là, trước khi chính thức khởi công, phải nghĩ rõ mấy câu hỏi này trước:

- • Video này dự định đăng trên nền tảng nào, dùng để cho ai xem?

- • Sau khi xem xong, một việc bạn muốn người khác nhớ nhất là gì?

- • Những thứ nào bắt buộc phải dùng tư liệu thật, tuyệt đối không được bịa, ví dụ Logo, giao diện sản phẩm, dữ liệu.

- • Những thứ nào là video này tuyệt đối không được xuất hiện?

Sau khi nghĩ rõ những câu hỏi này, bước đầu tiên chính là đưa phiếu lập dự án đã viết cho AI,

không biết viết có thể tham khảo template của tôi, cứ điền vào chỗ trống là được:

```
【立项单】
1. 一句话：这支片子看完，观众要记住______
2. 发在哪：______（这决定了画幅和时长）
3. 多长：______秒
4. 真素材清单（只许用这些）：
Logo：______
产品界面截图 / 数据：______
字体、颜色：______
音乐：______
5. 想要的感觉：______（照着参考片说，越具体越好）
6. 不想要的：______
7. 红线：界面和数据一律用真的，缺了就停下来问我，不准自己画！
8. 最后交给我：分镜表、缩略图看板、成片、封面、源码

```

>
> 1. Một câu: xem xong bộ phim này, khán giả phải nhớ ______
> 2. Đăng ở đâu: ______ (điều này quyết định tỉ lệ khung hình và thời lượng)
> 3. Dài bao nhiêu: ______ giây
> 4. Danh sách tư liệu thật (chỉ được dùng những thứ này):
> Logo: ______
> Ảnh chụp giao diện sản phẩm / dữ liệu: ______
> Font chữ, màu sắc: ______
> Âm nhạc: ______
> 5. Cảm giác muốn có: ______ (nói theo phim tham chiếu, càng cụ thể càng tốt)
> 6. Thứ không muốn: ______
> 7. Lằn ranh đỏ: giao diện và dữ liệu nhất loạt dùng đồ thật, thiếu thì dừng lại hỏi tôi, không được tự vẽ!
> 8. Cuối cùng giao cho tôi: bảng storyboard, bảng thumbnail, thành phẩm, ảnh bìa, mã nguồn

Nếu làm phim quảng cáo sản phẩm, bạn cũng có thể đưa link website cho Claude

để nó tự thu thập đầy đủ ảnh chụp giao diện cần làm thành animation.

Sau khi hoàn thành chúng ta chỉ cần xem qua phần tư liệu này một lượt, xác nhận không có vấn đề là được.

Bước 2, tìm tham chiếu: đưa phim tham chiếu, để nó trước tiên hiểu rõ phim tham chiếu vì sao tốt?

Đa số tình huống, chúng ta đều không thể dùng ngôn ngữ chuyên nghiệp để mô tả rõ hình ảnh mình muốn, trong này có rất nhiều tên gọi chuyên môn, đẩy kéo thế nào, di chuyển máy quay thế nào, khi chúng ta nói không ra, thì chỉ có thể giao những thứ này cho model, để nó tự quyết định, rồi nó sẽ tự chắp vá một bộ.

Nhưng thế lại quay về tình huống trước đó, nó sẽ lấy chiêu mặc định an toàn nhất, đại chúng nhất để đối phó.

Lúc này trực tiếp đưa phim tham chiếu tuyệt đối là hiệu quả nhất, mạnh hơn nhiều so với tự mình ở đó rất cố gắng mô tả, mô tả không chuẩn, model còn càng dễ hiểu sai, ngược lại sẽ gây hiệu quả không tốt.

Trực tiếp lấy một bức ảnh hoặc một đoạn phim ngắn, hoặc thư mục tác phẩm mình từng làm trước đây đưa cho nó, để nó trước tiên hiểu rõ những phim tham chiếu này vì sao đẹp.

Prompt dùng cái này:

```
这是我找的几个参考片：[文件或链接]
先别急着动手，帮我拆一下它们为什么好看：
- 用了哪几个颜色？给我具体色号，别写“高级感”这种虚词
- 字体是什么风格，大标题和小字差多少
- 观众第一眼会看向哪里
- 节奏多快，平均几秒换一次画面
- 东西是怎么动的：干脆利落、慢慢滑过去，还是带一点回弹
- 画面有没有颗粒感、纸张感这类质感
拆完整理成一份风格说明给我。
注意：学的是感觉，别照搬人家的人物、Logo 和文案
```

> Đây là mấy phim tham chiếu tôi tìm được: [file hoặc link]
> Đừng vội động tay, giúp tôi mổ xẻ xem chúng vì sao đẹp:
> - Dùng mấy màu nào? Cho tôi mã màu cụ thể, đừng viết từ rỗng kiểu "cảm giác cao cấp"
> - Font chữ phong cách gì, tiêu đề lớn và chữ nhỏ chênh nhau bao nhiêu
> - Khán giả nhìn đầu tiên sẽ nhìn vào đâu
> - Nhịp độ nhanh cỡ nào, trung bình mấy giây đổi hình một lần
> - Đồ vật chuyển động thế nào: dứt khoát gọn gàng, từ từ trượt qua, hay mang chút độ nảy lại
> - Hình ảnh có cảm giác hạt, cảm giác giấy loại chất cảm này không
> Mổ xẻ xong sắp xếp thành một bản thuyết minh phong cách cho tôi.
> Chú ý: học là học cảm giác, đừng bê nguyên nhân vật, Logo và câu chữ của người ta

Hoàn thành bước này, nó thường sẽ cho bạn một bản thuyết minh phong cách, chứ không đơn thuần mô phỏng theo hình ảnh của phim tham chiếu.

Bản thuyết minh phong cách này, chính là nhà mẫu của bộ phim này của bạn, mọi hình ảnh về sau đều phải theo phong cách của nó mà chế tác.

Bước 3, ra storyboard: trước tiên chốt hình ảnh và câu chuyện

![](image_03.jpg)

Vấn đề storyboard phải giải quyết rất đơn giản, đa số lúc bạn sẽ phát hiện video bạn muốn và bộ phim ai cho bạn hoàn toàn không phải một chuyện, còn có tình tiết câu chuyện, đặc biệt là video dạng giảng giải, lời thuyết minh AI viết và thứ bạn muốn nói hoàn toàn không giống, đợi video làm xong mới phát hiện, muốn sửa lại phải lật đổ toàn bộ làm lại từ đầu.

Cho nên để giảm làm lại, phải ra storyboard trước, chốt phong cách và hình ảnh của toàn bộ câu chuyện, rồi mới hoàn thiện là được.

Đây là bước vô cùng quan trọng, nhất định phải làm!

Viết storyboard chỉ cần nhớ một điểm: bắt buộc phải viết rõ mỗi thời điểm, thông tin khán giả phải tiếp nhận là gì.

Bước này cũng để Claude hoàn thành, để nó theo ví dụ dưới đây, xuất cho bạn bảng storyboard video hoàn chỉnh.

Ở đây lấy một phim quảng cáo App ghi sổ 15 giây làm ví dụ:

```
0-3 秒    直接上痛点：一堆乱七八糟的小票和截图糊满屏幕，配一句“这个月的钱又去哪了？”
3-8 秒    产品出手：手指点一下“拍照记账”，小票自动变成一条条账单
8-12 秒   前后对比：左边是乱糟糟的小票，右边是一张清清楚楚的月度报表
12-15 秒  收尾：App 图标加一句下载引导，稳稳停住

```

> 0-3 giây Vào thẳng điểm đau: một đống hoá đơn nhỏ và ảnh chụp màn hình lộn xộn dán đầy màn hình, kèm một câu "Tiền tháng này lại đi đâu rồi?"
> 3-8 giây Sản phẩm ra tay: ngón tay chạm một cái vào "Chụp ảnh ghi sổ", hoá đơn nhỏ tự động biến thành từng dòng hoá đơn
> 8-12 giây So sánh trước sau: bên trái là hoá đơn nhỏ lộn xộn, bên phải là một bảng báo cáo tháng rõ ràng rành mạch
> 12-15 giây Kết thúc: biểu tượng App cộng một câu hướng dẫn tải xuống, dừng lại vững vàng

Mỗi đoạn đều phải viết rõ ba việc: lúc bắt đầu hình ảnh trông thế nào, lúc kết thúc trông thế nào, và đoạn này vì sao tồn tại.

Có lời thuyết minh thì lời thuyết minh của mỗi đoạn cũng cùng viết vào bảng storyboard, khớp trước mỗi câu chữ với hình ảnh tương ứng.

Nếu làm hiệu ứng động UI, càng phải yêu cầu nghiêm ngặt như vậy.

Làm ra một bảng storyboard như vậy, hữu dụng hơn không biết bao nhiêu lần so với trực tiếp nói với nó một câu "làm hình ảnh có sức sống hơn một chút".

Bảng storyboard chính là bản vẽ thi công trong việc sửa nhà, nếu có một đoạn ngay cả AI cũng không nói ra được vì sao phải có, thì trực tiếp cắt đoạn đó đi.

Bước 4, phối nhạc: để âm thanh và hình ảnh giẫm trên cùng một điểm

![](image_04.jpg)

Phối nhạc có hai cách, định nhạc trước rồi xếp hình ảnh hoặc hình ảnh làm xong cuối cùng mới phối nhạc, bất kể cách nào nhạc đều bắt buộc phải khớp với nhịp điệu của hình ảnh.

Bất kể là nhạc bản quyền hay khúc nhạc tự làm, việc đầu tiên chính là để AI phân tích nhạc nền, đo ra điểm nhịp phách, rồi khớp theo nhịp phách mà cắt hình ảnh.

Nếu hiệu ứng âm thanh là dùng code tổng hợp, thì đem điểm kích hoạt của mỗi hiệu ứng âm thanh, và mốc thời gian điều khiển sự thay đổi hình ảnh đặt trên cùng một hệ thời gian, không cần hiểu điều này nghĩa là gì, đem câu này gửi cho AI là được.

Làm như vậy là để tránh một vấn đề: âm thanh và hình ảnh không đồng bộ.

Ví dụ trong hình ảnh nút bấm đã ấn xuống rồi, tiếng click vẫn chưa vang, hoặc cắt ống kính không giẫm trên điểm trống.

Claude ở phương diện này làm rất tốt, thường sẽ tự kiểm tra, cho nên tôi gần như không gặp vấn đề này, nhưng GPT thì có, hơn nữa mấy lần đều như vậy.

Cho nên vẫn viết một chút haha.

Một bộ nhạc nền tốt, dùng tai nghe phải có lên xuống và cấu trúc

Âm nặng đánh thẳng vào lòng người, âm nhẹ như nước chảy róc rách

Nếu nghe bình bình nhạt nhạt, thì nghĩ cách sửa lại.

Bước 5, khởi công: dùng code làm ra hình ảnh

Nguyên lý render bằng code

Trước hết nói xem Claude khởi công thế nào.

Lấy 《一座城的年轮》 (Vòng tuổi của một thành phố) tôi làm mà nói, 3,573 khung hình, toàn bộ đều do Claude viết code render ra, không có một khung hình nào là dùng model video kiểu Seedance tạo ra.

Đó là vì Claude làm video, căn bản không phải đang "vẽ" video, mà là đang "viết" video.

Model video kiểu Seedance, là trực tiếp tạo ra cả một đoạn video, hình ảnh toàn dựa vào model tưởng tượng.

Claude không giống vậy, thứ nó viết là một chương trình.

Hiểu đơn giản, chương trình này giống như một bản thuyết minh mang theo thời gian: bạn tuỳ tiện báo một thời điểm, ví dụ 37 giây, nó liền có thể nói cho bạn giây này mỗi thứ trên màn hình ở đâu, trông thế nào, màu gì, tức là hình ảnh của giây này.

Rồi lại để công cụ render bắt đầu từ giây 0, từng khung hình từng khung hình hỏi xuống, chụp lại mỗi khung hình, rồi render tổng hợp thành một file video.

Làm như vậy lợi ích lớn nhất chính là: hình ảnh video có thể kiểm soát, sửa cũng đặc biệt tiện!

Một hình ảnh nào đó trong video không đúng, sửa code tương ứng.

Đoạn phụ đề nào màu không đúng, sửa một dòng code là được.

Tư liệu nào muốn đổi, đổi file trong thư mục, rồi render lại một lượt.

Mà model video truyền thống kiểu Seedance, vì muốn sửa một chi tiết nhỏ trong hình ảnh, nó phải tạo lại toàn bộ ống kính, hơn nữa còn có thể sửa hỏng hình ảnh vốn rất tốt của phiên bản trước, phương diện này ưu thế của code vô cùng rõ ràng.

Phải chú ý một chút là code làm video cũng không phải có thể giải quyết toàn bộ vấn đề.

Ví dụ người thật xuất hiện, cảnh quay cảm giác quay thật rất mạnh, động tác nhân vật phức tạp,

dựa vào code thì không xử lý nổi, vẫn phải dựa vào quay thật hoặc model video kiểu Seedance.

Như giới thiệu sản phẩm, trình diễn giao diện phần mềm, trực quan hoá dữ liệu, animation chữ, sơ đồ quy trình, dùng Claude viết code để làm, chính là đòn giáng cấp độ [ghi chú dịch: "降维打击" — tấn công hạ chiều, ý là áp đảo hoàn toàn] đích thực.

Một số điểm nhỏ của hiệu ứng động video:

Tôi từng thử làm rất nhiều animation, phát hiện rất nhiều animation chỉ là đem đồ vật dọc theo một đường cong, từ một nơi chuyển đến một nơi khác. Mà hiệu ứng động video tốt, có thể khiến người ta nhìn ra đồ vật nặng nhẹ và chính phụ, trong này có mấy chi tiết nhỏ:

- • Đồ vật nhỏ (nút bấm, công tắc, biểu tượng nhỏ): động tác phải nhanh, cạch một cái là vào vị trí, đừng dây dưa.

- • Đồ vật lớn (panel, cửa sổ pop-up, cả khối hình ảnh): phải có chút trọng lượng, rơi xuống dừng lại vững vàng.

- • Chữ: vào sân có thể nhanh chuẩn ác, nhưng vào rồi nhất định phải dừng lâu thêm một chút, để người ta đọc xong.

Cho nên trong này điều mấu chốt nhất chính là trực tiếp nói rõ với AI: đồ vật kích thước không giống nhau, cách chuyển động cũng không giống nhau, mỗi loại đồ vật chuyển động thế nào, cần xác định trước.

Sau khi sửa xong, lại để model tự kiểm tra một chút, tiêu chuẩn kiểm nghiệm chính là: mỗi lần hình ảnh chuyển động xong, khán giả có biết mắt bước tiếp theo nên nhìn đi đâu không. Nếu không biết, đoạn animation này chính là đang tranh sân khấu với thông tin cốt lõi, cần sửa.

Nhiều tỉ lệ khung hình làm riêng

![](image_05.jpg)

Thông thường mà nói, chúng ta làm xong một bộ phim, chắc chắn không phải chỉ đăng lên một nền tảng,

mỗi nền tảng yêu cầu về tỉ lệ khung hình đều không giống nhau, có màn hình ngang, cũng có màn hình dọc.

Màn hình ngang 16:9 và màn hình dọc 9:16, bố cục hoàn toàn không giống nhau.

Cho nên tốt nhất đừng làm xong một video ngang, rồi dùng phần mềm dựng phim trực tiếp cắt một miếng dọc ra.

Đã dùng code làm ra video, thì thống nhất dùng cách sửa của code: tư liệu, trục thời gian, câu chuyện đều dùng cùng một bộ, chỉ là trong mã nguồn bố trí riêng cho mỗi tỉ lệ khung hình.

Màn hình ngang chỗ rộng, có thể đặt thêm một chút thông tin nền;

màn hình dọc thì phải làm phép trừ, đồ vật ít một chút, cỡ chữ lớn một chút, rồi từ trên xuống dưới xếp rõ ràng;

màn hình vuông chữ phải gọn chặt hơn, mỗi hình ảnh dừng thời gian cũng có thể ngắn một chút.

Mỗi tỉ lệ khung hình đều phải riêng ra một bảng thumbnail, riêng xác nhận xong, rồi mới render thành phẩm.

Bước 6, nghiệm thu: trước tiên ra thumbnail để AI tự bắt lỗi, rồi lưu trữ bản vẽ

![](image_06.jpg)

Đây là bước dễ bỏ qua nhất, nhưng thực ra vô cùng quan trọng.

Việc phía trước hoàn thành rồi, rất nhiều người liền trực tiếp để AI render thành phẩm, rồi tự mình xem, góp ý kiến. Nhưng tình huống thực tế là, cho dù tự mình xem rồi, cũng có thể vẫn không có cách nói chính xác ra chỗ nào không đúng. Cách đỡ tốn công nhất chính là: trước tiên để nó ra một bảng thumbnail.

Mỗi nút thắt quan trọng chụp một khung hình, ghép lại với nhau.

Cầm bức hình này, để AI theo mấy điểm dưới đây kiểm tra trọng điểm:

```
缩到手机大小，字还看得清吗？
界面和数据是真的，还是它偷偷画的？
转场中间那几帧，有没有糊成一团？
前 2 秒能不能把人留住？
最后一帧能不能直接拿来当封面？
```

> Thu nhỏ đến kích thước điện thoại, chữ còn nhìn rõ không?
> Giao diện và dữ liệu là thật, hay là nó lén vẽ?
> Mấy khung hình ở giữa chuyển cảnh, có nhoè thành một cục không?
> 2 giây đầu có thể giữ người lại không?
> Khung hình cuối cùng có thể trực tiếp lấy làm ảnh bìa không?

Kiểm tra xong, để nó chỉ chọn ra vấn đề nghiêm trọng nhất, nói rõ hình ảnh có vấn đề ở giây thứ mấy, sửa thế nào, rồi chỉ sửa mấy đoạn này, chỉ render lại mấy đoạn này, đừng làm lại toàn bộ phim.

Nghiệm thu xong, còn một việc cuối cùng: cố định hoá quy trình chế tác.

Nếu toàn bộ phim làm xong, về sau không quản nữa, mọi quyết định đều đặt trong lịch sử trò chuyện,

thì thực ra vẫn chưa tích luỹ ra một bộ quy trình video của riêng mình.

Cho nên chúng ta nên để AI sắp xếp lại một chút, đem mọi quyết định quan trọng đều sắp xếp thành tài liệu, đặt trong thư mục chuyên dụng, lần sau lại làm phim tương tự, AI liền có thể trực tiếp đọc, hiệu suất phương diện này trực tiếp kéo đầy.

Thư mục của tôi đại khái chia như vậy:

```
我的视频工作室/
 ├── 立项单.md      这支片子要说什么，哪些产品信息不能动
 ├── 风格说明.md    颜色、字体、动作规矩，还有不准用的套路
 ├── 分镜表.md      每一秒演什么，每个镜头为什么要有
 ├── 素材/          确认过的 Logo、截图、音乐
 ├── 源码/          做视频的代码
 ├── 检查记录/      每一轮的缩略图看板和改了什么
 └── 成片/          各个画幅导出的视频
```

> Studio video của tôi/
>  ├── Phiếu-lập-dự-án.md      Bộ phim này muốn nói gì, những thông tin sản phẩm nào không được động vào
>  ├── Thuyết-minh-phong-cách.md    Màu sắc, font chữ, quy củ động tác, còn có chiêu không được dùng
>  ├── Bảng-storyboard.md      Mỗi giây diễn gì, mỗi ống kính vì sao phải có
>  ├── Tư-liệu/          Logo, ảnh chụp màn hình, âm nhạc đã xác nhận
>  ├── Mã-nguồn/          Code làm video
>  ├── Hồ-sơ-kiểm-tra/      Bảng thumbnail mỗi vòng và đã sửa gì
>  └── Thành-phẩm/          Video xuất ra của các tỉ lệ khung hình

Có thư mục này, làm bộ tiếp theo sẽ trở nên vô cùng nhẹ nhàng.

Đổi phiếu lập dự án và tư liệu đi, quy củ trong thuyết minh phong cách, danh sách kiểm tra, định dạng bàn giao đều có thể nguyên dạng tiếp tục dùng, không cần lại lặp lại nói với AI một lượt.

Đây cũng là mấu chốt có thể ổn định làm ra bộ video tiếp theo hay không.

Đồng thời cũng là cách hữu hiệu nhất phòng AI làm nhiệm vụ dài làm làm bỗng nhiên đi chệch hướng.

Cho dù giữa chừng đứt đoạn, nó cũng có thể tự lật lại thư mục một lượt, xem làm đến bước nào rồi, còn thiếu gì, tiếp tục làm xuống.

Nếu bạn lười tự mình từ số không dựng lên, cũng có thể trực tiếp dùng Skill có sẵn,

cái tôi dùng làm vòng tuổi chính là Skill mã nguồn mở của Lemomo: Lemo Opuscar

### Ba, Prompt có sẵn: nhào 6 bước ở trên thành một đoạn prompt

Tôi nhào 6 bước ở trên thành một đoạn prompt, trực tiếp sao chép, sửa sửa nội dung trong ngoặc là dùng được:

```
你现在是这支视频的导演，也是写代码的动效师。
我们用代码来做这支片子，
像装修一样一步一步来，每一步做完先停下来给我看。

第一步：定需求
这支片子 [X] 秒，给 [谁] 看，看完要记住：[一句话]。
只能用我给的素材：[素材文件夹]。缺什么就停下来问我，
不准自己画界面、编数据。

第二步：找参考
先看 [参考片]，拆出配色、字体、构图、节奏、动作手感，写成“风格说明.md”给我确认。

第三步：出分镜
写“分镜表.md”：每一段几秒到几秒、开始和结束是什么画面、这一段为什么要有；有解说词的话一起写上。我确认了再往下做。

第四步：配音乐
先分析配乐，量出节拍点。切镜头、音效和画面变化都卡在节拍上，用同一套时间点。

第五步：开工
小东西动作干脆，大东西落得沉稳，文字进场快、停得久。
每一帧都要能单独渲染出来，方便以后只改其中一段。
16:9 和 9:16 在源码里分开排版，不准拿横屏硬裁。

第六步：验收和存档
渲染全片之前，每个关键节点截一帧拼成一张图，自己先检查：字看不看得清、素材是不是真的、转场有没有糊、前 2 秒有没有钩子。
挑出最严重的 3 个问题，标清楚第几秒、怎么改，只改这几段。
做完后把立项单、风格说明、分镜表、检查记录都存进项目文件夹。

最后交给我：各个画幅的成片、封面、缩略图看板、全部源码，再加一句话告诉我还有哪里拿不准，需要我亲自看一眼。
```

> Bây giờ bạn là đạo diễn của video này, cũng là chuyên viên hiệu ứng động viết code.
> Chúng ta dùng code để làm bộ phim này,
> như sửa nhà vậy từng bước một mà đi, mỗi bước làm xong trước tiên dừng lại cho tôi xem.
>
> Bước thứ nhất: định nhu cầu
> Bộ phim này [X] giây, cho [ai] xem, xem xong phải nhớ: [một câu].
> Chỉ được dùng tư liệu tôi đưa: [thư mục tư liệu]. Thiếu gì thì dừng lại hỏi tôi,
> không được tự vẽ giao diện, bịa dữ liệu.
>
> Bước thứ hai: tìm tham chiếu
> Trước tiên xem [phim tham chiếu], mổ ra phối màu, font chữ, bố cục, nhịp điệu, cảm giác tay của động tác, viết thành "Thuyết-minh-phong-cách.md" cho tôi xác nhận.
>
> Bước thứ ba: ra storyboard
> Viết "Bảng-storyboard.md": mỗi đoạn từ mấy giây đến mấy giây, bắt đầu và kết thúc là hình ảnh gì, đoạn này vì sao phải có; có lời thuyết minh thì cùng viết lên. Tôi xác nhận rồi mới làm tiếp xuống.
>
> Bước thứ tư: phối nhạc
> Trước tiên phân tích nhạc nền, đo ra điểm nhịp phách. Cắt ống kính, hiệu ứng âm thanh và thay đổi hình ảnh đều khớp trên nhịp phách, dùng cùng một hệ thời điểm.
>
> Bước thứ năm: khởi công
> Đồ vật nhỏ động tác dứt khoát, đồ vật lớn rơi xuống trầm ổn, chữ vào sân nhanh, dừng lâu.
> Mỗi khung hình đều phải có thể render riêng ra, tiện cho sau này chỉ sửa một đoạn trong đó.
> 16:9 và 9:16 trong mã nguồn bố trí riêng, không được lấy màn hình ngang cắt cứng.
>
> Bước thứ sáu: nghiệm thu và lưu trữ
> Trước khi render toàn bộ phim, mỗi nút thắt quan trọng chụp một khung hình ghép thành một bức hình, tự kiểm tra trước: chữ nhìn có rõ không, tư liệu có phải thật không, chuyển cảnh có nhoè không, 2 giây đầu có hook không.
> Chọn ra 3 vấn đề nghiêm trọng nhất, đánh dấu rõ giây thứ mấy, sửa thế nào, chỉ sửa mấy đoạn này.
> Làm xong đem phiếu lập dự án, thuyết minh phong cách, bảng storyboard, hồ sơ kiểm tra đều lưu vào thư mục dự án.
>
> Cuối cùng giao cho tôi: thành phẩm của các tỉ lệ khung hình, ảnh bìa, bảng thumbnail, toàn bộ mã nguồn, cộng thêm một câu nói cho tôi còn chỗ nào chưa nắm chắc, cần tôi đích thân xem một cái.

Lần sau làm video mới, trực tiếp đem bộ này qua sửa mấy chữ là tiếp tục dùng được

Không cần mỗi lần đều bắt đầu từ số không, tối đa hoá phòng ngừa quay số.

### Bốn, Cuối cùng

Đối với việc dùng Claude làm video mà nói, làm ra một video rất tốt thật sự không khó, từng chút một mà nghĩ, dù sửa thêm mấy vòng cũng được, nhưng khó là có thể ổn định làm ra bộ thứ hai, bộ thứ 3, hơn nữa bộ sau tốt hơn bộ đầu tiên.

Bộ quy trình này giải quyết chính là vấn đề này.

Cho nên lần sau trước khi làm video, trước tiên hỏi mình ba câu hỏi: phiếu lập dự án có chưa, phim tham chiếu đưa chưa? Có cách chụp khung hình kiểm tra không?

Ba thứ đều không có, vậy vẫn là dựa vào vận may thăm dò.

Ba thứ đều có rồi, mỗi làm một bộ phim, bộ quy trình này sẽ thuận tay thêm một chút.

Cuối cùng còn phải nói một câu: trước khi tôi bắt đầu làm video, tôi đã xem rất nhiều bài viết liên quan, vô cùng hữu ích, một số phương pháp và cách nghĩ làm bài trong đó đều rất đáng tham khảo, đối với tôi có ảnh hưởng vô cùng lớn.

Hứng thú mọi người có thể đi xem:

-  Movez《How to build motion design studio with Opus 5.5 (Full-course)》

- seeco《Opus 5.5 Motion Design: What the Viral ‘One-Prompt’ Videos Are Hiding》

- rari《Motion Engineering: Build a Video Studio Around Opus 5.5》

### Về tôi

Tôi là Eian

Ngày thường suốt ngày ngâm mình trong AI: viết Skill, làm video, dựng workflow AI.

Thấy hữu ích thì lưu lại trước, hoan nghênh theo dõi, cùng nhau tiến bộ.

---

# Trên Reddit, một anh chàng kể rằng đã bán khoảng 200 website trong 12 tháng.

- **Tác giả:** alex (@alextalksai)
- **Thời gian:** 2026-10-20 21:47:24 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/alextalksai/status/2112556295370809688
- **Loại:** post

Trên Reddit, một anh chàng kể rằng đã bán khoảng 200 website trong 12 tháng.

Anh ta và bạn đời của mình.

Không có agency 15 người.

Mẹo không phải là thiết kế đẹp hơn:

Họ scrape các doanh nghiệp.

Một hệ thống chỉ ra cho họ website xấu, chậm, không tải được trên điện thoại, hoặc không có trang mà khách hàng đang tìm kiếm.

Outreach xuất phát từ những lỗi đó, chứ không phải từ "xin chào, chúng tôi làm website đẹp".

Phần build do Claude Code lo.

Họ phục vụ nó trên Cloudflare.

Stack mà họ tiết lộ:

Apollo cho leads.
Một tool kiểm toán (audit) và chiến dịch.
Một tool khác cho blog SEO.
Claude Code để dựng.
Cloudflare để host.

Câu nói tôi giữ lại:

nhà thiết kế giỏi nhất thế giới cuối cùng vẫn thua một thằng nhóc có hệ thống.

Nếu bạn đang vật lộn 3 tuần với một landing page 8 section, đó chính là chỗ sai.
Đơn vị công việc không còn là "một website thủ công" nữa.

Đó là một pipeline phân tích, viết, xây dựng và thu tiền.

Tôi sẽ không sao chép toàn bộ stack của họ.
Tôi sẽ sao chép ý tưởng: trước tiên là lỗi đo lường được của khách hàng, sau đó mới là trang web.

Lưu lại đi 🔖

![](image_01.jpg)

---

# Tôi đã tự nghiên cứu 30.800 app kiếm $20k-100k/tháng trở lên, phương pháp dễ đến mức ngớ ngẩn

- **Tác giả:** David Ch (@chhddavid)
- **Thời gian:** 2026-10-19 16:27:49 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/chhddavid/status/2112113481495318700
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Chỉ 1,7% app iOS từng kiếm được $10K/tháng.... Hãy để con số đó ngấm vào đầu bạn.

Tôi muốn tìm hiểu những app đó có điểm chung gì, nên tôi đã lấy dữ liệu của 431.757 app và dùng tính năng Dashboards mới của Claude để phân tích những app chiến thắng.

Phương pháp này đơn giản đến mức nực cười: bắt đầu từ những app đã kiếm được tiền, lần ngược lại từ những gì chúng đang làm, và xác định những quyết định cứ lặp đi lặp lại. Chúng giải quyết vấn đề gì? Một người có thể hiểu sản phẩm nhanh đến mức nào? Chuyện gì xảy ra trong quá trình onboarding? Paywall xuất hiện khi nào? Chúng đang thu hút khách hàng như thế nào, và điều gì khiến những khách hàng đó ở lại?

Một lần nữa, đó chỉ là 1,7% của TẤT CẢ app iOS. Vậy mà chúng ta vẫn đang nói về hơn 30.000 app tạo ra doanh thu đáng kể. Đó là một lượng khổng lồ để học hỏi mà không cần phải dự đoán tương lai hay nghĩ ra một thị trường hoàn toàn mới.

Tôi là kiểu người phân tích quá mức gần như mọi thứ. Tôi nghiên cứu những sản phẩm thành công bán cái gì, chúng onboard khách hàng như thế nào, traffic của chúng đến từ đâu, người dùng phàn nàn về điều gì, và tại sao bất kỳ ai lại tiếp tục trả tiền sau tháng đầu tiên.

Tôi cũng đã mất hơn $300k vì những sai lầm tốn kém của chính mình. Phần gây bực mình là hầu hết những sai lầm đó lẽ ra có thể tránh được, và đó chính xác là lý do vì sao giờ đây tôi dành rất nhiều thời gian nghiên cứu những gì đã hiệu quả.

Nếu bạn không đủ khả năng dành nhiều năm và hàng trăm nghìn đô la để học những bài học này theo cách khó khăn, có lẽ bạn cũng không đủ khả năng bỏ qua bằng chứng đã có sẵn.

Và đây là chỗ Claude Dashboards trở nên thú vị. Thay vì lục lọi bảng tính, so sánh số liệu thủ công và cố nhớ các mẫu hình qua hàng trăm sản phẩm, bạn có thể kết nối dữ liệu của mình và để Claude biến mọi thứ thành một dashboard. Nó có thể so sánh các danh mục, trực quan hóa xu hướng, phân tích hiệu suất, và thậm chí cho bạn thấy các truy vấn đằng sau những con số.

Dashboard cũng có thể được cập nhật liên tục khi dữ liệu nền thay đổi. Điều đó khiến nó hữu ích hơn nhiều so với việc làm một phiên nghiên cứu khổng lồ, lưu mọi thứ ở đâu đó, rồi không bao giờ mở lại nữa.

App di động đặc biệt thú vị vào lúc này vì việc phát triển từng là trở ngại lớn nhất. Bạn cần Swift, cần developer, cần nhiều tháng để ra mắt một MVP, rồi sau đó vẫn phải tìm cách đưa sản phẩm được duyệt trên App Store.

Đó thực sự không còn là vấn đề nữa. Claude Code, Shipper và phần còn lại của làn sóng AI coding đã khiến việc xây dựng dễ dàng hơn hẳn. Claude Dashboards có thể giúp bạn hiểu thị trường và phát hiện các mẫu hình, trong khi Shipper có thể giúp bạn biến kiến thức đó thành một sản phẩm thật.

Lợi thế đã chuyển sang chỗ khác: chọn đúng ý tưởng, xây dựng thứ mọi người thực sự muốn, thuyết phục họ trả tiền, và trên hết là PHÂN PHỐI (DISTRIBUTION).

Anh trai tôi @chddaniel và tôi đã dành nhiều năm cùng nhau xây dựng các doanh nghiệp trên internet. Một khi bạn đã nghiên cứu đủ nhiều app thành công, bạn bắt đầu nhận thấy những điều giống nhau lặp đi lặp lại. Các ý tưởng trông quen thuộc, onboarding đi theo những mẫu hình tương tự, paywall lặp lại, và thậm chí cả các định dạng marketing cũng bắt đầu trông giống nhau.

Bạn không cần phát minh lại mọi phần của một doanh nghiệp thành công. Bạn cần tìm hiểu tại sao những mẫu hình này hiệu quả rồi tìm cách thực thi chúng tốt hơn.

Nếu hôm nay tôi phải bắt đầu từ con số không, đây chính xác là cách tôi sẽ tiếp cận.

### 1. BẮT ĐẦU VỚI MỘT VẤN ĐỀ MÀ MỌI NGƯỜI ĐÃ MUỐN ĐƯỢC GIẢI QUYẾT

Các founder thích tuyên bố rằng ý tưởng hầu như không quan trọng và thực thi là tất cả. Tôi chưa bao giờ thực sự đồng ý với điều đó. Thực thi rõ ràng là quan trọng, nhưng chọn một ý tưởng tồi có thể khiến mọi phần khác của việc xây dựng doanh nghiệp trở nên khó khăn một cách không cần thiết.

Nó được gọi là B2C là có lý do: business to consumer (doanh nghiệp bán cho người tiêu dùng). Vậy mà bằng cách nào đó, người tiêu dùng thường lại là phần mà các founder dành ít thời gian suy nghĩ nhất.

Trước khi bị phân tâm bởi thương hiệu, tính năng, UI, hay bất kỳ mô hình AI nào bạn định dùng, hãy làm rõ tuyệt đối ai là người sẽ rút thẻ ra và trả tiền cho app của bạn. Quan trọng hơn, hãy tìm hiểu tại sao ngay từ đầu họ lại quan tâm đủ để bỏ tiền ra cho nó.

Nếu tôi bắt đầu với thời gian và tiền bạc hạn chế, tôi sẽ tập trung mạnh vào những vấn đề mọi người đã phải đối mặt mỗi ngày. Giảm cân, trông đẹp hơn, nghiện thời gian dùng màn hình, vượt qua người yêu cũ, ngủ ngon hơn, bỏ một cơn nghiện, các mối quan hệ, theo dõi thức ăn, hay trở nên khỏe mạnh hơn.

Đây là những thị trường tuyệt vời vì bạn không cần thuyết phục mọi người rằng vấn đề là có thật. Họ đã biết điều đó rồi. Họ đang tìm câu trả lời trên Google, xem TikTok về nó, nói chuyện với bạn bè về nó, và quan trọng nhất là đã đang chi tiền cho những giải pháp tiềm năng.

Lấy Cal AI làm ví dụ. Toàn bộ đề xuất giá trị có thể được giải thích trong một câu duy nhất: chụp ảnh thức ăn của bạn và theo dõi lượng calo ngay lập tức.

Rõ ràng là có nhiều thứ hơn đang diễn ra đằng sau sản phẩm, nhưng lời hứa đó có ý nghĩa ngay lập tức. Mọi người muốn giảm cân, theo dõi calo giúp ích, và việc nhập nguyên liệu cùng bữa ăn thủ công thì gây bực mình. Cal AI loại bỏ ma sát đó.

App này được cho là đã tạo ra khoảng $28k trong tháng đầu tiên, $115k trong tháng thứ hai, và cuối cùng tăng lên khoảng $1m doanh thu định kỳ hàng tháng trong vòng sáu tháng.

Bài học rút ra không phải là mở Shipper lên và xây Cal AI #483. Mà là một giải pháp đơn giản gắn với một khát khao lớn mà mọi người đã có sẵn có thể trở thành một doanh nghiệp thành công đến khó tin.

Cạnh tranh thường là một dấu hiệu tốt

Rất nhiều founder tìm thấy đối thủ cạnh tranh và lập tức cho rằng mình đã lỡ mất cơ hội. Tôi thường sẽ nhìn theo chiều ngược lại, đặc biệt khi những đối thủ đó đã đang kiếm được doanh thu đáng kể.

Journable của Steve Hoyek là một ví dụ hoàn hảo. Nó bước vào lĩnh vực theo dõi calo, có thể nói là một trong những danh mục đông đúc nhất trong các app tiêu dùng, và thay vì tạo ra một thị trường hoàn toàn mới, đội ngũ đã nghiên cứu điều khách hàng không thích ở những sản phẩm họ đang dùng.

Nhiều app theo dõi calo đã trở nên quá phức tạp và cồng kềnh. Journable đi theo một cách tiếp cận khác, đặt sự đơn giản ở trung tâm trải nghiệm, và cuối cùng vượt qua $100k/tháng, với phần lớn doanh thu đó được cho là đến từ Android.

Chi tiết cuối cùng đó đặc biệt thú vị khi bạn xét đến việc các founder app di động thường ám ảnh với iOS đến mức nào.

Cạnh tranh có thể là một trong những dấu hiệu xác thực rõ ràng nhất. Nếu năm app khác nhau giải quyết đại khái cùng một vấn đề và tạo ra $20k, $50k, hay hơn $100k mỗi tháng, bạn đã có bằng chứng rằng khách hàng sẵn sàng trả tiền.

Giờ hãy so sánh điều đó với một ý tưởng chưa ai từng thử. Có thể bạn đã khám phá ra một đại dương xanh tuyệt vời. Hoặc có thể không ai xây nó vì không ai muốn nó. Cá nhân tôi thà làm việc với bằng chứng hơn.

Đây là chỗ tôi sẽ tìm đến Claude Dashboards thay vì rút ra kết luận từ một vài ví dụ phổ biến.

Hãy đưa cho nó một tập dữ liệu gồm các app cạnh tranh, ước tính doanh thu của chúng, danh mục, giá cả, lịch sử tăng trưởng, và bất kỳ dữ liệu thu hút khách hàng đáng tin cậy nào bạn có thể tìm thấy. Hãy yêu cầu nó so sánh những app hoạt động tốt nhất, xác định các mẫu hình lặp lại, và làm nổi bật sự khác biệt giữa những app thành công và những app chật vật.

Lợi thế thực sự là có thể tự mình nhìn thấy thông tin. Thay vì Claude chỉ đơn giản tuyên bố rằng các app đăng ký (subscription) hoạt động tốt trong một danh mục nhất định, bạn có thể yêu cầu phân tích theo danh mục, khoảng doanh thu, hay mô hình kiếm tiền, và xem xét truy vấn nền tảng.

Trước khi cam kết với một ý tưởng app, tôi muốn có câu trả lời cho bốn câu hỏi. Có nhiều đối thủ đang kiếm tiền nghiêm túc không? Những app chiến thắng lớn nhất đã lớn đến mức nào? Người dùng không thích điều gì ở các lựa chọn hiện có? Và quan trọng nhất, những công ty này đang tìm khách hàng ở đâu?

Câu hỏi thứ tư đó quan trọng hơn hầu hết các founder nhận ra. Phân phối nên đóng một vai trò trong việc quyết định bạn xây cái gì.

Một app có thể được hiểu qua một màn trình diễn TikTok 7 giây có tiềm năng tăng trưởng hoàn toàn khác so với thứ cần ba phút giải thích. Một sản phẩm mà mọi người tự nhiên chia sẻ kết quả của mình có lợi thế hơn một sản phẩm mà mọi thứ diễn ra riêng tư. Một app tập trung vào sự biến đổi tự nhiên phù hợp với nội dung trước-và-sau.

Đây là những điều đáng cân nhắc trước khi viết prompt đầu tiên của bạn.

Đừng lãng phí nhiều tuần cố phát minh ra một vấn đề chưa ai giải quyết trước đây. Hãy tìm một thị trường nơi mọi người đã đang chi tiền, hiểu tại sao những người dẫn đầu đang thắng, xác định điều người dùng vẫn không thích, và xây dựng thứ gì đó thực sự tốt hơn, đơn giản hơn, hay khác biệt hơn.

Bạn không cần phát minh lại hành vi con người. Hãy xây dựng xung quanh hành vi đã có sẵn ở đó.

### 2. ĐÃ XÁC THỰC Ý TƯỞNG? HÃY XÂY NÓ THẬT NHANH.

Một khi tôi tự tin thị trường tồn tại, tôi muốn phiên bản đầu tiên có mặt trên App Store càng sớm càng tốt. Lý tưởng là trong 7 ngày, có thể 14 ngày nếu sản phẩm thực sự cần thêm thời gian, nhưng tuyệt đối không phải ba tháng.

Mỗi tuần thêm dành cho việc xây dựng trước khi ai đó thực sự dùng thử sản phẩm của bạn là một tuần nữa bạn có thể đang dành cho thứ không ai muốn.

Phiên bản đầu tiên của bạn thực sự chỉ cần ba thứ: onboarding, kiếm tiền, và vòng lặp cốt lõi của app. Mọi thứ khác có thể đến sau, khi người dùng thật bắt đầu tương tác với sản phẩm và cho bạn thấy điều gì còn thiếu.

Xây dựng app vào năm 2026 trông hoàn toàn khác so với trước đây. Với Shipper, bạn có thể giải thích điều bạn muốn và để AI xây sản phẩm thay vì phải tự tay biến mọi ý tưởng thành code.

Nhưng điều đó không có nghĩa là bạn có thể gõ "build me a fitness app" và kỳ vọng một sản phẩm tuyệt vời xuất hiện. Thứ cuối cùng bạn xây được vẫn phụ thuộc rất nhiều vào việc ngay từ đầu bạn hiểu sản phẩm tốt đến mức nào.

Trước khi xây bất cứ thứ gì, tôi sẽ tải xuống 5-10 app tốt nhất trong danh mục và thực sự dành thời gian dùng chúng. Hãy trải nghiệm toàn bộ hành trình với tư cách một khách hàng, thay vì một founder vội vã tái tạo vài màn hình.

Hãy chụp màn hình onboarding, paywall, màn hình chính, các tính năng chính, kết quả của chúng, và bất cứ thứ gì cảm thấy đặc biệt bóng bẩy. Hãy nhìn kỹ những gì chúng bao gồm, nhưng cũng chú ý những gì chúng đã cố ý loại bỏ.

Sau đó ngừng nhìn những ảnh chụp màn hình đó thuần túy như thiết kế và bắt đầu đặt câu hỏi về lý do đằng sau chúng. Tại sao câu hỏi cụ thể đó được hỏi trong onboarding? Tại sao paywall xuất hiện ngay sau màn hình đó? Tại sao chỉ có ba hành động trên màn hình chính? Tại sao kết quả được trình bày theo cách đặc biệt đó?

Mục tiêu không phải là đánh cắp thiết kế của công ty khác. Mà là hiểu những quyết định sản phẩm đã dẫn đến nó.

Claude hữu ích ở đây, nhưng tôi sẽ chia việc nghiên cứu thành hai lĩnh vực. Dùng Claude để nghiên cứu ảnh chụp màn hình, đánh giá, hành trình onboarding, và những quyết định định tính đằng sau các app thành công. Sau đó dùng Dashboards cho phía định lượng: giá cả, ước tính doanh thu, dữ liệu chuyển đổi sẵn có, khả năng giữ chân, và xu hướng giữa các đối thủ khác nhau.

Điều quan trọng là hiểu dữ liệu của bạn thực sự có thể cho bạn biết điều gì. Claude Dashboards có thể phân tích và trực quan hóa bất kỳ thông tin nào bạn kết nối, nhưng nó không thể kỳ diệu khám phá ra tỷ lệ chuyển đổi hay số liệu giữ chân riêng tư của đối thủ.

Một khi bạn hiểu các mẫu hình lặp lại, bạn có thể đưa cho Shipper những chỉ dẫn tốt hơn nhiều. Đừng dựa vào những mô tả mơ hồ như "modern", "beautiful", hay "premium". Hãy đưa cho nó thứ gì đó cụ thể.

Đính kèm ảnh chụp màn hình và tài liệu tham khảo trực quan. Mô tả cách một người đi từ việc mở app đến hoàn thành hành động chính, điều gì nên xảy ra sau đó, kiếm tiền thuộc về đâu, và trải nghiệm tổng thể nên cảm thấy như thế nào.

Các công cụ xây dựng bằng AI chỉ hiệu quả bằng ngữ cảnh bạn cung cấp. Khi chỉ dẫn của bạn mơ hồ, bạn về cơ bản đang để AI đưa ra hàng chục quyết định về sản phẩm, UX, và thiết kế thay cho bạn. Rồi mọi người thắc mắc tại sao app của họ trông giống mọi sản phẩm chung chung khác do AI tạo ra.

Đừng để mọi thứ cho việc đoán mò.

Quy trình của tôi sẽ là tìm những app mạnh nhất trong danh mục, nghiên cứu onboarding, paywall, và vòng lặp cốt lõi của chúng, xác định chỗ tôi có thể thực sự cải thiện trải nghiệm, và đưa cho Shipper một kế hoạch rõ ràng được hỗ trợ bởi ảnh chụp màn hình và tài liệu tham khảo trực quan.

Sau đó tôi sẽ tiếp tục xây dựng và tinh chỉnh kết quả cho đến khi nó cảm thấy như thứ chính tôi sẽ tải xuống và trả tiền.

Bước cuối cùng đó quan trọng hơn mọi người nhận ra. Chỉ vì một app hoạt động được không có nghĩa là nó đã hoàn thiện, đặc biệt khi đối thủ của bạn đã dành nhiều năm trau chuốt sản phẩm của họ.

Nếu khoảng cách cảm thấy không ổn, hãy sửa nó. Nếu kiểu chữ khiến app trông rẻ tiền, hãy thay thế nó. Nếu một màn hình có 12 thứ khác nhau cạnh tranh sự chú ý, hãy đơn giản hóa nó. Và nếu bạn gặp khó khăn khi mô tả một quyết định thiết kế cụ thể, hãy tìm một app khác xử lý nó tốt và cho AI xem tài liệu tham khảo.

Về cơ bản không còn lý do nào để vibe coded tự động có nghĩa là AI slop nữa. Các công cụ đã trở nên đủ tốt. Bạn chỉ cần đủ gu để nhận ra khi thứ gì đó không đúng và đủ kiên nhẫn để cải thiện nó.

Đối với các app tiêu dùng, thiết kế còn quan trọng hơn vì chính UI có thể giúp thúc đẩy phân phối. Ai đó xem một TikTok ba giây trình diễn app của bạn và lập tức muốn biết nó là gì. Người dùng chụp màn hình kết quả của họ và chia sẻ với bạn bè. Các creator muốn giới thiệu sản phẩm vì nó thực sự trông đẹp.

Đôi khi Apple thậm chí còn giới thiệu nó. Thiết kế không chỉ là trang trí khi chính sản phẩm là một phần của marketing của bạn.

Vậy nên đúng vậy, HÃY XÂY THẬT NHANH. Chỉ đừng nhầm lẫn tốc độ với việc ra mắt bất cứ thứ gì AI tạo ra từ prompt đầu tiên của bạn.

Hãy dùng Shipper để biến nhiều tháng phát triển thành vài ngày, và đầu tư một phần thời gian tiết kiệm được đó vào việc làm cho app cảm thấy như thứ mọi người thực sự sẽ trả tiền.

### 3. LƯỢT TẢI XUỐNG KHÔNG PHẢI LÀ VIỆC BÁN HÀNG

Đây có thể là bài học quan trọng nhất trong bài viết này, và đây cũng là chỗ tôi nghĩ Claude Dashboards trở nên đặc biệt hữu ích một khi bạn bắt đầu thu thập dữ liệu sản phẩm của chính mình.

Vào thời điểm ai đó đến được onboarding của bạn, bạn đã đạt được một điều khó khăn. Họ đã xem TikTok của bạn, ngừng lướt, nhấp vào, truy cập App Store, tải sản phẩm của bạn xuống, và thực sự mở nó ra.

Có thể bạn đã chi tiền để thu hút người đó. Có thể bạn đã đầu tư nhiều giờ tạo nội dung đã đưa họ vào. Dù thế nào, giờ bạn có một trách nhiệm: đừng lãng phí sự chú ý đó.

Hầu hết các app lãng phí nó gần như ngay lập tức với thứ gì đó như "Welcome! Here are our 3 amazing features. Please create an account!" Thực sự không ai quan tâm đến điều đó.

Onboarding không nên cảm thấy như đọc một cuốn hướng dẫn sử dụng. Nó nên cảm thấy như người đó đã bắt đầu tiến về phía kết quả mà họ tải app xuống để đạt được.

Hãy nhìn onboarding của @yazio. Tôi thực sự yêu thích app của họ, và một điều đáng chú ý là cách trải nghiệm xoay quanh việc hiểu người dùng muốn gì thay vì chỉ đơn giản trình bày một danh sách tính năng.

Hãy nghĩ về onboarding như việc dẫn dắt ai đó qua một quá trình tiến triển của niềm tin. Đầu tiên, họ nhận ra vấn đề của mình. Sau đó họ cảm thấy app hiểu nó. Tiếp theo, họ bắt đầu tin sản phẩm có thể thực sự giúp ích, và cuối cùng, họ muốn kết quả đủ để cân nhắc trả tiền.

Mỗi màn hình nên giúp thúc đẩy quá trình đó tiến lên. Một số câu hỏi cá nhân hóa trải nghiệm, những câu khác khuyến khích người dùng suy ngẫm về mức độ vấn đề ảnh hưởng đến họ, trong khi những câu khác giới thiệu bằng chứng hoặc tạo ra những cam kết nhỏ trước khi yêu cầu một cam kết lớn hơn.

Bất cứ khi nào có thể, hãy cho người dùng nếm thử sản phẩm thực tế trước khi trình bày paywall.

Nếu bạn đang xây một trình theo dõi calo, đừng dùng 15 màn hình giải thích máy quét của bạn tuyệt vời như thế nào. Hãy để họ quét thứ gì đó. Nếu bạn đang làm một app thời gian dùng màn hình, hãy cho người dùng thấy thói quen hiện tại của họ trông như thế nào. Nếu bạn đang xây một app looksmaxing, hãy cho họ một phần của phân tích trước khi yêu cầu họ trả tiền cho mọi thứ còn lại.

Lý tưởng nhất, vào thời điểm ai đó đến paywall, họ đã muốn thứ đang chờ ở phía bên kia.

Đừng phát minh onboarding từ đầu

Những app lớn nhất trong danh mục của bạn đã dành nhiều năm thử nghiệm các câu hỏi onboarding, trình tự màn hình, nội dung, paywall, giá cả, và ưu đãi. Một số có lẽ đã thử nghiệm với hàng trăm biến thể khác nhau mà bạn sẽ không bao giờ được thấy.

Nhưng bạn có thể nghiên cứu phiên bản đã vượt qua tất cả những thử nghiệm đó, hoàn toàn miễn phí.

Một lần nữa, bạn không nên mù quáng sao chép các màn hình. Bạn nên hiểu những quyết định cứ lặp lại. Nếu nhiều app thành công hỏi những câu hỏi tương tự trước khi cho thấy một kết quả, điều đó đáng nghiên cứu. Nếu các đối thủ dẫn đầu giới thiệu bằng chứng xã hội ở đại khái cùng một điểm, hãy chú ý.

Và nếu những sản phẩm mạnh nhất liên tục chờ đến khi người dùng nhận được thứ gì đó được cá nhân hóa trước khi giới thiệu paywall, đó là một ý tưởng khác đáng thử nghiệm.

Cal AI là một ví dụ tuyệt vời về việc điều này có thể đi xa đến mức nào. Đội ngũ của nó được cho là đã tiến hành 123 thử nghiệm A/B, thử nghiệm 160 thiết kế paywall độc đáo, và tạo ra tổng cộng 424 biến thể, bao gồm 61 thử nghiệm có ý nghĩa tập trung cụ thể vào paywall onboarding.

Trong suốt giai đoạn đó, doanh thu hàng tháng tăng hơn 3 lần, trong khi chuyển đổi từ dùng thử sang trả tiền cải thiện 31%.

Những kết quả như vậy không đến từ việc ai đó thiết kế một luồng onboarding xuất sắc trong một buổi chiều. Chúng đến từ hàng trăm quyết định tương đối nhỏ được thử nghiệm và tinh chỉnh cho đến khi các con số cải thiện.

Bạn nên tiếp cận onboarding của mình theo cùng cách. Phiên bản đầu tiên của bạn không phải là sản phẩm cuối cùng. Nó là giả thuyết số 1.

Và đây chính xác là chỗ tôi sẽ tạo dashboard đầu tiên của mình.

Kết nối dữ liệu phân tích sản phẩm và đăng ký của bạn, sau đó yêu cầu Claude tạo một khung nhìn cho thấy người dùng tiến triển qua onboarding như thế nào, họ bỏ cuộc ở đâu, bao nhiêu người đến paywall, bao nhiêu người bắt đầu dùng thử, và bao nhiêu người cuối cùng trở thành khách hàng trả tiền.

Thay vì đoán xem mọi thứ đang sai ở đâu, bạn có thể trực quan hóa toàn bộ phễu, so sánh các nhóm (cohort), và yêu cầu Claude điều tra tại sao một tỷ lệ chuyển đổi cụ thể thay đổi. Vì mỗi biểu đồ đều phơi bày truy vấn nền tảng của nó, bạn cũng có thể xác minh điều gì thực sự đang được đếm thay vì mù quáng tin vào một tỷ lệ phần trăm.

Nếu việc hoàn thành onboarding giảm, hãy xem xét màn hình nơi mọi người đang rời đi. Nếu nhiều người dùng bắt đầu dùng thử nhưng chuyển đổi trả tiền tệ hại, hãy xem xét paywall, ưu đãi, hoặc trải nghiệm dùng thử. Nếu khách hàng trả tiền và nhanh chóng hủy, vấn đề có lẽ đã chuyển vào chính sản phẩm.

Bạn không cần thiết kế lại toàn bộ app mỗi tuần. Đôi khi loại bỏ một màn hình duy nhất, viết lại một câu, cho thấy khoảnh khắc aha sớm hơn, hoặc thay đổi vị trí của bằng chứng xã hội có thể ảnh hưởng đến mọi khách hàng mới sau đó.

Điều quan trọng là đưa ra quyết định dựa trên điều người dùng thực sự làm, thay vì điều bạn giả định họ sẽ làm.

Onboarding và paywall không bao giờ thực sự hoàn thiện. Chúng là một phần của cỗ máy tăng trưởng của bạn, và bạn nên tiếp tục tinh chỉnh chúng chừng nào người dùng mới còn tiếp tục đến.

### 4. BẮT ĐẦU PHÂN PHỐI TRƯỚC KHI APP HOÀN THIỆN

Đừng chờ Apple duyệt app của bạn trước khi bắt đầu nghĩ về marketing. Trong khi bạn vẫn đang xây dựng, hãy quay lại các đối thủ bạn đã nghiên cứu trước đó, nhưng lần này hãy gác sản phẩm sang một bên và tập trung vào cách chúng đang thu hút khách hàng.

Tìm các tài khoản TikTok và Instagram của chúng. Tìm kiếm tên app của chúng để xem creator nào đang quảng bá chúng. Tra cứu các founder, điều tra quảng cáo trả phí, và lưu mọi nội dung dường như hoạt động đặc biệt tốt.

Tại thời điểm này, bạn không cố chứng minh mình độc đáo hay sáng tạo đến mức nào. Bạn đang cố hiểu điều khách hàng và thuật toán đã chứng minh họ phản ứng với.

Nghiên cứu hook mở đầu, khung hình đầu tiên, sản phẩm xuất hiện nhanh đến mức nào, app được trình diễn như thế nào, và lời kêu gọi hành động. Nếu cùng một định dạng cứ hoạt động tốt trên nhiều app cạnh tranh, đó là nghiên cứu có giá trị bạn có thể bắt đầu áp dụng ngay lập tức.

Hãy tạo các biến thể của riêng bạn, và tạo thật nhiều.

Hệ thống phân cấp Marketing (The Marketing Hierarchy)

Đây là cách tôi đo lường liệu marketing có thực sự hiệu quả hay không. Có sáu cấp độ, và mục tiêu là đi qua tất cả chúng.

Cấp 0: Lượt xem thấp
Cấp 1: Lượt xem
Cấp 2: Lượt xem + Tương tác
Cấp 3: Lượt xem + Tương tác + Lượt tải xuống
Cấp 4: Lượt xem + Tương tác + Lượt tải xuống + Chuyển đổi
Cấp 5: Lượt xem + Tương tác + Lượt tải xuống + Chuyển đổi + Tỷ lệ rời bỏ thấp

Bất kỳ cấp độ nào bạn bị mắc kẹt thường cho bạn biết điều gì cần chú ý tiếp theo.

Ở Cấp 0, nội dung đơn giản là không hiệu quả. Mọi người không dừng lại để xem, nên có ít lý do để ám ảnh về tỷ lệ chuyển đổi hay kiếm tiền khi ngay từ đầu hook không tạo ra sự chú ý.

Ở Cấp 1, bạn đã tìm ra cách thu hút lượt xem, đó là một khởi đầu tốt, nhưng 500k lượt xem với gần như không có lượt tải xuống không nhất thiết là marketing thành công. Có một con số khổng lồ dưới TikTok của bạn có ý nghĩa rất ít nếu không ai muốn dùng thử app.

Cấp 2 có thể còn lừa dối hơn. Bạn có thể nhận hàng nghìn lượt thích, hàng trăm bình luận, và những cuộc tranh cãi dài bên dưới video. Có thể creator giải trí, có thể chủ đề gây tranh cãi, hoặc có thể người xem thực sự thích nội dung.

Không điều nào trong số đó tự động có nghĩa là họ muốn sản phẩm của bạn. Đừng nhầm lẫn tương tác với ý định mua cho đến khi bạn biết những tương tác đó thực sự đưa mọi người đi xa hơn xuống phễu.

Ở Cấp 3, nội dung cuối cùng cũng hoàn thành mục đích của nó. Mọi người xem, hiểu app làm gì, và tải nó xuống. Nếu hàng nghìn người cài đặt sản phẩm của bạn nhưng gần như không ai trả tiền, nội dung của bạn không nhất thiết còn là vấn đề nữa.

Marketing đã đưa họ qua cánh cửa. Giờ là lúc điều tra onboarding, kiếm tiền, hoặc chính trải nghiệm sản phẩm.

Cấp 4 là nơi mọi thứ bắt đầu kết hợp với nhau. Lượt xem dẫn đến lượt tải xuống, và lượt tải xuống biến thành khách hàng trả tiền. Tại thời điểm đó, bạn có thứ gì đó thực sự có thể đáng để mở rộng quy mô.

Cấp 5 là nơi cuối cùng bạn muốn đến. Nội dung hiệu quả, onboarding hiệu quả, mọi người trả tiền, và sản phẩm cung cấp đủ giá trị liên tục để giữ họ ở lại.

Đây chính xác là loại dữ liệu tôi muốn thấy bên trong Claude Dashboards mỗi ngày.

Kết nối bất kỳ thông tin marketing, ghi nhận nguồn (attribution), phân tích, và doanh thu nào bạn có sẵn, sau đó để Claude tạo một dashboard theo dõi hiệu suất từ lần hiển thị ban đầu cho đến khách hàng trả tiền. Phân tích theo chiến dịch, nội dung quảng cáo, kênh thu hút, và nhóm (cohort) bất cứ nơi nào việc ghi nhận nguồn đáng tin cậy là khả thi.

Phần có giá trị là có thể điều tra chiến dịch nào tạo ra chuyển đổi từ tải xuống sang trả tiền tốt nhất, liệu một đợt tăng đột biến lượt cài đặt có thực sự dẫn đến người đăng ký được giữ lại hay không, hoặc liệu nội dung viral nhất của bạn có cũng đang mang về những khách hàng giá trị nhất của bạn hay không.

Và vì dashboard có thể làm mới khi dữ liệu nguồn thay đổi, bạn không phải xây lại cùng một báo cáo thủ công mỗi khi bạn muốn xem xét hiệu suất.

Đây là lý do vì sao tôi không đặc biệt ấn tượng với tính viral tự nó. Một video có thể tạo ra 5 triệu lượt xem và hầu như không kiếm được tiền. Một video khác có thể chỉ tiếp cận 100k người và tạo ra hàng nghìn đô la vì gần như mọi người xem đều phù hợp với đúng đối tượng mà app được thiết kế cho.

Mục tiêu không phải là lượt xem. Mà là đưa mọi người qua toàn bộ hệ thống phân cấp, cho đến tận việc giữ chân.

Khi thứ gì đó hiệu quả, hãy ngừng cố tỏ ra thông minh

Đây là một trong những sai lầm đơn giản nhất các founder mắc phải. Bạn cuối cùng khám phá ra một định dạng nội dung hiệu quả, đăng nó năm lần, cảm thấy chán, và cho rằng đối tượng của bạn cũng phải chán với nó.

Vậy là bạn bỏ thứ đang hiệu quả và bắt đầu thử nghiệm thứ gì đó hoàn toàn khác. Nhưng hãy nhớ, bạn đã xem mọi bài đăng bạn đã đăng. Hầu hết đối tượng của bạn thì chưa.

Nếu một hook liên tục tạo ra lượt tải xuống, hãy làm thêm 20 biến thể nữa. Nếu các màn trình diễn ghi màn hình hoạt động tốt, hãy tiếp tục sản xuất chúng. Nếu slideshow hiệu quả, hãy làm thêm slideshow. Thay đổi phần mở đầu, ví dụ, câu chuyện, con người, hoặc hình ảnh, nhưng giữ nguyên định dạng nền tảng đã chứng minh được bản thân.

Số lượng quan trọng vì về cơ bản bạn đang tiến hành các thử nghiệm. Mười video có thể không cho bạn biết nhiều. Sau 50, 100, hoặc 200, việc nhận ra các mẫu hình lặp lại trở nên dễ dàng hơn đáng kể.

Một số hook nhất quán đánh bại những hook khác. Một số vấn đề kích hoạt phản ứng mạnh hơn nhiều. Những màn trình diễn sản phẩm cụ thể dẫn đến nhiều lượt cài đặt hơn. Một số creator chuyển đổi tốt hơn hẳn mọi người khác.

Giờ bạn có thể dùng một dashboard để so sánh những kết quả đó thay vì dựa vào bất kỳ video nào tình cờ thu hút nhiều sự chú ý nhất ngày hôm qua. Dữ liệu giúp bạn tách một chiến lược thu hút có thể lặp lại khỏi một cú viral may mắn.

Và một khi những mẫu hình đó trở nên rõ ràng, đó là lúc bạn bắt đầu nhân bản chính mình.

Tôi sẽ không lập tức theo đuổi các influencer có đối tượng khổng lồ. Tôi thà làm việc với các creator nhỏ hơn, những người rõ ràng hiểu nội dung dạng ngắn hoạt động như thế nào.

Ai đó có 8.000 người theo dõi và nhiều video đạt 500k lượt xem có thể hữu ích hơn đáng kể so với ai đó có 300.000 người theo dõi mà đối tượng của họ hầu như không tương tác với bất cứ thứ gì họ đăng.

Hãy tìm các creator hiểu hook, giao tiếp rõ ràng, cảm thấy tự nhiên trước máy quay, và đã liên tục chứng minh họ có thể khiến mọi người ngừng lướt.

Sau đó đừng kỳ vọng họ phát minh toàn bộ chiến lược marketing của bạn từ đầu. Hãy đưa cho họ những gì bạn đã học được: các hook đã được chứng minh, ví dụ của đối thủ, bản ghi màn hình, cấu trúc video thành công, và những góc độ thực sự đã tạo ra lượt tải xuống.

Mục tiêu là để các creator tạo thêm các biến thể của một chiến lược bạn đã bắt đầu xác thực. Đó là khi phân phối trở nên ít liên quan đến việc đăng bài ngẫu nhiên hơn và nhiều liên quan đến việc xây dựng một hệ thống có thể lặp lại hơn.

Thay vì tự sản xuất năm video, năm creator mỗi người làm năm video. Sau đó bạn đưa vào mười creator, rồi thêm nhiều tài khoản hơn, cho đến khi bạn đang thử nghiệm hàng trăm nội dung quảng cáo và học nhanh hơn nhiều so với ai đó đăng bài bất cứ khi nào họ cảm thấy được truyền cảm hứng.

Những nội dung organic chiến thắng của bạn nên quyết định điều bạn làm tiếp theo.

### 5. ĐẶT TIỀN ĐẰNG SAU THỨ ĐÃ HIỆU QUẢ

Thu hút khách hàng trả phí nên đến sau khi bạn đã tìm ra điều mọi người thực sự phản ứng với. Quá nhiều founder đảo ngược thứ tự đó: họ xây một app, tạo ba quảng cáo ngẫu nhiên, chi $200/ngày để quảng bá chúng, mất tiền, và quyết định rằng quảng cáo trả phí không hiệu quả.

Trên thực tế, họ chỉ trả tiền để thử nghiệm thứ họ lẽ ra có thể thử nghiệm một cách organic.

Nếu bạn đã đăng 100 nội dung và năm nội dung trong số đó tạo ra hầu hết lượt tải xuống của bạn, năm khái niệm đó chính xác là nơi tôi sẽ bắt đầu.

Giữ nguyên những ý tưởng nền tảng, nhưng thử nghiệm với các hook, creator, phần mở đầu, và cách trình diễn sản phẩm khác nhau.

Quảng cáo trả phí nên nhân lên thứ đã hiệu quả, không cố cứu thứ rõ ràng là không hiệu quả.

Một khi bạn bắt đầu chi tiền, việc hiểu doanh nghiệp qua các con số cũng trở nên dễ dàng hơn nhiều.

Hãy tưởng tượng chi $1.000 để thu hút 500 lượt cài đặt. Trong số 500 người đó, 50 người bắt đầu dùng thử và 20 người cuối cùng trở thành khách hàng trả tiền. Giờ bạn có một phễu có thể đo lường được mà bạn có thể cải thiện.

Làm cho nội dung quảng cáo tốt hơn và có thể cùng $1.000 đó mang về cho bạn 700 lượt cài đặt. Cải thiện trang giới thiệu trên App Store của bạn và nhiều khách truy cập hơn tải sản phẩm xuống. Tối ưu onboarding và có lẽ 75 người dùng bắt đầu dùng thử thay vì 50.

Cải thiện paywall và có thể 30 khách hàng bắt đầu trả tiền thay vì 20. Tăng khả năng giữ chân và mỗi khách hàng trở nên giá trị hơn, có khả năng cho phép bạn chi nhiều hơn để thu hút khách hàng tiếp theo.

Đây là chỗ mọi thứ bắt đầu trở nên thú vị. Những cải thiện nhỏ cộng dồn trong suốt phễu, và đột nhiên bạn không còn chỉ trau chuốt các màn hình ngẫu nhiên nữa.

Bạn đang cải thiện kinh tế học nền tảng của doanh nghiệp.

Tôi sẽ dùng Claude Dashboards để đưa tất cả thông tin đó vào một khung nhìn. Để nó theo dõi chi phí thu hút, chuyển đổi từ cài đặt sang dùng thử, chuyển đổi từ dùng thử sang trả tiền, doanh thu, khả năng giữ chân, và giá trị khách hàng ước tính trên các chiến dịch khác nhau.

Sau đó so sánh các giai đoạn và nhóm (cohort) để hiểu cải thiện nào thực sự làm thay đổi các con số. Với việc theo dõi đáng tin cậy, bạn có thể phân biệt giữa một cải thiện thực sự từ những thay đổi onboarding của bạn và một sự thay đổi gây ra bởi việc thu hút một hỗn hợp người dùng khác.

Bạn cũng có thể xem xét các truy vấn và ngày làm mới đằng sau mỗi biểu đồ. Điều đó quan trọng vì một dashboard đầy những con số đẹp đẽ không có ý nghĩa gì nếu các chỉ số được tính toán sai hoặc thông tin đã lỗi thời.

Đối với những câu hỏi chi tiết hơn, Claude Dashboards có thể chuyển công việc sang các công cụ như Amplitude, Mixpanel, hoặc PostHog. Bạn không cần thay thế thiết lập phân tích hiện có của mình chỉ để làm cho dữ liệu dễ hiểu hơn.

Dashboard cung cấp khả năng hiển thị, nhưng bạn vẫn chịu trách nhiệm đưa ra quyết định.

Giờ hãy cải thiện sản phẩm

Tôi sẽ chỉ dành thời gian đáng kể hơn để mở rộng sản phẩm một khi tôi có lượng sử dụng có ý nghĩa để học hỏi. Tại thời điểm đó, bạn không còn cần đoán khách hàng muốn gì vì họ đã đang cho bạn thấy rồi.

Hãy xem qua các đánh giá trên App Store, các cuộc trò chuyện hỗ trợ, yêu cầu hoàn tiền, và lý do hủy. Nghiên cứu nơi khách hàng bỏ cuộc, điều người dùng tốt nhất của bạn liên tục quay lại, và tính năng nào mọi người cứ yêu cầu.

Đừng tự động coi mọi yêu cầu tính năng là thứ bạn phải xây. Hãy tiếp tục hỏi liệu nó có thực sự củng cố lời hứa chính của sản phẩm hay không.

Đôi khi câu trả lời là xây một tính năng khác. Đôi khi là loại bỏ ba màn hình. Đôi khi là giúp người dùng đạt được kết quả có ý nghĩa đầu tiên của họ nhanh hơn 30 giây.

Có thể trải nghiệm mặc định chưa đủ tốt, đầu ra cần cải thiện, hoặc một phần gây nhầm lẫn của onboarding đang đẩy mọi người đi.

Mục tiêu của bạn nên là cải thiện chuyển đổi, doanh thu, khả năng giữ chân, hoặc kết quả mà khách hàng tải sản phẩm của bạn xuống để đạt được. Nó không nên là thu thập càng nhiều tính năng càng tốt.

Và vì Claude Dashboards có thể đưa các chỉ số chính của bạn lại với nhau, bạn có thể đưa ra quyết định sản phẩm trong khi thấy chúng ảnh hưởng đến doanh nghiệp như thế nào. Việc cải thiện một tính năng cụ thể có tăng lượng sử dụng lặp lại không? Người dùng hoàn thành một hành động nhất định có khả năng đăng ký cao hơn không? Một thay đổi sản phẩm có cải thiện khả năng giữ chân trên nhiều nhóm (cohort), hay chỉ một nhóm?

Đó là những câu hỏi tốt hơn nhiều so với việc chỉ đơn giản hỏi AI tính năng nào bạn nên xây tiếp theo.

Một khi bạn hiểu điều gì hiệu quả, việc mở rộng quy mô bắt đầu trở nên gần như nhàm chán. Nếu một creator thường xuyên tạo ra khách hàng trả tiền, hãy giao cho họ nhiều việc hơn. Nếu một định dạng cứ thúc đẩy lượt tải xuống, hãy làm thêm 30 biến thể nữa. Nếu một quảng cáo liên tục có lợi nhuận, hãy dần tăng chi tiêu và tạo thêm các phiên bản của cùng một khái niệm.

Nếu một đối tượng chuyển đổi tốt gấp đôi đối tượng khác, hãy tập trung mạnh hơn vào đối tượng đó và tìm hiểu điều gì đang thúc đẩy sự khác biệt.

Mọi người thường tưởng tượng việc mở rộng quy mô một doanh nghiệp là liên tục khám phá những chiêu tăng trưởng mới. Trên thực tế, một phần lớn của nó rút lại thành việc tìm thứ gì đó hiệu quả và từ chối ngừng lặp lại nó.

### TOÀN BỘ CÔNG THỨC

Tôi đã dùng Claude Dashboards để nghiên cứu 431.757 app, nhưng cách tiếp cận cuối cùng thực sự không phức tạp. Cùng những mẫu hình cốt lõi cứ xuất hiện trên các sản phẩm thành công, và nếu tôi phải tóm tắt toàn bộ quá trình thành năm bài học, đây là những bài học đó.

1. Bước vào một thị trường đã được chứng minh. Tìm một vấn đề gây bực mình hoặc đau đớn mà mọi người đã chi tiền cố giải quyết. Bạn không cần tạo ra một danh mục hoàn toàn mới, và việc có nhiều đối thủ kiếm doanh thu nghiêm túc thường là dấu hiệu xác thực thay vì lý do để bỏ cuộc.

2. Xây trong 7 ngày, không phải 7 tháng. Nghiên cứu các sản phẩm thành công và hiểu những quyết định làm chúng hiệu quả. Đưa cho Shipper một kế hoạch rõ ràng, ảnh chụp màn hình, và tài liệu tham khảo, xây onboarding, paywall, và vòng lặp cốt lõi, sau đó tiếp tục tinh chỉnh kết quả cho đến khi nó không còn trông như một bản sao chung chung khác do AI tạo ra.

3. Coi onboarding là một phần của marketing. Nhận được một lượt tải xuống không có nghĩa là bạn đã thu hút được một khách hàng. Mọi người vẫn cần cảm thấy được hiểu, trải nghiệm đủ giá trị để muốn kết quả, và có một lý do thuyết phục để trả tiền. Xác định nơi họ bỏ cuộc và tiếp tục thử nghiệm.

4. Thử nghiệm phân phối với số lượng ngớ ngẩn. Nghiên cứu các định dạng marketing đã hiệu quả và tạo các biến thể của riêng bạn. Nhìn xa hơn số lượt xem và đo lường điều xảy ra sau đó. Tối ưu cho lượt xem → lượt tải xuống → dùng thử → doanh thu → giữ chân, thay vì chỉ sự chú ý.

5. Mở rộng quy mô bất cứ thứ gì sống sót qua toàn bộ phễu. Làm việc với nhiều creator hơn, những người liên tục hoạt động tốt, tạo thêm các phiên bản của nội dung quảng cáo đã được chứng minh, đầu tư nhiều chi tiêu trả phí hơn vào các khái niệm có lợi nhuận, và tiếp tục cải thiện chuyển đổi và khả năng giữ chân. Lặp lại bất cứ thứ gì thực sự thúc đẩy doanh nghiệp tiến lên.

Đó đại khái là toàn bộ công thức.

431.757 app quan trọng vì chúng cung cấp thứ gì đó giá trị hơn nhiều so với một ý tưởng startup ngẫu nhiên khác: các mẫu hình lặp lại mà bạn có thể điều tra, hiểu, và học hỏi.

Và Claude Dashboards làm cho việc nghiên cứu những mẫu hình đó dễ dàng hơn đáng kể. Bạn có thể biến các tập dữ liệu lớn thành hình ảnh trực quan rõ ràng, so sánh các chỉ số thực sự quan trọng, và tiếp tục theo dõi cách mọi thứ thay đổi khi doanh nghiệp phát triển thay vì hoàn toàn phụ thuộc vào trực giác.

Nhưng một dashboard sẽ không xây một app thành công cho bạn. Các sản phẩm thành công hiếm khi đến từ một hiểu biết kỳ diệu hay một prompt AI hoàn hảo. Chúng thường đến từ việc đưa ra một chuỗi dài các quyết định tương đối đơn giản một cách đúng đắn, sau đó thử nghiệm những quyết định đó thường xuyên hơn nhiều so với mọi người khác.

Đừng chỉ bookmark bài này, cảm thấy năng suất trong năm phút, rồi không bao giờ nghĩ về nó nữa.

Hãy chọn một thị trường nơi mọi người đã trả tiền. Nghiên cứu những người chiến thắng và hiểu tại sao họ thành công. Xây phiên bản hữu ích nhỏ nhất, bắt đầu phân phối nó trước khi nó hoàn thiện, và theo dõi các con số từ lần hiển thị đầu tiên đến khách hàng vẫn đang trả tiền nhiều tháng sau.

---

# Hướng dẫn 0-1 cho nhà sáng tạo tiếng Trung trên YouTube, làm theo là thu nhập hàng tháng vượt mười nghìn

- **Tác giả:** 苏乐 (@ai_suxiaole)
- **Thời gian:** 2026-06-11 13:03:44 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/ai_suxiaole/status/2064951696330240488
- **Loại:** article

![Ảnh bìa](image_01.jpg)

### Một hướng dẫn nói rõ cả "vì sao" và "làm thế nào" trong một lần

---

Trước tiên hãy xem một sự tương phản.

Cùng 1 triệu lượt xem, có người nhận 45.000 nhân dân tệ.

Có người nhận 0 tệ.

Khác biệt không nằm ở chất lượng nội dung, không ở đường đua [ghi chú dịch: lĩnh vực/ngách nội dung], thậm chí không ở vận may.

Khác biệt chỉ ở ba việc: YPP (YouTube Partner Program, Chương trình Đối tác YouTube, nói đơn giản là tư cách bật chia sẻ doanh thu quảng cáo) không đăng ký kịp thời, lá thư của AdSense (hệ thống thanh toán quảng cáo của Google, mọi doanh thu YouTube đều qua nó chuyển vào tài khoản của bạn) không nhận được, biểu mẫu thuế điền thiếu một tờ.

Mỗi việc nhìn riêng đều là chuyện nhỏ. Ba việc chồng lên nhau, chính là ranh giới giữa thiểu số nhận được tiền và đa số làm không công.

Bài này chia làm hai nửa.

Nửa đầu nói vì sao đáng làm: YouTube dựa vào đâu mà là nghề phụ nhà sáng tạo tiếng Trung nên mở nhất.

Nửa sau nói làm sao đi hết chặng: toàn bộ quy trình từ 500 người đăng ký đến khi đô la rơi vào tài khoản China Merchants Bank.

Đọc xong, bạn sẽ biết mình kẹt ở bước nào, bước tiếp theo nên làm gì.

---

### Chương 1 YouTube là số ít nền tảng có thể biến nội dung thành "tài sản"

Các nền tảng chủ lưu của nhà sáng tạo Trung Quốc — Douyin, Xiaohongshu, Bilibili, tài khoản công chúng WeChat — đều có một vấn đề chung:

Nội dung cũ không kiếm ra tiền.

Thuật toán của Douyin chỉ nhìn độ hot 7 ngày, qua giai đoạn phơi bày, 10 triệu lượt xem và 0 lượt xem về doanh thu gần như không khác nhau. Xiaohongshu còn cực đoan hơn, không có chia sẻ doanh thu nội dung gốc. Tài khoản công chúng dựa vào nhận quảng cáo, ngừng cập nhật là ngừng thu nhập. Bilibili có khích lệ sáng tạo, nhưng đơn giá cực thấp, và hiệu ứng đuôi dài của video cũ (chỉ việc video đăng rất lâu sau vẫn liên tục được tìm kiếm, liên tục mang lại lượt xem và doanh thu) có hạn.

YouTube thì khác.

Nguồn lưu lượng cốt lõi của YouTube là tìm kiếm — giống Google. Một video hướng dẫn "cách dùng Excel làm bảng pivot" đăng năm 2020, đến năm 2026 vẫn đang được người dùng mới tìm thấy, vẫn đang gắn quảng cáo, vẫn đang mỗi tháng chuyển đô la cho tác giả.

Ví dụ cực đoan nhất là Lý Tử Thất.

Cô ấy từ giữa năm 2021 gần như ngừng cập nhật, trong 3 năm chỉ đăng 3 video. Đến nay, lượt đăng ký YouTube của cô ấy là 32 triệu — so với 19,9 triệu cuối năm 2024 lại tăng thêm 12 triệu.

Còn khoa trương hơn: 88 triệu lượt xem mà 3 video mới đó của cô ấy mang lại, doanh thu ước tính vượt 2 triệu nhân dân tệ. Một kênh ba năm không mấy vận hành, lượt đăng ký và thu nhập vẫn đang tự động tăng.

Đây chính là khác biệt giữa "tài sản" và "kinh doanh lưu lượng".

> Douyin là vòi nước — tắt vòi nước, nước liền ngừng.

>

> YouTube là hồ chứa — chỉ cần hồ chứa còn, nước sẽ luôn chảy.

Đây là lý do đầu tiên YouTube đáng làm.

Lý do thứ hai là RPM bằng đô la.

RPM chỉ doanh thu thực tế trên mỗi nghìn lượt xem. Khoảng RPM của nhà sáng tạo video dài tiếng Trung đại khái là:

- Loại tài chính/quản lý tài chính: $10–$50

- Loại công nghệ/hướng dẫn: $3–$12

- Loại giải trí/âm nhạc: $1–$3

Tính theo mức giữa của loại hướng dẫn là $5, 100.000 lượt xem khoảng 3.600 nhân dân tệ, 1 triệu lượt xem khoảng 36.000 nhân dân tệ.

Bạn có thể nói, Bilibili cũng có khích lệ sáng tạo. Nhưng doanh thu 10.000 lượt xem của Bilibili nằm trong khoảng 3–8 tệ, YouTube cùng 10.000 lượt xem có thể là 50–300 tệ — chênh lệch đơn giá ở mức 20–50 lần.

Đây là vì sao bạn thấy một video hướng dẫn phần mềm của Papaya Computer Classroom, trên Bilibili chỉ có 30.000 lượt xem, trên YouTube lại có 700.000 lượt xem — chỉ riêng video này đã đáng 20.000 tệ. Cùng nội dung, cùng dựng phim, đăng hai nền tảng, 70% thu nhập đến từ YouTube.

Lý do thứ ba ẩn giấu hơn: rủi ro nền tảng thấp.

YouTube sẽ không vì bạn ngừng cập nhật hai tuần mà giới hạn lưu lượng. YouTube sẽ không vì điều chỉnh chính sách mà gỡ toàn bộ một loại nội dung nào đó của bạn. YouTube sẽ không yêu cầu bạn mỗi ngày livestream 4 giờ để đổi trọng số "mức độ chăm chỉ".

Bạn làm nội dung của bạn, nền tảng theo quy tắc trả tiền cho bạn.

Việc này trong internet tiếng Trung năm 2026, đã rất khan hiếm rồi.

---

### Chương 2 Vào sân lúc này, còn hời hơn ba năm trước

Nhiều người lầm tưởng YouTube đã cạnh tranh thành biển đỏ.

Thực tế, đối với nhà sáng tạo video dài tiếng Trung, năm 2026 là cửa sổ vào sân tốt nhất trong 5 năm qua. Ba lý do.

Thứ nhất, nội dung AI ngược lại nâng cao phần thưởng cho tính nguyên gốc.

Từ tháng 7 năm 2025, YouTube chính thức siết chặt việc kiểm duyệt nội dung AI thuần túy — nội dung dây chuyền toàn bộ AI viết kịch bản + AI lồng tiếng + AI tạo hình ảnh, độ khó đăng ký YPP tăng rõ rệt, một số tài khoản bị từ chối thẳng.

Nhưng đồng thời, trên internet hơn 60% nội dung video mới tăng, đã có AI tham gia ở các mức độ khác nhau.

Điều này có nghĩa gì?

Có nghĩa là nội dung thực sự "có người lộ mặt, có người giảng, có tư liệu thật", trong thuật toán ngược lại trở nên khan hiếm. Lợi thế tương đối của người làm nguyên gốc lớn hơn ba năm trước, chứ không phải nhỏ hơn.

Thứ hai, ngưỡng YPP lặng lẽ hạ xuống rồi.

Nhiều người không biết: hiện nay YPP là cấu trúc hai tầng.

- Tầng mở rộng: 500 người đăng ký + 3.000 giờ xem trong 12 tháng (hoặc 3 triệu lượt xem Shorts trong 90 ngày — Shorts là video ngắn màn hình dọc dưới 3 phút của YouTube, tương tự Douyin/Kuaishou), có thể mở hội viên kênh, thưởng Super Thanks, kệ hàng hóa

- Tầng đầy đủ: 1.000 người đăng ký + 4.000 giờ xem (hoặc 10 triệu lượt xem Shorts trong 90 ngày), mới có chia sẻ doanh thu quảng cáo AdSense

Nếu bạn theo hướng dẫn cũ chỉ chăm chăm 1.000 người đăng ký, bạn sẽ bỏ lỡ toàn bộ khoảng thời gian từ 500 đến 1.000 người đăng ký này — khoảng thời gian này bạn hoàn toàn có thể mở trước hội viên và thưởng, để fan ruột trả tiền cho bạn.

Thứ ba, đường đua video dài tiếng Trung vẫn chưa đầy.

Nhà sáng tạo tiếng Trung của Douyin và Bilibili cạnh tranh ở video ngắn và nội dung giải trí. Khu tiếng Trung của YouTube, hướng dẫn chuyên sâu, phổ cập kiến thức, giảng giải chuyên môn — trong những lĩnh vực phân khúc nhỏ này vẫn còn rất nhiều "ngọn đồi nhỏ" chưa bị chiếm lĩnh.

Lấy ví dụ: bạn mở YouTube tìm "hướng dẫn Cursor", tìm "thực chiến Claude Code", tìm "công thức nâng cao bảng tính Feishu". Nguồn cung hướng dẫn tiếng Trung còn xa mới đủ. Đây đều là những hướng RPM cao, nhà quảng cáo chịu chi tiền, nhu cầu thương vụ (video quảng cáo/bán hàng mà thương hiệu trả tiền mời bạn làm, một nguồn thu nhập lớn khác của nhà sáng tạo YouTube ngoài chia sẻ của nền tảng) lớn.

Ba việc này chồng lên nhau: ngưỡng vào sân hạ xuống, phần thưởng nguyên gốc tăng lên, đường đua phân khúc chưa bão hòa.

Nếu bạn đã do dự ba năm, bây giờ chính là cái "năm đó" trong câu "biết thế năm đó đã bắt đầu".

---

### Chương 3 Loại hướng dẫn, là đường đua bị đánh giá thấp nghiêm trọng

Nếu bạn nhìn YouTuber hàng đầu như Tiểu Lin (2,77 triệu người đăng ký, mỗi video trung bình 1,5 triệu lượt xem, mỗi tháng ổn định 100.000+), bạn có thể cảm thấy: mình không học được kiểu dựng phim "gần như cấp điện ảnh" này, nên không làm được YouTube.

Đây là một hiểu lầm.

Trình độ của Tiểu Lin không phải mục tiêu người mới nên đuổi theo. Dựng phim, chọn chủ đề, nhịp điệu của cô ấy, phía sau là cả một đội ngũ. Hôm nay bạn đuổi, ba tháng sau vẫn đang kẹt vì dựng phim.

Đáng tham khảo hơn, là Papaya Computer Classroom.

Papaya là một blogger dạy phần mềm của Đài Loan: không lộ mặt, giảng chậm rãi, quay màn hình + thuyết minh, không có dựng phim hoa mỹ. Hơn 670 video, 1,7 triệu người đăng ký. Phong cách kênh của anh ấy có thể tóm tắt bằng một câu:

> Nói rõ sự việc, là xong.

Đây chính là bản chất của "loại hướng dẫn". Ba đặc điểm của nó quyết định nó phù hợp với người mới:

Đặc điểm một: lưu lượng tìm kiếm ổn định, không dựa vào thuật toán đẩy lưu lượng (chỉ lưu lượng nền tảng chủ động giới thiệu video của bạn cho người dùng lạ).

Người dùng chủ động tìm "bảng pivot Excel làm thế nào", video của bạn xuất hiện đầu tiên, anh ta nhấp vào — lưu lượng này do nhu cầu thật thúc đẩy, không phụ thuộc vào tâm trạng của thuật toán.

Đặc điểm hai: ngân sách nhà quảng cáo cao.

Người tìm hướng dẫn thường là người dùng trả phí (công ty dùng Excel, cá nhân dùng Notion). Nhà quảng cáo sẵn sàng chi nhiều tiền hơn để tranh giành khán giả như vậy. Vì vậy RPM loại hướng dẫn nhìn chung gấp 3–5 lần loại giải trí.

Đặc điểm ba: chủ đề không bao giờ cạn.

Chỉ cần trên thị trường có công cụ mới, là có nhu cầu hướng dẫn. Chrome, Safari, Edge, Arc, Quark — làm lần lượt hướng dẫn cho mọi trình duyệt chủ lưu trên thị trường, bạn liền thiết lập được lối vào tìm kiếm trong lĩnh vực trình duyệt. Rồi các hãng AI, hãng công cụ năng suất, tự nhiên sẽ tìm đến cửa mời bạn quảng cáo.

Phần mềm ghi chú cũng vậy: Notion, tài liệu Feishu, Obsidian, Siyuan, AnyType — một loại công cụ một kênh, làm xong một loại là một hệ sinh thái nhỏ.

Quan trọng nhất là, cách đánh này không cần bạn thiên phú dị bẩm.

Bạn chỉ cần:

1. Chọn một công cụ cụ thể

1. Tự mình học thấu

1. Quay màn hình + giải thích, nói rõ chỗ người khác bị kẹt

1. Trên 8 phút, độ nét 4K, BGM (Background Music, nhạc nền video) dùng nhạc có bản quyền

Như vậy là đủ.

Quay lại tiêu chuẩn phán đoán quan trọng nhất — công thức "thị trường ngách" (niche market, chỉ đường đua phân khúc nhỏ có thể giúp bạn liên tục kiếm tiền, không đuổi theo xu hướng đại chúng, chỉ đào sâu trong một hướng cụ thể) mà Ali Abdaal nhấn mạnh lặp đi lặp lại:

> Thứ bạn muốn làm ∩ thứ khán giả muốn xem ∩ thứ nhà quảng cáo chịu chi tiền

Giao của ba vòng tròn mới là ngách thật sự. Loại hướng dẫn gần như tự nhiên trúng hai vòng tròn sau, bạn chỉ cần từ vòng tròn đầu tiên chọn loại bạn sẵn lòng làm liên tục.

---

### Chương 4 Từ 0 đến nhận khoản đô la đầu tiên: 5 ngưỡng thật sự

Ba chương trước nói xong, nếu bạn đã có xúc động "mình cũng muốn thử", chương này cho bạn biết làm sao thật sự cầm được tiền.

Theo thứ tự, có 5 cánh cửa. Mỗi cánh cửa không qua được, tiền sẽ dừng ở cánh cửa trước.

Cửa 1: Đăng ký YPP — nhận email hôm nào làm hôm đó

Đạt ngưỡng xong, YouTube sẽ gửi email, tiêu đề "Apply to YouTube Partner Program".

Nhiều người nhận được rồi nghĩ "để sau hãy nói" — kết quả kéo dài một hai tháng. Doanh thu lượt xem trong khoảng thời gian này, toàn bộ về 0, không bù phát.

TTT trong video gốc nói, chính anh ấy kéo dài gần 2 tháng mới đăng ký, tổn thất hơn 10.000 nhân dân tệ.

Điểm chính thao tác:

- Trình duyệt Chrome phải chuyển sang tài khoản Google cùng tên với YouTube, nếu không trang không có quyền

- 500 người đăng ký thì đăng ký tầng mở rộng, 1.000 người đăng ký lại đăng ký tầng đầy đủ, đừng chờ

- Nhận email là làm, đừng hỏi "hôm nay có kịp không"

Cửa 2: Thư mã PIN AdSense — địa chỉ viết sai là kẹt chết

Sau khi đăng ký YPP, YouTube sẽ hướng dẫn bạn đăng ký Google AdSense.

Khi đăng ký, Google sẽ từ Malaysia gửi một lá thư giấy thật đến địa chỉ của bạn, bên trong là mã PIN (Personal Identification Number, mã nhận dạng cá nhân, dùng để chứng minh chính bạn đã nhận được lá thư này, địa chỉ thật và hợp lệ). Không có PIN, tài khoản không thể rút tiền.

Lá thư này là thư thường quốc tế, không có số vận đơn chuyển phát, không thể theo dõi, 3–4 tuần đến.

Cách chết phổ biến nhất là địa chỉ viết quá mơ hồ: chỉ viết đường phố, không viết số nhà, thư đến tay nhân viên bưu điện không gửi đi được, cuối cùng bị trả lại.

Cách viết bảo hiểm nhất:

```
省 市 区 街道 + 小区名 + 楼栋 + 单元 + 门牌号
电话：138XXXXXXXX
```

> Dịch: Tỉnh Thành phố Quận Đường phố + tên khu dân cư + tòa nhà + đơn nguyên + số nhà
> Điện thoại: 138XXXXXXXX

Số điện thoại di động viết ở cuối địa chỉ. Nhân viên bưu điện không tìm thấy cửa, có thể trực tiếp gọi cho bạn.

5 tuần vẫn chưa đến, đến quầy bưu cục địa phương hỏi — đôi khi thư đã ở đó chờ phát. Cũng có thể trong backend AdSense đăng ký gửi lại, mỗi tài khoản tối đa 4 lần.

Cửa 3: Ba tờ biểu mẫu thuế — thiếu một tờ khấu trừ thêm một đoạn

Đây là cửa dễ bị bỏ qua nhất, tổn thất lớn nhất.

![](image_02.jpg)

Ba tờ điền đầy đủ, chỉ thu dưới 10% đối với phần khán giả Mỹ, các khu vực khác cơ bản miễn thuế.

Chứng minh thân phận cư dân thuế Trung Quốc đăng ký tại cục thuế địa phương, các thành phố có cục thuế điện tử (Hàng Châu, Thượng Hải, Thâm Quyến, Bắc Kinh v.v.) trực tiếp làm trực tuyến:

> Cục thuế điện tử người tự nhiên → Tôi muốn làm thuế → Cấp chứng minh thân phận cư dân thuế Trung Quốc → Điền trực tuyến

Mỗi năm phải đăng ký lại một lần. Hết hạn quên tải lên, khấu trừ thuế lập tức khôi phục. Trong lịch đặt một nhắc nhở hàng năm.

Cửa 4: Tài khoản nhận tiền — thẻ ghi nợ China Merchants Bank là được

Nhận tiền liên kết thẻ ghi nợ China Merchants Bank (không phải thẻ tín dụng).

Khoảng ngày 21 mỗi tháng nhận đô la, thao tác trong App:

> App China Merchants Bank → Ngoại hối → Kết hối (thao tác đổi ngoại tệ thành nhân dân tệ) → Chọn đô la Mỹ → Thanh toán thành nhân dân tệ → Vào tài khoản

Doanh thu vượt 100 đô la Mỹ sẽ tự động chuyển tiền, không đủ thì hoãn sang tháng sau.

Cửa 5: Quy tắc nội dung — 8 phút và lằn ranh đỏ nguyên gốc

Cuối cùng là hai quy tắc cứng về chính video.

Quy tắc A: Ranh giới 8 phút.

- Video < 8 phút: YouTube chỉ chèn quảng cáo ở đầu và cuối phim, 2 vị trí quảng cáo

- Video ≥ 8 phút: có thể tự động chèn quảng cáo ở đoạn giữa, vị trí quảng cáo nhân đôi

Cùng nội dung, 8 phút 01 giây so với 7 phút 55 giây, doanh thu cao hơn 30%–50%.

Dựng xong phát hiện vừa đúng hơn 7 phút, trước tiên đừng đăng. Bổ sung chút nội dung, thêm đoạn tổng kết, kéo dài giải thích trường hợp, đẩy nó qua 8 phút.

Quy tắc B: Content ID đừng đụng vào.

Content ID là hệ thống quét bản quyền tự động của YouTube — bên bản quyền (công ty âm nhạc, công ty điện ảnh, bên tổ chức sự kiện thể thao) sẽ tải tư liệu trước lên kho bản quyền của YouTube, sau khi bạn tải video lên, hệ thống tự động so sánh. BGM dùng bài hát có bản quyền, hình ảnh dùng đoạn phim/sự kiện có bản quyền, vài giây sẽ bị nhận diện.

Kết quả tồi tệ nhất không phải doanh thu thuộc về người khác, mà là cấm phát toàn cầu. TTT có một kỳ video chỉ dùng hơn 10 giây đoạn bóng bàn Olympic, trực tiếp bị cấm phát toàn cầu.

Phương án tránh hố:

- BGM dùng Artlist, Epidemic Sound (hai kho tư liệu âm nhạc chính bản trả phí đăng ký chủ lưu, trả phí theo năm, dùng tùy ý), hoặc kho âm thanh tích hợp sẵn của YouTube

- Tư liệu video toàn bộ tự quay / tự quay màn hình / tự tạo

- AI hỗ trợ không vấn đề, nhưng dây chuyền AI thuần túy sẽ kích hoạt kiểm duyệt tính chân thực từ tháng 7 năm 2025

---

### Chương 5 Nhịp khởi đầu: đăng đến video thứ mấy mới bùng nổ

Cuối cùng nói về nhịp độ.

Đại đa số nhà sáng tạo YouTube thất bại, không phải thua ở nội dung, mà thua ở không kiên trì đến khi nền tảng bắt đầu đẩy lưu lượng.

Ali Abdaal hiện nay 6,6 triệu người đăng ký, thu nhập hàng năm mười triệu đô la Mỹ. Nhưng chính anh ấy nói: 50 video đầu gần như không ai xem. Papaya hơn 670 video làm đến 1,7 triệu người đăng ký, 100 video đầu cũng cơ bản lặng lẽ.

Đây là quy luật, không phải trường hợp cá biệt.

Trong logic thuật toán của YouTube có một phán đoán ẩn: người này có liên tục sáng tạo không?

Tài khoản mới đăng 5 video rồi ngừng cập nhật, thuật toán sẽ không lãng phí vị trí giới thiệu lên bạn. Đăng 30 video vẫn đang cập nhật, thuật toán bắt đầu thử nghiệm phạm vi nhỏ. Đăng 50 video vẫn đang cập nhật và chủ đề tập trung, thuật toán bắt đầu chính thức đẩy lưu lượng.

Phán đoán này bạn không vòng qua được. Bạn chỉ có thể dùng số lượng chứng minh.

Thuật toán thực tế hơn:

- Giả sử bạn mỗi tuần ổn định 1 video hướng dẫn 8–15 phút

- Năm đầu đăng xong 50 video, có thể tích lũy 10.000 người đăng ký, doanh thu hàng tháng vài trăm đô la Mỹ

- Năm thứ hai tiếp tục 50 video, cộng thêm đuôi dài video cũ, doanh thu hàng tháng có thể đến 1.000–3.000 đô la Mỹ

- Từ năm thứ ba, đuôi dài video cũ chồng thêm video mới, xác suất doanh thu hàng tháng đột phá 10.000 đô la Mỹ tăng rõ rệt

Đây không phải tiền nhanh, nhưng đây là tiền thực sự có thể lãi kép.

Hai bộ tăng tốc, bạn có thể dùng đồng bộ:

Bộ tăng tốc 1: Lấy dạy làm học.

Không hiểu một công cụ nào đó, ngược lại là chủ đề tốt nhất — bạn mang mục tiêu "mình muốn làm hướng dẫn" đi học, sẽ học chắc hơn. Học xong làm ra hướng dẫn, là thứ thực sự giải quyết điểm đau của người mới, tỷ lệ giữ chân tự nhiên cao.

TTT trong video gốc nói, chính anh ấy cũng không biết Camtasia (một phần mềm hai trong một quay màn hình + dựng phim trên máy tính, thân thiện với người mới, đặc biệt phù hợp làm video loại hướng dẫn phần mềm), thuần tự học, nhưng mang mục tiêu "dạy người khác" đi học, cuối cùng làm ra loạt hướng dẫn Camtasia hoàn chỉnh, ngược lại mang đến cho anh ấy đợt người đăng ký đầu tiên.

Bộ tăng tốc 2: Bilibili + YouTube đăng đồng bộ.

Video dài tiếng Trung cùng một tư liệu, dựng hai phiên bản (Bilibili cần ngắn hơn chút, YouTube cần đủ 8 phút), phân phối hai nền tảng.

Bilibili tăng người đăng ký nhanh nhưng đơn giá thấp, YouTube tăng người đăng ký chậm nhưng đơn giá cao. Hai cái cùng làm, giai đoạn đầu Bilibili cho bạn niềm tin, giai đoạn sau YouTube cho bạn dòng tiền.

Đừng đặt cược một nền tảng, không đánh cược nổi.

---

### Viết ở cuối

YouTube không phải nền tảng tiền nhanh.

YouTube là nền tảng tiền chậm — nhưng tiền chậm của nó có hai đặc tính, là thứ các nền tảng khác không có:

1. Nội dung cũ liên tục kiếm tiền — video bạn đăng hôm nay, 5 năm sau vẫn đang chuyển đô la cho bạn

1. Nền tảng không hạn chế bạn — chỉ cần bạn không giẫm lằn ranh đỏ bản quyền và tính chân thực, không ai có thể khiến bạn ngừng cập nhật

Hai đặc tính này quyết định, YouTube là số ít nền tảng phù hợp với "nhà sáng tạo theo chủ nghĩa dài hạn".

Bạn không cần mỗi ngày đuổi theo điểm nóng. Bạn không cần mỗi ngày livestream. Bạn không cần lo thuật toán ngày mai điều chỉnh.

Bạn chỉ cần:

> Chọn một hướng ngách, mỗi tuần ổn định 1 video dài nguyên gốc trên 8 phút, liên tục làm 50 video.

Sau 50 video lại phán đoán có tiếp tục hay không.

Nếu bạn trước đó đã bỏ cuộc, không trách được nền tảng, cũng không trách được YouTube.

Nếu bạn làm xong 50 video vẫn chưa thấy kết quả, lại quay lại xem bài viết này, tìm xem là cánh cửa nào chưa mở.

Cuối cùng của cuối cùng —

Tiền đề của tất cả những điều này, là bạn hôm nay bắt đầu.

---

Nguồn dữ liệu: Tài liệu chính thức YouTube / Social Blade / HypeAuditor / Digiday / Virvid.ai / Video gốc YouTube của TTT (2025–2026)

Dữ liệu công khai của các kênh nhắc đến trong bài đều là tính đến thời điểm 2026-06.

### Bài viết hay kỳ trước

[Hướng dẫn đầy đủ Claude Cowork cho người mới: 12 tình huống thật, không cần viết một dòng code](https://x.com/ai_suxiaole/status/2064234237788926039)

![](image_03.jpg)

---
