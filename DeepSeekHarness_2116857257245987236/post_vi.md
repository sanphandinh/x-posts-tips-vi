# Khám phá thiết kế Super-agent: hướng tới một hệ thống agent tự chủ hơn

- **Tác giả:** DeepSeek Harness (@DeepSeekHarness)
- **Thời gian:** 2026-11-01 18:37:54 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/DeepSeekHarness/status/2116857257245987236
- **ID:** 2116857257245987236
- **Tương tác (lúc tải):** likes: 13,822, reposts: 1,717, replies: 512, quotes: 912, bookmarks: 18,281, impressions: 3,345,434
- **Loại:** X Article
- **Tiêu đề gốc:** Exploring Super-agent Design: Towards a More Autonomous Agent System
- **Tiêu đề dịch:** Khám phá thiết kế Super-agent: hướng tới một hệ thống agent tự chủ hơn
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Bài gốc bằng tiếng Trung; bản `post.md` là bản dịch máy sang tiếng Anh. Các thuật ngữ kiến trúc (Super-agent, Router, Worker, Trigger, Thread, Watchdog, Inline & Spill, Chain of Recall, Fast Path / Slow Path, Prefill, ReAct, BYOM, A2A, v.v.) được giữ nguyên và giải thích trong ngữ cảnh. Prompt thí nghiệm giữ nguyên tiếng Anh, kèm bản dịch tiếng Việt ngay bên dưới.

## Tóm tắt (tiếng Việt)

Bài kỹ thuật dài về thiết kế “super-agent” tự chủ hơn: kiến trúc hai tầng router/worker, kích hoạt theo sự kiện, tương tác full-duplex đa kênh, tách compute/state/môi trường chạy, và lớp watchdog, kèm một số thí nghiệm sơ bộ.

## Nội dung bài (bản dịch đầy đủ)

Bài gốc bằng tiếng Trung. Đây là bản dịch máy.

Bài này thảo luận các ý tưởng kiến trúc. Đây không phải bài giới thiệu các tính năng sẵn có của DeepSeek Harness.

1. Super-agent

Trong năm qua, các coding agent và những agent đơn nhiệm khác đã cho thấy mô hình có thể dùng công cụ để giải quyết các bài toán phức tạp, đồng thời cần ngày càng ít sự giám sát liên tục và can thiệp từng bước từ con người. Mô hình cũng đã giỏi hơn trong việc điều phối nhiều agent, khiến việc tổ chức và lập lịch công việc xuyên các phiên (session) trở nên thực tế. Khi con người tham gia ít hơn vào phần thực thi tầng thấp, vai trò của họ dần dịch lên các quyết định và việc ký duyệt ở tầng cao hơn.

Mô hình tốt hơn cũng đã mở ra những ứng dụng mới. Gần đây, nhiều personal agent đã xuất hiện. Chúng kết nối trực tiếp với tin nhắn hàng ngày, lịch, email và các nền tảng công việc, theo dõi các luồng tin, và giúp xử lý tác vụ. Personal agent chỉ là một ứng dụng của cách làm việc luôn trực tuyến, kích hoạt theo sự kiện này. Cách làm việc đó không riêng cho nhu cầu cá nhân, mà cũng có giá trị trong công việc thương mại như phát triển phần mềm.

Tuy nhiên, các thiết kế agent chủ đạo hiện nay khó hỗ trợ cách làm việc này trên nhiều tác vụ hoặc cả một đội. Agent vẫn lấy một session làm đơn vị công việc cơ bản, và các session thì tách biệt nhau. Người dùng chạy song song vài tác vụ phải tự chuyển giữa các session và nhớ mỗi session chứa gì. Theo kinh nghiệm của chúng tôi, một người thường chỉ theo dõi được khoảng 3 đến 5 session đang hoạt động cùng lúc. Với những thiết kế này, một tác vụ đơn lẻ bị giới hạn bởi năng lực mô hình, nhưng đa nhiệm thì bị giới hạn bởi sự chú ý của con người.

Thêm CLI, MCP, hoặc các connector bên ngoài vào một agent cục bộ vốn chỉ một session, cho phép nó nhận tin nhắn bên ngoài, nhưng những hạn chế cơ bản vẫn còn. Nó vẫn chạy trong một session đồng bộ, bị chặn khi có thao tác dài, ngữ cảnh của các tác vụ khác nhau bị lẫn vào nhau, và mọi thứ dừng lại mỗi khi thiết bị cục bộ Offline. Giữ một thiết lập như vậy chạy được đòi hỏi rất nhiều công sức thủ công.

Vượt qua những giới hạn đó nghĩa là tách agent khỏi bất kỳ session nào do con người điều khiển thủ công. Thay vào đó, agent nên là một thực thể liên tục, giữ ngữ cảnh xuyên các session và làm việc đồng thời trên vài tác vụ phức tạp, mà các tác vụ không can thiệp lẫn nhau. Chúng tôi gọi loại agent này và kiến trúc hệ thống của nó là Super-agent.

Ví dụ, instance Super-agent nội bộ của chúng tôi, chạy trên DeepSeek Harness, có thể tiếp tục cùng một tác vụ phát triển xuyên IM và GitHub. Nó cũng theo dõi phản hồi trong các nhóm chat công khai và, ngay cả khi không ai @-mention nó, tự tìm nguyên nhân gốc rồi mở Pull Request để sửa:

Chúng tôi tin một Super-agent có bốn đặc tính cơ bản:

Continuous (liên tục): Người dùng có thể tương tác trực tiếp với nó ngay tại nơi họ đã làm việc, chẳng hạn chat IM và comment GitHub, và luôn cảm giác đó là cùng một agent. Họ không bao giờ phải tự hỏi liệu session X có thông tin Y trong ngữ cảnh hay không. Ví dụ, nếu người dùng yêu cầu Plan A trên IM, rồi sau đó chuyển sang Plan B trong một comment trên Pull Request GitHub, agent hiểu sự thay đổi và điều chỉnh những gì nó đang làm.

Productive (năng suất): Nó phản hồi nhanh và hoàn thành song song vài tác vụ phức tạp, mỗi tác vụ ở tiêu chuẩn cao. Nó có thể nhận chỉ dẫn tiếp theo trước khi lệnh hoặc tác vụ trước đã xong.

Proactive (chủ động): Nó không chờ chỉ dẫn từng bước. Nó theo dõi sự kiện trong môi trường, hành động với bất cứ điều gì đáng xử lý, và im lặng nếu không.

Persistent (bền vững, luôn trực tuyến): Nó luôn online, kết nối trực tiếp với môi trường làm việc thật của người dùng, và tự phục hồi khỏi các bất thường trong quá trình chạy dài.

Không một vòng lặp ReAct đơn lẻ nào có thể cung cấp đồng thời cả bốn đặc tính, nên chúng phải đến từ kiến trúc hệ thống bao quanh. Những ràng buộc thiết kế tương tự thường cho ra những kiến trúc tương tự. Khi mục tiêu là một hệ thống luôn trực tuyến, phản hồi đồng thời với sự kiện môi trường, chúng tôi kỳ vọng personal agent và các agent cho công việc thương mại như phát triển phần mềm sẽ đi tới những thiết kế gần giống nhau. Xây một hệ thống như vậy cũng đặt ra nhiều vấn đề vốn đã được nghiên cứu lâu trong lĩnh vực hệ thống máy tính, nên nhiều ý tưởng thiết kế cổ điển từ lĩnh vực đó cũng áp dụng được ở đây.

