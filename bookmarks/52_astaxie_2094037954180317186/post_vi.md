# Bài của Uber viết quá hay — một lối rõ để doanh nghiệp dùng Agent toàn diện mà vẫn kiểm soát chi phí

- **Tác giả:** astaxie (@astaxie)
- **Thời gian:** 2026-08-30 19:22:08 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/astaxie/status/2094037954180317186
- **ID:** 2094037954180317186
- **Tương tác (lúc tải):** likes: 1,019, reposts: 111, replies: 67, quotes: 0, bookmarks: 2,388, impressions: 532,970
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 52/99
- **Ngôn ngữ gốc:** zh
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Bài gốc tiếng Trung; X Article được quote tiếng Anh của Uber Engineering. Các hình (bốn tầng, phương trình chi phí, bảng chỉ số, một số bảng đo) không nằm trong `plain_text`; giữ chỗ và ghi chú, không bịa công thức. Các số liệu (70% PR, 7x, giảm 34%/52%, 24 triệu nút, v.v.) là lời của Uber, dịch nguyên, không xác minh. Danh sách tên trong lời cảm ơn giữ nguyên.


## Nội dung bài (bản dịch đầy đủ)

Bài này của Uber viết quá hay, đã chỉ cho nhiều doanh nghiệp một lối rõ để dùng Agent toàn diện mà chi phí vẫn kiểm soát được https://t.co/bKn7AbyfEX

## Bài được quote

- **Tác giả:** Uber Engineering (@UberEng)
- **Thời gian:** 2026-08-29 04:02:38 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/UberEng/status/2093444169037762840
- **ID:** 2093444169037762840
- **Loại:** X Article
- **Tiêu đề gốc:** Running a Software Factory Efficiently at Uber Scale
- **Tiêu đề dịch:** Chạy một nhà máy phần mềm hiệu quả ở quy mô Uber

### Nội dung X Article được quote (bản dịch đầy đủ)

Tác giả bài: @udaykiran

Giới thiệu
Các công cụ AI giờ được nhúng vào mọi giai đoạn phát triển phần mềm tại Uber. Hơn 70% pull request được quy cho các agent local hoặc trên mây. Các kỹ sư đã xây hơn 3.600 agent skill xuyên vòng đời phát triển phần mềm, và thực thi hơn 30.000 lần chạy agent skill mỗi ngày.
Tại hội nghị AI Engineer 2026, chúng tôi đã chia tầm nhìn về Software Factory cùng các khối xây và managed agent chúng tôi đang dựng xuyên vòng đời. Khi chúng tôi tiến trên tầm nhìn đó, một phần ngày càng lớn các phiên không do người khởi, mà do các managed agent tự động chịu review code, tự chữa thất bại CI, hoàn thành PR E2E kèm xác minh thị giác, phân loại cảnh báo on-call, debug các bug tới, và xử nhiều loại việc bảo trì code với review/leo của người.
Như hiện ở Hình 1, từ tháng 2 tới tháng 8 năm 2026, user hoạt động hàng tuần xuyên mọi sản phẩm agentic, xuyên mọi nhân viên (kỹ sư và không kỹ sư) tăng 7 lần, và các yêu cầu agentic hàng tuần tăng 9,4 lần. Trong lúc đó, tổng chi AI của chúng tôi tương đối ổn định từ tháng 4 nhờ các tối ưu trên toàn bộ.

Vì mức áp dụng, hỗn hợp khối việc, và các lần nâng model đều đổi liên tục, muốn tách được phần lợi tối ưu của chính chúng tôi nghĩa là phải giữ một model cố định, vì hành vi đổi với mỗi lần nâng và mỗi họ model. Chúng tôi đã làm vậy từ tháng 2 tới tháng 7: chi phí trên 1.000 lời gọi model giảm gần 34% so với đỉnh, và chi phí mỗi phiên giảm 52% so với đỉnh tháng 6.

