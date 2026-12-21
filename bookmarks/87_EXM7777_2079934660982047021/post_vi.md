# Cách làm chủ graph engineering (Khóa học đầy đủ)

- **Tác giả:** Machina (@EXM7777)
- **Thời gian:** 2026-07-22 21:20:41 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/EXM7777/status/2079934660982047021
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Tôi sẽ chỉ cho bạn cách xây agent graph đầu tiên của mình và đưa nó vào làm việc trong doanh nghiệp của bạn ngay hôm nay: một đội AI agent nghiên cứu song song, cố gắng giết chết chính các phát hiện của mình, và trao cho bạn một kết quả đã hợp nhất, với sự phê duyệt của bạn là tiếng "yes" cuối cùng trước khi bất cứ thứ gì được đưa ra ngoài

khóa học này bao quát toàn bộ phương pháp: graph là gì, mẫu duy nhất tự hoàn vốn, quy tắc dừng bảo vệ hóa đơn của bạn, và 3 bản build hoàn chỉnh cho doanh nghiệp của bạn: một bàn nghiên cứu, một cỗ máy nội dung SEO, và một bộ kit go-to-market

một chút bối cảnh nhanh trước khi bắt đầu, vì xu hướng này có một câu chuyện

kỹ sư đã xây Claude Code nói rằng anh ta không còn prompt nó nữa, anh ta viết các loop để prompt nó, và vài tuần sau cùng một góc của internet tuyên bố loop đã là tin cũ và chuyển sang graph

dưới tất cả tiếng ồn đó có một nghề thủ công thật sự, nó đơn giản hơn những gì các bài viết làm cho nó trông có vẻ, và bạn không cần phải là kỹ sư cho bất cứ phần nào trong đó

bản đồ khóa học:

- bài 1: graph thực sự là gì

- bài 2: mẫu diamond

- bài 3: quy tắc dừng

- bài 4: cổng con người

- graph 1 - bàn nghiên cứu sâu (build + prompt)

- graph 2 - cỗ máy nội dung SEO (build + prompt)

- graph 3 - bộ kit go-to-market (build + prompt)

- playbook

---

nếu bạn muốn đi sâu hơn bài viết này và học cách biến những hệ thống như thế này thành tiền, đó chính xác là lý do tôi xây cộng đồng real time AI ops: weeklyaiops.com

---

### bài 1: graph thực sự là gì

graph là một kế hoạch cho công việc AI của bạn, được vẽ ra để bạn có thể nhìn thấy nó

nó trả lời hai câu hỏi: những công việc nào cần xảy ra, và công việc nào phải chờ công việc nào

mỗi công việc là thứ bạn sẽ giao cho một trợ lý, như nghiên cứu một đối thủ cạnh tranh, viết một bản nháp, hoặc kiểm tra một tuyên bố

khi một công việc cần kết quả của một công việc khác trước khi nó có thể bắt đầu, bạn nối hai công việc bằng một mũi tên

và một tập hợp nhỏ các ghi chú đang chạy đi kèm với công việc, giữ những gì đã được tìm thấy, những gì đã được quyết định, và những gì vẫn còn phải làm

tôi đã biến toàn bộ từ vựng này thành thẻ bên dưới, vì vậy hãy lưu nó một lần và bạn sẽ không bao giờ cần một định nghĩa nữa:

![](image_02.jpg)

bây giờ tôi khuyên bạn làm một việc tối nay, trước khi bạn chạm vào bất kỳ công cụ mới nào

hãy nhìn vào hệ thống AI bạn đang chạy hôm nay và, với mỗi chỗ "và rồi" bên trong nó, hãy hỏi liệu công việc tiếp theo có cần kết quả của công việc trước hay không

một mũi tên chỉ là thật khi công việc chảy qua nó

"tóm tắt file này và rồi kiểm tra lịch của tôi" nghe như một trình tự, nhưng bước lịch không bao giờ cần bản tóm tắt, vì vậy hai công việc đó không bao giờ phải chờ nhau

khi câu trả lời là không, mũi tên đó là giả và việc chờ đợi là lãng phí, và bạn sẽ tìm thấy hai hoặc ba cạnh giả như thế này trong bất kỳ hệ thống nào bạn vẽ

ngay bây giờ hệ thống của bạn chạy như một đường thẳng trong đó mỗi công việc chờ công việc trước nó, và điều đó hiệu quả, nhưng đó là cách chậm nhất có thể để chạy mọi thứ, vì một công việc bị kẹt sẽ chặn mọi thứ phía sau nó

một điều nữa trước khi chúng ta build: các kỹ sư đã phản bác xu hướng này trong vòng vài giờ, chỉ ra rằng đó là một mẫu đã có từ hàng thập kỷ khoác một cái tên mới, và họ đúng