Các bản triển khai sẽ khác nhau, nhưng chúng tôi nghĩ năm module tạo nên khung cơ bản hỗ trợ những đặc tính này. Kiến trúc hai tầng (Mục 2) vừa cung cấp tương tác liên tục, vừa cung cấp tính đồng thời có năng suất. Thiết kế kích hoạt theo sự kiện (Mục 3) làm cho agent chủ động. Tương tác full-duplex đa kênh (Mục 4) giữ mỗi lần trao đổi với người dùng vừa liên tục vừa có năng suất. Tách compute, state và môi trường (Mục 5), cùng với một Watchdog (Mục 6), giữ agent luôn trực tuyến xuyên các thiết bị và để nó tự phục hồi khỏi bất thường.

Sơ đồ dưới đây cho cái nhìn tổng quan về kiến trúc Super-agent. Các module gắn nhãn [2] đến [6] được trình bày lần lượt ở Mục 2 đến Mục 6:

2. Kiến trúc hai tầng (Two-Level Architecture)

Việc vừa hỗ trợ tương tác liên tục xuyên các kênh, vừa hỗ trợ tính đồng thời có năng suất xuyên các tác vụ, buộc một đánh đổi căn bản giữa tính liên tục và thông lượng trong cách hệ thống tổ chức session.

Đưa mọi sự kiện vào một session thì ngữ cảnh liên tục nhất, vì session đó thấy hết mọi thứ. Nhưng một vòng lặp ReAct chạy từng bước một, nên giới hạn tốc độ một session có thể làm việc: tác vụ mất nhiều thời gian và thông lượng thấp. Các chi tiết trung gian của những tác vụ khác nhau cũng bị đan xen trong một ngữ cảnh, làm giảm chất lượng kết quả.

Cho mỗi sự kiện một session mới thì đảo ngược đánh đổi đó. Nó tối đa hóa thông lượng đồng thời, nhưng khi các tác vụ không hoàn toàn độc lập, việc thiếu một ngữ cảnh toàn cục dùng chung khiến kết quả của chúng bị rời rạc. Nhiều session trả lời người dùng riêng rẽ cũng làm tương tác trở nên rối.

Để có cả tính liên tục lẫn thông lượng, ta có thể tách công việc thành hai lớp. Một lớp Router sống lâu (Mục 2.1) duy trì tính liên tục toàn cục bằng cách xử lý mọi tương tác với con người và điều phối toàn cục, trong khi một lớp Worker có ngữ cảnh tách biệt (Mục 2.2) chạy tác vụ với độ đồng thời cao, như hình dưới:

Với kiến trúc hai tầng, hệ thống đảm nhận việc quản lý ngữ cảnh và thực thi đồng thời, nên người dùng ít khi phải nghĩ tới session và luôn làm việc với cùng một Super-agent. Việc bắt người dùng tự quản lý session, vì vậy, phần lớn là thói quen thiết kế mang sang từ các API LLM tầng thấp. Session nên là chi tiết triển khai của hệ thống, chứ không phải gánh nặng nhận thức cho người dùng.

Trong các thiết kế hiện có, một session làm hai việc: quản lý ngữ cảnh của mô hình, và là đơn vị quản lý dự án của người dùng. Khi sản phẩm được tách khỏi các session bên dưới, việc quản lý dự án không còn phải theo ranh giới session. Tương tác và quản lý tác vụ nên cung cấp cho người dùng trở thành một câu hỏi sản phẩm riêng, chúng tôi sẽ quay lại sau.

Hai tầng là sự phân chia trách nhiệm mang tính logic. Không tầng nào bắt buộc phải triển khai thành một session đơn, và mỗi tầng có thể có cấu trúc nội bộ riêng. Hai mục tiếp theo lần lượt mô tả hai lớp.

2.1 Lớp Router

Lớp Router là một lớp định tuyến toàn cục sống lâu, nhận tương tác của con người từ mọi điểm vào. Mọi thông tin và quyết định xuyên tác vụ hội tụ tại đây, nên nó đóng vai trò điểm tuần tự toàn cục, điểm điều phối, và bộ nhớ của hệ thống. Để nút toàn cục duy nhất này không trở thành nút thắt hiệu năng, lớp Router được thiết kế không tự thực thi tác vụ. Nó chỉ tương tác với con người và phân phối tác vụ, và có thể chạy mà hoàn toàn không có công cụ Bash.

Với một nút trung tâm phân phối tác vụ tới vài nút thực thi, cấu trúc này trông giống một Agent Team điển hình, nhưng hai bên tập trung vào những việc khác nhau. Một Agent Team thường tách một tác vụ phức tạp thành các bước rồi điều phối các vai làm những bước đó. Vì những bước đó thường gắn chặt với nhau, Team Lead thường phải hiểu sâu tác vụ, lập kế hoạch các tác vụ con, và điều phối thành viên thường xuyên, cộng lại thành một tải suy luận nặng. Trong một Super-agent, lớp Router chỉ phân phối tác vụ và theo dõi ở mức cao mối quan hệ giữa chúng. Nó không tách nhỏ từng tác vụ đơn lẻ. Ngược lại, một Agent Team cũng có thể hoạt động như một kiến trúc hai tầng. Để làm vậy, prompt của nó phải giữ session chính không tự thực thi tác vụ, và giới hạn session đó ở tương tác bên ngoài cùng việc phân phối các tác vụ riêng cho các thành viên, để họ làm độc lập. Theo kinh nghiệm của chúng tôi, công việc của lớp Router thường đơn giản hơn dự kiến, và một mô hình nhẹ hơn thường đã có thể vừa đủ nhanh vừa đủ chất lượng.

Bên trong, lớp Router cũng không bắt buộc là một session đơn, và một phần logic của nó có thể không cần LLM chút nào. Chúng tôi chọn thiết kế trực tiếp nhất: một session LLM sống lâu duy nhất, và thấy nó ít trở thành nút thắt thông lượng hơn người ta có thể nghĩ. Lý do là các sự kiện môi trường (Trigger ở Mục 3) đến trong một lượt suy luận sẽ được xếp hàng và xử lý cùng nhau ở lượt tiếp theo. Kết quả là batching, và việc xử lý các sự kiện cùng nhau chỉ thêm ít chi phí:

Khi sự kiện bên ngoài đến với tốc độ đều, Trigger tới Router Session từng cái một, và mỗi phản hồi quay lại nhanh.

Khi sự kiện đến theo cụm và bắt đầu xếp hàng tại Router Session, những Trigger tích lại trong lượt trước được gộp tự động và tiêm cùng nhau vào lần gọi LLM tiếp theo. Vì Router Session chỉ làm tương tác và phân phối nhẹ, mỗi bước thường có đầu vào dài và đầu ra ngắn. Các Trigger được gộp vào một lần gọi LLM API được tính song song trong Prefill, nên thời gian mỗi request tăng chậm hơn nhiều so với kích thước batch. Đến một mức nào đó, backlog càng lớn thì thời gian suy luận phân bổ cho mỗi quyết định càng thấp. Giới hạn phụ thuộc vào độ dài ngữ cảnh và vào việc mô hình có thể xử lý chính xác bao nhiêu Trigger trong một lượt.

Mục 7.2 định lượng hiệu ứng batching bằng một thí nghiệm. Kết hợp với subscription và pass-through (Mục 3.2) cùng Chain of Recall (Mục 3.3), một Router Session sống lâu duy nhất giữ ngữ cảnh liên tục và đã đủ cho một đội có quy mô hiện tại của chúng tôi.

