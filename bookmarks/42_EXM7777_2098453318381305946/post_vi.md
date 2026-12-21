# Cách tự động hóa việc tạo nội dung (Khóa học đầy đủ)

- **Tác giả:** Machina (@EXM7777)
- **Thời gian:** 2026-09-11 21:13:59 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/EXM7777/status/2098414759234457878
- **Loại:** quote-article

> Bài viết được @EXM7777 chia sẻ (quote) ngày 2026-09-11 23:47:13 (Asia/Saigon): https://x.com/EXM7777/status/2098453318381305946

![Ảnh bìa](image_01.jpg)

Về cơ bản, tôi đang đưa cho bạn toàn bộ hệ thống mà tôi sẽ dùng để tự động hóa việc tạo nội dung cho BẤT KỲ doanh nghiệp nào... mọi công cụ trong chuỗi, mọi bước theo đúng thứ tự, và chỗ nó sẽ gãy

vì một content agent thực chất chỉ là một pipeline nghiên cứu với một bước viết gắn thêm ở cuối

và sai lầm mà gần như ai cũng mắc là xây bước viết trước

đây là những gì có trong bài này:

- vì sao viết trước khi nghiên cứu lại cho ra nội dung rác

- lối tắt nhanh: một nhân viên AI trong Slack chạy toàn bộ pipeline

- bản tự xây trong Codex với GPT-6 Astra

- khám phá bằng Last30Days, mở rộng hồ sơ bằng scraper, transcript, và phân tích video bằng Gemini

- những giới hạn không ai đưa vào trang bán hàng

- bảng hướng dẫn xây dựng bạn có thể chạy ngay tuần này

![](image_02.jpg)

### sai lầm: viết trước khi nghiên cứu

một prompt trống yêu cầu một bài viral về sản phẩm của bạn không cho model điểm tựa nào, nên nó sẽ lấy mức trung bình của mọi thứ nó từng đọc... và mức trung bình của mọi thứ thì chung chung

cách sửa là đảo ngược thứ tự: thu thập bằng chứng hiện tại về những gì đang hiệu quả trên từng nền tảng ngay lúc này, rồi để agent viết từ bằng chứng đó

một lưu ý trước khi bắt đầu, và đây là lưu ý thật lòng: tương tác không phải sự thật, một quan điểm viral vẫn chỉ là một quan điểm được nhiều người thích

nên pipeline bạn sắp xây sẽ xếp hạng sự chú ý, còn bạn vẫn là người đánh giá... nó không đảm bảo sự thật, không thay thế việc kiểm chứng nguồn, và không hiểu khán giả của bạn bằng chính bạn

sự phân công đó là toàn bộ thiết kế: agent thu thập và soạn thảo, con người kiểm chứng và phê duyệt

### lối tắt nhanh: xây bằng Viktor