Blog này đi qua cách chúng tôi nghĩ về nhà máy phần mềm: bốn tầng các phiên agent chạy trong đó, phương trình chi phí chúng tôi dùng để tách phần chi, cách chúng tôi đo từng hạng, và cách chúng tôi tối ưu các hạng đó xuyên mọi tầng.
Mọi chỉ số giá và nhà cung cấp trong so sánh này dựa trên thông tin công khai, với các lợi về hiệu quả chi phí tới từ việc định tuyến khối việc nội bộ của Uber thông minh hơn trong mức giá bậc chuẩn. Dù các mức giảm chi phí cụ thể chúng tôi đo là đặc thù môi trường của chúng tôi và kết quả của bạn có thể khác tùy codebase, quy mô team, và luồng agent, phương pháp benchmark việc thật và tối ưu cho độ chính xác cùng chi phí thì áp dụng phổ quát.
Nhà máy phần mềm và phương trình chi phí của nó
Bốn tầng dùng agent
Chúng tôi tổ chức việc dùng AI thành bốn tầng, từ chuyên biệt nhất tới tổng quát nhất. Như hiện ở Hình 3, tầng càng cao, chúng tôi càng có nhiều quyền kiểm soát chi phí, chất lượng, và lựa chọn model.
(Chi tiết bốn tầng nằm trong hình của bài gốc, không có trong `plain_text`.)

Phương trình chi phí
Xuyên bất kỳ tầng nào ở trên, chúng tôi có thể tách chi phí của một phiên agentic thành các hạng sau, những hạng chúng tôi có thể đo và tối ưu độc lập.
(Công thức nằm trong hình của bài gốc, không có trong `plain_text`.)

Hai hạng đầu đại diện cho mức áp dụng và mức gắn kết, những thứ chúng tôi muốn tiếp tục tăng xuyên toàn bộ cơ sở user, dù user dùng tương tác hay agent chịu việc hộ họ. Ba hạng giữa mang cơ hội tối ưu: phần việc agent tự làm cho chính nó, chồng lên yêu cầu mà kỹ sư thực sự đã đưa. Đó là nơi phần lớn nỗ lực của chúng tôi đi. Điều này gồm các cơ chế giúp agent lập kế hoạch nhanh hơn, giảm các lượt hoặc lỗi không muốn, tối ưu token đầu vào, và hơn thế.
Chúng tôi đo thế nào
Dưới đây là toàn bộ tập chỉ số chúng tôi theo dõi hàng tuần và hàng tháng, cho phép chúng tôi dự báo và lập kế hoạch nỗ lực ngắn hạn và dài hạn.
(Bảng chỉ số nằm trong hình của bài gốc, không có trong `plain_text`.)

Các đòn bẩy tối ưu
Trong các mục sau, chúng tôi nêu chi tiết các đòn bẩy then chốt đã dùng để tối ưu từng phần của phương trình chi phí. Một số đòn bẩy này tác động một hoặc nhiều hàng trong phương trình chi phí.

Tối ưu giá / token
Nhà cung cấp đặt giá token. Chúng tôi chọn model nào chạy khối việc nào. Xuyên mọi tầng managed agent, chúng tôi chọn model Pareto hiệu quả nhất cho khối việc đó. Với chúng tôi, Pareto hiệu quả nghĩa là chi phí/tác vụ hoàn thành, chất lượng đầu ra, và độ tin cậy của model.
Lựa chọn model dựa trên benchmark
Việc chọn model xảy ra trong bốn bước, giống nhau với mọi managed agent chúng tôi chạy.
Xây một benchmark từ việc thật của agent.
Chạy agent trên một harness phục vụ bất kỳ model nào, frontier hoặc open-weight, sau một giao diện.
Chuyển sang cái Pareto tối ưu, và cứ chuyển. Frontier dịch mỗi vài tuần.
Nhìn phía trước, chúng tôi liên tục tinh hiệu suất khối việc bằng cách tận dụng các insight đã được gom từ các managed agent để thử và triển khai các chiến lược định tuyến model khác nhau.
Ví dụ, chúng tôi dùng uReview, chịu AI review code cho mọi pull request. Chúng tôi xây benchmark của nó từ các pull request thật có bug đã biết và chấm chúng dễ, trung bình, và khó. Chúng tôi chấm precision, recall, và F1 đối với những bug đó, cộng chi phí mỗi lần review, độ trễ, timeout, và nhiễu. Như hiện ở Hình 5, việc đổi model đã cải thiện F1 đồng thời giảm rõ chi phí/PR. Trong hình, đường đứt là frontier Pareto. Mọi thứ nằm dưới và bên trái nó đều bị cái rẻ hơn hoặc tốt hơn đánh bại.

