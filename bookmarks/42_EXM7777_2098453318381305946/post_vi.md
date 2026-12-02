# Tôi không tin cái này lại miễn phí — khóa đầy đủ tự động hóa tạo nội dung

- **Tác giả:** Machina (@EXM7777)
- **Thời gian:** 2026-09-11 23:47:13 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/EXM7777/status/2098453318381305946
- **ID:** 2098453318381305946
- **Tương tác (lúc tải):** likes: 3,136, reposts: 384, replies: 20, quotes: 2, bookmarks: 5,129, impressions: 311,006
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 42/99
- **Ngôn ngữ gốc:** en
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh, gồm cả X Article được quote (cùng tác giả). Lệnh cài skill giữ nguyên. Bài có dòng 'hợp tác trả phí' ở cuối, dịch nguyên. Các giới hạn và tuyên bố về pipeline là lời của tác giả, không xác minh.


## Nội dung bài (bản dịch đầy đủ)

tôi không tin cái này lại miễn phí https://t.co/TcOJeXF37A https://t.co/gTDoJlkjYO

## Bài được quote

- **Tác giả:** Machina (@EXM7777)
- **Thời gian:** 2026-09-11 21:13:59 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/EXM7777/status/2098414759234457878
- **ID:** 2098414759234457878
- **Loại:** X Article
- **Tiêu đề gốc:** How to automate content creation (Full Course)
- **Tiêu đề dịch:** Cách tự động hóa việc tạo nội dung (Khóa đầy đủ)

### Nội dung X Article được quote (bản dịch đầy đủ)

tôi về cơ bản đang đưa bạn toàn bộ hệ thống tôi sẽ dùng để tự động hóa tạo nội dung cho BẤT KỲ doanh nghiệp nào... mọi công cụ trong chuỗi, mọi bước theo thứ tự, và chỗ nó gãy
vì một content agent chỉ là một pipeline nghiên cứu với một bước viết được bắt vào cuối
và sai lầm gần như mọi người mắc là xây bước viết trước
đây là những gì nằm trong bài này:
vì sao viết trước nghiên cứu cho ra slop
lối nhanh: một nhân viên AI trong Slack chạy cả pipeline
bản dựng tùy trong Codex với GPT-6 Astra
khám phá với Last30Days, mở rộng hồ sơ với scraper, bản chép lời, và phân tích video Gemini
những giới hạn chẳng ai để trên trang bán
tờ build bạn có thể chạy tuần này

sai lầm: viết trước nghiên cứu
một prompt trống xin một bài viral về sản phẩm của bạn không cho model gì để đứng, nên nó với tới mức trung bình của mọi thứ nó từng đọc... và mức trung bình của mọi thứ là generic
cách sửa là đảo thứ tự: thu bằng chứng hiện thời về những gì đang chạy trên từng nền tảng ngay lúc này, rồi để agent viết từ bằng chứng đó
một lưu ý trước khi bắt đầu, và đó là điều thẳng: tương tác không phải sự thật, một take viral vẫn chỉ là một take phổ biến
nên pipeline bạn sắp xây xếp hạng sự chú ý, và bạn vẫn phải phán... nó không bảo đảm sự thật, không thay việc kiểm nguồn, và không biết khán giả của bạn rõ như bạn
sự phân công đó là toàn bộ thiết kế: agent thu thập và nháp, người xác minh và duyệt
lối nhanh: xây với Viktor
Viktor là một nhân viên AI dùng chung cho một workspace Slack: các team thêm nó vào các kênh được chọn, bất kỳ ai trong team cũng có thể đưa nó vào việc, và nó xây trên ngữ cảnh dùng chung thay vì cho mỗi người một trợ lý riêng