Nếu hệ thống lớn đến mức một session thật sự không theo kịp, lớp Router có thể dùng cấu trúc lọc nhiều giai đoạn bên trong, hoặc được tách thành vài session bằng horizontal sharding. Thiết kế nội bộ lúc đó lại quay về cùng đánh đổi giữa tính liên tục và thông lượng. Sharding càng mịn, lớp Router càng có nhiều thông lượng đồng thời, nhưng các mảnh càng ít chia sẻ bộ nhớ và ngữ cảnh. Đánh đổi này sẽ còn cho đến khi bài toán bộ nhớ toàn cục được giải.

2.2 Lớp Worker

Lớp Worker gồm các session thực thi tác vụ. Mỗi Worker có ngữ cảnh tách biệt và một bộ công cụ thực thi đầy đủ, và được dành riêng cho một tác vụ. Worker Session quyết định trực tiếp kết quả của từng tác vụ và chất lượng mã của nó, nên thường cần những mô hình mạnh nhất.

Worker không bao giờ tương tác trực tiếp với con người. Quá trình suy luận và các lần gọi công cụ của chúng được giữ ngoài các kênh bên ngoài. Thay vào đó, mỗi Worker báo trạng thái cho lớp Router, và lớp đó xử lý mọi câu trả lời cho người dùng. Cách này giúp hệ thống vừa giữ được tính đồng thời, vừa giữ chất lượng đầu ra, mà không bị rối vì nhiều session trả lời riêng rẽ.

Khi các tác vụ chạy đồng thời, mỗi Worker làm việc trên tác vụ của mình, và các Worker ngang hàng thường không cần giao tiếp trực tiếp. Xung đột giữa các Worker thường phát sinh trong một môi trường làm việc dùng chung, chẳng hạn cùng một Pull Request. Miễn là các Worker liên quan đều subscribe Thread của môi trường đó, chúng nhận cùng thông báo sự kiện (Mục 3.2) và có cơ hội tự nhận ra rồi giải quyết xung đột. Lớp Router chuyển tiếp những trường hợp ít ỏi cần điều phối xuyên tác vụ.

Giống lớp Router, một Worker không bắt buộc là một session đơn bên trong. Với một tác vụ phức tạp, một Worker có thể tạo subagent hoặc bản thân là một Agent Team, và điều này trong suốt đối với lớp Router phía trên. Cùng cấu trúc đó phù hợp cho cộng tác mã nguồn, nơi các tác vụ độc lập như tái hiện issue, review Pull Request, và phát triển tính năng có thể tiến hành cùng lúc mà không chặn nhau. Nó cũng phù hợp cho kịch bản personal agent, dù một personal agent thường chỉ cung cấp một trang chat duy nhất. Khi người dùng thảo luận vài chủ đề cùng lúc trong chat đó, trang vẫn giữ cuộc trò chuyện liên tục. Trong khi đó, backend có thể phân một Worker riêng cho mỗi chủ đề để làm việc và soạn câu trả lời song song.

3. Trigger kích hoạt theo sự kiện

Để làm cho một Super-agent chủ động, trước hết ta cần đổi thứ dẫn dắt hệ thống. Đầu vào chính của agent không còn là những prompt mà con người gõ vào một session từng cái một, mà là các sự kiện bán cấu trúc từ môi trường. Trong một Super-agent, những sự kiện môi trường này — chẳng hạn tin nhắn nhóm chat, email, nhắc lịch, comment code review, và kết quả CI — được gọi là Trigger. Vì agent lắng nghe và phản hồi Trigger, nó không còn phải chờ một lệnh của con người trước mỗi lần chạy, như một agent một session buộc phải làm.

Các mục dưới đây lần theo một sự kiện môi trường từ lúc đến đến lúc được xử lý, theo bốn bước xây chồng lên nhau. Trước hết, các chính sách hai giai đoạn kết hợp code và mô hình lọc bớt khối lượng nhiễu lớn (Mục 3.1). Tiếp theo, cơ chế subscription và pass-through định tuyến sự kiện tới Worker (Mục 3.2). Inline & Spill cùng Chain of Recall rồi tiêm ngữ cảnh đặc vào mô hình và truy hồi thêm khi cần (Mục 3.3). Cuối cùng, thực thi đầu cơ (speculative execution) cho phép agent hành động trước ở nền dựa trên tín hiệu môi trường (Mục 3.4).

3.1 Lọc sự kiện

Khi đã kết nối với nhóm chat thật và các nền tảng mã nguồn, hệ thống thấy một luồng sự kiện nhiễu với tỷ lệ kích hoạt thấp: đại đa số tin nhắn hàng ngày không cần agent hành động. Để một mô hình lớn tự phán từng sự kiện từ đầu sẽ thêm quá nhiều độ trễ và tốn quá nhiều compute. Mượn ý tưởng Fast Path / Slow Path từ hệ thống máy tính, chúng tôi coi suy luận mô hình lớn là một Slow Path linh hoạt nhưng đắt. Những phán đoán thường xuyên, được định nghĩa rõ, ổn định có thể trở thành code tất định, đóng vai Fast Path độ trễ thấp, chi phí thấp.

Vì vậy hệ thống lọc mọi sự kiện đến trước. Các chính sách tất định loại nhiễu trước khi gọi bất kỳ mô hình lớn nào, và chỉ những sự kiện ứng viên cần hiểu ngữ nghĩa mới đi tới mô hình. Chúng tôi dùng lọc hai giai đoạn kết hợp chính sách lập trình với mô hình lớn:

Chính sách lập trình (Fast Path): Code chạy các kiểm tra admission nhanh trên các điều kiện tất định như nguồn sự kiện, nhóm, và danh sách cho phép của người dùng hoặc bot. Ví dụ, mỗi nguồn có thể được đặt thành “chỉ phản hồi yêu cầu tường minh”, “coi là sự kiện ứng viên”, hoặc “bỏ qua”. Những kiểm tra này loại hầu hết tin nhắn không liên quan trước khi bất kỳ mô hình nào được gọi.

Chính sách ngữ nghĩa (Slow Path): Các sự kiện ứng viên vượt qua kiểm tra lập trình đi tới LLM, mô hình quyết định có hành động hay không dựa trên ngữ cảnh và trên các chính sách được viết dưới dạng prompt. Giai đoạn ngữ nghĩa cũng đóng vai trò điểm mở rộng bằng ngôn ngữ tự nhiên, nên con người có thể bật/tắt chính sách, hoặc thêm chính sách mới, thông qua prompt bất cứ lúc nào, như hình dưới:

3.2 Định tuyến sự kiện

Lớp Router toàn cục ở Mục 2 giữ tương tác liên tục xuyên các kênh. Nhưng nếu mọi sự kiện theo sau của một tác vụ đã được phân vẫn phải đi qua lớp Router, nút toàn cục duy nhất này sẽ mang tải nặng và làm chậm phản hồi. Vì vậy sự tách Fast / Slow Path cũng áp dụng cho việc định tuyến các sự kiện đã lọc. Lớp Router chỉ xử lý khởi động nguội (cold start) của tác vụ mới và điều phối xuyên tác vụ, trong khi code gửi các sự kiện theo sau trực tiếp tới Worker Session sở hữu chúng.

Trong một workflow thật, các sự kiện liên tiếp trên cùng một Pull Request GitHub, chủ đề IM, hoặc chuỗi email tạo thành một luồng sự kiện, chúng tôi gọi là một Thread:

Khi lớp Router tạo một Worker Session cho sự kiện đầu tiên trong một Thread, Worker đó subscribe trực tiếp Thread. Từ đó trở đi, định tuyến sự kiện đi theo một trong hai đường dưới đây:

Subscribed (Fast Path): Code chuyển các sự kiện theo sau trong Thread thẳng tới Worker đã subscribe, nên lớp Router không cần thêm một lần gọi công cụ để chuyển tiếp chúng. Nếu một sự kiện mới nằm ngoài tác vụ hiện tại, Worker có thể unsubscribe hoặc trả sự kiện về lớp Router để được phân phối lại.

Unsubscribed (Slow Path): Lớp Router vẫn có thể thấy mọi sự kiện, giúp nó theo dõi trạng thái toàn cục, nhưng nó chỉ đánh giá và phân phối những sự kiện mới chưa có subscriber.

Quan hệ subscribe giữa Thread và Worker là nhiều-nhiều. Một Worker có thể subscribe vài Thread liên quan, và một Thread có thể có vài Worker đã subscribe. Khi các Worker chồng lên nhau trong cùng một môi trường làm việc hoặc thảo luận, mỗi sự kiện mới trong Thread dùng chung được chuyển thẳng tới tất cả subscriber cùng lúc. Các Worker khi đó có cơ hội biết những Worker khác đang làm gì và tự giải quyết xung đột, mà không cần giao tiếp điểm-điểm. Về phía đầu ra, Worker vẫn báo các kết luận then chốt cho lớp Router, lớp này xử lý mọi câu trả lời cho người dùng và giữ bộ nhớ toàn cục đồng bộ.

3.3 Tổ chức ngữ cảnh

Sau khi một sự kiện đã được lọc và định tuyến tới session đích, câu hỏi tiếp theo là nên đưa bao nhiêu thông tin vào cửa sổ ngữ cảnh của mô hình. Đầu vào không còn là một số lượng prompt hạn chế của con người mà là các sự kiện bán cấu trúc mà môi trường sản sinh liên tục, nên thiết kế gọi công cụ và tiêm sự kiện càng quan trọng hơn. Tiêm quá nhiều thì cửa sổ đầy, làm loãng sự chú ý của mô hình. Tiêm quá ít thì mô hình phải gọi công cụ hết lần này đến lần khác để đọc ngữ cảnh, thêm các bước thực thi. Lãng phí cửa sổ ngữ cảnh là lãng phí trí thông minh của mô hình.

Do đó ta có thể coi cửa sổ ngữ cảnh hữu hạn như một bộ nhớ cache. Theo các thuật ngữ mượn từ tối ưu trình biên dịch và hệ thống máy tính, việc tiêm ngữ cảnh quy về hai thao tác cơ bản. Inline đặt thông tin có khả năng cần sớm vào trực tiếp cửa sổ ngữ cảnh hiện tại, tiết kiệm các vòng gọi công cụ thêm. Spill giữ thông tin đầy đủ bên ngoài cửa sổ khi nó vượt ngân sách hoặc ít được dùng, và chỉ để lại một tham chiếu hoặc tóm tắt trong cửa sổ, qua đó mô hình có thể đọc thông tin đầy đủ khi cần.

Kết hợp với locality, một ý tưởng cổ điển trong thiết kế hệ thống máy tính, Inline & Spill có thể cải thiện việc tiêm sự kiện và gọi công cụ từng bước:

Bắt đầu với thông tin tối thiểu: Lúc đầu, chỉ đưa cho mô hình ID của đối tượng hiện tại và một tóm tắt nội dung của nó.

Dần Inline thông tin liên quan nhờ locality: Inline những gì mô hình có khả năng cần sớm. Bắt đầu với ID của các đối tượng liên quan chặt, rồi thêm nội dung kề nhau về không gian hoặc thời gian. Ví dụ: 50 ký tự đầu của nội dung, các tin nhắn IM quanh một tin và tin mà nó trả lời, cùng các comment lân cận trong cùng một thảo luận code review.

Spill nội dung vượt giới hạn: Đặt một trần độ dài nhỏ cho nội dung dài không thể inline toàn bộ, và Spill phần dư ra ngoài cửa sổ. Một cách đơn giản là cắt nội dung rồi để lại một con trỏ tới chỗ tiếp tục, để mô hình có thể gọi công cụ đọc phần còn lại khi cần.

Lớp Router có bài toán ngữ cảnh riêng. Nhiều sự kiện theo sau đi thẳng tới Worker, và các tác vụ cũ tích lại trong quá trình chạy dài, nên lớp Router không thể giữ toàn bộ lịch sử của mọi tác vụ trong cửa sổ ngữ cảnh. Thế nhưng khi người dùng nhắc một tác vụ cũ trên một kênh khác, lớp Router vẫn phải khôi phục ngữ cảnh của tác vụ đó. Áp dụng Inline & Spill nhất quán cho mọi loại đối tượng trong hệ thống cho ra một cơ chế truy hồi nhiều bước theo nhu cầu: Chain of Recall. Nó giảm lượng thông tin trước đó mà lớp Router mất đi trong quá trình chạy dài, như hình dưới:

Hệ thống cấp ID duy nhất cho các đối tượng như Trigger, Thread, và Worker Session, và inline ID của các đối tượng liên quan chặt khi tiêm một đối tượng. Những ID này liên kết các đối tượng thành một đồ thị tham chiếu. Mỗi đối tượng được truy hồi qua một lần gọi công cụ cũng tuân theo Inline & Spill, nên kết quả trả về inline tóm tắt và ID của các đối tượng bước tiếp theo. Bắt đầu từ sự kiện hiện tại, mô hình khi đó có thể lần theo những tham chiếu này và truy hồi ngữ cảnh từng bước, xa bao nhiêu tùy cần.

Ví dụ, mô hình có thể bắt đầu từ Thread của tin nhắn hiện tại, lần theo một ID đã được inline tới một Worker Session liên quan, rồi tìm một Thread code review khác được liên kết với Worker đó.

3.4 Hành động trước

Chúng tôi cũng mượn thực thi đầu cơ (speculative execution) từ hệ thống máy tính. Dựa trên tín hiệu môi trường, agent bắt đầu làm việc ở nền trước khi biết kết quả có được dùng hay không. Nó dùng thêm compute nền để người ta chờ ít hơn và cần can thiệp ít hơn. Những kết quả hóa ra hữu ích thì được giao, phần còn lại bị bỏ.

Trong kịch bản personal agent, khi một email mời họp hoặc một tin việc cần làm đến, agent có thể kiểm tra xung đột lịch, thu thập thông tin nền, và soạn thảo một bản trả lời ở nền. Người dùng khi đó chỉ cần xem lại bản thảo rồi gửi. Cùng cách tiếp cận đó cũng dùng được cho cộng tác R&D. Ví dụ, trong nhóm người dùng DeepSeek Harness nội bộ của chúng tôi, chúng tôi cấu hình chính sách “âm thầm tái hiện và sửa”. Khi ai đó báo một issue hoặc thảo luận một thay đổi đề xuất, agent trước hết cố tái hiện issue và tìm cách sửa ở nền. Nó chỉ giao kết quả sau khi đã xác nhận issue và tìm được một cách sửa đơn giản. Nếu không, nó im lặng suốt thời gian đó.

4. Tương tác full-duplex đa kênh