Dùng hàng nghìn PR đời thật xuyên các monorepo lớn, nội bộ chúng tôi cũng có một Uber SWE Benchmark chạy các model frontier và open-weight xuyên các loại tác vụ khác nhau. Chúng tôi dùng nó để thông tin việc chọn model xuyên mọi managed agent SDLC.
Lựa chọn model mặc định
Trong giao diện tương tác, đơn giá token vẫn cố định; tuy nhiên, bạn có thể quản lý có chiến lược việc phân bổ token xuyên các model. Hai thiết lập mặc định chủ yếu chi phối sự phân bổ này: model phiên ban đầu và model subagent.
Thiết lập mặc định subagent đã là đòn bẩy có tác động lớn nhất, và ý nghĩa của nó tiếp tục tăng. Tỷ lệ các phiên khởi subagent đã tăng đều khi khả năng model mới nhất cho phép điều phối đa agent hiệu quả hơn. Vì subagent làm các tác vụ được định rõ với đầu vào đã nêu, thường không đòi suy luận mức frontier, chúng tôi mặc định chúng sang một model yếu hơn, hiệu quả chi phí hơn, đồng thời vẫn cho phép ghi đè thủ công. Model chính chịu tách tác vụ và đánh giá trong khi các subagent thực thi việc.
Tối ưu token / lời gọi
Mỗi lượt gửi lại toàn bộ lịch sử hội thoại, ngữ cảnh dự án, và kết quả tool. Bất cứ thứ gì giảm payload mỗi lời gọi đều cộng dồn xuyên phiên.
Các mặc định
Mọi harness tương tác dùng một wrapper thống nhất cho quản lý cài đặt, cấu hình, xác thực, và khả năng thấy chi phí. Hai cấu hình mặc định chuẩn hóa trực tiếp giảm mức tiêu token mỗi lời gọi:
Việc làm gọn tự động được kích ở 400 nghìn token kể cả với các model cửa sổ ngữ cảnh 1 triệu: Ngưỡng này cân hiệu suất model với các đợt cache và chi phí token đầu vào lặp lại. Các phép đo của chúng tôi cho thấy một mức giảm có ý nghĩa ở token đầu vào mỗi lời gọi trên toàn đội.
Effort suy luận mặc định là Medium: Token đầu ra, gồm cả token suy luận nội bộ, được tính ở bội số của giá token đầu vào trên các model chính; điều chỉnh chính sách này trực tiếp giảm chi ở hạng token đắt nhất. Với một hạng lớn các tác vụ, suy luận Medium đạt một sự cân tốt giữa chi phí và chất lượng.
Chiến lược prompt cache
Chiến lược prompt cache của chúng tôi được dẫn bởi kinh tế đọc và ghi prompt cache của nhà cung cấp. Vì mỗi lượt truyền lại toàn bộ lịch sử hội thoại, việc cache ngữ cảnh đứng trước tránh phải trả đủ giá lặp lại, giảm các lần đọc sau xuống chỉ còn 0,1 lần mức giá token đầu vào chuẩn. Tuy nhiên phí ghi thì khác: mục cache 5 phút tốn 1,25 lần, trong khi mục 1 giờ tốn 2 lần. Việc chọn TTL (Time-to-Live) tối ưu vì thế phụ thuộc vào độ dài các khoảng trống giữa các lượt. Các lựa chọn TTL có sẵn gồm 5 phút và 1 giờ từ Anthropic®, cùng 30 phút từ OpenAI®.