điều đó đổi cảm giác của việc làm nội dung... bạn gõ việc bằng tiếng Anh thường, trong kênh nơi công việc đã sống, và nó quay lại với một sản phẩm đã xong: brief nghiên cứu, các bản nháp, báo cáo
nó cũng chịu phần lặp... lên lịch lần chạy nghiên cứu hàng tuần một lần và nó lặp mà chẳng ai nhớ phải kích
và mọi thứ nhạy cảm chờ một người, duyệt review-first được gắn sẵn... nên chẳng thứ gì ra ngoài chỉ vì một agent thấy tự tin
quyền truy cập theo thành viên kênh: nó chỉ đọc một kênh khi nó là thành viên, và vào hay rời một kênh cần duyệt rõ
phần trả giá theo thời gian là kiến thức dùng chung... những gì nó học được viết vào các file cả team chia, nên một sửa của một người hiện ra ở lần chạy kế của mọi người
và nó nối với hàng nghìn công cụ qua các connector được quản lý, phần lớn bằng OAuth một cú nhấp... kể cả loại scraper bạn sẽ gặp dưới đây, nên cả pipeline nghiên cứu có thể chạy từ trong Slack
nếu bạn muốn lối giản nhất tới hệ thống này, đó chính là: Viktor trong Slack của bạn, các scraper làm tay nó, sự duyệt của bạn làm cổng
đó là lối nhanh... phần còn lại của bài là bản dựng tùy, cái bạn sở hữu từ đầu tới cuối
bản dựng tùy: Codex với GPT-6 Astra
phiên bản tự sở hữu của hệ thống này sống trong Codex với GPT-6 Astra làm agent
vòng nó chạy: khám những gì đang chạy lúc này, mở các cái thắng thành hồ sơ đầy đủ, biến nội dung nói thành bằng chứng chữ, để Gemini xem các video thật, nạp ngữ cảnh doanh nghiệp, nháp lô hàng tuần kèm biên lai, chờ bạn duyệt
bảy bước, theo thứ tự
tìm những gì đang chạy lúc này
khám phá bắt đầu với Last30Days, một Agent Skill bạn cài thẳng vào Codex:

nó nghiên cứu một chủ đề xuyên X, Instagram Reels, TikTok và YouTube (cộng Reddit và web), kéo các bài, tương tác và bản chép lời của những gì đang thắng ngay lúc này
với X nó kéo timeline và xếp theo độ liên quan chủ đề... và nó có thể tự tìm ra các handle và subreddit đúng cho một chủ đề
với Instagram và TikTok nó tìm theo từ khóa, lấy view, like và comment, và lấy bản chép lời video của các kết quả đứng đầu
với YouTube nó dùng yt-dlp cho cả tìm và bản chép lời, không cần API key
một sự thật vận hành: nguồn sập, credential hết hạn, nền tảng đổi markup... hãy coi khám phá là hết sức và chạy lại cái thất bại
mở rộng mọi hồ sơ đang thắng
khám phá cho bạn một danh sách ngắn các tài khoản và bài đang chạy... giờ bạn biến danh sách đó thành bằng chứng đầy đủ bằng các scraper nền tảng, những agent nhỏ bạn chỉ vào một hồ sơ và chạy khi cần
có một scraper công khai cho mỗi nền tảng:
X: hồ sơ và timeline với tương tác của mọi bài, không cần tài khoản X hay cookie
Instagram: bài, reel và comment cộng góc nhìn cấp tài khoản
TikTok: mọi thứ một creator đã đăng, kèm các số
YouTube: dữ liệu video và kênh, cộng phụ đề đã có
thứ content agent của bạn cần từ chúng luôn giống nhau: tài khoản là ai, họ đăng gì, mỗi bài chạy thế nào, và chính media
tôi chạy của mình qua Apify, nhưng bất kỳ scraper nào trả lại dữ liệu có cấu trúc cũng làm được việc
đó là tầng mở rộng: danh sách ngắn vào... hồ sơ, bài, tương tác và media có cấu trúc ra

biến nội dung nói thành bằng chứng
dạng ngắn chạy trên lời nói, nên bản chép lời là bằng chứng giàu nhất của bạn... quy tắc là phụ đề trước, sinh sau cùng
trên YouTube, phụ đề đã có với hầu hết video, và yt-dlp tải cả phụ đề người đăng và track tự sinh
chuỗi dự phòng, theo thứ tự: phụ đề thủ công, rồi phụ đề tự sinh, rồi phiên AI... chỉ sinh khi không còn phụ đề dùng được
vì nếu một video chẳng có track phụ đề nào, không API phụ đề nào giúp được, chữ chưa tồn tại và phải được sinh
lối sinh: yt-dlp kéo audio, rồi Whisper biến lời nói thành chữ, local hoặc qua API... và có các scraper được host chạy cả chuỗi này hộ bạn, phụ đề trước, AI chỉ làm dự phòng