[Viktor](https://ref.viktor.com/machina-x-3) là một nhân viên AI dùng chung cho một workspace Slack: các đội thêm nó vào những kênh được chọn, bất kỳ ai trong đội cũng có thể giao việc cho nó, và nó xây dựng trên ngữ cảnh chung thay vì cấp cho mỗi người một trợ lý riêng

![](image_03.jpg)

điều đó thay đổi cảm giác của công việc nội dung... bạn gõ công việc bằng tiếng Anh đơn giản, ngay trong kênh nơi công việc vốn diễn ra, và nó trả về một sản phẩm hoàn chỉnh: bản tóm tắt nghiên cứu, các bản nháp, báo cáo

nó cũng xử lý phần lặp lại... lên lịch chạy nghiên cứu hàng tuần một lần và nó sẽ lặp lại mà không cần ai nhớ kích hoạt

và bất cứ thứ gì nhạy cảm đều chờ con người, cơ chế phê duyệt xem-trước được tích hợp sẵn... nên không có gì được gửi đi chỉ vì một agent cảm thấy tự tin

quyền truy cập đi theo tư cách thành viên kênh: nó chỉ đọc một kênh khi là thành viên, và việc tham gia hay rời một kênh cần phê duyệt rõ ràng

phần mang lại lợi ích theo thời gian là kiến thức dùng chung... những gì nó học được sẽ được ghi vào các file cả đội chia sẻ, nên một sửa chữa của một người sẽ xuất hiện trong lần chạy tiếp theo của mọi người

và nó kết nối với hàng nghìn công cụ qua các connector được quản lý sẵn, hầu hết chỉ một cú nhấp OAuth... bao gồm cả loại scraper bạn sẽ gặp bên dưới, nên toàn bộ pipeline nghiên cứu có thể chạy ngay trong Slack

nếu bạn muốn con đường đơn giản nhất tới hệ thống này, đó chính là nó: [Viktor](https://ref.viktor.com/machina-x-3) trong Slack của bạn, các scraper làm đôi tay của nó, sự phê duyệt của bạn làm cổng kiểm soát

đó là lối tắt nhanh... phần còn lại của bài là bản tự xây, bản bạn sở hữu từ đầu đến cuối

### bản tự xây: Codex với GPT-6 Astra

phiên bản tự sở hữu của hệ thống này sống trong Codex với GPT-6 Astra làm agent

vòng lặp nó chạy: khám phá những gì đang hiệu quả lúc này, mở rộng những bài thắng thành hồ sơ đầy đủ, biến nội dung nói thành bằng chứng văn bản, để Gemini xem video thật, nạp ngữ cảnh doanh nghiệp, soạn lô hàng tuần kèm bằng chứng đính kèm, chờ bạn phê duyệt

bảy bước, theo thứ tự

1. tìm những gì đang hiệu quả lúc này

việc khám phá bắt đầu với Last30Days, một Agent Skill bạn cài thẳng vào Codex:

```
npx skills add mvanhorn/last30days-skill -g -a codex
```

Lệnh trên: cài đặt skill Last30Days vào Codex trên toàn cục.

nó nghiên cứu một chủ đề trên X, Instagram Reels, TikTok và YouTube (cộng thêm Reddit và web), kéo về các bài đăng, mức tương tác và transcript của những gì đang thắng ngay lúc này

với X, nó kéo timeline và xếp hạng theo mức liên quan tới chủ đề... và nó có thể tự tìm ra các handle và subreddit phù hợp cho một chủ đề

với Instagram và TikTok, nó tìm theo từ khóa, lấy lượt xem, lượt thích và bình luận, rồi lấy transcript video cho các kết quả hàng đầu

với YouTube, nó dùng yt-dlp cho cả tìm kiếm lẫn transcript, không cần API key

một sự thật vận hành: nguồn có thể sập, thông tin xác thực hết hạn, nền tảng thay đổi markup... hãy coi khám phá là nỗ lực tối đa có thể và chạy lại những gì thất bại

1. mở rộng mọi hồ sơ đang thắng

khám phá cho bạn một danh sách rút gọn các tài khoản và bài đăng đang hiệu quả... giờ bạn biến danh sách rút gọn đó thành bằng chứng đầy đủ bằng scraper của từng nền tảng, những agent nhỏ bạn chỉ vào một hồ sơ và chạy theo yêu cầu

có một scraper công khai cho mỗi nền tảng:

- X: hồ sơ và timeline với tương tác của mọi bài đăng, không cần tài khoản X hay cookie

- Instagram: bài đăng, reel và bình luận cộng với góc nhìn ở cấp tài khoản

- TikTok: mọi thứ một creator đã đăng, kèm số liệu của chúng

- YouTube: dữ liệu video và kênh, cộng với phụ đề đã có sẵn

thứ content agent của bạn cần từ chúng luôn giống nhau: tài khoản đó là ai, họ đã đăng gì, mỗi bài đăng thể hiện ra sao, và chính media đó

tôi chạy của mình qua Apify, nhưng bất kỳ scraper nào trả về dữ liệu có cấu trúc đều làm được việc

đó là lớp mở rộng: danh sách rút gọn vào... hồ sơ, bài đăng, tương tác và media có cấu trúc ra

![](image_04.jpg)

1. biến nội dung nói thành bằng chứng

nội dung ngắn sống nhờ lời nói, nên transcript là bằng chứng giàu nhất của bạn... quy tắc là phụ đề trước, tạo mới sau cùng

trên YouTube, phụ đề đã có sẵn cho hầu hết video, và yt-dlp tải cả phụ đề được tải lên lẫn track tự động tạo

chuỗi dự phòng, theo thứ tự: phụ đề thủ công, rồi phụ đề tự động tạo, rồi phiên âm bằng AI... chỉ tạo mới khi không còn phụ đề nào dùng được

vì nếu một video không có track phụ đề nào cả, không API phụ đề nào giúp được, văn bản chưa tồn tại và phải được tạo ra

tuyến tạo mới: yt-dlp kéo audio, rồi Whisper biến lời nói thành văn bản, tại chỗ hoặc qua API... và có những scraper hosted chạy toàn bộ chuỗi này cho bạn, phụ đề trước, AI chỉ làm dự phòng

![](image_05.jpg)

một chi tiết hạ tầng quyết định việc bất cứ thứ gì trong số này có hoạt động hay không: request của bạn đến từ đâu... một benchmark kéo thành công mọi transcript từ một kết nối dân cư, thất bại ở hầu hết từ một datacenter, và thất bại ở tất cả khi không có proxy

1. để Gemini xem các video

transcript cho bạn biết điều gì đã được nói... chúng bỏ lỡ khung hình hook, nhịp độ, nhịp cắt, bằng chứng hiển thị trên màn hình

đó là việc của Gemini: nó có thể mô tả, phân đoạn và trích xuất thông tin từ video, trả lời câu hỏi về chúng, và tham chiếu tới các mốc thời gian cụ thể

và nó nghe cũng như nhìn: phiên âm, phân biệt người nói, cảm xúc trong lời nói và âm nhạc... cả những âm thanh không phải lời nói

bạn có thể đưa cho nó file đã tải lên hoặc chỉ một URL YouTube công khai

nên prompt cho mỗi video đang thắng rất đơn giản: lập bản đồ hook, nhịp độ, các thay đổi cảnh, các khoảnh khắc bằng chứng và CTA, kèm một mốc thời gian cho mỗi thứ

hai chế độ xử lý quan trọng ở đây

static là mặc định: nó lấy mẫu video ở một khung hình mỗi giây trong một lượt duy nhất... ổn cho clip ngắn, và hành động nhanh có thể mất chi tiết ở tốc độ đó

chế độ agentic, trên các model Flash mới hơn, để model tự di chuyển qua dòng thời gian video, xem lại những phần quan trọng ở tốc độ khung hình cao hơn... trên nội dung dài nó đốt ít token hơn nhiều và trả về kết quả chính xác hơn một chút

nếu việc lấy mẫu mặc định bỏ lỡ nhịp độ của ngách của bạn, bạn có thể tăng tốc độ khung hình trong config

hãy biết các trần giới hạn: ở gói miễn phí bạn không thể tải lên hơn 8 giờ video YouTube mỗi ngày, và chỉ video công khai mới hoạt động

1. cấp cho agent ngữ cảnh doanh nghiệp

bằng chứng về thị trường là một nửa đầu vào... nửa còn lại là bằng chứng về bạn

xây một cơ sở kiến thức mà agent đọc trong mỗi lần chạy:

- sản phẩm chào bán, trong một đoạn văn, kèm giá và lời hứa

- khán giả: ai mua, họ đã thử gì, họ lướt qua điều gì

- giọng điệu: những bài thật bạn đã đăng, đánh dấu tốt hay xấu

- ví dụ được phê duyệt và góc tiếp cận bị từ chối, để gu thẩm mỹ tích lũy dần

- các sửa chữa vĩnh viễn... mọi ghi chú bạn sẽ phải lặp lại trở thành một quy tắc

đây là khác biệt giữa một agent soạn thảo cho doanh nghiệp của bạn và một agent soạn thảo cho một danh mục

1. biến bằng chứng thành lô hàng tuần

giờ Codex với GPT-6 Astra xứng đáng với chỗ ngồi của nó

lần chạy hàng tuần: gom nghiên cứu thành các mẫu, đề xuất các góc khớp một mẫu với sản phẩm của bạn, soạn mỗi bài từ bằng chứng, đính kèm bằng chứng (các bài nguồn, các dòng transcript, các mốc thời gian của Gemini), và dừng lại

nó chờ phê duyệt... không có gì tự đăng

bằng chứng đính kèm là điểm mấu chốt: khi một bản nháp tuyên bố một kiểu hook đang hiệu quả, bạn có thể nhấp vào video chứng minh điều đó, và khi nó không đính kèm được bằng chứng, đó là tín hiệu dòng đó bị bịa ra

1. làm cho mỗi lần chạy cải thiện lần tiếp theo

một lần chạy là một lô, vòng lặp mới là tài sản

làm mới nghiên cứu theo lịch, so sánh những bài thắng mới với thư viện, và lưu mọi sửa chữa bạn thực hiện thành quy tắc cho lần chạy tiếp theo... cùng ý tưởng kiến thức dùng chung Viktor dùng ở cấp workspace, áp dụng cho agent của chính bạn

mỗi chu kỳ, các bản nháp bắt đầu gần với trạng thái có thể đăng hơn, vì cơ sở kiến thức đã hấp thụ các chỉnh sửa của chu kỳ trước

### các giới hạn

mọi thứ ở trên đều thật, và tất cả đều có rìa... đây là chúng để bạn không phải học chúng trong môi trường thật

- phạm vi bao phủ X là một phần: một số tweet sẽ không xuất hiện trong kết quả tìm kiếm, và timeline bạn scrape là một feed công khai đã xếp hạng, không phải một kho lưu trữ đầy đủ

- Instagram: hồ sơ riêng tư không thể scrape, và số liệu công khai là ảnh chụp khi đã đăng xuất

- việc trích xuất bình luận TikTok không đảm bảo đầy đủ

- việc trích xuất phụ đề YouTube có các kiểu thất bại đã biết... hãy thử trên các kênh mục tiêu của bạn trước khi tin tưởng nó

- một số video không có track phụ đề nào cả... một phản hồi trống bạn có thể sửa bằng kết nối tốt hơn, một track bị thiếu bạn chỉ có thể sửa bằng cách tạo mới

- Gemini ở một khung hình mỗi giây có thể bỏ lỡ chuyển động nhanh, và người dùng báo cáo việc trích xuất văn bản trên màn hình sai trong khi ảnh chụp màn hình của cùng video lại đúng

- giới hạn thời lượng khác nhau theo nền tảng và model, nên hãy kiểm tra stack chính xác của bạn trước khi xử lý hàng loạt video dài

- phân trang, giới hạn và giá của mọi scraper thay đổi mà không báo trước... hãy kiểm chứng lại hàng quý

- và quy tắc thường trực: việc đăng vẫn nằm sau phê duyệt của con người, vì agent xếp hạng sự chú ý còn bạn sở hữu sự thật

các giới hạn trung thực là thứ làm hệ thống đủ đáng tin để thực sự vận hành

### bảng hướng dẫn xây dựng

toàn bộ hệ thống trong một dòng:

> Last30Days để khám phá → scraper nền tảng để lấy hồ sơ đầy đủ → phụ đề rồi Whisper cho transcript → Gemini cho phân tích video có mốc thời gian → Codex với GPT-6 Astra để gom cụm, soạn thảo và đính kèm bằng chứng → bạn phê duyệt

![](image_06.jpg)

thiết lập trong một buổi chiều, chạy hàng tuần, lưu mọi sửa chữa, và mỗi lô bắt đầu tốt hơn lô trước

và nếu bạn muốn bỏ qua hoàn toàn việc đấu nối... Viktor là lối tắt nhanh: một nhân viên AI trong Slack của bạn, các scraper được kết nối làm đôi tay của nó, công việc gõ bằng tiếng Anh đơn giản, phê duyệt xem-trước, kiến thức dùng chung cho toàn đội của bạn

dùng thử miễn phí @viktor_com - bạn nhận $100 credit, không cần thẻ tại viktor.com

hợp tác trả phí