Vì kỹ sư thường để các phiên tương tác đứng yên hơn 5 phút, chúng tôi đã chuyển từ TTL mặc định 5 phút sang cửa sổ 1 giờ. Những khoảng đứng yên thường xuyên đó trước đây làm mất hiệu lực prefix cache, buộc phải dựng lại ngữ cảnh với giá đầy đủ rất đắt. Sub-agent, ngược lại, giữ TTL cache 5 phút vì trọng tâm thực thi của chúng giới hạn ở các tác vụ đơn, sống ngắn.
Thực thi MCP tool qua shell
Tại Uber, mọi tương tác MCP (Model Context Protocol) được định tuyến qua một cổng thống nhất. Điểm vào đơn này bao hơn 1.000 MCP server xuyên MCP SaaS nội bộ và bên thứ ba, cho phép xác thực tập trung và thi hành chính sách.
Tuy nhiên, MCP chuẩn nạp mọi schema tool trực tiếp vào mọi phiên, bất kể kỹ sư có bao giờ gọi chúng trong phiên đó hay không. Ví dụ, với hơn 100 tool được cài, việc nạp trước này thêm khoảng 50–70 nghìn token chi phí schema vào prompt ban đầu, rồi được gửi lại mỗi lượt ngữ cảnh.

Để xử lý sự phình ngữ cảnh này, chúng tôi đưa vào hai cơ chế tối ưu bổ sung cho nhau:
Phân giải tool CLI: Thay tích hợp MCP trực tiếp bằng cách cho model thực thi một lệnh shell. CLI phân giải và gọi tool cần đối với cổng một cách động lúc gọi, loại schema Uber MCP khỏi ngữ cảnh phiên. Tất cả hơn 1.000 MCP tool từ cổng MCP nội bộ được chiếu thành các lệnh CLI.
Tìm tool: Scale tới hàng nghìn tool bằng cách cho model tìm catalog tool và chỉ nạp các tool cần khi cần. Cách này giảm phình ngữ cảnh, thường giảm mức dùng token cho định nghĩa tool, và giữ độ chính xác lựa chọn cao dù thư viện tool sẵn có mở rộng, ngăn suy giảm gắn với các bộ tool lớn.
Code-Mode
Khi tool gọi hàm trực tiếp như lệnh shell, model có thể gom nhiều hành động trong một script. Việc gom này đặc biệt có lợi với các giao thức tool nói nhiều. Dưới các luồng MCP chuẩn, mỗi hành động đòi một lượt model riêng để phát một yêu cầu, nạp phản hồi thô vào cửa sổ ngữ cảnh, và xử lý kết quả tuần tự. Ví dụ, thực thi một truy vấn SQL đòi gửi yêu cầu, hỏi trạng thái 2 đến 5 lần, và lấy đầu ra. Code-mode làm gọn cả luồng này thành một vòng Python tự động, giữ việc hỏi trạng thái trung gian ra khỏi ngữ cảnh đang hoạt động của model. Như hiện ở Hình 8 bên trái, model tham gia vòng hỏi trạng thái, và mọi phản hồi đáp xuống ngữ cảnh của nó. Bên phải, vòng chạy trong một tiến trình con, và chỉ bản tóm tắt trở lại.

Chúng tôi đo việc này bằng cách chạy 5 truy vấn SQL giống nhau qua cả hai đường trong cùng một phiên:
(Bảng đo nằm trong hình của bài gốc, không có trong `plain_text`.)

Ba hàng đầu nêu phát hiện chính: ngay cả với các tập kết quả tối thiểu, xa dưới giới hạn kích thước phản hồi, code-mode giảm mức dùng token hơn 50%. Thay vì bỏ qua các payload dữ liệu lớn, các hiệu quả này tới từ việc loại chi phí thừa không cần, gồm khởi tạo schema, hỏi trạng thái nhiều lượt, và suy luận từng bước thừa.
Các luồng việc hàng loạt làm cộng dồn hiệu ứng, vì vòng lẽ ra là N lượt model trở thành một script và phần tiết kiệm cộng dồn lên hơn 90%. Bằng cách triển khai hơn 25 skill code-mode dựng sẵn cho các MCP server được truy cập nhiều nhất, chúng tôi bảo đảm các luồng chuẩn mặc định đi đường hiệu quả chi phí nhất.
MCP SaaS
Việc quản lý phần mềm bên thứ ba tỏ ra khó hơn rõ so với các server nội bộ. Nhà cung cấp thiết kế MCP server để mở toàn bộ khả năng sản phẩm vì họ không đoán trước được cách dùng cụ thể của khách. Ví dụ, một bộ workspace gom 49 tool vào một server, đòi khoảng 22 nghìn token schema, trong khi các nhà cung cấp nhắn tin và theo dõi dự án lần lượt ship 34 và 46 tool. Nạp hai hoặc ba server nhà cung cấp khiến agent mang nhiều chi phí schema hơn cả file đang được sửa, trước khi user kịp nhập một prompt.
Để xử lý việc này, chúng tôi định tuyến các MCP server SaaS qua cổng MCP bằng cùng cơ chế dùng cho MCP nội bộ. Chúng tôi cũng mở tất cả MCP này thành CLI mà bất kỳ bề mặt agentic nào cũng gọi được. Ngoài ra, chúng tôi soạn các skill riêng trong plugin code-mode cho mỗi server để đóng gói các luồng thường gặp. Điều này mở các luồng agentic hiệu quả xuyên nhiều nhà cung cấp SaaS.