tôi xem đó là tin tốt, vì một mẫu đã chạy các hệ thống quan trọng trong hàng thập kỷ chính xác là thứ bạn muốn tin tưởng giao cho doanh nghiệp của mình

### bài 2: diamond - mẫu duy nhất sinh lời

hãy xem bất kỳ hệ thống agent nghiêm túc nào làm việc và cùng một bức tranh cứ xuất hiện

công việc tách ra, nhiều worker đào bới song song cạnh nhau, một thứ gì đó kiểm tra những gì chúng tìm thấy, và mọi thứ hợp nhất trở lại thành một câu trả lời

bức tranh đó được gọi là diamond, và tôi tự tin nói rằng đó là mẫu duy nhất bạn cần trong năm nay

tính năng nghiên cứu bên trong Claude chạy chính xác điều này trong production, một lead lên kế hoạch, các worker thu thập song song, và các phát hiện được kiểm tra trước khi chúng đến với bạn

bây giờ là phần mọi người bỏ qua, bước kiểm tra, và bạn nên coi nó là không thể thương lượng

mọi thử nghiệm nghiêm túc về việc AI tự đánh giá đều đi đến cùng một kết luận: các model bỏ sót hầu hết lỗi của chính chúng

vì vậy bạn không bao giờ nên để cùng một agent chấm bài tập về nhà của chính nó

hãy giao việc kiểm tra cho một công việc riêng biệt mà nhiệm vụ duy nhất của nó là giết các phát hiện yếu trước khi chúng đến với bạn, và giao cho mỗi checker một câu hỏi khác nhau... một hỏi liệu nó có đúng không, một hỏi liệu nó có cập nhật không, một hỏi liệu nguồn có thật không

![](image_03.jpg)

### bài 3: quy tắc dừng

nhiều agent hơn không tự động tốt hơn, và đây là phần của khóa học giúp bạn tiết kiệm tiền thật

khi các nhà nghiên cứu giao cho một đội agent và một agent duy nhất cùng một ngân sách, đội thắng rõ ràng ở công việc tách thành các mảnh độc lập, và thua rõ ràng không kém ở công việc mà mỗi bước cần bước trước đó

vì vậy đây là quy tắc dừng

graph mua bề rộng, nó không mua khả năng phán đoán tốt hơn

lời khuyên của tôi đơn giản: khi mỗi bước cần bức tranh toàn cảnh, bạn nên ở lại với một agent, và khoảnh khắc công việc tách thành các công việc không bao giờ đọc kết quả của nhau, đó là lúc graph bắt đầu sinh lời

vì vậy trước khi bạn thêm một agent duy nhất, hãy hỏi câu hỏi duy nhất quyết định hóa đơn... công việc của tôi tách ra ở đâu

### bài 4: cổng con người

bạn là node quan trọng nhất trong graph của chính mình, và bài học này nói về chính xác bạn nên đứng ở đâu

mọi hệ thống nghiêm túc đều định tuyến đến một con người trước bất cứ điều gì không thể đảo ngược, vì việc gửi, việc xuất bản, việc hoàn tiền và hóa đơn là những mũi tên nên kết thúc ở bạn, và sự phê duyệt đó là tiếng "yes" cuối cùng giữa một pipeline đã soạn thảo và thế giới bên ngoài

ngay cả Klarna cũng học được điều này một cách công khai, dồn toàn lực vào hỗ trợ AI, thừa nhận việc cắt giảm chi phí đã đi quá xa, và đưa dịch vụ con người trở lại làm tầng cao cấp

quy tắc thiết kế vừa trong một dòng

hãy đặt sự phê duyệt của bạn ở nơi một sai lầm sẽ đắt đỏ để hoàn tác, không phải ở mọi bước

một cổng ở mọi thứ biến bạn thành nút thắt cổ chai, và một cổng ở không gì cả có nghĩa là không ai đang theo dõi

tôi cũng khuyên bạn đánh giá toàn bộ hệ thống bằng những con số không thể cãi lại, tiền đã về, khách hàng đã ở lại, các test đã chạy, vì một hệ thống chỉ chấm các báo cáo của chính nó thì sai một cách tự tin

bốn quy tắc nhỏ giữ cho mọi thứ không trở thành một tai nạn đắt đỏ, và thẻ bên dưới là phiên bản bạn lưu lại: mọi loop đều có số vòng tối đa, chỉ một công việc ghi vào bất kỳ một file nào, việc định tuyến nằm trong các bước đã viết trong khi AI lấp đầy các công việc, và luôn có giới hạn về số agent có thể spawn

![](image_04.jpg)

---

### các bản build - ba graph tự hoàn vốn

