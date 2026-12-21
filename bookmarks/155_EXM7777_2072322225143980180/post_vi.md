# Cách xây dựng một Frontier Agent OS:

- **Tác giả:** Machina (@EXM7777)
- **Thời gian:** 2026-07-01 21:11:35 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/EXM7777/status/2072322225143980180
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Tôi sẽ chỉ cho bạn từng bước cách luôn nhận được kết quả tốt nhất với Claude Code, Codex, OpenCode hoặc bất kỳ harness nào bạn đang dùng...

vì harness chỉ là ứng dụng bạn gõ chỉ dẫn cho agent vào, là buồng lái bạn ngồi trong đó

bản năng là chạy theo một model tốt hơn để đặt vào trong nó (DÙNG FABLE 5 LOL)

lợi thế thật sự bạn có thể có lại nằm ở chỗ khác, ở việc bạn đã dừng lại ở chỉ một model

và thời điểm khiến sai lầm đó đắt giá hơn trước... vì model tốt nhất duy nhất đã trở thành một mục tiêu di động mà bạn không thể trông cậy vào:

- Fable 5 sẽ quay lại khoảng một tuần rồi sẽ quá đắt để dùng nổi

- Mythos 5 bị khóa chỉ cho một danh sách ngắn các công ty được chính phủ thẩm định

- GPT-5.6 Sol đã được đưa cho khoảng 20 công ty được phê duyệt và không ai khác nữa

nên đặt cược toàn bộ công việc của bạn vào bất kỳ model nào "tốt nhất" trong tháng này sẽ cứ thua ngay khi nó bị khóa quyền truy cập

nên cách làm là kết hợp các LLM frontier, một vài model cùng nhau gánh công việc thay vì một model gánh tất cả

đó là điều phân biệt kết quả trung bình với kết quả tốt nhất, và đó là điều đầu tiên tôi thiết lập cho mọi dự án bây giờ

nếu bạn muốn học cách khai thác tối đa các công cụ này và kiếm tiền thật bằng chúng, đó là mục đích cộng đồng AI ops thời gian thực được xây dựng: weeklyaiops.com

![](image_02.jpg)

### việc qua lại chậm chạp, khổ sở

hãy xem một dự án bình thường diễn ra thế nào, nút thắt nằm ngay ở giữa nó:

> bạn mở một harness và giao nhiệm vụ cho nó

> rồi bạn lấy kế hoạch của nó, dán vào một model thứ hai, và hỏi "cái này đúng không"

> model thứ hai tìm ra các lỗ hổng, nên bạn mang những ghi chú đó quay lại model đầu tiên

> bạn dành cả buổi chiều làm người đưa tin, chạy ngữ cảnh qua lại giữa hai model không thể nói chuyện với nhau

thành thật mà nói, việc qua lại đó thật là phiền phức...

tôi biết vòng lặp này quá rõ, bạn để Claude kiểm tra kế hoạch của Codex, rồi mang các lỗ hổng quay lại theo chiều ngược lại, và cả ngày biến mất vào việc chuyển ghi chú qua lại giữa hai model

![](image_03.jpg)

### vì sao một sự kết hợp các AI đánh bại model yêu thích của bạn

có một lý do khiến model thứ hai cứ bắt được những thứ model đầu tiên bỏ sót...

model rà soát công việc có chung điểm mù với model đã làm ra nó, vì chúng thất bại ở cùng những chỗ

nên yêu cầu một model tự kiểm tra chính nó sẽ cho bạn một câu "trông ổn với tôi" đầy tự tin về đúng cái bug mà nó lẽ ra đã viết ra

một hội đồng (council) sửa điều đó về mặt cấu trúc, không phải bằng một prompt tốt hơn - vì các model khác nhau bao phủ điểm yếu của nhau

và bằng chứng cho điều này được hậu thuẫn bởi các bài báo thật:

một nhóm nghiên cứu tại Sakana đã xây dựng một coordinator nhỏ đủ để chạy trên laptop, một model không bao giờ tự trả lời câu hỏi của bạn

> nó đọc câu hỏi

> quyết định model lớn nào nên xử lý từng phần

> và giao công việc ra

