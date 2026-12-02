# Cẩm nang tận dụng cứng cáp “cả họ” Google AI Pro

- **Tác giả:** 知识猫 (@GeekCatX)
- **Thời gian:** 2026-11-26 19:43:03 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/GeekCatX/status/2125933350330515724
- **ID:** 2125933350330515724
- **Tương tác (lúc tải):** likes: 1,180, reposts: 166, replies: 37, quotes: 25, bookmarks: 2,801, impressions: 198,686
- **Loại:** X Article
- **Tiêu đề gốc:** 榨干Google AI Pro 全家桶硬核落地手册
- **Tiêu đề dịch:** Cẩm nang tận dụng cứng cáp “cả họ” Google AI Pro
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc bằng tiếng Trung. Một số khối prompt, mẫu CSV và checklist 8 bước trong bản `plain_text` bị trống, đã chú thích tại chỗ.

## Tóm tắt (tiếng Việt)

Cẩm nang tận dụng gói Google AI Pro (nhắc ưu đãi Black Friday khoảng 99,99 USD/năm): bảy cách dùng thực tế với Colab, Google Flow, NotebookLM, credit API Gemini, tự động hóa công việc văn phòng và chia sẻ gia đình, kèm bước nhận đủ quyền lợi.

## Nội dung bài (bản dịch đầy đủ)

Anh em ơi, đợt Black Friday của Google này, một số user cũ đủ điều kiện chỉ cần 99,99 USD là mở được một năm Google AI Pro, chia ra khoảng 8,33 USD/tháng. Phí năm thông thường khu Mỹ là 199,99 USD. Ai đã có Google AI hoặc gói lưu trữ Google One thì đăng nhập xem giá chào và giá gia hạn của mình. Cửa vào chương trình Google One.

99 đô này vắt kiệt thế nào? Lấy 200 điểm tính toán Colab mỗi tháng để chạy xử lý video theo lô, dùng Flow làm phân cảnh và phim ngắn, rồi nhận nốt 10 USD credit API Gemini mỗi tháng.

Dưới đây tách 7 bộ cách dùng, từ làm video, khảo sát bằng NotebookLM, tới tự động hóa văn phòng và chia sẻ gia đình. Script, prompt và bước nhận quyền lợi đều ở dưới, chọn cái đang dùng được rồi chạy luôn.

Phần 1: 200 điểm tính toán Colab + CLI → dựng một “nhà máy sửa chất lượng video hàng loạt, thay thế Wink”

Google AI Pro mỗi tháng tự tặng 200 điểm tính toán Colab (Compute Units), cùng tài khoản đăng nhập colab.research.google.com là vào tài khoản (điểm Colab trả phí sẵn có còn cộng chồng được), thêm 5 TB Google Drive đi kèm, tự nhiên thành một nông trại sửa chất lượng video offline miễn phí.

Cách落地 đáng tiền nhất là chuyển bốn năng lực công cụ ngốn phí hội viên nhất trong Wink về tay mình để làm hàng loạt offline:
• Siêu phân giải 2K/4K: tích hợp Real-ESRGAN RRDBNet (suy luận fp16 theo khối, hỗ trợ x4plus / x2plus / anime)
• Bù khung: ffmpeg minterpolate (phương án sàn, chạy được trên CPU) / có thể nâng lên RIFE
• Khử nhiễu: ffmpeg hqdn3d + atadenoise (ba mức cường độ)
• Tách người (matting): RobustVideoMatting (kéo bằng torch.hub, xuất thẳng ProRes 4444 .mov có kênh trong suốt)

Workflow của cả pipeline rất tối giản: tải nguyên liệu vào MyDrive/wink-batch/in/ → điền hàng đợi việc → chạy xử lý theo lô → lấy hàng ở out/.