Tối ưu lời gọi / lượt
Một agent không được gắn đất thất bại một cách chậm chứ không phải rẻ, liên tục gửi một cửa sổ ngữ cảnh đang phình để tìm thêm một chỗ nữa. Việc đưa thông tin giàu hơn ngay từ đầu vẫn là đòn bẩy đơn mạnh nhất để giảm chi phí tìm kiếm này.
Context Engineering
Xuyên hệ sinh thái codebase và dữ liệu rộng lớn của Uber, gồm hàng trăm triệu dòng code và hàng nghìn bảng, các agent tiêu phần lớn lượt để định vị thông tin chứ không phải sinh code. Để xử lý việc này, chúng tôi đã kỹ thuật hóa AI Context Graph: một mạng thống nhất chứa 24 triệu nút và 80 triệu cạnh, xuyên 86 kiểu nút và 117 kiểu cạnh. Nó tích hợp dữ liệu từ hơn 30 hệ thống nội bộ, gồm dịch vụ, team kỹ thuật, nhật ký sự cố, pull request, tài liệu thiết kế kiến trúc, lần triển khai, tập dữ liệu, và các truy vấn sử dụng bảng lịch sử, và cho bất kỳ agent nào truy vấn nó bằng ngôn ngữ tự nhiên.

Agent được gắn đất đã truy vấn việc dùng lịch sử, xác định bảng cụ thể được hơn 50 nhà phân tích dùng, và giao câu trả lời trong 38 giây. Ngược lại, agent không được gắn đất thiếu tầm nhìn vào bảng đó; nó bỏ 20 phút kiểm code dịch vụ, sinh 2 subagent, và đụng 3 lỗi trước khi kết luận sai rằng tập dữ liệu không truy vấn được.
Khả năng thấy và giáo dục
Các đòn bẩy ở đây là khả năng thấy và các vòng phản hồi giúp kỹ sư và agent hội tụ nhanh hơn.
Dòng trạng thái
Chúng tôi đặt một bộ đếm chi phí sống trong dòng trạng thái của harness, theo dõi chi sống mỗi harness và xuyên mọi harness cho mỗi user.