họ hướng nó vào GPT-5, Gemini và Claude, và nó đánh bại cả ba model đó khi đứng một mình...

rồi họ thử thay một model hàng đầu vào để làm việc điều phối thay thế, và nó làm tệ hơn lol

nên người chỉ huy không cần phải là model mạnh nhất bạn có nhưng nó cần đọc vấn đề và định tuyến nó tới bất kỳ model nào tốt nhất cho phần đó

![](image_04.jpg)

### ba vai trò, và vai trò bị bỏ qua

coordinator giao cho mỗi model một công việc tại một thời điểm: 

> thinker: chia nhỏ nhiệm vụ, xây dựng kế hoạch, chọc thủng nó

> worker: làm công việc, bản nháp, code, các con số, bất kể sản phẩm bàn giao là gì

> verifier: đánh giá kết quả và nói "ship đi" hoặc "sửa cái này"

verifier bị bỏ qua, và đó là vai trò quan trọng nhất

công việc không kết thúc khi một model tạo ra thứ gì đó... nó kết thúc khi một verifier ký duyệt nó

quy tắc duy nhất đó, một điều kiện "xong" rõ ràng, là toàn bộ sự khác biệt giữa một vòng lặp kết thúc và một vòng lặp quay vòng mãi mãi

![](image_05.jpg)

### giao việc qua lại cho một hội đồng

giờ thêm một coordinator có thể nghe như thêm một lớp nữa phải quản lý

nhưng thực ra ngược lại, lớp bạn loại bỏ là lớp từng là chính bạn

nên cách làm rất đơn giản, bạn ủy quyền chính việc điều phối: bạn ngừng làm người đưa tin và để một coordinator chạy vòng lặp thinker, worker và verifier cho bạn

tôi dùng Fugu cho việc này bây giờ (sakana.ai/fugu), và nói rõ, đây không phải tài trợ, tôi chỉ yêu thích nó

đó là phiên bản sản phẩm hóa của nghiên cứu đó, bạn hướng harness của mình vào nó giống hệt cách bạn hướng vào bất kỳ model nào khác, và nó chạy hội đồng đằng sau một yêu cầu duy nhất

tôi sẽ thành thật về nó là gì, vì điều này quan trọng

nó mới vài ngày tuổi, nó mất thời gian vì nó thật sự đang chạy một hội đồng thay vì giả vờ chạy một hội đồng, và nó mạnh nhất ở vai verifier, vai trò "nướng" [chỉ trích thẳng thắn] công việc trước khi bạn ship

20 đô la là bạn vào được, với tháng thứ hai miễn phí nếu bạn bắt đầu trước cuối tháng bảy

tôi không tin nó mù quáng, tôi tin mẫu hình hội đồng, và đây là cách dễ nhất tôi tìm thấy để chạy mẫu hình đó mà không phải trông nom nó

giờ hãy đi vào quy trình từng bước để luôn nhận được kết quả tốt nhất với BẤT KỲ harness agent nào:

![](image_06.jpg)

### chạy hội đồng ở lúc bắt đầu và lúc kết thúc

tôi đưa hội đồng vào ở hai thời điểm trong mọi dự án, ngay lúc bắt đầu và lúc bàn giao

hãy hình dung một công việc thật, ra mắt một bản tin, xây dựng một danh sách khách hàng tiềm năng, ship một landing page

> 1. phỏng vấn trước - trước khi bất kỳ công việc nào diễn ra, hãy để agent phỏng vấn bạn sâu (grill-me của matt là một skill khiến agent chất vấn bạn về mọi thứ), độ sâu của cuộc phỏng vấn đó đặt trần cho mọi thứ sau nó

> 2. triệu tập hội đồng - để xây dựng kế hoạch, coordinator xử lý phần đa model nên bạn không còn dán qua lại giữa các công cụ nữa

> 3. định nghĩa các vòng lặp - đặt mục tiêu và điều kiện dừng từ đầu để nó có thể chạy mà không cần bạn theo dõi từng bước

> 4. ủy quyền theo vai trò - gửi nhiệm vụ đúng tới đúng nơi và dựa vào các subagent (một subagent chỉ là một agent trợ giúp mà agent chính giao việc cho)