Kiến trúc hai tầng ở Mục 2 giữ tương tác liên tục xuyên các kênh ở mức ngữ cảnh. Nhưng để tương tác hàng ngày vừa liên tục vừa có năng suất, còn hai vấn đề cần giải: tương tác diễn ra thế nào, và diễn ra ở đâu. Thứ nhất là giữ các thao tác nền tốn thời gian không chặn cuộc trò chuyện nền trước. Một vòng lặp ReAct bất đồng bộ giải việc này, để session có thể nhận chỉ dẫn mới bất cứ lúc nào mà không phải chờ lệnh hoặc tác vụ trước xong (Mục 4.1). Thứ hai là điều chỉnh nội dung và mức độ chi tiết trong phản hồi của agent cho từng kênh giao tiếp và cách người ta giao tiếp trên kênh đó (Mục 4.2).

4.1 Full-duplex

Trong một vòng lặp ReAct cổ điển, khi mô hình thực hiện một lần gọi công cụ run() đồng bộ, vòng lặp bị chặn cho đến khi công cụ xong và trả kết quả cuối. Cho đến lúc đó, session không thể phản hồi bất cứ điều gì mới từ người dùng. Để bỏ chặn này, cuộc trò chuyện phải chuyển từ chế độ half-duplex theo lượt sang chế độ full-duplex, như hình dưới:

Để làm vậy, chúng tôi thay các lệnh và lần gọi công cụ tốn thời gian bằng các lần gọi bất đồng bộ start() và stop(), biến vòng lặp thành một vòng lặp ReAct bất đồng bộ. Một lần gọi start() trả về “Started” ngay, và vòng lặp không chờ công cụ. Khi công cụ xong ở nền, hệ thống giao kết quả cuối cho session như một tin nhắn sự kiện mới. Dựa trên ngữ cảnh, mô hình cũng có thể gọi stop() để kết thúc một lệnh nền chạy quá lâu.

Khi cuộc trò chuyện nền trước được tách khỏi các tác vụ nền, agent có thể phản hồi con người trong lúc các tác vụ tốn thời gian chạy ở nền. Đầu vào mới được xử lý ngay khi bước suy luận hiện tại kết thúc, chứ không phải sau khi các công cụ nền xong.

DeepSeek Harness đã triển khai cơ chế tác vụ bất đồng bộ này, nhưng chưa được bật mặc định.

4.2 Đa kênh

Người ta giao tiếp khác nhau trong nhóm chat, email, và thảo luận GitHub. Agent cần điều chỉnh cả mức độ chi tiết lẫn cách phản hồi cho phù hợp từng kênh. Nhật ký suy luận chi tiết và các lần gọi công cụ có thể hợp với một terminal người dùng đơn, nhưng đăng nguyên chúng trong một nhóm chat có thể làm người tham gia bị ngập thông tin.

Trong một Super-agent, kiến trúc hai tầng đã giải một phần vấn đề này. Quá trình suy luận dài dòng và các lần gọi công cụ thường xuyên của từng tác vụ được giữ bên trong Worker Session của nó và không bao giờ đi thẳng ra một kênh bên ngoài, trong khi lớp Router xử lý mọi tương tác bên ngoài. Ngoài ra, hệ thống cần kết nối với các môi trường làm việc mà người dùng dựa vào hàng ngày, và dùng prompt để đặt chuẩn tương tác cho từng kênh:

IM và các kênh tin nhắn tức thời khác: Giữ giao tiếp nhẹ và làm gián đoạn người ta ít nhất có thể. Như một đồng nghiệp người, chỉ thông báo khi cần một quyết định hoặc ký duyệt, chỉ hỏi câu hỏi trực tiếp, và đưa kết luận ngắn. Một quy tắc cứng đơn giản, hiệu quả mà chúng tôi đã xác minh là giới hạn 100 từ mỗi câu trả lời.

Các kênh bất đồng bộ như GitHub, email, và tài liệu: Giao đầu ra có cấu trúc, đặc thông tin. Ví dụ, khi tạo hoặc cập nhật một Pull Request, hãy viết đầy đủ bối cảnh vấn đề, mô tả thay đổi, và kết quả xác minh theo quy ước của dự án. Trong kịch bản personal agent, hãy soạn email có cấu trúc và tóm tắt tài liệu trực tiếp.

5. Tách Compute, State và môi trường

Mặc định, các agent cục bộ gắn ba thứ vào một thiết bị: compute chạy Agent Loop, trạng thái session phải được lưu bền, và môi trường thực thi, chẳng hạn kho mã nguồn và toolchain cục bộ. Agent dừng mỗi khi thiết bị ngủ hoặc Offline, và nó không thể với tới môi trường trên các thiết bị khác. Để giữ một Super-agent luôn trực tuyến và kết nối với các môi trường làm việc thật mà tác vụ của nó cần, chúng tôi mượn việc tách compute-storage từ hệ thống máy tính và tách ba thứ đó theo hai bước. Trước hết, chúng tôi tách compute khỏi trạng thái session, giải phóng agent khỏi vòng đời của bất kỳ máy đơn lẻ nào và giữ nó luôn trực tuyến trên đám mây (Mục 5.1). Thứ hai, chúng tôi tách Agent Loop chạy trên đám mây khỏi các môi trường thực thi nặng trạng thái, để chúng có thể ở lại nơi chúng đang ở, trong khi agent với tới chúng xuyên các thiết bị (Mục 5.2).

5.1 Tách Compute khỏi State

Compute chạy Agent Loop có thể không trạng thái, và chỉ trạng thái session phải được lưu bền. Vì vậy cấp tách thứ nhất chạy compute này trong các container đám mây đàn hồi, không trạng thái, và giữ session cùng các trạng thái bền khác trong một cơ sở dữ liệu. Các container có thể scale out, khởi động lại, hoặc được thay thế, trong khi lưu trữ bền giữ tính liên tục của session và tác vụ. Một thiết bị cục bộ ngủ hoặc Offline không còn làm dừng agent, vốn luôn trực tuyến trên đám mây.

5.2 Tách Compute khỏi môi trường thực thi

Khi Agent Loop và trạng thái session đã ở trên đám mây, câu hỏi tiếp theo là làm sao agent với tới các môi trường thực thi mà tác vụ của nó cần. Phần lớn ngữ cảnh mà một mô hình làm việc đến từ các lần gọi công cụ trên kho mã nguồn, file cục bộ, dịch vụ phụ thuộc, và các môi trường thực thi khác. Theo định nghĩa rộng, vì vậy, ngữ cảnh bao gồm cả bản thân môi trường thực thi.

Có hai cách tiếp cận phổ biến. Cách thứ nhất khởi một sandbox trên đám mây, kéo mã nguồn, rồi cố xây lại và đồng bộ môi trường. Nhưng môi trường làm việc thật thường gồm các thay đổi cục bộ chưa commit, thông tin xác thực riêng, phụ thuộc vào dịch vụ intranet, và phần cứng hoặc toolchain cụ thể. Đồng bộ hết những thứ đó thì đắt, và dễ sót. Cách thứ hai yêu cầu người dùng bỏ môi trường cục bộ và chuyển công việc lên đám mây — một cuộc di chuyển quá tốn kém với nhiều người dùng.

Vì phần khó sao chép và đồng bộ chính là bản thân môi trường, không cần chuyển nó lên đám mây cùng Agent Loop. Cấp tách thứ hai chạy Agent Loop trên đám mây và để các môi trường thực thi nặng trạng thái ở lại nơi chúng đang ở. Mỗi endpoint chỉ cần một daemon nhẹ, không giữ trạng thái session và không làm gì ngoài thực thi lệnh rồi trả kết quả. Môi trường thực thi ở ngoài đám mây, và agent đọc ngữ cảnh từ đó theo nhu cầu.