Ba hố kỹ thuật dễ làm Colab sập nhất (đã vòng được)
1. Cố tình không cài basicsr và realesrgan: đây là nguồn lỗi số một trên Colab — chúng import torchvision.transforms.functional_tensor, mà module này đã bị xóa từ torchvision ≥ 0.17. Cách đúng là chỉ cài opencv-python-headless và numpy, viết định nghĩa mạng RRDBNet thẳng vào script, còn trọng số thì kéo từ Release chính thức bằng torch.hub.download_url_to_file.
2. Cắt cửa sổ thời gian theo SEG_SEC (12–30 giây), chạy tiếp được ở cấp cửa sổ: phiên Colab có thể bị thu hồi bất cứ lúc nào. Cắt video dài theo cửa sổ thời gian, từng cửa sổ làm “tách khung → suy luận → mã hóa”, cuối cùng ghép không mất mát rồi đóng lại soundtrack gốc, tiến độ ghi xuống MyDrive/wink-batch/state/<job>.json. Giữa chừng đứt mạng, chạy lại cùng một ô, các cửa sổ và việc đã xong sẽ tự bỏ qua.
3. Hai bug thật trên nhánh tách người: thực nghiệm đụng hai hố làm bước cuối sập luôn — trước khi ghi mặt nạ alpha nếu không os.makedirs(adir, exist_ok=True) trước thì cv2.imwrite sẽ thất bại thầm lặng; ngoài ra prores_ks (yuva444p10le) không ghép vào container .mp4 được, các đoạn giữa và file gộp phải thống nhất dùng .mov.

Quy ước thư mục và hàng đợi việc cốt lõi cứ chép thẳng (Notebook đủ 12 mục đã tải lên GitHub Gist, cũng có thể mở một phát trong Google Colab):

*(Trong bản plain_text gốc, khối lệnh/notebook bị trống.)*

Nâng cao:
Dùng google-colab-cli / VS Code chính thức, không cần mở trình duyệt để điều khiển GPU đám mây
Năm 2026 Google đã ra công cụ terminal chính thức google-colab-cli (hỗ trợ macOS / Linux, Windows đi WSL2, cần Python 3.12+), cùng tiện ích VS Code chính thức googlecolab.colab-vscode. Ai không muốn mỗi lần mở web bấm từng ô, hoặc muốn nối GPU đám mây vào script tự động hóa local và AI Agent, hãy lên dòng lệnh luôn:

*(Trong bản plain_text gốc, khối lệnh CLI bị trống.)*

Lưu ý: khi dùng tiện ích VS Code hoặc CLI thuần để chạy kernel từ xa, google.colab.drive.mount có thể bị ma sát tương thích tương tác; xử lý hàng loạt hoàn toàn tự động nên đồng bộ nguyên liệu bằng Google Drive API / rclone, hoặc việc nhẹ chạy trên Notebook web, script hẹn giờ nặng thì đi CLI.

Trạng thái đã kiểm chứng và biên tốc độ, phải trải ra trên bàn
• Phần đã kiểm chứng: cắt cửa sổ thời gian / tách khung / mã hóa / ghép / trộn luồng, khung toán tử từng khung, đóng gói tách người ProRes 4444 alpha (yuva444p12le/10le), chuỗi lọc khử nhiễu + bù khung đều đã chạy thông trên CPU local.
• Việc phải làm lần đầu: suy luận siêu phân giải Real-ESRGAN và tách người RVM bị giới hạn bởi việc kéo trọng số và môi trường GPU, trước khi ném video dài nhớ chạy bài thử khói 2 giây ở mục 11 của Notebook (tạo 160×120 → 640×480, 1–3 phút để thông cả chuỗi GPU).
• Kỳ vọng tốc độ (ước lượng T4): 480p → siêu phân giải 4x (330 khung) khoảng 8–19 phút, 1080p → 2x khoảng 15–35 phút, bù khung hoặc tách người với clip 1 phút khoảng 1–4 phút. So với thuật toán cùng loại 480p→4x phía máy chủ Wink mất khoảng 19 giây, chênh một bậc độ lớn — vì vậy định vị rất rõ: hợp “không gấp, muốn tiết kiệm, treo máy chạy hàng loạt” để gia công nguyên liệu tự truyền thông, đừng dùng như API thời gian thực.

Phần 2: Google Flow + Flow Music + tiện ích tự động hóa → tạo ảnh hàng loạt, giữ nhân vật cố định để làm phim ngắn mạch lạc

