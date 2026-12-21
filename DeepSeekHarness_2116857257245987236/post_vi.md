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