một chi tiết hạ tầng quyết định việc này có chạy được không: yêu cầu của bạn đi từ đâu... một benchmark kéo thành công mọi bản chép lời từ một kết nối dân cư, thất bại ở hầu hết từ datacenter, và thất bại ở tất cả khi không có proxy
để Gemini xem các video
bản chép lời cho bạn biết đã nói gì... chúng bỏ lỡ khung hook, nhịp, nhịp cắt, bằng chứng hiện trên màn
đó là việc của Gemini: nó có thể mô tả, phân đoạn và trích thông tin từ video, trả lời câu hỏi về chúng, và chỉ tới các mốc thời gian cụ thể
và nó nghe cũng như thấy: phiên, tách người nói, cảm xúc trong lời nói và nhạc... kể cả âm thanh không phải lời
bạn có thể cho nó file đã tải lên hoặc chỉ một url YouTube công khai
nên prompt cho mỗi video đang thắng thì giản: lập bản đồ hook, nhịp, các lần đổi cảnh, các khoảnh khắc bằng chứng và CTA, với một mốc thời gian cho mỗi cái
hai chế độ xử lý quan trọng ở đây
static là mặc định: nó lấy mẫu video ở một khung mỗi giây trong một lượt... ổn với clip ngắn, và hành động nhanh có thể mất chi tiết ở tốc độ đó
chế độ agentic, trên các model Flash mới hơn, để model tự đi trên timeline video, xem lại các phần quan trọng ở tốc độ khung cao hơn... trên nội dung dài nó đốt ít token hơn nhiều và quay lại hơi chính xác hơn một chút
nếu lấy mẫu mặc định bỏ lỡ nhịp của niche bạn, bạn có thể tăng tốc độ khung trong cấu hình
biết các trần: ở bậc miễn phí bạn không tải lên quá 8 giờ video YouTube mỗi ngày, và chỉ video công khai mới chạy
đưa agent ngữ cảnh doanh nghiệp
bằng chứng về thị trường là một nửa đầu vào... nửa kia là bằng chứng về bạn
xây một knowledge base để agent đọc mỗi lần chạy:
offer, trong một đoạn, với giá và lời hứa
khán giả: ai mua, họ đã thử gì, họ lướt qua cái gì
giọng: các bài thật bạn đã đăng, đánh dấu tốt hoặc xấu
các ví dụ được duyệt và các góc bị từ, để khẩu vị được cộng dồn
các sửa vĩnh viễn... mọi ghi chú bạn nếu không sẽ phải lặp trở thành một quy tắc
đây là khác biệt giữa một agent nháp cho doanh nghiệp của bạn và một agent nháp cho một hạng mục
biến bằng chứng thành lô hàng tuần
giờ Codex với GPT-6 Astra mới đáng chỗ ngồi
lần chạy hàng tuần: cụm nghiên cứu thành các mô thức, đề xuất các góc khớp một mô thức với offer của bạn, nháp từng món từ bằng chứng, gắn biên lai (các bài nguồn, các dòng chép lời, các mốc Gemini), rồi dừng
nó chờ duyệt... chẳng thứ gì tự xuất bản
biên lai mới là điểm: khi một bản nháp tuyên bố một kiểu hook đang chạy, bạn có thể bấm sang video chứng minh nó, và khi nó không gắn được biên lai, đó là tín hiệu của bạn rằng dòng đó bị bịa
làm mọi lần chạy cải thiện lần sau
một lần chạy là một lô, vòng lặp mới là tài sản
làm mới nghiên cứu theo lịch, so các cái thắng mới với thư viện, và lưu mọi sửa bạn làm thành quy tắc cho lần chạy sau... cùng ý kiến thức dùng chung mà Viktor dùng ở cấp workspace, áp vào agent của chính bạn
mỗi chu kỳ các bản nháp bắt đầu gần mức xuất bản hơn, vì knowledge base đã hút các sửa của chu kỳ trước
các giới hạn
mọi thứ ở trên là thật, và tất cả đều có mép... đây là chúng để bạn không phải học trên production
độ phủ X là từng phần: một số tweet sẽ không hiện trong kết quả tìm, và timeline bạn cào là một feed công khai đã được xếp, không phải một kho lưu đầy đủ
Instagram: hồ sơ riêng không cào được, và các chỉ số công khai là ảnh chụp khi đã đăng xuất
Việc trích comment TikTok không được bảo đảm là đầy đủ
Việc trích phụ đề YouTube có những kiểu thất bại đã biết... hãy thử trên các kênh mục tiêu trước khi tin
một số video chẳng có track phụ đề nào... một phản hồi trống bạn có thể sửa bằng kết nối tốt hơn, một track thiếu bạn chỉ sửa được bằng cách sinh
Gemini ở một khung mỗi giây có thể bỏ lỡ chuyển động nhanh, và người dùng báo việc trích chữ trên màn bị sai ở chỗ ảnh chụp cùng video thì được
giới hạn thời lượng khác nhau theo nền tảng và model, nên hãy kiểm đúng stack của bạn trước khi gom video dài
phân trang, trần và giá trên mọi scraper đổi không báo... hãy xác minh lại theo quý
và quy tắc đứng: việc xuất bản ở lại sau cửa duyệt của người, vì agent xếp hạng sự chú ý và bạn sở hữu sự thật
những giới hạn thẳng là thứ làm hệ thống đủ đáng tin để thực sự chạy
tờ build
cả hệ thống trong một dòng:
Last30Days để khám phá → scraper nền tảng cho hồ sơ đầy đủ → phụ đề rồi Whisper cho bản chép lời → Gemini cho phân tích video có mốc thời gian → Codex với GPT-6 Astra để cụm, nháp và gắn biên lai → bạn duyệt