Cách tiếp cận “Decoupling the brain from the hands” (tách bộ não khỏi đôi tay) của Anthropic đi cùng hướng: harness giữ không trạng thái, nhật ký session được lưu bên ngoài nó, và các môi trường thực thi được kết nối theo nhu cầu qua một giao diện thống nhất. Khác biệt nằm ở kịch bản đích. Bài của Anthropic mô tả một dịch vụ được quản lý và chủ yếu thảo luận các sandbox tạo theo nhu cầu cùng tài nguyên bên trong VPC của khách. Chúng tôi trước hết cần kết nối những máy cá nhân mà người ta dùng hàng ngày, vốn giữ các thay đổi chưa commit và thông tin xác thực cục bộ, và có thể chỉ online không liên tục. Thiết kế của chúng tôi vì vậy hỗ trợ BYOM (Bring Your Own Machine — mang máy của chính bạn), kết nối máy phát triển hoặc máy tính cá nhân của người dùng với agent trên đám mây. Nó cũng hỗ trợ máy chạy trên đám mây và các môi trường compute tạo theo nhu cầu.

Kết quả là, một agent không còn bị gắn vào một máy. Nó có thể chuyển giữa các thiết bị thực thi, chạy lệnh và đọc ngữ cảnh trong môi trường nào mà một tác vụ cần. Nó thậm chí có thể làm việc với các thiết bị chỉ online không liên tục: khi thiết bị cá nhân của người dùng kết nối lại, agent trên đám mây tự động bắt đầu và hoàn thành những tác vụ cần chạy trên thiết bị đó. Sơ đồ dưới đây cho thấy cấu trúc kết quả, với compute, trạng thái bền, và môi trường thực thi được tách ở hai cấp:

6. Watchdog

Việc luôn trực tuyến cần nhiều hơn sự tách compute-storage ở Mục 5: hệ thống còn phải tự phục hồi khỏi bất thường trong quá trình chạy dài. Một hệ thống phân tán luôn trực tuyến hiếm khi giữ được độ tin cậy lâu nếu chỉ dựa vào logic nội bộ của nó. Nó cần một Control Loop độc lập ở ngoài hệ thống chính.

Hệ thống agent cũng cần nhiều hơn các đầu dò liveness tiến trình truyền thống hay script giám sát. Nhiều bất thường không phải crash: tiến trình vẫn chạy, nhưng mô hình bị kẹt trong một vòng lặp không có năng suất hoặc đã lệch khỏi mục tiêu. Một hệ thống agent chạy dài vì vậy phải giám sát tiến độ tác vụ cũng như liveness của hạ tầng.

Control Loop bên ngoài của chúng tôi là một Watchdog Session độc lập, chạy ngoài hệ thống chính và được dẫn dắt bởi các tin nhắn theo lịch. Watchdog xử lý lỗi hạ tầng như lỗi API và phục hồi trạng thái thất bại. Nó cũng dùng mô hình để phán liệu mỗi Worker có đang tiến triển thực chất hay đang lệch khỏi mục tiêu tổng thể. Nó sửa bất thường kịp thời và tiếp tục kiểm tra lại các lỗi bên ngoài nhất thời cho đến khi chúng được giải quyết.

Vì Watchdog bản thân là một session agent với một bộ công cụ đầy đủ, người bảo trì có thể hỏi nó bằng ngôn ngữ tự nhiên vì sao có thứ đã thất bại. Họ cũng có thể để nó chỉnh hành vi của hệ thống chính trong lúc hệ thống đang chạy, ví dụ bằng cách thêm hoặc bớt prompt, hoặc điều chỉnh quy tắc kích hoạt.

7. Các thí nghiệm sơ bộ

Chúng tôi chạy các thí nghiệm sơ bộ về các thiết kế lập lịch và định tuyến cốt lõi ở hai cấp: toàn hệ thống, và lớp Router một mình. Thí nghiệm đầu-cuối so sánh kiến trúc hai tầng với các thiết kế một session, và đo hiệu ứng của cơ chế subscription và pass-through (Mục 7.1). Thí nghiệm thứ hai kiểm tra batching trong lớp Router (Mục 7.2). Các thí nghiệm dùng khối lượng công việc tổng hợp và môi trường được đơn giản hóa, và một số phần của thiết lập có thể chặt chẽ hơn, nên các kết quả dưới đây chỉ mang tính chỉ báo.

7.1 Nghiên cứu ablation

Bốn thiết kế đầu-cuối chạy cùng lúc, được dẫn dắt bởi một luồng tin nhắn nhóm chat và GitHub CI. Mỗi lần chạy có khoảng 300 tin nhắn, trong đó khoảng 20 là yêu cầu công việc. Phần còn lại là chat thông thường, tin theo sau, hủy, và tin CI. Công việc lập trình được mô phỏng bằng một công cụ chỉ tiêu thụ thời gian, nên thí nghiệm đo việc lập lịch và điều phối của hệ thống, chứ không đo khả năng thực thi từng tác vụ đơn lẻ. Mỗi thiết kế được chạy 5 lần.

Bốn thiết kế là Super-agent, Super-agent without Pass-through, và hai phiên bản Single Session with Subagent tool dùng prompt khác nhau.

Prompt trung lập ghi:

```
Use a subagent for a piece of work when appropriate...
```

*(Bản dịch: “Hãy dùng một subagent cho một phần việc khi thích hợp...”)*

Prompt ưu tiên ủy thác ghi:

```
Every message of the chat reaches you, so work you run yourself keeps stopping for new messages. Prefer handing each piece of work to a subagent of its own, and do only small things yourself...
```

*(Bản dịch: “Mọi tin nhắn trong chat đều tới bạn, nên công việc bạn tự chạy cứ bị dừng vì tin mới. Hãy ưu tiên giao từng phần việc cho một subagent riêng, và chỉ tự làm những việc nhỏ...”)*

Lưu ý: mỗi thiết kế được chạy 5 lần. Thời gian hoàn thành tác vụ được đo từ một yêu cầu công việc đến tin nhắn kết quả của nó.

Super-agent hoàn thành tác vụ trong 12,4 phút ở p50 và 15,7 phút ở p95, nhanh rõ rệt hơn Single Session with Subagent tool. Thiết kế một session chậm hơn vì, trong thí nghiệm này, nó phụ thuộc nặng vào prompt: session chính thường quyết định tự làm việc, khiến thời gian hoàn thành vừa dài vừa không ổn định. Với prompt trung lập, mô hình không gọi subagent trong bất kỳ lần chạy nào trong 5 lần. Mọi việc chạy trong session chính, tin mới cứ cắt ngang, và p95 lên tới 29,5 phút. Với prompt ưu tiên ủy thác, mô hình ủy thác trong 4 trong 5 lần chạy. Thời gian hoàn thành giảm phần nào, nhưng nhìn chung vẫn dài hơn Super-agent. Trong lần chạy còn lại, mô hình đánh giá công việc là “nhỏ” rồi tự làm, tạo ra đuôi dài màu tím trên hình. Một session đơn phải dựa vào prompt engineering và phán đoán tại chỗ của mô hình để quyết định có ủy thác hay không. Kiến trúc hai tầng giảm vấn đề này ở tầng hệ thống: Router không tự thực thi công việc, và mỗi Worker chỉ nhận tin nhắn từ những Thread mà nó subscribe.