Trước đây Google tách lẻ trộn ảnh (Whisk), tạo ảnh (ImageFX) và công cụ video, giờ gom hết vào Google Flow, phối hợp mô hình video Veo 3 / 3.1, engine hình ảnh Nano Banana và dựng theo hội thoại Omni Flash, rồi nối Google Flow Music (tầng dưới Lyria 3 Pro / 3.5 soạn nhạc phân stem), chỉ một tài khoản AI Pro là chạy được cả quy trình phim ngắn.

Cách chơi 1: dùng Ingredients + Scenebuilder để ra thành phẩm nhiều ống kính “nhân vật không vỡ mặt”
Viết chữ ra video thẳng thì giây sau nhân vật đã đổi mặt đổi đồ. Trong Flow, cách đúng là dựng thư viện tài sản trước, rồi mới xâu chuyện trên timeline:
1. Làm bảng tài sản nhân vật (Ingredients): trước hết dùng tạo ảnh có sẵn trong Flow (Nano Banana) sinh ảnh chính diện, nghiêng và toàn thân (nền trung tính một màu), duyệt xong thì lưu vào Ingredients (thư viện tài sản/nhân vật), khóa ngũ quan, tóc, trang phục và bảng màu.
2. Chốt tông ở ống đầu: chuyển mô hình sang Veo 3 / 3.1, kéo ảnh tham chiếu nhân vật từ Ingredients, sinh ống mở đầu theo “chủ thể + động tác + máy/khung hình + ánh sáng môi trường + âm thanh môi trường gốc/lời thoại”.
3. Kể chuyện liên tục bằng Scenebuilder: bấm Add to Scene để ghim ống lên timeline.
• Cùng cảnh, kéo dài động tác hoặc đổi máy: dùng Extend, để Veo thừa kế trí nhớ hình ngắn hạn của khung trước, quần áo và ánh sáng không nhảy đột ngột;
• Cắt cứng sang cảnh mới (ví dụ từ phố vào quán cà phê): dùng Jump To, đồng thời giữ chọn cùng một tham chiếu nhân vật trong Ingredients để khóa mặt.
4. Nhạc nền + kéo chất lượng kín vòng: vào flowmusic.google dùng Lyria 3 Pro chỉnh BGM không bản quyền theo đoạn; nếu thấy độ phân giải hoặc fps ống xuất chưa đủ đỉnh, ném thẳng vào pipeline Colab ở Phần 1 chạy một lượt siêu phân giải 2x/4x + bù khung, thông luôn vòng thành phẩm.

Cách chơi 2: gắn tiện ích tự động hóa hàng loạt trên Chrome, biến “rút thăm tay” thành sản xuất theo hàng đợi
Điểm đau lớn nhất của giao diện web Google Flow là chỉ dán prompt từng cái, chờ render, rồi bấm tải. Làm phim ngắn kể chuyện, phân cảnh truyện tranh, kênh khoa phổ không lộ mặt thì cực tốn tay.
Cách giải thực chiến là vào Chrome Web Store cài tiện ích sidebar tự động hóa hàng loạt hướng tới Google Flow / Whisk (tìm từ khóa như Flow Automation, VeoBulk, AutoFlow và các công cụ hỗ trợ hàng đợi Flow):
1. Trước hết dùng Gemini hoặc bảng tính viết 20–50 phân cảnh cả bộ phim thành .csv hoặc .txt (mỗi dòng khóa cùng nhãn tham chiếu nhân vật và cụm từ phong cách thống nhất);
2. Mở trang Flow và sidebar tiện ích, nhập danh sách việc, chọn mode (Text-to-Image / Image-to-Video / Ingredients-to-Video) và khung hình (16:9 hoặc 9:16);
3. Thiết lập kiểm soát rủi ro then chốt: hạ số luồng song song (1–2 đường), bật khoảng chờ ngẫu nhiên mô phỏng nhịp tay người, tick tự tải theo số thứ tự về thư mục local, treo máy uống cà phê là được.

Mẫu CSV phân cảnh hàng loạt có thể chép thẳng:

*(Trong bản plain_text gốc, mẫu CSV bị trống.)*