Khả năng thấy và các bậc chi
Để tránh áp trần cứng, chúng tôi triển khai theo dõi chi phí thời gian thực và các cú thúc tự động:
Bộ đếm sống trên statusline. Chi phí phiên đang chạy luôn hiện trong terminal.
Hồ harness. Một bậc dùng chung xuyên mọi harness tương tác, không phải ngân sách theo từng công cụ. Và các bậc riêng cho managed agent.
Cú thúc Slack. Cảnh báo ở 50/80/100% mức chi kỳ vọng để kỹ sư có thời gian lên kế hoạch.
Luồng duyệt dễ. Chữ ký của quản lý cho việc nâng bậc, lan truyền nhanh.
Skill kiểm chi phí và các tip. Một skill dashboard để tách chi phí theo yêu cầu và coaching trên dòng trạng thái sống.
Những cái này cho phép kỹ sư tự đánh giá ROI của tác vụ đồng thời giảm chi phí chạy mất kiểm soát.
Dashboard phân tích phiên
Dù dòng trạng thái nêu tổng chi của một phiên, nó thiếu tầm nhìn vào các yếu tố dẫn chi phí hoặc các bước hiệu quả có thể làm. Hướng dẫn chung đưa nguyên tắc mức cao, nhưng không đánh giá được từng luồng việc của developer. Dashboard phân tích phiên bắc cầu khoảng đó bằng cách kiểm trực tiếp các artifact phiên.
Được xây thẳng vào runtime, nó không cần setup hay xin vào. Việc chạy skill dashboard chi phí phân tích mọi trace phiên của user xuyên các sandbox local và mây từ xa, xuyên mọi harness họ dùng. Thay vì tạo một chỉ số gom, nó gắn cờ 16 mô thức xấu riêng biệt xuyên các phiên, ghép mỗi cái với tác động tài chính và một hướng sửa có mục tiêu. Một số hạng gồm:
Định tuyến model chưa tối ưu: Chạy các phiên nhiều lượt giản trên Opus mà Sonnet dễ dàng làm được.
Phình cửa sổ ngữ cảnh: Các payload MCP lớn (ví dụ, phản hồi 40KB) tồn tại trong ngữ cảnh và phát sinh thanh toán lặp ở các lượt sau.
Hiệu quả kém do hết hạn cache: Tiếp các phiên sau những khoảng nghỉ dài, nơi prompt cache đã hết hạn buộc phải dựng lại prefix với giá đầy đủ.
Chi phí khởi tạo prompt: Nạp trước 100.000 token chỉ dẫn hệ thống và định nghĩa tool trước khi có bất kỳ đầu vào nào từ user.

Tiếp theo là gì?
Các sáng kiến hiện đang tiến hành gồm:
Mở rộng đội managed agent: Với mọi agent mới, chúng tôi theo một lộ trình nhất quán: lập các chỉ số kết quả mục tiêu, lắp các benchmark đánh giá, và xác định một model Pareto-tối ưu. Cách có hệ thống này nhằm nâng mỗi giai đoạn SDLC lên cao hơn trên mô hình trưởng thành của nhà máy.
Định tuyến model động: Chúng tôi đang mở độ phủ benchmark xuyên nhiều ngôn ngữ lập trình, kho code, và các modality agent. Việc định tuyến model hiệu quả dựa nặng vào đánh giá toàn diện, vì khả năng model khác nhau rất rộng.
Làm sâu tích hợp context-graph: Chúng tôi đang mở khả năng truy vấn đồ thị xuyên một lựa chọn rộng hơn các agent tự chủ.
Tiến hóa phân tích phiên thành hướng dẫn developer thời gian thực: Bằng cách chuyển từ phát hiện mô thức xấu theo lô định kỳ sang giám sát trace liên tục, chúng tôi nhằm đưa các khuyến nghị hiệu quả cá nhân, thời gian thực, trực tiếp tới kỹ sư.
Cải thiện skill liên tục: Chúng tôi đang làm một cách tự động để ghi các vết xước từ các lần chạy agent skill và tự sinh các cập nhật skill từ các trace đã thu.