Vì Super-agent duy trì vài session độc lập, nó dùng nhiều token đọc cache hơn mỗi lần chạy so với các thiết kế một session, đánh đổi token lấy thời gian hoàn thành ngắn hơn và ổn định hơn. Super-agent without Pass-through hoàn thành tác vụ trong thời gian đại khái bằng Super-agent, nhưng Router của nó đưa ra khoảng 30% quyết định nhiều hơn mỗi lần chạy, và tổng token đọc cache tăng từ 23,2 triệu lên 31,8 triệu, nhiều hơn khoảng 37%. Vậy dưới khối lượng công việc này, pass-through không làm tác vụ xong nhanh hơn hay tốt hơn, nhưng nó cắt đáng kể mức dùng token và chi phí suy luận của Router Session.

7.2 Batching ở lớp Router

Để tìm ra một Router Session sống lâu duy nhất có thể chịu tải bao nhiêu với cơ chế batching mô tả ở Mục 2.1, chúng tôi stress-test lớp Router một mình. Router gọi một mô hình thật, trong khi các Worker dùng mô hình giả (mock). Từng bước, chúng tôi tăng tốc độ đến của các Trigger cần một quyết định từ khoảng 1 lên khoảng 40 mỗi phút. Ở mỗi tốc độ, chúng tôi đo kích thước batch trung bình, thời gian mỗi request, và thời gian suy luận phân bổ cho mỗi quyết định. Một quyết định có thể trải trên vài request LLM, vì Router có thể suy luận qua vài bước hoặc truy hồi ngữ cảnh qua gọi công cụ trước khi phân phối, nên thời gian mỗi quyết định có thể vượt thời gian mỗi request.

Như hình trên cho thấy, khi tốc độ đến của các Trigger cần một quyết định tăng từ khoảng 1 lên khoảng 40 mỗi phút, kích thước batch trung bình tăng từ 1,0 lên 2,8. Thời gian mỗi request chỉ tăng từ 2,5 giây lên 3,9 giây, chậm hơn kích thước batch, nên thời gian suy luận phân bổ cho mỗi quyết định giảm từ 6,4 giây xuống 1,6 giây. Nói cách khác, khi sự kiện bên ngoài đến theo cụm, lớp Router tăng thông lượng hiệu dụng bằng cách tự động gộp các sự kiện đã chồng lên. Batching cũng giải thích kết quả ở Mục 7.1: bỏ pass-through đã tăng tải đỉnh của Router, thế mà một Router đơn vẫn chưa đạt giới hạn thông lượng. Vậy với quy mô đội hiện tại của chúng tôi, không cần sharding lớp Router sớm, với cái giá là mất tính liên tục của ngữ cảnh toàn cục.

8. Các bài toán còn mở

Mục 2 đến Mục 6 mô tả năm module tạo nên kiến trúc cơ bản của một Super-agent. Các thí nghiệm ở Mục 7 cho thấy các cơ chế lập lịch và định tuyến cốt lõi của nó hoạt động khi nhiều tác vụ chạy đồng thời. Hệ thống có thể giữ tương đối đơn giản phần lớn vì, ở giai đoạn này, chúng tôi đã đơn giản hóa cả thiết kế kỹ thuật lẫn các kịch bản được hỗ trợ. Ngoài những sự đơn giản hóa đó, vẫn còn các bài toán mở ở bốn mảng: nhân rộng kiến trúc hai tầng (Mục 8.1), làm việc với một agent không có session (Mục 8.2), ranh giới ngữ cảnh và giao tiếp agent-to-agent (A2A) (Mục 8.3), và bảo mật cùng quyền riêng tư (Mục 8.4).

8.1 Làm sao nhân rộng kiến trúc hai tầng

Cho đến nay, một kết hợp đơn giản đã bao phủ hầu hết tác vụ hàng ngày của chúng tôi với chi phí kỹ thuật thấp: một Router Session sống lâu duy nhất, subscription và pass-through, và không có giao tiếp trực tiếp giữa các Worker. Khi các tác vụ lớn hơn và gắn chặt hơn mức một Router Session có thể chịu, cấu trúc phù hợp cho từng lớp vẫn chưa được chốt. Chúng tôi vẫn cần thử thêm nhiều kịch bản để tìm ra khi nào lớp Router nên được shard và mịn đến mức nào, và khi nào các Worker ngang hàng nên giao tiếp trực tiếp cùng topology cộng tác nào. Đồng thiết kế hệ thống và mô hình là một hướng khác đáng khám phá. Huấn luyện mô hình chuyên cho công việc của lớp Router, chẳng hạn phán sự kiện, phân phối theo batch, và truy hồi ngữ cảnh, có thể cải thiện thêm thông lượng và chất lượng quyết định của lớp Router.

Bộ nhớ cũng giới hạn mức hệ thống có thể nhân rộng. Lớp Router sống lâu, cùng Chain of Recall trên đồ thị tham chiếu, chủ yếu xử lý truy hồi theo nhu cầu các tác vụ gần đây và lịch sử session. Khi hệ thống đã chạy hàng tháng hoặc lâu hơn, bộ nhớ dài hạn trở thành nút thắt chính.

8.2 Làm sao làm việc với một agent không có session

Vì kiến trúc hai tầng giấu việc quản lý nhiều session khỏi người dùng, session không còn là mối quan tâm chính của thiết kế sản phẩm. Nhưng khi các session thực thi bên dưới không còn ánh xạ trực tiếp tới các cuộc trò chuyện trên giao diện, một câu hỏi mới xuất hiện: làm sao trình bày tác vụ cho người dùng, và những hình thức tương tác cùng quản lý dự án nào cảm giác tự nhiên. Chúng tôi nghĩ cửa sổ chat trở thành trung tâm tương tác một phần vì phụ thuộc đường đi (path dependence). Nhiều tương tác hơn có thể chuyển vào các giao diện chuyên theo lĩnh vực, như với instance Super-agent của chúng tôi, vốn làm việc trực tiếp trong GitHub Issues và Pull Requests. Session cũng có thể còn lại trên giao diện vì người dùng đã quen, nhưng một cuộc trò chuyện mà người dùng thấy không nhất thiết tương ứng với một session bên dưới.

Các mục trước chủ yếu đề cập tương tác của con người lúc bắt đầu một tác vụ và lúc ký duyệt. Nhưng trong giai đoạn chuyển tiếp này, khi mô hình đang cải thiện nhanh, nhiều tác vụ vẫn cần một người giữa chừng. Cũng đáng khám phá làm sao thiết kế sản phẩm có thể để người dùng can thiệp từng bước vào các chi tiết then chốt mà không mất hiệu quả của công việc nền tự chủ. Ví dụ, người dùng có thể bước vào, tiếp quản, hoặc làm việc với agent theo thời gian thực tại bất kỳ điểm nào trong quá trình thực thi nền.

Nhìn chung, việc quản lý dự án và tương tác mà người dùng cần phụ thuộc nặng vào lĩnh vực công việc và phong cách cá nhân của họ, nên thiết kế cuối cùng có khả năng được tùy biến cao. DeepSeek Harness có kiến trúc mở, giúp việc tùy biến như vậy dễ hỗ trợ hơn.

8.3 Làm sao định nghĩa ranh giới ngữ cảnh và cộng tác qua A2A

Cho đến nay chúng tôi đã thảo luận thiết kế của một instance Super-agent đơn, và giả định rằng mọi thông tin trong phạm vi của nó được gom vào một ngữ cảnh toàn cục. Khi việc sử dụng tăng từ cá nhân và đội nhỏ lên các tổ chức lớn hơn, quyết định cấp phát Super-agent trên thực tế trở thành quyết định ngữ cảnh nào được chia sẻ và ngữ cảnh nào được tách. Những phần của tổ chức cần ngữ cảnh dùng chung thì dùng chung một instance, và những phần cần tách biệt thì mỗi phần có instance riêng.