dựng trong một buổi chiều, chạy hàng tuần, lưu mọi sửa, và mỗi lô bắt đầu tốt hơn lô trước
và nếu bạn thà bỏ qua toàn bộ phần nối dây... Viktor là lối nhanh: một nhân viên AI trong Slack của bạn, các scraper được nối làm tay nó, việc được gõ bằng tiếng Anh thường, duyệt review-first, kiến thức dùng chung xuyên cả team
thử miễn phí @viktor_com — bạn được 100 đô credit, không cần thẻ tại viktor.com
hợp tác trả phí

### Khối code / prompt của article được quote (`article.entities.code`, không nằm trong plain_text)

#### Khối 1

```
npx skills add mvanhorn/last30days-skill -g -a codex
```

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 1983x793, nguồn: https://pbs.twimg.com/media/HR8RE-wbgAEkBMW?format=jpg&name=orig
- `quoted_image_02.jpg` — 3200x1800, nguồn: https://pbs.twimg.com/media/HR8RFKTaAAAWeOv?format=jpg&name=orig
- `quoted_image_03.jpg` — 3200x1800, nguồn: https://pbs.twimg.com/media/HR8RGI2bgAA9kTl?format=jpg&name=orig
- `quoted_image_04.png` — 3200x1800, nguồn: https://pbs.twimg.com/media/HR8RFnLbgAApQ57?format=png&name=orig
- `quoted_image_05.jpg` — 3200x1800, nguồn: https://pbs.twimg.com/media/HR8RFZPbsAAYITa?format=jpg&name=orig
- `quoted_image_06.png` — 3200x1800, nguồn: https://pbs.twimg.com/media/HR8RF5FaYAA8xvf?format=png&name=orig

## Video

- `video_01.mp4` — video, 1920x1080, 25.1s, bitrate 10368000. Nguồn: https://video.twimg.com/amplify_video/2098453266141270016/vid/avc1/1920x1080/W9RLb8G-LJwbWW0K.mp4?tag=16
