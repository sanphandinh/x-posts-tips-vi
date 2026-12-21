# Vận hành một Nhà máy Phần mềm hiệu quả ở quy mô Uber

- **Tác giả:** Uber Engineering (@UberEng)
- **Thời gian:** 2026-08-29 04:02:38 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/UberEng/status/2093444169037762840
- **Loại:** quote-article

> Bài viết được @astaxie chia sẻ (quote) ngày 2026-08-30 19:22:08 (Asia/Saigon): https://x.com/astaxie/status/2094037954180317186

![Ảnh bìa](image_01.jpg)

Tác giả bài viết: @udaykiran

---

## Giới thiệu

Các công cụ AI giờ đã được tích hợp vào mọi giai đoạn phát triển phần mềm tại Uber. Hơn 70% pull request được ghi nhận là do agent cục bộ hoặc trên cloud tạo ra. Các kỹ sư đã xây dựng hơn 3.600 agent skill xuyên suốt vòng đời phát triển phần mềm, và thực thi hơn 30K lượt agent skill mỗi ngày.

Tại hội nghị AI Engineer 2026, chúng tôi đã chia sẻ [tầm nhìn của mình](https://youtu.be/17-YSUHo6Lk?si=EbqFAc2UwHX_3wSc) về Software Factory (Nhà máy Phần mềm) cùng các khối xây dựng và managed agent mà chúng tôi đang xây dựng xuyên suốt vòng đời. Khi chúng tôi tiến triển theo tầm nhìn đó, một tỷ trọng ngày càng lớn các session không còn do con người khởi tạo, mà do các managed agent tự động đảm nhiệm việc review code, tự sửa lỗi CI, hoàn thiện các PR E2E kèm kiểm tra trực quan, phân loại cảnh báo on-call, gỡ lỗi các bug mới đến, và xử lý nhiều tác vụ bảo trì code khác nhau với sự review/escalation của con người.

Như thể hiện trong Hình 1, từ tháng 2 đến tháng 8 năm 2026, số người dùng hoạt động hàng tuần trên tất cả các sản phẩm agentic trong toàn bộ nhân viên của chúng tôi (kỹ sư và nhân viên không phải kỹ sư) đã tăng 7x, và số request agentic hàng tuần tăng 9,4x. Trong khi đó, tổng chi tiêu AI của chúng tôi tương đối ổn định kể từ tháng 4 nhờ các tối ưu hóa trên mọi mặt.

![](image_02.jpg)

Vì mức độ ứng dụng, cơ cấu khối lượng công việc và các lần nâng cấp model đều liên tục thay đổi, để tách riêng hiệu quả tối ưu hóa của chính chúng tôi thì cần giữ cố định một model, bởi hành vi thay đổi theo mỗi lần nâng cấp và mỗi họ model. Chúng tôi đã làm vậy từ tháng 2 đến tháng 7: chi phí trên 1.000 request model giảm gần 34% so với đỉnh, và chi phí trên mỗi session giảm 52% so với đỉnh tháng 6.

![](image_03.jpg)

Bài blog này trình bày cách chúng tôi nhìn nhận nhà máy phần mềm của mình: bốn lớp mà các session agent chạy trong đó, phương trình chi phí chúng tôi dùng để phân rã chi tiêu, cách chúng tôi đo lường từng thành phần, và cách chúng tôi tối ưu các thành phần đó trên mọi lớp.

Mọi mức giá và chỉ số nhà cung cấp trong bài so sánh này đều dựa trên thông tin công khai, với hiệu quả chi phí đến từ việc định tuyến các khối lượng công việc nội bộ của Uber một cách thông minh hơn trong khuôn khổ định giá theo bậc tiêu chuẩn. Dù mức giảm chi phí cụ thể mà chúng tôi đo được là riêng cho môi trường của chúng tôi và kết quả của bạn có thể khác tùy codebase, quy mô đội ngũ và workflow agent, phương pháp luận benchmark công việc thật và tối ưu cho độ chính xác lẫn chi phí thì áp dụng được ở mọi nơi.

### Software Factory và phương trình chi phí của nó

Bốn lớp sử dụng agent

Chúng tôi tổ chức việc sử dụng AI thành bốn lớp, từ chuyên biệt nhất đến tổng quát nhất. Như thể hiện trong Hình 3, lớp càng cao, chúng tôi càng kiểm soát nhiều hơn về chi phí, chất lượng và việc lựa chọn model.

![](image_04.jpg)

Phương trình chi phí

Trên bất kỳ lớp nào ở trên, chúng tôi đều có thể phân rã chi phí của một session agentic thành các thành phần sau, mà chúng tôi có thể đo lường và tối ưu độc lập.

![](image_05.jpg)

Hai thành phần đầu tiên đại diện cho mức độ ứng dụng & tương tác, thứ chúng tôi muốn tiếp tục tăng trưởng trên toàn bộ cơ sở người dùng, dù người dùng dùng tương tác trực tiếp hay agent xử lý tác vụ thay họ. Ba thành phần ở giữa mang lại cơ hội tối ưu hóa: công việc agent tự làm cho chính nó, ngoài request mà kỹ sư thực sự đưa ra. Đó là nơi phần lớn nỗ lực của chúng tôi dồn vào. Điều này bao gồm các cơ chế giúp agent lập kế hoạch nhanh hơn, giảm các lượt đi không mong muốn hoặc lỗi, tối ưu input token, và nhiều thứ khác.

### Cách chúng tôi đo lường

Dưới đây là toàn bộ các chỉ số chúng tôi theo dõi hàng tuần và hàng tháng, giúp chúng tôi dự báo & lập kế hoạch cho các nỗ lực ngắn hạn và dài hạn.

![](image_06.jpg)

### Các đòn bẩy tối ưu hóa

Trong các phần tiếp theo, chúng tôi trình bày chi tiết các đòn bẩy chính chúng tôi đã dùng để tối ưu từng phần của phương trình chi phí. Một số đòn bẩy này tác động lên một hoặc nhiều hàng trong phương trình chi phí.

![](image_07.jpg)

### Tối ưu Giá / Token

Nhà cung cấp đặt giá token. Chúng tôi chọn model nào chạy khối lượng công việc nào. Trên tất cả các lớp managed agent của mình, chúng tôi chọn model hiệu quả Pareto nhất cho khối lượng công việc đó. Với chúng tôi, hiệu quả Pareto nghĩa là chi phí/tác vụ hoàn thành, chất lượng đầu ra và độ tin cậy của model.

Lựa chọn model dựa trên benchmark

Việc lựa chọn model diễn ra theo bốn bước, giống nhau cho mọi managed agent chúng tôi vận hành.

- Xây dựng một benchmark từ công việc thật của agent.

- Chạy agent trên một harness phục vụ được mọi model, frontier hay open-weight, qua một giao diện duy nhất.

- Chuyển sang bất cứ thứ gì tối ưu Pareto, và tiếp tục chuyển. Frontier dịch chuyển mỗi vài tuần.

Nhìn về phía trước, chúng tôi liên tục tinh chỉnh hiệu năng khối lượng công việc bằng cách tận dụng các insight tổng hợp từ các managed agent của mình để thử nghiệm và triển khai nhiều chiến lược định tuyến model khác nhau.

Ví dụ, chúng tôi dùng uReview, hệ thống xử lý review code bằng AI cho mọi pull request. Chúng tôi xây dựng benchmark của nó từ các pull request thật có bug đã biết và chấm độ khó dễ, trung bình và khó. Chúng tôi chấm precision, recall và F1 so với các bug đó, cộng với chi phí mỗi lượt review, độ trễ, timeout và nhiễu. Như thể hiện trong Hình 5, việc đổi model đã cải thiện F1 của chúng tôi đồng thời giảm mạnh chi phí/PR. Trong hình, đường đứt nét là biên Pareto. Mọi thứ nằm dưới và bên trái nó đều bị đánh bại bởi thứ gì đó rẻ hơn hoặc tốt hơn.

![](image_08.jpg)

Sử dụng hàng nghìn PR thực tế trên các monorepo lớn của mình, nội bộ chúng tôi còn có một Uber SWE Benchmark chạy các model frontier và open-weight trên nhiều loại tác vụ khác nhau. Chúng tôi dùng nó để định hướng lựa chọn model trên tất cả các agent quản lý SDLC của mình.

Lựa chọn model mặc định

Trong giao diện tương tác, chi phí đơn vị token vẫn cố định; tuy nhiên, bạn có thể quản lý chiến lược phân bổ token giữa các model. Hai thiết lập mặc định chủ yếu chi phối sự phân bổ này: model của session ban đầu và model của subagent.

Thiết lập mặc định cho subagent đã chứng tỏ là đòn bẩy có tác động lớn nhất, và tầm quan trọng của nó tiếp tục tăng. Tỷ lệ session khởi tạo subagent đã tăng đều đặn khi khả năng của các model mới nhất cho phép điều phối đa agent hiệu quả hơn. Vì subagent thực hiện các tác vụ được định nghĩa rõ với đầu vào xác định, thường không cần suy luận ở mức frontier, chúng tôi mặc định cho chúng một model yếu hơn, hiệu quả chi phí hơn, đồng thời vẫn cho phép ghi đè thủ công. Model chính xử lý việc phân rã và đánh giá tác vụ, còn subagent thực thi công việc.

### Tối ưu Token / Request

Mỗi lượt đều gửi lại toàn bộ lịch sử hội thoại, ngữ cảnh dự án và kết quả công cụ. Bất cứ thứ gì giảm payload mỗi request đều cộng dồn qua cả session.

Các thiết lập mặc định

Mọi harness tương tác đều dùng một wrapper thống nhất cho việc quản lý cài đặt, cấu hình, xác thực và khả năng nhìn thấy chi phí. Hai cấu hình mặc định được chuẩn hóa trực tiếp giảm lượng token tiêu thụ mỗi request:

- Compaction tự động được kích hoạt ở 400k token ngay cả với các model có context window 1M: Ngưỡng này cân bằng hiệu năng model với các đợt bùng nổ cache và chi phí input token lặp lại. Các đo lường của chúng tôi cho thấy mức giảm đáng kể input token mỗi request trên toàn bộ đội ngũ.

- Reasoning effort mặc định ở mức Medium: Output token, bao gồm cả token suy luận nội bộ, được tính phí gấp nhiều lần input token trên các model chính; điều chỉnh chính sách này trực tiếp giảm chi tiêu ở hạng mục token đắt nhất. Với một nhóm lớn các tác vụ, suy luận Medium đạt cân bằng tốt giữa chi phí và chất lượng.

Chiến lược prompt caching

Chiến lược prompt caching của chúng tôi được dẫn dắt bởi kinh tế học của việc đọc và ghi prompt cache của nhà cung cấp. Vì mỗi lượt truyền lại toàn bộ lịch sử hội thoại, việc cache ngữ cảnh trước đó tránh phải trả toàn bộ chi phí lặp đi lặp lại, giảm các lần đọc tiếp theo xuống chỉ còn 0,1x mức giá input token tiêu chuẩn. Tuy nhiên, phí ghi cache cao hơn thì khác nhau: mục cache 5 phút tốn 1,25x, trong khi mục 1 giờ tốn 2x. Do đó, chọn TTL (Time-to-Live) tối ưu phụ thuộc vào độ dài khoảng trống giữa các lượt. Các lựa chọn TTL khả dụng gồm 5 phút và 1 giờ từ Anthropic®, cùng với 30 phút từ OpenAI®.

![](image_09.jpg)

Vì các kỹ sư thường để session tương tác nhàn rỗi hơn 5 phút, chúng tôi đã chuyển từ TTL mặc định 5 phút sang cửa sổ 1 giờ. Những khoảng trống nhàn rỗi thường xuyên này trước đây làm mất hiệu lực prefix cache, buộc phải xây dựng lại ngữ cảnh với giá đầy đủ tốn kém. Ngược lại, sub-agent giữ TTL cache 5 phút vì trọng tâm thực thi của chúng giới hạn ở các tác vụ đơn lẻ, ngắn hạn.

Thực thi công cụ MCP qua shell

Tại Uber, mọi tương tác MCP (Model Context Protocol) đều được định tuyến qua một gateway thống nhất. Điểm vào duy nhất này bao gồm hơn 1.000 MCP server trên các MCP nội bộ và SaaS bên thứ ba, cho phép xác thực và thực thi chính sách tập trung.

Tuy nhiên, MCP tiêu chuẩn nạp mọi schema công cụ trực tiếp vào mỗi session, bất kể kỹ sư có bao giờ gọi chúng trong session đó hay không. Ví dụ, với hơn 100 công cụ được cài, việc nạp trước này cộng thêm khoảng 50K-70K token chi phí schema vào prompt ban đầu, rồi sau đó được gửi lại ở mọi lượt ngữ cảnh.

![](image_10.jpg)

Để xử lý tình trạng phình ngữ cảnh này, chúng tôi giới thiệu hai cơ chế tối ưu bổ trợ cho nhau:

- Phân giải công cụ qua CLI: Thay thế tích hợp MCP trực tiếp bằng cách cho phép model thực thi một lệnh shell. CLI phân giải và gọi công cụ cần thiết tới gateway một cách động tại thời điểm gọi, loại bỏ schema MCP của Uber khỏi ngữ cảnh session. Mọi công cụ MCP 1K+ từ gateway MCP nội bộ của chúng tôi đều được chiếu thành các lệnh CLI.

- Tìm kiếm công cụ: Mở rộng tới hàng nghìn công cụ bằng cách cho phép model tìm trong danh mục công cụ và chỉ nạp các công cụ cần thiết theo nhu cầu. Cách này giảm thiểu phình ngữ cảnh, thường giảm lượng token dùng cho định nghĩa công cụ, và duy trì độ chính xác lựa chọn cao ngay cả khi thư viện công cụ khả dụng mở rộng, ngăn sự suy giảm đi kèm với các bộ công cụ lớn.

Code-Mode

Khi các công cụ gọi hàm trực tiếp dưới dạng lệnh shell, model có thể gộp nhiều hành động trong một script duy nhất. Việc gộp này đặc biệt có lợi cho các giao thức công cụ nhiều lượt qua lại. Theo workflow MCP tiêu chuẩn, mỗi hành động cần một lượt model riêng để phát request, nạp phản hồi thô vào context window và xử lý kết quả tuần tự. Chẳng hạn, thực thi một truy vấn SQL duy nhất cần gửi request, polling trạng thái 2 đến 5 lần và lấy đầu ra. Code-mode hợp lý hóa toàn bộ luồng này thành một vòng lặp Python tự động, giữ việc polling trung gian ngoài ngữ cảnh hoạt động của model. Như thể hiện trong Hình 8 ở bên trái, model tham gia vào vòng polling, và mọi phản hồi đều rơi vào ngữ cảnh của nó. Ở bên phải, vòng lặp chạy trong một subprocess, và chỉ bản tóm tắt được trả về.

![](image_11.jpg)

Chúng tôi đo điều này bằng cách chạy 5 truy vấn SQL giống hệt nhau qua cả hai đường trong cùng một session:

![](image_12.jpg)

Ba hàng đầu tiên làm nổi bật phát hiện chính: ngay cả với các tập kết quả tối thiểu, thấp hơn nhiều so với giới hạn kích thước phản hồi, code-mode giảm lượng token sử dụng hơn 50%. Thay vì bỏ qua các payload dữ liệu lớn, những hiệu quả này đến từ việc loại bỏ chi phí thừa không cần thiết, bao gồm khởi tạo schema, polling nhiều lượt và suy luận từng bước dư thừa.

Các workflow khối lượng lớn làm hiệu ứng cộng dồn, vì vòng lặp vốn sẽ là N lượt model trở thành một script và khoản tiết kiệm cộng dồn lên hơn 90%. Bằng cách triển khai hơn 25 code-mode skill dựng sẵn cho các MCP server được truy cập nhiều nhất, chúng tôi đảm bảo các workflow tiêu chuẩn mặc định đi theo đường hiệu quả chi phí nhất.

Các MCP SaaS

Quản lý phần mềm bên thứ ba hóa ra khó hơn đáng kể so với các server nội bộ của chúng tôi. Các nhà cung cấp thiết kế MCP server để phơi bày toàn bộ khả năng sản phẩm vì họ không thể lường trước cách dùng cụ thể của khách hàng. Chẳng hạn, một bộ ứng dụng workspace gộp 49 công cụ vào một server duy nhất, cần ~22K token schema, trong khi các nhà cung cấp nhắn tin và theo dõi dự án lần lượt đóng gói 34 và 46 công cụ. Nạp hai hoặc ba server của nhà cung cấp khiến agent phải mang nhiều chi phí schema hơn cả file đang được sửa, trước cả khi người dùng nhập prompt.

Để xử lý việc này, chúng tôi định tuyến các MCP server SaaS qua gateway MCP của mình bằng cùng cơ chế như với MCP nội bộ. Chúng tôi cũng phơi bày mọi MCP này dưới dạng CLI mà bất kỳ bề mặt agentic nào cũng gọi được. Ngoài ra, chúng tôi viết các skill chuyên dụng trong plugin code-mode của mình cho từng server để đóng gói các workflow phổ biến. Điều này mở khóa các workflow agentic hiệu quả trên nhiều nhà cung cấp SaaS.

![](image_13.jpg)

Tối ưu Request / Lượt

Một agent không có căn cứ (ungrounded) thất bại chậm chạp thay vì rẻ, liên tục gửi một context window ngày càng phình để tìm thêm một vị trí nữa. Cung cấp thông tin phong phú hơn ngay từ đầu vẫn là đòn bẩy mạnh nhất duy nhất để giảm chi phí tìm kiếm này.

Kỹ thuật ngữ cảnh (Context Engineering)

Trên codebase và hệ sinh thái dữ liệu rộng lớn của Uber, gồm hàng trăm triệu dòng code và hàng nghìn bảng, agent dành phần lớn số lượt của chúng để định vị thông tin thay vì tạo code. Để xử lý việc này, chúng tôi đã thiết kế AI Context Graph: một mạng lưới thống nhất chứa 24 triệu node và 80 triệu cạnh trên 86 loại node và 117 loại cạnh [ghi chú dịch: nguyên văn "across 86 nodes and 117 edge types", có thể ý là 86 loại node]. Nó tích hợp dữ liệu từ hơn 30 hệ thống nội bộ, bao gồm service, đội ngũ kỹ thuật, log sự cố, pull request, tài liệu thiết kế kiến trúc, deployment, dataset và các truy vấn lịch sử sử dụng bảng, và cho phép bất kỳ agent nào truy vấn nó bằng ngôn ngữ tự nhiên.

![](image_14.jpg)

Agent có căn cứ đã truy vấn lịch sử sử dụng, xác định được bảng cụ thể được hơn 50 nhà phân tích dùng, và đưa ra đáp án trong 38 giây. Ngược lại, agent không có căn cứ không nhìn thấy bảng đó; nó dành 20 phút kiểm tra code service, tạo 2 subagent và gặp 3 lỗi trước khi kết luận sai rằng dataset không thể truy vấn được.

### Khả năng nhìn thấy & Giáo dục

Các đòn bẩy ở đây là khả năng nhìn thấy và các vòng phản hồi giúp kỹ sư và agent hội tụ nhanh hơn.

Dòng trạng thái (Status Line)

Chúng tôi đặt một bộ đếm chi phí trực tiếp trong dòng trạng thái của harness, theo dõi chi tiêu trực tiếp theo từng harness và trên mọi harness cho mỗi người dùng.

![](image_15.jpg)

Khả năng nhìn thấy và các bậc chi tiêu

Để tránh áp đặt giới hạn cứng, chúng tôi triển khai theo dõi chi tiêu theo thời gian thực và các lời nhắc tự động:

- Bộ đếm trực tiếp trên statusline. Chi phí session đang chạy luôn hiển thị trong terminal.

- Pool harness. Một bậc dùng chung trên mọi harness tương tác, không phải ngân sách theo từng công cụ. Và các bậc riêng cho managed agent.

- Lời nhắc qua Slack. Cảnh báo ở mức 50/80/100% chi tiêu dự kiến để kỹ sư có thời gian lên kế hoạch.

- Luồng phê duyệt dễ dàng. Quản lý ký duyệt cho việc nâng bậc với khả năng lan truyền nhanh.

- Skill kiểm tra chi phí và các mẹo. Một skill dashboard để phân rã chi phí theo nhu cầu và huấn luyện trực tiếp trên dòng trạng thái.

Những điều này cho phép kỹ sư tự đánh giá ROI của tác vụ đồng thời giảm thiểu chi phí vượt kiểm soát.

Dashboard phân tích session

Trong khi dòng trạng thái làm nổi bật tổng chi tiêu của một session, nó thiếu khả năng nhìn thấy các yếu tố dẫn dắt chi phí hay các bước hiệu quả có thể hành động. Hướng dẫn chung đưa ra các nguyên tắc cấp cao, nhưng không thể đánh giá workflow của từng nhà phát triển. Dashboard phân tích session lấp khoảng trống này bằng cách kiểm tra trực tiếp các artifact của session.

Được xây dựng trực tiếp vào runtime, nó không cần thiết lập hay đăng ký tham gia. Thực thi skill dashboard chi phí sẽ phân tích mọi trace session của người dùng trên các sandbox cloud cục bộ và từ xa, trên mọi harness họ dùng. Thay vì tạo ra một chỉ số tổng hợp, nó đánh dấu 16 anti-pattern riêng biệt trên các session, ghép mỗi cái với tác động tài chính và một biện pháp khắc phục có mục tiêu. Một số hạng mục bao gồm:

- Định tuyến model dưới tối ưu: Thực thi các session nhiều lượt đơn giản trên Opus mà Sonnet có thể dễ dàng đảm nhiệm.

- Phình context window: Các payload MCP lớn (ví dụ phản hồi 40KB) tồn tại dai dẳng trong ngữ cảnh và phát sinh phí lặp lại ở các lượt tiếp theo.

- Kém hiệu quả do cache hết hạn: Tiếp tục session sau những quãng nghỉ dài, nơi prompt cache đã hết hạn buộc phải xây dựng lại prefix với giá đầy đủ.

- Chi phí khởi tạo prompt: Nạp trước 100.000 token hướng dẫn hệ thống và định nghĩa công cụ trước khi có bất kỳ đầu vào nào của người dùng.

![](image_16.jpg)

Tiếp theo là gì?

Các sáng kiến hiện đang triển khai bao gồm:

- Mở rộng đội managed agent: Với mỗi agent mới, chúng tôi tuân theo một lộ trình nhất quán: thiết lập các chỉ số kết quả mục tiêu, tập hợp các benchmark đánh giá, và xác định một model tối ưu Pareto. Cách tiếp cận hệ thống này nhằm nâng mỗi giai đoạn của SDLC lên cao hơn trong mô hình trưởng thành của nhà máy.

- Định tuyến model động: Chúng tôi đang mở rộng phạm vi benchmark trên nhiều ngôn ngữ lập trình, repository code và phương thức agent khác nhau. Định tuyến model hiệu quả phụ thuộc nhiều vào đánh giá toàn diện, vì khả năng của các model khác nhau rất rộng.

- Đào sâu tích hợp context-graph: Chúng tôi đang mở khóa khả năng truy vấn graph trên một lựa chọn rộng hơn các agent tự trị.

- Tiến hóa phân tích session thành hướng dẫn nhà phát triển theo thời gian thực: Bằng cách chuyển từ phát hiện anti-pattern theo lô định kỳ sang giám sát trace liên tục, chúng tôi hướng tới đưa ra các khuyến nghị hiệu quả cá nhân hóa, theo thời gian thực trực tiếp cho kỹ sư.

- Cải thiện skill liên tục: Chúng tôi đang làm một cách tự động để ghi lại các điểm khó chịu (papercut) từ các lần thực thi agent skill và tự động tạo bản cập nhật skill từ các trace thu thập được.

## Kết luận

Quản lý và kiềm chế chi phí coding AI đang tăng cũng là một thách thức kỹ thuật có thể xử lý được. Bằng cách loại bỏ lượng token tiêu thụ lãng phí, không tạo giá trị, thay vì chỉ dựa vào giá đơn vị thấp hơn hoặc hạ cấp công cụ, chúng tôi đã mở rộng mức sử dụng 7x đồng thời giảm chi phí đơn vị trên mọi chỉ số và cải thiện/duy trì chất lượng đầu ra.

Sự dịch chuyển chiến lược cốt lõi là chuyển từ workflow nhà phát triển tương tác sang các managed agent hoàn toàn. Chuyển các khối lượng công việc SDLC vào môi trường được quản lý mang lại quyền kiểm soát hoàn toàn đối với định tuyến model, harness thực thi và chi tiêu vận hành. Tối ưu một đội managed agent chuyên biệt, mỗi agent đi kèm benchmark đánh giá chuyên dụng và một model hiệu quả Pareto, về bản chất hiệu quả chi phí và mở rộng tốt hơn tối ưu các session terminal cá nhân trên hàng nghìn kỹ sư.

### Lời cảm ơn

Đây là nỗ lực tập thể của nhiều kỹ sư đang xây dựng những khối hiệu quả nhất để triển khai Software Factory ở quy mô Uber, đồng thời đảm bảo chúng tôi thu được ROI cho mỗi token chi ra. Chúng tôi xin cảm ơn đội cốt lõi tham gia nhiều nỗ lực khác nhau trên Software Factory được liệt kê tại đây: Abhishek Bhatia, Adam Huda, Aditya Patel, Alok Srivastava, Ameya Ketkar, Anil Purohit, Atakan Kandemir, Ben Chou, Brandon Barker, Danielle Yim, Deepanshu Mehndiratta, Gaurav Gill, Israel Marban, Jason Varbedian, Karen Xu, Lei Shi, Mager Mager, Meghana Somasundara, Peng Liu, Preet Inder, Qiushen Wang, Rush Tehrani, Shesh Patel, Shiven Tripathi, Shubham Gupta, Stas Khalup, Ting Chen, Tse-Shi Wang, Ty Smith, Vikram Hullukunte, Weiqiang Wang, Will Bond.

Cũng xin cảm ơn Johannes Gehrke, Mattie Toia, Sumanth Sukumar và Praveen Neppalli Naga vì sự lãnh đạo của họ.

Anthropic® là nhãn hiệu đã đăng ký của Anthropic PBC.
Claude Code™ và Claude® là nhãn hiệu của Anthropic, PBC.
OpenAI® và các logo của nó là nhãn hiệu đã đăng ký của OpenAI®.