Khi đã có các instance tách biệt trong hoặc giữa các tổ chức, cộng tác xuyên ranh giới của chúng là giao tiếp A2A, ví dụ giữa personal agent của từng thành viên và Super-agent dùng chung của đội. Ở đây A2A nghĩa là giao tiếp agent-to-agent nói chung, không phải một giao thức cụ thể. Chúng tôi vẫn cần làm rõ làm sao các agent không chia sẻ ngữ cảnh bên dưới và mỗi bên đại diện một ranh giới quyền khác nhau có thể giao tiếp và cộng tác một cách an toàn, tin cậy.

8.4 Làm sao bảo đảm bảo mật và quyền riêng tư

Thiết kế kích hoạt theo sự kiện ở Mục 3 cho phép một phạm vi môi trường rộng hơn dẫn dắt agent, nhưng cũng phơi agent trước nhiều đầu vào không tin cậy hơn. Nếu bảo mật và quyền riêng tư không được xử lý tốt, một Super-agent chỉ có thể làm việc trong một phạm vi rất nhỏ, được tin cậy.

Ví dụ, thiết kế ở Mục 5 chạy Agent Loop trên đám mây và cài các daemon nhẹ trên các thiết bị thực thi. Nó ngầm giả định rằng đám mây và các endpoint tin nhau. Nhưng Agent Loop trên đám mây cứ nhận các sự kiện bên ngoài, trong khi các thiết bị endpoint giữ mã nguồn riêng, dữ liệu nhạy cảm, và thông tin xác thực cục bộ. Kết nối hai bên tạo ra rủi ro bảo mật và quyền riêng tư đáng kể. Nếu một xâm nhập phía máy chủ hoặc một prompt injection xâm phạm Agent Loop, mọi thiết bị endpoint kết nối với nó có thể bị chiếm quyền.

Thông tin xác thực có thể rò rỉ ngay cả khi đám mây không bao giờ bị xâm phạm. Miễn là thông tin xác thực trên một endpoint có thể vào ngữ cảnh của mô hình, việc thực thi bình thường có thể phơi chúng. Agent vì vậy cần một cách dùng thông tin xác thực mà không bao giờ nhìn thấy chúng. Để kiến trúc này được dùng rộng hơn, nó phải giải những bài toán bảo mật và quyền riêng tư này trong khi vẫn giữ khả năng truy hồi ngữ cảnh từ nhiều môi trường khác nhau.

9. Kết luận

Thay vì đề xuất lý thuyết mới, thiết kế này áp dụng những ý tưởng kỹ thuật cổ điển từ hệ thống máy tính vào việc xây hệ thống agent. Các bản triển khai cụ thể sẽ thay đổi khi công nghệ phát triển, nhưng chúng tôi tin những ý tưởng thiết kế hệ thống đứng sau chúng sẽ còn hữu ích lâu hơn. Instance Super-agent nội bộ của chúng tôi, xây trên những ý tưởng này và trên DeepSeek Harness, đã đang chạy liên tục. Nó giúp hàng ngày với việc tái hiện và sửa issue, phản hồi code review, và phát triển chính DeepSeek Harness.

Như chúng tôi đã nêu từ đầu, các mô hình lớn cần ngày càng ít sự can thiệp của con người trên từng tác vụ đơn lẻ, nên nút thắt đối với những bước tăng năng suất tiếp theo đang dịch sang sự chú ý của con người. Cùng nhau, kiến trúc hai tầng, thiết kế kích hoạt theo sự kiện, tương tác đa kênh bất đồng bộ, tách compute-storage, và một Watchdog bên ngoài, cho phép hệ thống đảm nhận công việc nhàm chán là quản lý session và đồng bộ ngữ cảnh. Con người khi đó có thể dịch lên cao hơn, từ các chi tiết thực thi tới các quyết định và việc ký duyệt ở tầng cao hơn.

Được xây theo cách này, một agent không còn chỉ là một cửa sổ chat chờ chỉ dẫn. Nó trở thành một cộng sự tự chủ, luôn trực tuyến trong các môi trường số mà người ta dùng. Với cá nhân, nó có thể là một personal agent giúp các tác vụ hàng ngày xuyên các thiết bị. Với các đội, nó trở thành một phần của workflow R&D, nhận tác vụ và đẩy chúng tiến lên. Chúng tôi tin rằng khi mô hình và kiến trúc hệ thống cùng tiến hóa, cách làm việc tự chủ hơn này có thể trở thành chuẩn mực trong cộng tác giữa con người và agent.

Một phần thiết kế trong bài này được triển khai trong dsh-superagent-prototype. Plugin này chỉ là một prototype để xác thực hướng kỹ thuật, không phải sản phẩm chính thức của DeepSeek.

Tác giả và lời cảm ơn

Bài này dựa trên công việc chung của đội DeepSeek Harness. Yujia Qiao triển khai hệ thống và viết bài. Huanqi Cao, Zui Chen, Xieting Chu, Tianyi Cui, Shiyuan Feng, Yudong Han, Kexin Liu, Shichun Liu, Gesi Luo, Yifan Shi, Tongrui Xiong, Hanxiang Xu, C.C. Yu, Ziya Zhang, F. Zhou, và những người khác đã tham gia review, thảo luận và góp ý. Cả hệ thống lẫn bài viết này đều chịu ơn nhiều từ những trao đổi hàng ngày của đội và kinh nghiệm đội đã tích lũy.

## Media

- `image_01.jpg` (ảnh): https://pbs.twimg.com/media/HWCG3p_a4AAGJPI.jpg?name=orig
- `image_02.jpg` (ảnh): https://pbs.twimg.com/media/HWB910MbcAAF68B.jpg?name=orig
- `image_03.jpg` (ảnh): https://pbs.twimg.com/media/HWCACygasAAvhLx.jpg?name=orig
- `image_04.jpg` (ảnh): https://pbs.twimg.com/media/HWB-3mwa4AAd7HW.jpg?name=orig
- `image_05.jpg` (ảnh): https://pbs.twimg.com/media/HWCAXLOaoAELExc.jpg?name=orig
- `image_06.jpg` (ảnh): https://pbs.twimg.com/media/HWB-bbPaYAAwiP3.jpg?name=orig
- `image_07.jpg` (ảnh): https://pbs.twimg.com/media/HWB9kRhagAA9Qv_.jpg?name=orig
- `image_08.jpg` (ảnh): https://pbs.twimg.com/media/HWB_CSNbAAAq4Ur.jpg?name=orig
- `image_09.jpg` (ảnh): https://pbs.twimg.com/media/HWB-t4aboAAc4z4.jpg?name=orig
- `image_10.jpg` (ảnh): https://pbs.twimg.com/media/HWB9aQxbsAI02Ht.jpg?name=orig
- `image_11.jpg` (ảnh): https://pbs.twimg.com/media/HWB-BsLasAAi5Qe.jpg?name=orig
- `image_12.jpg` (ảnh): https://pbs.twimg.com/media/HWB_UbGbgAANrKk.jpg?name=orig
- `image_13.jpg` (ảnh): https://pbs.twimg.com/media/HWCEDgNbIAAzqbX.jpg?name=orig
- `image_14.jpg` (ảnh): https://pbs.twimg.com/media/HWB-jgWbgAASHEr.jpg?name=orig