> 5. nướng khi bàn giao - khi công việc trông như đã xong, gửi nó lại qua hội đồng để xé nát nó trước khi nó được đưa ra ngoài

cùng một vòng lặp, hai đầu, lập kế hoạch ở lúc bắt đầu và nướng ở lúc kết thúc - đó là toàn bộ động cơ, và nó đã thay đổi sâu sắc tốc độ tôi có thể ship một thứ tôi tin tưởng

![](image_07.jpg)

### hội đồng là động cơ, cách thiết lập giữ nó sắc bén

một động cơ chỉ tốt bằng cỗ máy xung quanh nó...

nên đây là sáu cách làm giữ mỗi agent trong hội đồng tạo ra kết quả tốt nhất của nó, không cách nào phức tạp

### 1. tự xây dựng skill của riêng bạn, đừng tải một thư viện

một skill là một bộ chỉ dẫn đã lưu mà agent của bạn có thể tái sử dụng, giống một công thức nó làm theo (không hơn gì một file markdown với các ví dụ...)

cám dỗ là lấy một thư viện skill lớn mà người khác đã công bố và cứ chạy nó

tôi sẽ bỏ qua điều đó, khoảng một phần ba số skill công khai mang một lỗ hổng bảo mật... nếu không muốn nói tệ hơn lol

và ngay cả những skill sạch cũng là ngữ cảnh của người khác, không phải của bạn, một skill chỉ giúp ích khi bạn đã đích thân đâm vào bức tường mà nó giải quyết

trước đó, nó chỉ là tiếng ồn lấp đầy bộ nhớ của agent

nên đây là quyết định của tôi: xây dựng vài skill bạn thật sự cần, rút ra từ chính những lần chạy thất bại của bạn, đó là nơi lợi thế thật sự nằm

### 2. mặc định dùng các CLI nhỏ, không phải MCP server

hai từ nhanh trước đã, một MCP là cách gắn thêm công cụ vào agent của bạn, và một CLI là một lệnh nhỏ bạn chạy trong cửa sổ văn bản

phản xạ là gắn một MCP cho mọi thứ, và mỗi MCP tải toàn bộ tờ chỉ dẫn của nó vào bộ nhớ của agent trước khi bạn kịp hỏi câu hỏi đầu tiên

những mô tả công cụ đó có thể ăn hơn 100.000 từ bộ nhớ ngay từ đầu, chèn ép công việc thật

nên đối với các nhiệm vụ hằng ngày, hãy dùng một CLI nhỏ thay thế, nó nhẹ hơn, agent đã biết cách chạy một lệnh, và đầu ra của nó nằm trong một file thay vì làm tắc bộ nhớ

một công cụ tên là printing-press (printingpress.dev) sẽ viết một CLI như vậy cho bất kỳ dịch vụ nào từ một prompt duy nhất... hãy lạm dụng nó

giữ MCP cho những công việc thật sự cần chúng, đăng nhập dùng chung, nhiều người dùng, một kết nối trực tiếp phải luôn mở

quy tắc là CLI-first, không phải chỉ CLI

### 3. giữ file chỉ dẫn nhẹ

agent của bạn đọc một file chỉ dẫn trước mỗi nhiệm vụ, thường là AGENTS.md hoặc CLAUDE.md

mong muốn là nhồi vào nó mọi thứ bạn nghĩ ra, và agent cuối cùng làm theo ít hơn, không phải nhiều hơn

một model làm theo một cách đáng tin cậy khoảng 150 đến 200 chỉ dẫn, rồi nó bắt đầu làm rơi chúng

giữ file của bạn dưới 100 dòng - nó chỉ hoạt động tốt hơn như vậy

### 4. dọn sạch ngữ cảnh, giữ bộ nhớ trong các file

cửa sổ ngữ cảnh là bộ nhớ ngắn hạn của agent, và nó đầy lên và trở nên ngu hơn khi đầy

Claude Opus 4.8 là một ví dụ tuyệt vời... đây là một model xuất sắc, nhưng ngay khi bạn đạt 300-400k token, bạn nên 100% xóa ngữ cảnh - ĐỪNG DÙNG COMPACTING

