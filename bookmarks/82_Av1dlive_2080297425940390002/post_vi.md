# Một khóa Graph Engineering và blueprint 9 bước — trích dẫn bài dùng graph để dựng mô hình alpha đa nhân tố

- **Tác giả:** Avid (@Av1dlive)
- **Thời gian:** 2026-07-23 21:22:11 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/Av1dlive/status/2080297425940390002
- **ID:** 2080297425940390002
- **Tương tác (lúc tải):** likes: 772, reposts: 108, replies: 78, quotes: 4, bookmarks: 1,925, impressions: 126,924
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 82/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Bài bọc nói về một khóa Graph Engineering 9 bước và repo `graph-engineering`; bài được quote là bài X Article của Roan về mô hình alpha đa nhân tố trên Slate — dịch cả hai như nguồn, không trộn. Các lệnh/prompt trống trong `plain_text` được giữ chỗ; 13 khối `article.entities.code` được phụ lục theo đúng thứ tự API, nguyên bản + bản dịch dưới mỗi khối, không suy chỗ gắn vào thân bài. Chương trình JavaScript đầy đủ tác giả nói 'Đây là toàn bộ Program' không có trong `plain_text` hay `entities.code` — ghi chú, không bịa. Phương trình Fama-French nằm trong hình. Câu 'prompt từ Bước 6' được giữ như lời tác giả (trong bài bước phác là Bước 7). Các số liệu và tuyên bố (1,5 triệu đô/năm, 4.400 sao, cùng quy trình AQR/Two Sigma/Bridgewater, từ chối khoảng 80%, tín hiệu giao dịch được, v.v.) là lời tác giả, dịch nguyên, không xác minh. Video `video_01.mp4` khoảng 28MB, dưới 50MB, giữ lại.


## Nội dung bài (bản dịch đầy đủ)

trời ơi cái này là vàng thật

một AI Engineer kiếm 1.500.000 đô một năm

vừa gửi cho mình một "Graph Engineering Course" mình chưa từng thấy trên X.

dịch sang tiếng Anh và lập tức hiểu vì sao nó có 4.400 sao trên Github

[rồi anh ấy đưa mình đúng blueprint để làm chủ graph engineering:]

 9 bước: representation → ontology → entity extraction → relations → events → quality gate → fusion → embeddings → memory mà agent của bạn có thể đi xuyên

(Bản dịch các bước: biểu diễn → bản thể luận → trích xuất thực thể → quan hệ → sự kiện → cổng chất lượng → hợp nhất → embedding → bộ nhớ mà agent của bạn có thể đi xuyên)

mình đã nén toàn bộ lộ trình của anh ấy thành một skill. giờ thì:

1. clone repo "graph-engineering"
2. đưa skill cho Claude
3. xong và nó dạy bạn cả pipeline trên chính dự án của bạn

không cần PhD. không setup phức tạp. lưu và bookmark cái này dù thế nào

## Bài được quote

- **Tác giả:** Roan (@RohOnChain)
- **Thời gian:** 2026-07-23 21:17:33 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/RohOnChain/status/2080296261576687751
- **ID:** 2080296261576687751
- **Loại:** X Article
- **Tiêu đề gốc:** How to Use Graph Engineering to Build a Multi-Factor Alpha Model
- **Tiêu đề dịch:** Cách dùng Graph Engineering để xây một mô hình alpha đa nhân tố

### Nội dung X Article được quote (bản dịch đầy đủ)

Tôi sẽ tách đúng cách xây một mô hình alpha đa nhân tố hạng quỹ đầu cơ bằng graph engineering.

Vào thẳng vấn đề.
Bookmark cái này -
Tôi là Roan, một backend developer làm về thiết kế hệ thống, thực thi kiểu HFT, và các hệ thống giao dịch định lượng. Công việc của tôi tập trung vào cách các thị trường dự đoán thực sự hành xử dưới tải. Với mọi góp ý, hợp tác có suy nghĩ, quan hệ đối tác, DM đang mở.
Trong bài trước tôi đã nói tôi sẽ đích thân đi qua 20 setup đầu tiên của bất kỳ ai đang xây một hệ thống AI quant, và tôi nói thật.

Một vài builder đã đi sâu trong quá trình cùng tôi. Lời mời vẫn còn mở.
Nếu bạn đang xây một hệ thống graph engineering hoặc sắp bắt đầu, hoặc thậm chí mới nghĩ tới, hãy reply dưới bài này hoặc DM cho tôi setup hiện tại của bạn. Tôi sẽ đích thân đi qua kiến trúc của bạn và chỉ cho bạn khoảng cách giữa những gì bạn có và một swarm tự đi săn alpha. 

Nếu tôi không reply, bạn không nằm trong 20 người đầu. Hãy nhanh.

Đầu tư đa nhân tố là cách mọi quỹ đầu cơ nghiêm túc trên Wall Street tạo lợi nhuận. Họ không giao dịch các ý tưởng đơn lẻ. Họ chồng nhân tố.