mọi bản build ở đây đều chạy trong Claude Code, kết thúc bằng prompt chính xác bạn dán vào, và giữ bạn làm cổng

một từ trong mỗi prompt làm phần việc nặng: "workflow" bảo Claude xây một đội phối hợp thay vì làm việc qua một dòng bước duy nhất

### graph 1 - bàn nghiên cứu sâu

hãy nghĩ về quyết định gần nhất bạn đưa ra với tiền thật phía sau nó, một thay đổi giá, một offer mới, một thị trường bạn suýt bước vào

bạn có lẽ đã quyết định nó dựa trên một tuần googling, hoặc một hóa đơn analyst đắt đỏ, và bản build này thay thế cả hai

câu hỏi của bạn tách thành năm góc độ, năm nhà nghiên cứu đào bới cùng lúc, một kẻ hoài nghi tấn công mọi phát hiện, và chỉ những kẻ sống sót mới đến được báo cáo cuối cùng với nguồn của chúng đính kèm

![](image_05.jpg)

1. mở Claude Code trong một thư mục trống

1. viết câu hỏi thật của bạn trong một câu, loại có tiền phía sau... "tôi có nên tăng giá không" hoặc "tôi nên ra mắt offer nào trong hai offer này"

1. dán prompt bên dưới với câu hỏi của bạn trong đó

1. xem fan-out, năm nhà nghiên cứu làm việc song song, rồi lượt kẻ hoài nghi

1. đọc báo cáo, và chỉ những gì sống sót qua lần đọc của bạn mới đi vào quyết định

prompt:

"i need decision-grade research on: [your question]. use a workflow: split the question into 5 distinct angles, run one researcher per angle in parallel, every finding needs a source link and a date, then run a skeptic against each finding that tries to disprove it, drop what fails, merge the survivors into one report ranked by confidence, save it as research-report.md and show me the top findings"

> Bản dịch: "tôi cần nghiên cứu ở cấp độ ra quyết định về: [câu hỏi của bạn]. hãy dùng một workflow: chia câu hỏi thành 5 góc độ riêng biệt, chạy một nhà nghiên cứu cho mỗi góc độ song song, mọi phát hiện đều cần một link nguồn và một ngày tháng, rồi chạy một kẻ hoài nghi đối với mỗi phát hiện để cố bác bỏ nó, loại bỏ những gì thất bại, hợp nhất những kẻ sống sót thành một báo cáo xếp hạng theo độ tin cậy, lưu nó dưới dạng research-report.md và cho tôi xem các phát hiện hàng đầu"

lần chạy đầu tiên của bạn mất vài phút thay vì vài ngày, và tôi cảm thấy lượt kẻ hoài nghi là sản phẩm thật ở đây, vì đó là sự khác biệt giữa nghiên cứu và thu thập tin đồn

### graph 2 - cỗ máy nội dung SEO

hãy thành thật về lịch xuất bản của bạn trong một giây, vì đối với nhiều doanh nghiệp nó hoặc tốn một khoản retainer hàng tháng hoặc nó đơn giản là đã ngừng xảy ra

bản build này viết một bản nháp sẵn sàng xếp hạng cho mỗi lần chạy, và nó không bao giờ xuất bản mà không có bạn

ba nhà nghiên cứu làm việc cạnh nhau, một về những gì các trang hàng đầu hiện tại bao quát, một về những câu hỏi thật mọi người hỏi, một về những gì mọi người bỏ sót, rồi công việc của chúng hợp nhất thành một dàn ý, một bản nháp được viết và kiểm chứng sự thật, và nó chờ trong thư mục của bạn để chờ tiếng "yes" của bạn

![](image_06.jpg)

1. chọn chủ đề duy nhất khách hàng của bạn gõ vào google

1. dán prompt bên dưới

1. ba công việc nghiên cứu chạy cùng lúc, các trang hàng đầu, các câu hỏi thật, các khoảng trống

1. bản nháp đáp xuống thư mục drafts của bạn với mọi tuyên bố đã được kiểm tra và những tuyên bố yếu được gắn cờ ở trên cùng

1. bạn đọc nó, sửa những gì chỉ bạn mới biết, và tự xuất bản nó

1. rồi bảo Claude lưu workflow, và mỗi thứ Hai điều này trở thành một lệnh thay vì một buổi chiều

prompt:

"i want an article that can rank for: [topic]. use a workflow: run three research jobs in parallel, one lists what the current top-ranking pages cover, one collects the real questions people ask about this topic, one finds what the top pages skip, merge all three into an outline, write a full draft from the outline, then run a fact-checker that flags every claim without a source, save the draft to drafts/ with the flagged claims listed at the top, never publish anything"