Tiện thể còn có thể “đi ké” bản tăng lượng Photo-to-Video / Remix trong Google Photos, cùng Stitch trong Google Labs (vẽ prototype UI app/web bằng ngôn ngữ tự nhiên) và Pomelli (nhập URL trang chủ, tự rút màu thương hiệu và font, xuất hàng loạt ảnh marketing mạng xã hội).
Tránh một hố: Project Genie (Genie 3) có thể dùng chữ để tạo thế giới ảo 3D tương tác hiện chủ yếu thuộc Google AI Ultra bậc cao hơn; tài khoản Pro tìm không thấy là bình thường.

Phần 3: NotebookLM (Gemini Notebook) + tiện ích thu thập → pipeline khảo sát sâu và bài dài mật độ cao

NotebookLM gốc đã tiến hóa thành Gemini Notebook, là vũ khí siêu cấp trong AI Pro hợp nhất với người làm tự truyền thông, researcher và creator:
• Dung lượng tăng thẳng 6 lần: tối đa 500 sổ, mỗi sổ nhét được 300 nguồn (bản miễn phí chỉ 50), giới hạn một file 200 MB hoặc 500.000 chữ;
• Hạn mức tính toán gấp 4: vẫn làm mới theo cửa sổ 5 giờ; nếu một lần tạo nhiều podcast audio (Audio Overviews) hoặc bản xem video làm hết hạn mức cửa sổ hiện tại, trên web bấm Generate later để xếp hàng nền, hạn mức hồi là tự chạy nốt.

Đừng dán link từng cái bằng tay: dùng tiện ích thu thập Chrome, 3 phút là đầy kho sự thật
Giao diện gốc NotebookLM phản trực giác nhất ở chỗ chỉ thêm nguồn từng cái. Creator chạy trơn đều gắn tiện ích nhập hàng loạt trong Chrome:
• NotebookLM Web Importer: khi khảo sát ngành mở hai ba chục tab, sidebar một phát đổ hết tab đang mở, danh sách URL hàng loạt, RSS hoặc cả playlist YouTube vào sổ chỉ định.
• YouTube to NotebookLM: khi tháo rời một blogger, khóa học mở hoặc kênh podcast, nhập thẳng cả kênh/playlist, lập tức có “kho kiến thức bậc thầy trong ngành” tra cứu chéo được.
• NotebookLM Tools / WebSync: rất tiện khi cần bắt trang động có trạng thái đăng nhập, xuất hàng loạt ghi chú thành ZIP, hoặc dùng lệnh gạch chéo để tái sử dụng mẫu câu hỏi hay dùng.

4 bước落地 từ khảo sát sâu → bài dài mật độ cao
1. Chỉ đổ nguyên liệu cứng firsthand: dùng tiện ích một lần đổ tài liệu chính thức, PDF báo cáo tài chính/sách trắng, tab bài dài uy tín, playlist phỏng vấn YouTube chất lượng vào sổ mới (giữ 20–80 nguồn tỉ lệ tín/nhiễu cao, thà thiếu còn hơn thừa).
2. Trước hết làm “đối chiếu sự thật và rút insight phản đồng thuận”, tuyệt đối đừng để nó viết hộ cả bài: để AI viết nguyên bài dài thì chắc chắn ra vị nước loãng. Hãy dùng prompt dưới đây moi hết số liệu mâu thuẫn, con số thật và insight phản trực giác, bắt buộc kèm số xuất xứ.
3. Dùng Audio Overviews + sơ đồ tư duy để chốt mạch kể: tạo một podcast 10 phút nghe lúc đi làm, tiện bấm sơ đồ tư duy trong Studio xem có sót chiều then chốt không.
4. Mang bảng sự thật đã đối chiếu để viết正文: lấy bảng sự thật cứng làm cốt, soạn từng đoạn bằng giọng của mình — vừa giữ giọng người thật, vừa dập ảo giác mô hình.

Prompt “rút sự thật + khung bài dài” dán thẳng vào hộp thoại NotebookLM:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

Phần 4: 10 USD credit Cloud / API mỗi tháng + Antigravity / agy CLI → chạy thông hạ tầng tự động hóa cá nhân với chi phí gần bằng không