Đây là cùng quy trình AQR chạy. Cùng quy trình Two Sigma chạy. Cùng quy trình Bridgewater chạy. Và đây là lần đầu nó thực thi được bởi một builder solo.
Vấn đề vốn luôn là việc xây cái này đòi một team nghiên cứu. Kỹ sư nhân tố. Nhà thống kê. Chuyên gia dựng danh mục. Nhà phân tích rủi ro. Kỹ sư thực thi. Bạn cần ít nhất mười người mỗi họ nhân tố, và không solo quant nào xây được team đó.
Đó là lý do quant bán lẻ bám các chiến lược đơn và các quỹ đầu cơ in alpha.

Cho tới nay.

Trong hai bài trước tôi đã đi qua loop engineering và cách xây một swarm các AI agent đi săn alpha 24/7. 

Một khi bạn có loop và swarm, tầng giữ chúng lại thành một hệ thống đang chạy là một graph.
Graph engineering là thực hành thiết kế tầng đó. Bạn định nghĩa các nút. Bạn định nghĩa các cạnh. Graph tự chạy.
Tới cuối bài này bạn sẽ không chỉ hiểu graph engineering. 

Bạn sẽ có một mô hình alpha đa nhân tố tự chạy, bắn mỗi 24 giờ trên laptop của bạn.

Phần 1: Graph Engineering thực sự là gì
Mọi quant đang làm với AI đều nằm đâu đó trên cùng một tiến trình. Đặt tên nơi bạn đang đứng khiến chỗ đi tiếp trở nên rõ.
 
Giai đoạn 1: Prompt. Bạn gõ một prompt. Bạn chờ. Bạn đọc đầu ra. Bạn gõ cái tiếp. Bạn chính là vòng lặp. Không gì sống sót khi bạn đóng laptop.
Giai đoạn 2: Loop. Bạn viết một script bọc prompt và bắn theo lịch. Vòng lặp giữ trạng thái. Nó sống sót sau khi bạn đóng laptop. Đây là điều bài loop engineering của tôi đã dạy. Một agent, một việc, chạy mãi.
Giai đoạn 3: Swarm. Bạn xòe vòng lặp ra thành nhiều agent với vai chuyên biệt. Một cái sinh tín hiệu. Một cái xác minh chúng. Một cái thực thi. Đây là điều bài swarm AI agent đã dạy. Nhiều agent song song, được phối hợp bằng tay qua Python glue.
Giai đoạn 4: Graph. Bạn mô tả cấu trúc phối hợp một lần. Các nút là agent. Các cạnh là chỗ trao dữ liệu. Graph biết khi nào song song, khi nào chờ, khi nào thử lại, khi nào leo. Bạn không đụng tới glue code nữa.
Graph engineering là thực hành thiết kế cấu trúc phối hợp đó.
Một graph không phải một script. Sự phân biệt đó quan trọng hơn những gì ai cũng nói với bạn.
Một script gãy ngay lúc một agent cần chờ agent khác. Một script gãy ngay lúc trạng thái phải bền xuyên các chu kỳ. Một script gãy ngay lúc bạn muốn sáu vòng lặp song song trên các model khác nhau. Mọi quant bán lẻ từng cố xây một hệ thống đa agent đều đã đụng ba bức tường này.
Bức tường thất bại đã làm gãy tôi. Khi agent lợi nhuận của tôi bị chặn vì phải parse 500 bảng cân đối và đụng giới hạn tốc độ, cả pipeline chết. 

Tôi trở lại sáng hôm sau với một tiến trình đã dừng, không tín hiệu, và không biết thất bại bắt nguồn từ đâu. Debug nghĩa là đọc stack trace và đoán agent nào đứng thượng nguồn của vụ crash.
Tới tháng thứ hai tôi đã bỏ nhiều thời gian debug phối hợp hơn là làm nghiên cứu. Tôi suýt xếp xó cả dự án.
Đó là trạng thái thất bại mà mọi quant đa agent đều đụng. Đó cũng là lý do graph tồn tại.
Một graph không có những mô thức thất bại đó. Song song là bản năng. Trạng thái bền. Thất bại được khoanh vào nút, không phải cả pipeline. Khi một nút gãy, phần còn lại của graph vẫn chạy, và bạn vá nút gãy bằng cách mô tả thất bại bằng tiếng thường.
Đó là lời hứa của graph engineering. Giờ câu hỏi là thứ gì chạy graph.

Phần 2: Công cụ chạy graph
Graph là các sơ đồ kiến trúc. Chúng không tự chạy. Chúng cần một runtime.
Runtime là chỗ hầu hết người xây hệ thống đa agent làm sai.
Họ cho rằng phần khó là thiết kế graph. Không phải. Phần khó là tìm hạ tầng thực sự thực thi được nó.
Tôi đã bỏ nhiều tuần thử các runtime khác nhau trước khi tìm được một cái chạy được một graph đa nhân tố từ đầu tới cuối.