> Bản dịch: "tôi muốn một bài viết có thể xếp hạng cho: [chủ đề]. hãy dùng một workflow: chạy ba công việc nghiên cứu song song, một liệt kê những gì các trang xếp hạng hàng đầu hiện tại bao quát, một thu thập những câu hỏi thật mọi người hỏi về chủ đề này, một tìm những gì các trang hàng đầu bỏ qua, hợp nhất cả ba thành một dàn ý, viết một bản nháp đầy đủ từ dàn ý, rồi chạy một fact-checker gắn cờ mọi tuyên bố không có nguồn, lưu bản nháp vào drafts/ với các tuyên bố bị gắn cờ được liệt kê ở trên cùng, không bao giờ xuất bản bất cứ thứ gì"

### graph 3 - bộ kit go-to-market

bạn đang ra mắt một thứ gì đó, một sản phẩm, một offer, một dịch vụ, và các lựa chọn thành thật luôn là nhiều tuần chuẩn bị hoặc ra mắt mù quáng

bản build này tạo ra bộ kit đầy đủ trong một lần chạy, với bạn phê duyệt mọi mảnh

ba nhà nghiên cứu hồ sơ hóa người mua, các kênh và đối thủ cạnh tranh song song, công việc của chúng hợp nhất thành một tài liệu định vị một trang, và hệ thống tạm dừng ở đó để bạn có thể đọc nó, vì trang đó trở thành nền tảng mà mọi tài sản được kiểm tra đối chiếu

rồi ba người viết soạn thảo nội dung landing, các bài đăng ra mắt và các tin nhắn tiếp cận cạnh nhau, một checker gắn cờ bất cứ thứ gì lệch khỏi định vị, và bộ kit đáp xuống một thư mục nơi không có gì tự lên sóng

![](image_07.jpg)

1. nêu tên sản phẩm và người mà nó dành cho, mỗi thứ một dòng

1. dán prompt bên dưới

1. đọc trang định vị khi hệ thống tạm dừng, đây là bước duy nhất tôi không bao giờ bỏ qua

1. để ba người viết tạo ra các tài sản song song

1. xem xét những gì checker đã gắn cờ

1. phê duyệt từng mảnh, không có gì được đưa ra ngoài mà không có bạn

prompt:

"i'm launching [product] for [audience]. use a workflow: run three research jobs in parallel, one profiles the buyer and collects the exact words they use, one maps where these buyers spend time online, one collects how competitors pitch them, merge into a one-page positioning doc and pause to show it to me, then run three writers in parallel from that doc: landing page copy, a week of launch posts, a set of outreach messages, then run a checker that compares every asset against the positioning doc and flags anything off, save everything to launch-kit/ and change nothing after that without asking me"

> Bản dịch: "tôi đang ra mắt [sản phẩm] cho [đối tượng]. hãy dùng một workflow: chạy ba công việc nghiên cứu song song, một hồ sơ hóa người mua và thu thập chính xác những từ họ dùng, một lập bản đồ nơi những người mua này dành thời gian trực tuyến, một thu thập cách các đối thủ cạnh tranh chào mời họ, hợp nhất thành một tài liệu định vị một trang và tạm dừng để cho tôi xem, rồi chạy ba người viết song song từ tài liệu đó: nội dung trang landing, một tuần bài đăng ra mắt, một bộ tin nhắn tiếp cận, rồi chạy một checker so sánh mọi tài sản với tài liệu định vị và gắn cờ bất cứ thứ gì lệch, lưu mọi thứ vào launch-kit/ và không thay đổi gì sau đó mà không hỏi tôi"

---

### playbook

- các cạnh giả trước: không có gì mới chạy cho đến khi các mũi tên không-có-công-việc biến mất

- chỉ tách những gì không bao giờ đọc ngược lại, một agent giữ mọi thứ từng bước một

- không phát hiện nào di chuyển mà chưa được kiểm tra, và không có hai checker nào hỏi cùng một câu hỏi

- mọi loop đều có số vòng tối đa

- một người viết cho mỗi file, kế hoạch nằm trong các bước đã viết, AI lấp đầy các công việc

- tiếng "yes" cuối cùng nằm chính xác ở nơi một sai lầm sẽ đắt đỏ để hoàn tác

- một công cụ là đủ cho đến khi bạn có thể nêu lý do nó không đủ

bỏ qua tiếng "yes" cuối cùng đó và graph sẽ gửi sai lầm tự tin đầu tiên của nó thẳng đến một khách hàng

---

hãy vẽ hệ thống AI hiện tại của bạn tối nay, chỉ các công việc và các mũi tên giữa chúng

đếm các cạnh giả, rồi xóa chúng

đó là bước đi đầu tiên của toàn bộ nghề thủ công này, nó không tốn gì, và nó thường loại bỏ nhiều thời gian chờ hơn bất kỳ công cụ nào bạn có thể mua