Google đã đóng gói quyền lợi cao cấp vốn độc lập của Google Developer Program thẳng vào AI Pro. Thứ hàm lượng vàng cao nhất, nhưng 90% người chưa nhận, là 10 USD credit Google Cloud / Gemini API mỗi tháng.
Khoản này được cộng dồn cuốn chiếu 12 tháng (một năm 120 USD, không hết hạn cuối tháng), trừ thẳng vào lời gọi API trả phí trên Google AI Studio và hóa đơn Google Cloud.

5 bước nhận đủ (phải dùng tài khoản chính trả phí, bấm tay một lần)
1. Mở Google AI Studio, ở menu trái bấm Claim free API credits (hoặc vào thẳng Google Developer Program Benefits).
2. Chọn dự án sẵn có hoặc Default Gemini Project được tạo mặc định.
3. Bấm Set up billing để gắn hoặc tạo tài khoản thanh toán Cloud Billing (tài khoản Prepay mới có thể cần nạp trước 5 USD để kích hoạt; sau khi kích hoạt, gọi API sẽ ưu tiên trừ credit tặng).
4. Xác nhận điều khoản rồi bấm Redeem and Continue.
5. Nhớ tick Auto-apply future Google Developer Program credits to this billing account, các tháng sau tự nhận tiếp.

Có 10 USD/tháng + bộ công cụ dev rồi, 3 cách落地 đáng tiền nhất
• Chạy script tự động hóa cá nhân gần như không hóa đơn: dùng khóa trả phí AI Studio gọi mô hình flagship/Flash nhẹ, gắn phụ đề cấp từ hàng loạt cho video local, làm sạch có cấu trúc JSON cho tweet/tin tức kéo mỗi ngày, chạy script tổng hợp tin tức hẹn giờ; với mức dùng cá nhân, 10 USD/tháng là thừa.
• Lấy Google Antigravity và agy CLI làm bàn kỹ thuật agent chính: Gemini CLI gốc đã nâng cấp, gom thành Antigravity CLI viết lại bằng Go (agy); năng lực Jules trước đây sửa code GitHub bất đồng bộ rồi mở PR cũng đã nhập vào hệ agent đám mây của Antigravity. Tài khoản AI Pro được hạn mức đa agent cao hơn, ưu tiên lưu lượng và quyền mô hình flagship, có thể để nó viết xong script xử lý video local, rồi liên động colab-cli ở Phần 1 đẩy lên GPU đám mây chạy.
• Trợ lý agent Gemini gắn sẵn trong Android Studio: viết client hoặc tra tài liệu chính thức ngay trong IDE, khỏi mua thêm plugin hoàn thiện code.

Phần 5: Gemini App, agent tự động trên Chrome và Workspace → giao việc vặt hằng ngày, cắt các SaaS trùng

Khối này dễ bị xem là “quà kèm góc cạnh”, nhưng nếu tính như phần mềm trả phí độc lập, chỉ cần bật hai ba thứ là đã đủ tiết kiệm tiền năm.

1. Gemini App: từ hỏi-đáp thụ động sang đi làm chủ động
Nhớ cơ chế hạn mức năm 2026: Gemini App đổi sang đo động theo tính toán (Compute-based) + làm mới mỗi 5 giờ + trần tuần, AI Pro được hạn mức gấp 4 bản miễn phí + ngữ cảnh siêu dài 1 triệu token, dùng hết còn mua thêm AI Credits khi cần.
Hai combo nên落地 ngay:

• Scheduled Actions (việc hẹn giờ / định kỳ). Mở bản web Gemini, bên trái vào Scheduled, dán prompt dưới vào ô Describe a task. Khoảng 7:30 sáng mỗi ngày, Gemini sẽ tổng hợp mail Gmail chưa đọc 24 giờ qua và lịch hôm đó. Hãy giúp mình tạo một Scheduled Action tên 「Bản tin buổi sáng」.
Bắt đầu từ 7:30 sáng giờ Bắc Kinh lần tới, chạy mỗi ngày một lần.
Kiểm tra mail Gmail chưa đọc trong 24 giờ qua và lịch Google Calendar hôm nay, xuất một bản tin buổi sáng đọc xong trong 3 phút:
1. Mail khẩn phải trả lời hoặc xử lý hôm nay (tối đa 5 thư, kèm người gửi và một câu nhu cầu cốt lõi)
2. Giờ, người tham dự và tài liệu cần chuẩn bị trước của mọi cuộc họp hôm nay
3. Các mail thông báo ưu tiên thấp khác gộp thành một câu cho qua