Cái tôi dùng gọi là Slate. Được xây bởi @wearerandomlabs. Chạy trong terminal của bạn. Nhặt các gói đăng ký model bạn đã có và xòe việc xuyên chúng.
Điều quan trọng với bài này là một khả năng họ mới ship, gọi là Programs. Một Program là một graph viết bằng JavaScript mà Slate chạy giúp bạn một cách liên tục.
Một prompt chạy một lần rồi dừng. Một Program cứ đi tới khi tác vụ xong.
Bạn không viết Program một mình. Bạn nói với Slate bạn muốn gì bằng tiếng thường. Slate phác graph.
Slate rồi hiện cho bạn một sơ đồ. Bạn hỏi về sơ đồ. Bạn đổi nút. Bạn chỉnh model. Chỉ khi bạn hài lòng bạn mới bảo Slate lưu và chạy.
Nếu nó gãy, bạn chat với Slate về thất bại. Slate vá graph.

Bạn tìm Slate tại http://randomlabs.ai/rr. Nó có sẵn hôm nay.
Cách tốt nhất để cảm graph engineering trước khi bạn tự xây một cái là chạy hai Program ví dụ đi kèm Slate.
Chúng gọi là /goal và /deepresearch.
/goal - Các graph chạy tới khi xong một cách kiểm chứng được