Kết luận
Việc quản lý và kìm chi phí coding AI đang tăng cũng là một thách thức kỹ thuật xử lý được. Bằng cách loại mức tiêu token lãng phí, không giá trị, thay vì chỉ dựa vào đơn giá thấp hơn hoặc hạ cấp tooling, chúng tôi đã scale mức dùng 7 lần đồng thời giảm đơn giá xuyên mọi chỉ số và cải thiện/giữ chất lượng đầu ra.
Sự chuyển chiến lược cốt lõi là đi từ các luồng developer tương tác sang các managed agent đầy đủ. Việc chuyển khối việc SDLC vào môi trường được quản lý cho toàn quyền kiểm soát định tuyến model, harness thực thi, và chi vận hành. Tối ưu một đội managed agent chuyên biệt, mỗi cái được ghép với các benchmark đánh giá riêng và một model Pareto hiệu quả, vốn hiệu quả chi phí và scale được hơn so với tối ưu từng phiên terminal xuyên hàng nghìn kỹ sư.
Lời cảm ơn
Đây là nỗ lực tập thể của nhiều kỹ sư đang xây những khối hiệu quả nhất để triển khai Software Factory ở quy mô Uber, đồng thời bảo đảm chúng tôi nhận ROI cho mọi token đã chi. Chúng tôi muốn cảm ơn đội cốt lõi tham gia các nỗ lực khác nhau xuyên Software Factory, được liệt kê ở đây: Abhishek Bhatia, Adam Huda, Aditya Patel, Alok Srivastava, Ameya Ketkar, Anil Purohit, Atakan Kandemir, Ben Chou, Brandon Barker, Danielle Yim, Deepanshu Mehndiratta, Gaurav Gill, Israel Marban, Jason Varbedian, Karen Xu, Lei Shi, Mager Mager, Meghana Somasundara, Peng Liu, Preet Inder, Qiushen Wang, Rush Tehrani, Shesh Patel, Shiven Tripathi, Shubham Gupta, Stas Khalup, Ting Chen, Tse-Shi Wang, Ty Smith, Vikram Hullukunte, Weiqiang Wang, Will Bond.
Cũng muốn cảm ơn Johannes Gehrke, Mattie Toia, Sumanth Sukumar, and Praveen Neppalli Naga vì sự lãnh đạo của họ.

Anthropic® là nhãn hiệu đã đăng ký của Anthropic PBC.
Claude Code™ và Claude® là nhãn hiệu của Anthropic, PBC.
OpenAI® và các logo của nó là nhãn hiệu đã đăng ký của OpenAI®.

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 1750x700, nguồn: https://pbs.twimg.com/media/HQ1LPdZasAAsgNT?format=jpg&name=orig
- `quoted_image_02.jpg` — 1524x750, nguồn: https://pbs.twimg.com/media/HQ1mSBhakAAEMpx?format=jpg&name=orig
- `quoted_image_03.png` — 1572x1290, nguồn: https://pbs.twimg.com/media/HQ1Rux0a4AEEblw?format=png&name=orig
- `quoted_image_04.png` — 1560x1186, nguồn: https://pbs.twimg.com/media/HQ1QrckawAACSTT?format=png&name=orig
- `quoted_image_05.jpg` — 1522x966, nguồn: https://pbs.twimg.com/media/HQ1ll9tbIAAvJLX?format=jpg&name=orig
- `quoted_image_06.jpg` — 1514x724, nguồn: https://pbs.twimg.com/media/HQ1mthGbgAAoz7D?format=jpg&name=orig
- `quoted_image_07.png` — 1094x1428, nguồn: https://pbs.twimg.com/media/HQ1d0cKaQAA8M73?format=png&name=orig
- `quoted_image_08.jpg` — 1472x744, nguồn: https://pbs.twimg.com/media/HQ1mDZzasAAPKJn?format=jpg&name=orig
- `quoted_image_09.jpg` — 1516x556, nguồn: https://pbs.twimg.com/media/HQ1lFqXbMAA58qf?format=jpg&name=orig
- `quoted_image_10.jpg` — 1518x552, nguồn: https://pbs.twimg.com/media/HQ1nFogagAAh5yy?format=jpg&name=orig
- `quoted_image_11.jpg` — 1290x348, nguồn: https://pbs.twimg.com/media/HQ1PdF3a8AAqUHN?format=jpg&name=orig
- `quoted_image_12.jpg` — 1334x412, nguồn: https://pbs.twimg.com/media/HQ1lz7paIAACkM0?format=jpg&name=orig
- `quoted_image_13.jpg` — 1478x554, nguồn: https://pbs.twimg.com/media/HQ1lY8pa0AArbuP?format=jpg&name=orig
- `quoted_image_14.jpg` — 1532x230, nguồn: https://pbs.twimg.com/media/HQ1nQaybsAA_Hju?format=jpg&name=orig
- `quoted_image_15.jpg` — 1258x600, nguồn: https://pbs.twimg.com/media/HQ1mfIPagAASfyo?format=jpg&name=orig
- `quoted_image_16.jpg` — 1532x564, nguồn: https://pbs.twimg.com/media/HQ1m6-ga4AAxR4d?format=jpg&name=orig