> Prompt trên giữ cấu trúc gốc; phần mô tả việc đã dịch sát, có thể dùng bản Việt khi tạo việc nếu muốn.

• Deep Research thông suốt ổ đám mây cá nhân + Personal Intelligence: khi làm phương án khách hoặc điểm lại đối thủ, để Deep Research đồng thời tìm trong thư mục Google Drive + Gmail liên quan 30 ngày gần nhất + thông tin công khai toàn mạng năm 2026, một bước xuất brief quyết định có trích dẫn nguồn trong lẫn ngoài.

2. Chrome Auto Browse: để trình duyệt tự chạy việc xuyên site
Gemini in Chrome giờ thường trực ở thanh phải, thông suốt Gmail, lịch, YouTube, Maps và Drive. Bật Auto Browse (agent duyệt tự động) rồi ném việc web nhiều bước rườm rà cho nó — ví dụ so giá đặt khách sạn xuyên site theo ngân sách, chọn hàng cộng giỏ cho đủ mốc giảm, điền hàng loạt form lặp. Nó tự cắt tab thao tác, phối hợp trình quản lý mật khẩu khi được ủy quyền, kế hoạch thực thi suốt quá trình minh bạch, lúc nào cũng tạm dừng để tự làm hoặc để chạy nền rồi chờ thông báo (mở dần theo khu vực, khu Mỹ đầy đủ trước).

3. Bốn hạng mục落地 ẩn đáng tiền nhất trong bộ Workspace
• Google Meet (thay thẳng Zoom trả phí): tài khoản miễn phí họp nhiều người 60 phút bị cắt cứng; AI Pro thừa hưởng quyền lợi Google One bậc cao, mở khóa họp nhiều người tối đa 24 giờ + ghi hình đám mây lưu Drive + khử ồn thông minh + đẩy livestream YouTube, cộng thêm AI Take notes for me (tự ghi biên bản và gửi việc cần làm vào Gmail/Tasks) và phụ đề dịch thời gian thực.
• Google Calendar tăng cường lịch hẹn (thay thẳng Calendly): bản miễn phí chỉ tạo được 1 trang đặt lịch và không nhắc tự động; AI Pro mở nhiều trang đặt lịch bên ngoài + tự gửi mail nhắc + phát hiện trùng giờ trên nhiều lịch, hẹn khách, hẹn phỏng vấn, tư vấn dùng luôn.
• Google Sheets Canvas: không cần tự viết công thức phức tạp và pivot, một câu biến bảng thô thành dashboard tương tác. Ném một bảng traffic/doanh thu/chi phí vào, gửi đoạn này:

*(Trong bản plain_text gốc, prompt Sheets bị trống.)*

• Google Vids: biến Google Slides có sẵn thành video giảng có lồng tiếng, BGM và kiểm soát nhịp tự động chỉ một cái bấm, hỗ trợ gọi Veo bổ sung ống hoặc gắn nhân vật ảo AI ra hình, làm khóa học và demo sản phẩm rất nhanh.

Phần 6: 5 TB, YouTube, sức khỏe, nhà thông minh, hoàn 10% và chia sẻ gia đình — 4 hố lớn cần tránh

Năm 2026, gói đời sống và phần cứng của Google AI Pro cũng được tăng lực toàn diện:
• 5 TB lưu trữ đám mây (bản 2 TB sớm đã nâng thành 5 TB, dùng chung Drive / Gmail / Photos, vừa khít làm kho nguyên liệu cho xử lý video Colab ở Phần 1)
• YouTube Premium Lite (bản cá nhân): tặng theo khu vực (Mỹ, Nhật, Đài Loan và nhiều nước châu Âu…), phần lớn video không quảng cáo, phát nền, tải offline (không gồm YouTube Music độc lập và Shorts)
• Google Health Premium (nâng cấp từ Fitbit Premium): Google Health Coach do Gemini điều khiển, gom dữ liệu ngủ, hồi phục và vận động từ Pixel Watch / Fitbit để ra kế hoạch cá nhân hóa
• Google Home Premium (nâng cấp từ Nest Aware): tìm kiếm video giám sát bằng ngôn ngữ tự nhiên, nhận cảnh báo âm thanh như kính vỡ/chó sủa, kéo dài thời gian lưu video
• Hoàn 10% phần cứng Google Store: mua điện thoại/đồng hồ/tai nghe Pixel hoặc Nest tại cửa hàng chính hãng được hoàn 10% credit cửa hàng