Gõ cái này trong Slate:
(Prompt không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Slate không bắn một prompt vào một model. Nó quay một graph lên.

Một nút viết hàm.
Một nút khác viết bài kiểm xác minh.
Một nút thứ ba chạy cả hai.
Một nút thứ tư chấm xem các đầu ra có khớp không.
Nếu không khớp, graph vòng lại với chỗ lệch cụ thể làm phản hồi. Nó cứ đi tới khi một model chấm nhỏ, riêng, xác nhận mục tiêu đã xong.
Đây là mô thức maker checker trong một runtime. Maker không bao giờ tự chấm việc của chính maker.

/deepresearch - Các graph song song hóa nghiên cứu
Thử cái này trong Slate:
(Prompt không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Graph quay lên ở đây khác với /goal.

Nó là một fanout nghiên cứu song song.
Slate điều nhiều agent worker cùng lúc. Mỗi cái sở hữu một góc khác của câu hỏi.
Một cái đọc các bài gần đây. Một cái khác kiểm arXiv q fin. Một cái khác kéo dữ liệu từ thư viện Kenneth French. Một cái khác đối chiếu trích dẫn.
Tất cả báo về một orchestrator trung tâm tổng hợp các phát hiện.

Lý do /deepresearch quan trọng với bản build này là nó thể hiện đúng mô thức bạn cần cho việc dựng nhân tố.
Bảy agent nhân tố. Mỗi cái sở hữu một nhân tố khác. Tất cả chạy song song. Tất cả báo về một orchestrator trung tâm.
Đó là graph đa nhân tố, trừ các tác vụ đặc thù quant.
Hãy bỏ 30 phút chạy /goal và /deepresearch trên những câu hỏi bạn thực sự quan tâm. Đó là cách trực giác graph engineering hình thành.


Phần 3: Graph alpha đa nhân tố
Đầu tư đa nhân tố tách lợi nhuận cổ phiếu thành các động lực hệ thống cộng một phần dư. Phiên bản nền tảng là mô hình ba nhân tố Fama French, xuất bản năm 1993:
(Phương trình nằm trong hình của bài gốc, không có trong `plain_text`.)

R_i là lợi nhuận của cổ phiếu i. R_f là lãi suất phi rủi ro. R_m là lợi nhuận thị trường. SMB là phần thưởng quy mô. HML là phần thưởng giá trị.
Alpha α là cái mô hình không giải thích được. Phần dư đó là thứ bạn đang săn.
Carhart thêm động lượng năm 1997. Fama và French thêm khả năng sinh lời (RMW) và đầu tư (CMA) năm 2015.
Các quỹ đầu cơ hiện đại chạy một chồng bảy nhân tố. AQR, Two Sigma, Millennium, Bridgewater đều chạy các biến thể. Đây là bảy nhân tố quan trọng năm 2026.

Nhân tố 1: Market Beta.
Hồi quy lăn 60 tháng của lợi nhuận vượt trội cổ phiếu đối với lợi nhuận vượt trội thị trường.
Nhân tố 2: Size (SMB).
Small cap vượt trội large cap trên cơ sở đã điều chỉnh rủi ro.
Nhân tố 3: Value (HML).
Book-to-market cao vượt trội book-to-market thấp trên các chân trời dài.
Nhân tố 4: Momentum (MOM).
Những người thắng 12 tháng gần đây tiếp tục thắng trong 3 đến 12 tháng.
Nhân tố 5: Profitability (RMW).
Các nhà vận hành vững vượt trội các nhà vận hành yếu.
Nhân tố 6: Investment (CMA).
Tăng trưởng tài sản bảo thủ vượt trội sự mở rộng mạnh.
Nhân tố 7: Low Volatility.
Cổ phiếu biến động thấp kiếm lợi nhuận đã điều chỉnh rủi ro cao hơn lý thuyết dự đoán.
Mọi quỹ đều chạy một phiên bản của cái này. Builder solo không làm được vì nó cần một team nghiên cứu.
Graph engineering giải quyết điều đó. Mỗi nhân tố trở thành một nút.
Đây là toàn bộ graph. Tổng cộng mười một nút.
Các nút dựng nhân tố (chạy song song)
Nút 1: Market Beta Agent.
Chạy hồi quy lăn 60 tháng. Xuất một beta cho mọi cổ phiếu.
Nút 2: Size Agent.
Sắp theo vốn hóa. Tính spread nhỏ–lớn.
Nút 3: Value Agent.
Sắp theo book-to-market. Tính spread cao–thấp.
Nút 4: Momentum Agent.
Tính động lượng 12 trừ 1 tháng. Dựng MOM từ spread thập phân vị.
Nút 5: Profitability Agent.
Tính khả năng sinh lời gộp. Dựng RMW.
Nút 6: Investment Agent.
Tính tăng trưởng tài sản hàng năm. Dựng CMA.
Nút 7: Low Vol Agent.
Tính biến động thực hiện 60 ngày trượt. Dựng low vol từ spread thập phân vị.
Các nút phối hợp (chạy tuần tự)
Nút 8: The Validator.
Chạy thống kê t đã điều Newey West trên mỗi nhân tố. Bootstrap lấy mẫu lại 10.000 vòng. Giết mọi nhân tố có suy giảm in sample so với out of sample trên 30 phần trăm.
Chạy trên một model suy luận mạnh hơn. Maker không bao giờ xác minh việc của chính maker.
Nút 9: The Regime Auditor.
Cắt lịch sử 20 năm thành ba chế độ bằng một Hidden Markov Model trên biến động và lợi nhuận. Giết bất cứ thứ gì chỉ chạy được trong một chế độ.
Nút 10: The Portfolio Constructor.
Kết các nhân tố sống sót thành một danh mục long short dùng trọng số risk parity. Ép tính trung lập ngành, beta, và đô la.
Nút 11: The Risk Decomposer.
Hồi quy danh mục đối với bảy nhân tố cộng các nhân tố style và vĩ mô. Báo cáo alpha dư và thống kê t.
Chỉ các tín hiệu mà alpha dư sống sót qua tách nhân tố mới là alpha mới thật. Mọi thứ khác là style được đóng gói lại với thêm bước.
Mười một nút. Mỗi cái sở hữu một việc. Chúng chuyển đầu ra xuống graph.
Toàn bộ mô hình chạy trên một Slate Program đơn, bắn mỗi 24 giờ.

Phần 4: Cách xây từng bước
Đây là bản build đúng. Làm theo trong terminal của bạn.
Bước 1: Cài Slate
Mở terminal và chạy:
(Lệnh không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Slate là một gói npm toàn cục. Cài mất khoảng 30 giây.
Xác minh bằng:
(Lệnh không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)


Bước 2: Tạo thư mục dự án
Nghiên cứu đa nhân tố cần workspace riêng. File trạng thái, các bài kiểm nhân tố lịch sử, ảnh chụp danh mục đều sống ở đây.
(Lệnh không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Đừng chạy các dự án Slate khác từ cùng thư mục. Việc tách tên trạng thái là theo từng workspace.
Bước 3: Khởi chạy Slate
Gõ:
(Lệnh không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)


Bước 4: Kết nối các nhà cung cấp
Trong Slate, gõ:
(Lệnh không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Việc này mở màn hình cấu hình nhà cung cấp. Random Labs xác thực theo mặc định. Bạn cũng có thể kết nối OpenAI Codex và GitHub Copilot trực tiếp.

Điều hướng tới Codex bằng phím mũi tên và nhấn enter để xác thực. Gói đăng ký bạn đã có vẫn dùng được.
Bước 5: Kết nối các model
Trong Slate, gõ:
(Lệnh không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Bạn thấy mọi model có sẵn xuyên mọi nhà cung cấp đã kết nối. Random Labs host khoảng 90 model.

Bạn muốn hai bậc model.
Một bậc nhanh cho bảy agent dựng nhân tố. Claude Sonnet chạy được.
Một bậc suy luận mạnh hơn cho validator, regime auditor, và risk decomposer. Claude Opus chạy được.
Bước 6: Làm nóng với /goal và /deepresearch
Trước khi bạn phác Program của chính mình, hãy bỏ 30 phút với hai Program ví dụ đi kèm.
Đây là cách graph engineering thôi là khái niệm và bắt đầu trở thành trực giác.
Thử lệnh /goal này trong Slate:
(Prompt không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Hãy xem graph xòe ra thế nào. Hãy xem model chấm kiểm việc của model viết. Hãy xem chuyện gì xảy ra khi lần thử đầu thất bại.

Rồi thử lệnh /deepresearch này:
(Prompt không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Hãy xem fanout worker song song. Hãy xem orchestrator tổng hợp.

Hai lần chạy này cho bạn mô hình tinh thần cần có trước khi bạn viết Program của mình.
Bước 7: Phác Program đa nhân tố
Đây là bước quan trọng nhất. Bạn mô tả graph bằng tiếng thường và Slate phác nó cùng bạn.
Gõ đúng prompt này vào Slate:
(Prompt không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Slate không chỉ bắt đầu viết code. Nó đọc kỹ và hỏi các câu làm rõ.

Nguồn dữ liệu nào. Cửa sổ backtest nào. Universe nào. Bộ phân loại chế độ nào. Có dùng các mặc định ghi đè được không.

Bạn trả lời bằng tiếng thường. Slate viết JavaScript.
Bước 8: Xem lại sơ đồ graph
Khi Slate đã phác Program, nó vẽ một sơ đồ của graph.
Bạn không đọc code để hiểu cái gì sẽ chạy. Bạn đang nhìn cấu trúc phối hợp.
Bảy nút nhân tố chạy song song từ orchestrator. Một điểm đồng bộ. Bốn nút phối hợp tuần tự. Một bước bền. Một nút ngủ. Một vòng trở lại đỉnh.
Hãy hỏi Slate về sơ đồ trước khi bạn chạy bất cứ thứ gì:
Vì sao validator chạy trên Opus?
Chuyện gì xảy ra nếu momentum agent hết thời gian?
Trạng thái nào được giữ bền giữa các chu kỳ?
Điều gì khiến regime auditor từ chối một nhân tố?
Nếu bất kỳ câu trả lời nào làm bạn ngạc nhiên, hãy bảo Slate đổi graph.
Bước 9: Lưu và chạy
Khi sơ đồ khớp với điều bạn muốn, bảo Slate commit Program vào một file. Rồi chạy:
(Lệnh không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)

Ngay lúc bạn nhấn enter, Slate quay graph lên. Bảy agent nhân tố bắn song song.
Feature engineering chạy song song. Validation chạy trên model mạnh hơn.

Lần chạy đầu mất 15 đến 25 phút. Các lần chạy hàng ngày sau nhanh hơn vì file trạng thái đã giữ lịch sử.
Bước 10: Đặt ngân sách
Trong Slate, gõ:
(Lệnh không nằm trong `plain_text`; xem các khối `article.entities.code` ở cuối, theo thứ tự API.)


Việc này trần tổng chi mỗi lần chạy. Nếu một lần chạy tiến gần trần, Slate leo trước khi tiếp tục.
Bước 11: Debug khi nó gãy
Các Program thật gãy. Của tôi gãy ba lần trong hai tuần đầu.
Value agent bị chặn vì không diễn giải được các bảng cân đối không phải Mỹ. Tôi nói với Slate. Slate vá value agent để gồm một bước chuẩn hóa tiền tệ.
Momentum agent thỉnh thoảng trả về không tín hiệu nào sống sót trong các chế độ thù địch với động lượng. Tôi nói với Slate. Slate thêm một đường dự phòng nới cửa sổ lookback động lượng trong những chế độ đó.
Portfolio constructor đôi khi vi phạm tính trung lập ngành. Tôi nói với Slate. Slate thêm một bước chiếu để ép tính trung lập trước khi ghi danh mục.
Bạn không đuổi một stack trace. Bạn mô tả vấn đề với Slate. Slate vá nút.

Phần 5: Chuyện thực sự xảy ra khi tôi chạy nó
Đây là phần tôi không ngờ.
Tôi mô tả graph với Slate trong một đoạn. Slate kiểm các định danh model có sẵn trước, kích skill models, và chọn claude-sonnet-4.6 cho các agent nhanh và claude-opus-4.5 cho các giai đoạn phối hợp.
Rồi Slate phác toàn bộ Program trong một lượt. Không phải bản nháp thô. Toàn bộ JavaScript. Mười một nút được nối với nhau. Dựng nhân tố song song. Xác minh tuần tự. Bộ nhớ dùng chung trên filesystem với các thư mục lần chạy có dấu thời gian. Phân bổ ngân sách. Cả cái đó.

Slate không chỉ viết code rồi biến. Nó quay lại với ba quyết định cụ thể muốn tôi xác nhận trước khi chúng tôi chạy.

Quyết định 1: Model của portfolio constructor. Prompt phác của tôi nêu Opus cho validator, regime auditor, và risk decomposer, nhưng tôi không đặt tên model cho portfolio constructor. Slate mặc định nó sang Opus vì giai đoạn này là việc phân tích nặng, nhưng gắn cờ đó là một chỗ lật nếu tôi muốn Sonnet.
Quyết định 2: Phiên bản model. Slate dùng Sonnet và Opus ổn định hiện tại (4.6 và 4.5) và đề nghị nâng lên các phiên bản mới hơn nếu tôi thích.
Quyết định 3: Việc thi hành ngân sách. Cái này làm tôi ngạc nhiên. Slate nói rõ trần 30 đô mỗi lần chạy chỉ là khuyến nghị, không phải một công tắc giết cứng. Không có primitive đo chi phí thời gian thực, nên ngân sách được thi hành như một trần đã nêu cộng chi phí tự báo cáo được cộng và gắn cờ. Nếu tôi muốn một lần abort cứng giữa chừng, Slate đề nghị thiết kế điều đó một cách tường minh.
Lần gọi ra thứ ba đó là lý do tôi tin công cụ này. Hầu hết khung agent sẽ lặng lẽ giả vờ ngân sách đã được thi hành. Slate nói đúng với tôi lớp thi hành nào nó thực sự cung cấp được.
Tôi xác nhận cả ba mặc định, đổi tên Program thành multifactor-research-pipeline và bảo Slate commit nó.
Rồi tôi nhấn chạy.

Bảy agent nhân tố bắn ngay. Mỗi cái hiện trong terminal với ID subagent riêng và đồng hồ trạng thái.
Slate xác nhận lần chạy bằng tiếng thường:
"It's running in the background as multifactor-pipeline, starting with the seven factor agents in parallel on Sonnet, then the validator → regime → portfolio → risk sequence on Opus, with defaults (./research-memory, $30 budget, the three gates, perpetual 24-hour loop)."

Bản dịch: "Nó đang chạy nền dưới tên multifactor-pipeline, bắt đầu với bảy agent nhân tố song song trên Sonnet, rồi chuỗi validator → regime → portfolio → risk trên Opus, với các mặc định (./research-memory, ngân sách 30 đô, ba cổng, vòng 24 giờ vĩnh viễn)."
Dòng đơn đó nắm vì sao graph thắng script.
Tôi không viết code phối hợp. Tôi không đuổi stack trace. Tôi không dán API vào nhau. Tôi mô tả graph bằng tiếng thường, trả lời ba câu thiết kế, và Slate xây nó.
Mọi thứ đều ghi đè được lúc khởi chạy. Khoảng cách, ngân sách, ngưỡng cổng, model, vị trí bộ nhớ, và một trần maxRuns nếu bạn không muốn graph chạy mãi.
Đây là toàn bộ Program mà Slate đã viết cho tôi. Hãy nghiên cứu nó, nhưng đừng chép nguyên văn. Của bạn sẽ trông hơi khác tùy câu trả lời bạn đưa cho các câu làm rõ của Slate.
(Chương trình đầy đủ không nằm trong `plain_text` hay `article.entities.code`; có thể nằm trong hình của bài gốc. Không bịa code.)

Phần 6: Chuyện xảy ra mỗi 24 giờ
Lúc 3 giờ sáng theo giờ của bạn, graph thức.
Bảy agent nhân tố bắn song song. Mỗi cái kéo 24 giờ dữ liệu giá và cơ bản mới nhất. Cập nhật chuỗi thời gian nhân tố của nó. Chuyển cho validator.
Validator chạy các kiểm t Newey West. Bootstrap 10.000 mẫu. Giết bất cứ thứ gì thất bại out of sample.
Chỉ bước này thôi đã từ chối khoảng 80 phần trăm những gì trông hứa hẹn trên backtest đầu tiên.
Regime auditor lấy những gì sống sót. Cắt lịch sử bằng HMM. Tính lại Sharpe mỗi chế độ.
Một nhân tố chỉ chạy được trong một chế độ không phải alpha. Nó là beta đối với chế độ đó, được mặc thành alpha.
Portfolio constructor lấy các nhân tố sống sót. Dựng danh mục long short với các ràng buộc trung lập được ép.
Risk decomposer lấy danh mục. Hồi quy nó đối với bộ nhân tố style và vĩ mô rộng.
Nếu thống kê t của alpha dư trên 2,5, tín hiệu sống sót. Nếu không, ngày được ghi là không tín hiệu và graph ngủ tới ngày mai.
Mỗi sáng bạn thức dậy với một tin Slack. Hoặc bạn có một tín hiệu có thể giao dịch. Hoặc bạn có bằng chứng đã ghi rằng hôm nay là nhiễu.
Cả hai kết quả đều hữu ích. Không cái nào đòi bạn phải ở bàn phím.
Đây là hình dạng một mô hình alpha đa nhân tố tự chạy năm 2026.


Blueprint
Nếu bạn không nhớ gì khác, hãy nhớ bảy nước này theo thứ tự.
1. Hiểu tiến trình. Prompt trở thành loop. Loop trở thành swarm. Swarm trở thành graph.
2. Biết các nhân tố của bạn. Thị trường, quy mô, giá trị, động lượng, khả năng sinh lời, đầu tư, biến động thấp. Bảy nhân tố. Mỗi cái trở thành một nút.
3. Thiết kế mười một nút. Bảy agent nhân tố song song. Bốn agent phối hợp tuần tự. Vẽ graph trước khi viết một dòng code.
4. Dùng các model khác cho các nút khác. Sonnet cho dựng nhân tố. Opus cho xác minh và tách. Maker không bao giờ xác minh maker.
5. Ép các quy tắc cứng. Thống kê t Newey West trên 2,5. Bootstrap 10.000 vòng. Độ vững chế độ xuyên ba trạng thái HMM. Thống kê t alpha dư trên 2,5.
6. Làm nóng với /goal và /deepresearch. Trực giác graph engineering tới từ việc xem các graph, không phải từ việc đọc về chúng.
7. Để nó cộng dồn. Tháng một là tìm bug. Tháng hai là tinh nhân tố. Tới tháng ba, graph của bạn sinh các tín hiệu bạn thực sự có thể giao dịch.

Giờ thì đi xây nó
Cài Slate tối nay. Khởi chạy. Chạy /goal trên một câu hỏi quant thật. Chạy /deepresearch trên một nhân tố bạn tò mò.
Rồi phác Program của chính bạn với đúng prompt từ Bước 6. Xem lại sơ đồ. Chạy nó. Đặt ngân sách 30 đô.
Tới giờ này tuần sau bạn sẽ có graph đa nhân tố tự chạy đầu tiên.
Tới giờ này tháng sau bạn sẽ có tín hiệu giao dịch được đầu tiên sống sót qua cả mười một nút.
Đó là giao dịch. Một cuối tuần setup cho một hệ thống nghiên cứu cộng dồn không bao giờ ngủ.
Giờ thì đi xây nó.
Nếu bạn kẹt ở bất kỳ phần nào của bản build, DM tôi ở đây.

Bạn tìm Slate tại http://randomlabs.ai/rr.
Follow @wearerandomlabs nếu bạn muốn thấy mọi khả năng họ ship. /goal và /deepresearch là hai Program đầu. Chúng sẽ không phải những cái cuối.

### Khối code / prompt của article được quote (`article.entities.code`, không nằm trong plain_text; giữ nguyên thứ tự API)

#### Khối 1 (language: plaintext)

```plaintext
/deepresearch what does the latest academic research say about the Fama-French five factor model out of sample performance in emerging markets from 2015 to 2026
```

Bản dịch: `/deepresearch nghiên cứu học thuật mới nhất nói gì về hiệu suất out of sample của mô hình năm nhân tố Fama-French trên các thị trường mới nổi từ 2015 tới 2026`

#### Khối 2 (language: bash)

```bash
slate
```

Bản dịch: lệnh khởi chạy `slate`.

#### Khối 3 (language: bash)

```bash
/models
```

Bản dịch: lệnh `/models` trong Slate.

#### Khối 4 (language: bash)

```bash
npm i -g @randomlabs/slate
```

Bản dịch: cài gói npm toàn cục `@randomlabs/slate`.

#### Khối 5 (language: plaintext)

```plaintext
draft me a program that runs seven multi-factor research agents in parallel:
market beta, size, value, momentum, profitability, investment, and low-volatility.
After all seven complete, run a validator, a regime auditor, a portfolio
constructor, and a risk decomposer in sequence. Use Claude Sonnet for the seven
factor agents and Claude Opus for validator, regime auditor, and risk decomposer.
Run the whole pipeline every 24 hours. Use file system as memory. Set a budget
of $30 per run. Enforce Newey-West t-stat above 2.5, bootstrap 10,000 iterations,
and reject any factor with in-sample versus out-of-sample Sharpe degradation
above 30 percent.
```

Bản dịch: `hãy phác cho tôi một program chạy bảy agent nghiên cứu đa nhân tố song song: market beta, size, value, momentum, profitability, investment, và low-volatility. Sau khi cả bảy xong, chạy một validator, một regime auditor, một portfolio constructor, và một risk decomposer tuần tự. Dùng Claude Sonnet cho bảy agent nhân tố và Claude Opus cho validator, regime auditor, và risk decomposer. Chạy cả pipeline mỗi 24 giờ. Dùng hệ thống file làm bộ nhớ. Đặt ngân sách 30 đô mỗi lần chạy. Ép thống kê t Newey-West trên 2,5, bootstrap 10.000 vòng, và từ chối mọi nhân tố có suy giảm Sharpe in-sample so với out-of-sample trên 30 phần trăm.`

#### Khối 6 (language: plaintext)

```plaintext
/goal write a Python function that computes Fama-MacBeth cross sectional regression coefficients and verify it matches the empiricalfin package on 20 years of monthly return data
```

Bản dịch: `/goal viết một hàm Python tính các hệ số hồi quy chéo Fama-MacBeth và xác minh nó khớp gói empiricalfin trên 20 năm dữ liệu lợi nhuận tháng`

#### Khối 7 (language: bash)

```bash
slate --version
```

Bản dịch: kiểm tra phiên bản `slate`.

#### Khối 8 (language: bash)

```bash
/providers
```

Bản dịch: lệnh `/providers` trong Slate.

#### Khối 9 (language: plaintext)

```plaintext
/goal implement a Newey-West adjusted t-statistic function in Python and verify it matches the statsmodels implementation on ten random return series
```

Bản dịch: `/goal triển khai một hàm thống kê t đã điều Newey-West bằng Python và xác minh nó khớp bản triển khai của statsmodels trên mười chuỗi lợi nhuận ngẫu nhiên`

#### Khối 10 (language: plaintext)

```plaintext
/deepresearch what does the academic literature say about the profitability factor RMW versus the quality factor as defined by MSCI and how do they differ empirically from 2015 to 2026
```

Bản dịch: `/deepresearch văn liệu học thuật nói gì về nhân tố khả năng sinh lời RMW so với nhân tố quality như MSCI định nghĩa, và chúng khác nhau thực nghiệm thế nào từ 2015 tới 2026`

#### Khối 11 (language: bash)

```bash
mkdir ~/projects/multifactor-alpha
cd ~/projects/multifactor-alpha
```

Bản dịch: tạo rồi vào thư mục dự án `~/projects/multifactor-alpha`.

#### Khối 12 (language: plaintext)

```plaintext
/budget $30/run
```

Bản dịch: `/budget 30 đô mỗi lần chạy`.

#### Khối 13 (language: bash)

```bash
slate run multifactor-alpha.js
```

Bản dịch: chạy Program `multifactor-alpha.js` bằng Slate.

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 4096x1638, nguồn: https://pbs.twimg.com/media/HN0qI8TaEAAVyg_?format=jpg&name=orig
- `quoted_image_02.jpg` — 3014x1884, nguồn: https://pbs.twimg.com/media/HN0bfUUbYAAu7vX?format=jpg&name=orig
- `quoted_image_03.jpg` — 2778x710, nguồn: https://pbs.twimg.com/media/HN0bBf3aAAA1-yb?format=jpg&name=orig
- `quoted_image_04.jpg` — 3002x1052, nguồn: https://pbs.twimg.com/media/HN2xJJXacAA0AZ-?format=jpg&name=orig
- `quoted_image_05.jpg` — 1620x704, nguồn: https://pbs.twimg.com/media/HN2yd0YboAAy4qb?format=jpg&name=orig
- `quoted_image_06.jpg` — 1972x722, nguồn: https://pbs.twimg.com/media/HN0YHsxbgAAylAX?format=jpg&name=orig
- `quoted_image_07.jpg` — 3024x1964, nguồn: https://pbs.twimg.com/media/HN0d0gUagAEW_RS?format=jpg&name=orig
- `quoted_image_08.jpg` — 3014x1694, nguồn: https://pbs.twimg.com/media/HN0cRkrbwAAxY3Y?format=jpg&name=orig
- `quoted_image_09.jpg` — 2556x700, nguồn: https://pbs.twimg.com/media/HN0URfnb0AAbPKg?format=jpg&name=orig
- `quoted_image_10.jpg` — 1672x941, nguồn: https://pbs.twimg.com/media/HN0YtpgbAAApwCP?format=jpg&name=orig
- `quoted_image_11.jpg` — 3024x1964, nguồn: https://pbs.twimg.com/media/HN0dZ2rbgAA4IFb?format=jpg&name=orig
- `quoted_image_12.jpg` — 3002x892, nguồn: https://pbs.twimg.com/media/HN2xRcVaIAAje1f?format=jpg&name=orig
- `quoted_image_13.jpg` — 1494x604, nguồn: https://pbs.twimg.com/media/HN0ePjEbsAEXSSU?format=jpg&name=orig
- `quoted_image_14.jpg` — 1672x941, nguồn: https://pbs.twimg.com/media/HN0Y8khaEAAPrmt?format=jpg&name=orig
- `quoted_image_15.jpg` — 1672x941, nguồn: https://pbs.twimg.com/media/HN0aIs1bMAAhjHC?format=jpg&name=orig
- `quoted_image_16.jpg` — 1200x694, nguồn: https://pbs.twimg.com/media/HN0RigEa4AA1798?format=jpg&name=orig
- `quoted_image_17.jpg` — 3002x1144, nguồn: https://pbs.twimg.com/media/HN2u3Pla8AAx4az?format=jpg&name=orig

## Video

- `video_01.mp4` — video, 1680x1080, 63.4s, bitrate 10368000. Nguồn: https://video.twimg.com/amplify_video/2080296376559349762/vid/avc1/1680x1080/KhnSwvqYhzA6wc7r.mp4