nên hãy xóa nó thường xuyên, và giữ bộ nhớ quan trọng trong các file thay thế

một file learnings.md mà agent đọc ở đầu một phiên và cập nhật ở cuối phiên, mỗi lần, ngay cả khi nó nghĩ không có gì thay đổi

hãy để nó cập nhật những ghi chú đó sau mỗi commit, một commit là một điểm kiểm tra đã lưu của công việc

các quy tắc bền vững nằm trong file chỉ dẫn, những thứ nó học dọc đường nằm trong learnings, và nếu bạn đang sửa file quy tắc sau mỗi lần chạy, bạn đã đặt sai thứ vào đó

tôi tự xây dựng một skill tên là /before-clear, nó đơn giản tạo một điểm kiểm tra trong dự án, một file tạm mà agent đọc trước... nó có một todo rất đơn giản, tóm tắt ngắn gọn chuyện gì đã xảy ra trong phiên trước và nhiệm vụ cấp bách tiếp theo là gì

tôi hiếm khi mất bất kỳ ngữ cảnh quan trọng nào từ phiên này sang phiên khác

### 5. viết ít quy tắc, mỗi quy tắc rõ ràng

một danh sách ngắn các quy tắc rõ ràng TỐT HƠN NHIỀU một đống dài các quy tắc khôn khéo

khi một file quy tắc trở nên dài, các quy tắc bắt đầu cạnh tranh với nhau, và agent phải đoán quy tắc nào thắng

viết mỗi quy tắc theo cách bạn nói với một nhân viên mới, một dòng, một ý nghĩa, không có chỗ để diễn giải

khi quy tắc rõ ràng agent làm theo nó, khi nó mơ hồ agent ứng biến, và ứng biến chính là nơi kết quả của bạn trôi lệch sang một bên

### 6. ủy quyền công việc nặng cho các subagent

đẩy công việc lộn xộn, đắt đỏ xuống các subagent, đặc biệt bất cứ thứ gì chạm vào trình duyệt

điều khiển trình duyệt từ agent chính có thể đốt RẤT NHIỀU ngữ cảnh chỉ cho ảnh chụp màn hình

giao cùng công việc đó cho một subagent và nó quay lại với "xong, đây là tóm tắt" trong một hai dòng

agent chính vẫn là người chỉ huy, các trợ giúp làm việc vươn tới [thao tác bên ngoài], và bộ nhớ chính của bạn vẫn sạch

đó lại là ý tưởng hội đồng, thấp hơn một cấp, bạn điều phối công việc thay vì tự làm tất cả

### toàn bộ hệ điều hành, trong một khối

![](image_08.jpg)

> model tốt nhất cứ bị khóa quyền truy cập, nên một model không thể là nền tảng của bạn

> giao việc điều phối cho một hội đồng: thinker lập kế hoạch, worker xây dựng, verifier ký duyệt

> verifier là điều kiện dừng, công việc xong khi nó nói vậy, không phải trước đó

> chạy hội đồng hai lần, ở lúc bắt đầu để lập kế hoạch và lúc bàn giao để nướng

> tôi dùng Fugu để chạy nó, 20 đô la để thử, không tài trợ, thành thật về việc nó còn sớm

rồi giữ mỗi agent sắc bén:

> tự xây dựng skill của riêng bạn, đừng tải một thư viện

> CLI-first, MCP chỉ khi bạn thật sự cần chúng

> file chỉ dẫn dưới 100 dòng

> xóa ngữ cảnh thường xuyên, giữ bộ nhớ trong các file

> ít quy tắc, mỗi quy tắc rõ ràng

> ủy quyền công việc nặng cho các subagent

mọi thứ khác ở trên đó là tối ưu hóa thuần túy mà có lẽ bạn sẽ không nhận ra trừ khi bạn là một kỹ sư phần mềm

đây là cách bạn xây dựng cho mình một hệ điều hành hoạt động hiệu quả, có hay không có Fable 5...

dù sao, tôi đang xây dựng cộng đồng AI tốt nhất thế giới, bạn tham gia cùng tôi nhé?

weeklyaiops.com