Nhưng đây cũng là chỗ dễ giẫm hố nhất, hãy nhìn chết ranh giới trước:

Bốn ranh giới cứng nhớ là được:
1. Chia sẻ gia đình không tự có hiệu lực: tối đa kéo 5 người nhà (cộng mình là 6), quản trị viên gia đình phải vào cài đặt Google One, mở tay “Chia sẻ Google One với gia đình”. Khi chia 5 TB, album, mail, file của từng người vẫn tách riêng hoàn toàn về quyền riêng tư.
2. Người nhà dùng AI bậc cao bị siết cứng 18 tuổi: Deep Research, Google Flow, Workspace AI yêu cầu tài khoản thành viên gia đình đủ 18 tuổi theo ngày sinh, chưa đủ thì bị chặn thẳng.
3. Quyền lợi dev và YouTube Lite chỉ tính tài khoản chính: 10 USD credit Cloud/tháng, 200 điểm Colab, hạn mức Antigravity cao và YouTube Premium Lite bản cá nhân đều không đi theo chia sẻ gia đình (cả nhà dùng chung YouTube Premium bản đầy đủ là quyền của Google AI Ultra).
4. Thời gian dùng thử không có hoàn 10%, gói đời sống phụ thuộc mạnh vào khu vực thanh toán: 12 tháng dùng thử miễn phí khi mua Pixel thường không kích hoạt hoàn 10%; cần giai đoạn trả phí chính thức và ở quốc gia được hỗ trợ (Mỹ/Canada/Anh/Đức/Úc…). Tài khoản mình thực sự được những mục nào, vào one.google.com/benefits nhìn một cái là chắc nhất.

Phần 7: Checklist 10 phút “nhận đủ cả họ + chạy thông”

Làm lần lượt 8 bước dưới đây, 10 phút gắn toàn bộ tài sản đang ngủ vào workflow:

*(Trong bản plain_text gốc, 8 bước checklist bị trống.)*

## Media

- `image_01.jpg` (ảnh): https://pbs.twimg.com/media/HYCtnPea4AAg7uM.jpg?name=orig
- `image_02.jpg` (ảnh): https://pbs.twimg.com/media/HYCuZVGasAAcink.jpg?name=orig
- `image_03.jpg` (ảnh): https://pbs.twimg.com/media/HYCudYObIAAL8_U.jpg?name=orig
- `image_04.jpg` (ảnh): https://pbs.twimg.com/media/HYCubhSbAAAFWlb.jpg?name=orig
- `image_05.jpg` (ảnh): https://pbs.twimg.com/media/HYDQjadaYAAbVsG.jpg?name=orig
- `image_06.jpg` (ảnh): https://pbs.twimg.com/media/HYDQa3zboAAm6NU.jpg?name=orig
- `image_07.jpg` (ảnh): https://pbs.twimg.com/media/HYDQXNabAAAxznH.jpg?name=orig
- `image_08.jpg` (ảnh): https://pbs.twimg.com/media/HYDQnegbEAAeNjF.jpg?name=orig
- `image_09.jpg` (ảnh): https://pbs.twimg.com/media/HYCudF6aEAElNmh.jpg?name=orig
- `image_10.jpg` (ảnh): https://pbs.twimg.com/media/HYDQj8waEAAbqn6.jpg?name=orig
- `image_11.jpg` (ảnh): https://pbs.twimg.com/media/HYCub3ea4AEHaHH.jpg?name=orig
- `image_12.jpg` (ảnh): https://pbs.twimg.com/media/HYCtzuFaMAAHHOj.jpg?name=orig
