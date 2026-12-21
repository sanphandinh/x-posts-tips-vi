# kiếm tiền với AI agent trên reddit (hướng dẫn đầy đủ)

- **Tác giả:** Chris (@everestchris6)
- **Thời gian:** 2026-08-09 21:11:58 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/everestchris6/status/2086455451429060984
- **Loại:** article

![Ảnh bìa](image_01.jpg)

tôi từng kiếm khoảng $1,000/ngày trên reddit chỉ bằng cách đăng bài và trả lời tin nhắn riêng (DM).

đây là toàn bộ cách làm:

đến cuối bài này, bạn sẽ biết cách tìm một vấn đề mà mọi người đã sẵn sàng trả tiền để giải quyết, cách xây dựng thứ giải quyết vấn đề đó, và cách tiếp cận những người đó miễn phí. tôi cũng sẽ chỉ cho bạn cách thiết lập một agent chạy khoảng 95% quy trình này cho bạn.

trước hết, vì sao lại là reddit:

có một cộng đồng cho mọi vấn đề mà một người có thể gặp phải. bất kể bạn đang nghĩ đến việc bán thứ gì, đều có những người có đúng vấn đề đó đã tập trung ở một nơi và nói về nó mỗi ngày. bạn không cần phải tìm họ hay xây dựng một lượng khán giả trước.

các bài đăng cũng xếp hạng trên google. reddit nằm gần đầu kết quả tìm kiếm cho gần như mọi câu hỏi mọi người gõ vào, nên một bài bạn viết một lần vẫn tiếp tục được những người thậm chí không bao giờ mở reddit tìm thấy.

mỗi cộng đồng trong số này là một danh sách liên tục những thứ mọi người muốn mà không tìm thấy, nằm công khai ở đó. vậy nên bạn không phải đoán một sản phẩm rồi sau đó đi săn người mua. bạn đọc những gì họ đã đang yêu cầu, rồi bán lại cho họ ngay tại cùng một nơi.

đó là điều tôi đã làm với saas của mình, một công cụ tự bán website cho các doanh nghiệp địa phương. reddit là kênh marketing duy nhất mà nó từng có và nó kiếm khoảng $1,000 một ngày gần như ngay từ bài đăng đầu tiên. bài đăng giải thích phương pháp google sheet đạt 1.1 triệu lượt xem và 1.4k upvote. một bài khác về một file PDF giá $9 đạt 1.2 triệu. trước đó tôi bán một hướng dẫn PDF về một vấn đề sức khỏe mà chính tôi từng trải qua. số tiền nhỏ hơn, nhưng tôi đã ngừng đăng bài về nó gần hai năm trước và mọi người vẫn nhắn tin cho tôi về nó mỗi tuần.

![](image_02.jpg)

vậy đây là toàn bộ mọi thứ theo thứ tự, bắt đầu với việc nên bán gì.

hầu hết mọi người làm ngược, họ xây dựng thứ gì đó trước rồi đi tìm người để bán cho họ.

hãy làm theo chiều ngược lại. hãy đi đọc subreddit trước khi bạn tạo bất cứ thứ gì.

cùng những câu hỏi đó xuất hiện lặp đi lặp lại trong mọi cộng đồng. mọi người hỏi cách xử lý một việc gì đó, hỏi liệu có công cụ nào cho một công việc cụ thể không, hỏi điều gì đã hiệu quả với người khác. bạn sẽ thấy mô hình đó sau vài giờ lướt. những câu hỏi lặp lại đó là một danh sách những thứ mọi người muốn mà không tìm thấy, và danh sách đó có giá trị hơn bất kỳ ý tưởng nào bạn tự nghĩ ra.

kiến thức của chính bạn quan trọng ở đây, nhưng chỉ vì nó cho phép bạn trả lời một trong những câu hỏi đó một cách đàng hoàng.

đây là một prompt giúp khơi ra điều đó từ bạn

phần khó không phải là bạn không biết gì đáng để bán. mà là bất cứ điều gì bạn biết đã ngừng cảm thấy giống như kiến thức từ lâu rồi.

dán cái này vào claude/chatgpt và trả lời nó một cách trung thực. nó sẽ hỏi bạn một số điều, rồi cho bạn biết thực sự có gì trong đó.

"bạn đang giúp tôi tìm thứ gì đó tôi có thể bán dựa trên những gì tôi đã biết. hãy hỏi tôi từng câu một và chờ câu trả lời của tôi trước khi chuyển sang câu tiếp theo. đừng tóm tắt hay động viên tôi giữa các câu hỏi.

hỏi tôi những câu này theo thứ tự, và hỏi thêm về bất cứ điều gì mơ hồ hoặc chung chung:

1. mọi người tìm đến bạn để nhờ giúp đỡ việc gì, ngay cả những việc nhỏ?

1. bạn đã phải tự tìm ra điều gì vì không ai chịu giải thích nó cho đàng hoàng?

1. điều gì bây giờ bạn làm mất mười phút mà trước đây từng mất hàng tuần?

1. bạn đã thấy mọi người lãng phí tiền ở đâu khi làm một việc gì đó sai cách?

1. bạn biết điều gì mà người khác sẽ mất một năm để học từ đầu?

khi tôi đã trả lời cả năm câu, hãy làm điều này:

rút ra mọi mảnh kiến thức cụ thể tôi đã cho bạn và vứt bỏ bất cứ điều gì chung chung.

với mỗi mảnh, hãy cho tôi biết chính xác ai đang có vấn đề đó ngay lúc này, và người đó sẽ gõ gì vào google lúc 2 giờ sáng khi nó đang làm phiền họ.

nêu tên các subreddit nơi những người đó ở.

rồi cho tôi biết những cái nào trong số này đáng theo đuổi và những cái nào không, và hãy thẳng thắn về điều đó. nếu một cái không có lượng khán giả nào trả tiền cho bất cứ thứ gì, hãy nói vậy và cho tôi biết vì sao thay vì ép nó thành một sản phẩm.

với những cái còn lại, hãy cho tôi một chuỗi tìm kiếm theo dạng site:reddit.com/r/[subreddit] "how do i" và bảo tôi đi đọc kết quả của ba tháng gần nhất trước khi tin bất cứ điều gì trong này.

đừng cho tôi một tên doanh nghiệp, một kế hoạch, hay một landing page. dừng lại ở ý tưởng và bước kiểm chứng."

chỉ dẫn cuối cùng khá quan trọng vì nó được cho là dừng lại ở một ý tưởng mà sau đó bạn tự đi kiểm chứng, bởi vì một ý tưởng xuất hiện từ một cửa sổ chat và chưa bao giờ được kiểm chứng với người thật thì về cơ bản chẳng có giá trị gì

phiên bản nhanh là các toán tử tìm kiếm của google, vì chức năng tìm kiếm của chính reddit rất tệ. tìm kiếm site:reddit.com/r/subredditname "how do i" và bạn sẽ nhận được mọi thread bắt đầu theo cách đó. thay cụm từ đó bằng bất cứ điều gì mọi người nói khi họ bị kẹt. "is there a tool that", "does anyone know how to", "i wish there was". rồi mở menu công cụ của google và lọc theo ba tháng qua,

![](image_03.jpg)

điều đó cho bạn cảm nhận về nó, còn với phiên bản thực sự bạn muốn dữ liệu thật.

kết nối apify MCP với claude. nó ở mcp.apify.com và sau đó nói cho claude biết bạn cần gì bằng tiếng Anh đơn giản. kiểu như: using the apify MCP, find me a good reddit scraper, i need every post and comment from r/whatever for the last three months. nó sẽ đi tìm actor phù hợp, chạy nó, và đưa lại dữ liệu cho bạn.

![](image_04.jpg)

rồi bạn hướng nó vào đống dữ liệu đó. đưa cho nó thứ gì đó như thế này:

"đây là ba tháng bài đăng và bình luận từ r/[subreddit]. đọc tất cả và cho tôi biết:

những vấn đề xuất hiện lặp đi lặp lại, xếp hạng theo tần suất mọi người nêu ra và mức độ khó chịu họ thể hiện khi nêu ra.

với mỗi vấn đề, trích dẫn cho tôi hai hoặc ba dòng thật từ dữ liệu để tôi có thể thấy những người này thực sự mô tả nó như thế nào.

những vấn đề nào trong số này mọi người đã đang cố trả tiền cho ai đó để giải quyết, và họ hiện đang dùng gì thay thế.

rồi cho tôi biết tôi nên xây dựng cho vấn đề duy nhất nào, và sản phẩm nên là gì. một hướng dẫn PDF hoặc một bản tin trả phí, không phức tạp hơn thế. nếu không có vấn đề nào trong số này đáng để xây dựng, hãy nói vậy thay vì ép buộc một vấn đề."

vậy toàn bộ nghiên cứu được xây dựng từ những gì mọi người đã viết công khai trong ba tháng qua.

bán cho những người cần nó ngay bây giờ

một điều tôi nhận thấy ở cả hai sản phẩm. nó hiệu quả hơn nhiều khi những người bạn bán cho muốn vấn đề biến mất ngay hôm nay.

ai đó đang đối phó với một vấn đề sức khỏe ảnh hưởng đến tuần của họ đang tìm kiếm một câu trả lời ngay lúc này. một chủ doanh nghiệp đang mất khách hàng vì website của anh ta bị hỏng đang tìm kiếm ngay lúc này. hãy so sánh điều đó với ai đó đang mơ hồ tự hỏi liệu họ có nên học một kỹ năng vào một lúc nào đó không, người sẽ đọc bài của bạn, đồng ý với nó, và không làm gì cả.

vậy khi bạn xem qua những subreddit đó, hãy chú ý đến cách các câu hỏi được viết. sự khẩn cấp thể hiện trong cách diễn đạt.

tôi cũng sẽ nói nửa còn lại của điều này, vì nó quan trọng. những người ở trạng thái đó rất dễ bị lợi dụng và bạn không nên làm vậy. chỉ bán vào một vấn đề bạn thực sự hiểu và có thể thực sự giúp đỡ. nếu không thể, bạn sẽ bị phát hiện nhanh chóng trong một cộng đồng như vậy.

xây dựng thứ đó:

sản phẩm của bạn là một hướng dẫn PDF hoặc một bản tin trả phí. đừng xây dựng phần mềm cho sản phẩm đầu tiên của bạn. bạn đã có nghiên cứu từ bước trên, vậy hãy bảo claude viết hướng dẫn từ đó, sử dụng ngôn ngữ thực tế mọi người đã dùng trong những thread đó thay vì những từ bạn sẽ chọn. đó là điều khiến nó đọc như được viết cho họ.

một bản tin đáng cân nhắc hơn một file PDF bán một lần nếu lượng khán giả ở phía nhỏ hơn, vì ít người mua hơn có nghĩa là bạn cần mỗi người có giá trị hơn một lần bán duy nhất. tôi tính $9 một tháng cho bản tin của mình, mức đủ thấp để ai đó đang tích cực đối phó với vấn đề không dừng lại suy nghĩ về nó.

rồi bạn cần một nơi nào đó để gửi mọi người đến. phần đó tôi làm trong cursor với tiện ích mở rộng claude code, tôi có một file skill với stack và các component đã có sẵn trong đó, vậy bạn đính kèm nó, cho nó biết trang đó dùng để làm gì, và nó xây dựng landing page. bạn có thể tìm thấy file skill ở đây: https://t.me/+pbCBBtUEtu1lZDA1

mọi thứ khác trong bài viết này chạy trong claude trên web hoặc ứng dụng desktop. landing page là phần duy nhất cần cursor.

![](image_05.jpg)

sau đó bạn có một sản phẩm và một nơi để mua nó, và điều duy nhất còn lại là đưa mọi người đến đó.

reddit thực sự hoạt động như thế nào

giờ là cơ chế, vì đây là nơi bài đăng đầu tiên của hầu hết mọi người chết

người theo dõi gần như không có tác dụng gì trên reddit. hệ thống theo dõi tồn tại nhưng hầu như không ai thấy bài của bạn vì họ theo dõi bạn. tôi có 0 người theo dõi khi bắt đầu và tài khoản chỉ tích lũy được 174 người theo dõi qua các bài đăng đạt hàng triệu lượt xem. nó không tạo ra khác biệt gì cho bất cứ điều gì.

điều quan trọng là karma. karma là điểm bạn tích lũy khi bài đăng và bình luận của bạn được upvote, và hầu hết các subreddit đáng đăng bài đều đặt mức tối thiểu trước khi họ cho phép bạn đăng bài.

hai chi tiết mọi người bỏ lỡ. nhiều subreddit kiểm tra karma bình luận cụ thể, không phải tổng của bạn, vậy nên một tài khoản được nâng đỡ bởi một bài đăng phổ biến vẫn sẽ không đủ điều kiện. và nhiều subreddit trong số đó cũng yêu cầu tài khoản phải có một độ tuổi nhất định, điều mà không lượng karma nào sửa được.

nếu bạn không đáp ứng được, automod sẽ xóa bài của bạn trong vài giây. bạn nhận được một tin nhắn giải thích bạn đã thiếu điều gì và không một con người nào đã thấy những gì bạn viết.

để tham khảo, tài khoản tôi đã dùng có khoảng 6,800 karma và đã năm tuổi. đó không phải là một con số lớn. nó chỉ vừa đủ để trông thật.

![](image_06.jpg)

tài khoản lâu năm, và chúng thực sự là gì:

vậy mọi người đi tìm mua một tài khoản đã đáp ứng những yêu cầu đó.

một tài khoản cũ và một tài khoản có karma là hai sản phẩm khác nhau. thứ thường được bán là thứ gì đó được đăng ký trong quá khứ, được sử dụng trong vài tuần, rồi bị bỏ mặc. nó thực sự cũ và nó vẫn vô dụng, vì bạn đăng bài từ nó và automod xóa nó giống như nó sẽ xóa một tài khoản hoàn toàn mới.

đó là điều không ai nói cho bạn biết. tuổi đời đơn thuần giúp bạn vượt qua gần như không gì cả.

nếu bạn vẫn mua, hãy kiểm tra bốn điều. tài khoản bao nhiêu tuổi, có bao nhiêu karma trên đó, liệu karma đó đến từ bình luận hay từ bài đăng, và liệu tài khoản đã xong đời chưa.

xong đời có nghĩa là bị shadowban, hoặc trước đây đã được người sở hữu nó dùng để spam. shadowban là loại khó chịu vì mọi thứ trông bình thường từ bên trong tài khoản. bài đăng của bạn xuất hiện trên hồ sơ của chính bạn và không ai khác có thể thấy nó. bạn sẽ cho rằng bài đăng đã thất bại trong khi nó chưa bao giờ hiển thị với bất kỳ ai. mở hồ sơ trong một cửa sổ riêng tư khi đã đăng xuất, và nếu các bài đăng ở đó thì bạn ổn, còn nếu trang trống thì tài khoản đã chết. làm điều đó trước khi bạn trả tiền cho bất kỳ ai.

những tài khoản rẻ nhất được chào bán gần như luôn đã cày karma bằng cách đăng lại nội dung cũ, điều mà reddit giỏi phát hiện, và những tài khoản đó bị gắn cờ nhanh chóng. trả nhiều tiền hơn cũng không sửa được vấn đề cơ bản, vì bạn vẫn đang trả tiền cho tuổi đời trong khi thứ bạn cần là karma.

nuôi tài khoản của chính bạn:

đây là điều tôi thực sự sẽ bảo bạn làm. lấy một tài khoản cũ, hoặc mua một tài khoản chỉ vì tuổi đời, và tự đặt karma lên đó.

trong hai tuần đầu tiên bạn không đăng bất cứ thứ gì. bạn bình luận. khoảng mười lăm bình luận một ngày trong các subreddit lớn, chung chung, trả lời những điều bạn thực sự có câu trả lời. nó không cần suy nghĩ và nó vượt qua gần như mọi yêu cầu karma bạn sẽ gặp.

nó cũng làm một điều khác. nó để lại cho tài khoản một lịch sử đọc như một con người, điều quan trọng khi một moderator xem hồ sơ của bạn sau khi bạn đăng bài.

tài khoản tôi đã dùng là một tài khoản của chính tôi từ nhiều năm trước. cuộn xuống đủ xa trên đó và có tôi đang hỏi các câu hỏi về sức khỏe vào năm 2021, không điều gì trong số đó liên quan đến bất cứ thứ gì tôi bán sau này. đó là diện mạo của một tài khoản thật.

hãy rõ ràng về các quy tắc

thỏa thuận người dùng của reddit không cho phép bán hoặc chuyển nhượng tài khoản, vậy nên việc mua một tài khoản vi phạm nó đối với cả hai người liên quan. vận hành nhiều tài khoản để đẩy cùng một sản phẩm cũng đi ngược lại cách hầu hết các subreddit này được dự định hoạt động.

điều đó có nghĩa là trong thực tế, một lệnh cấm không phải là xui xẻo, nó là kết quả cuối cùng.

tài khoản đó hiện đã bị cấm vĩnh viễn, nó năm tuổi, 6,800 karma, hàng triệu lượt xem qua những bài đăng đó. tôi biết nó sẽ đến và nó vẫn đến. vậy hãy coi mọi tài khoản là tạm thời và giữ một tài khoản khác đang xây dựng karma ở hậu trường.

![](image_07.jpg)

điều gì khiến bạn bị cấm khi bạn cố tự động hóa

tôi đã bỏ tiền thật để kiểm chứng điều này để bạn không cần phải làm vậy.

tôi đã thử vpn, private proxy rồi mọi kết hợp của những thứ đó mà tôi có thể nghĩ ra.

mọi phiên bản đều kết thúc theo cùng một cách, với các tài khoản bị cấm, thường trong vòng vài ngày kể từ bài đăng tự động đầu tiên.

địa chỉ ip của bạn là thứ ít nhất trong những gì họ đang xem xét. reddit đọc dấu vân tay trình duyệt, thời điểm các hành động của bạn, những gì tài khoản làm ở cả hai phía của việc đăng bài, và bao nhiêu tài khoản đã từng chạm vào cùng một thiết lập. tôi cứ tin rằng mình chỉ cách một cấu hình nữa là nó sẽ hoạt động và tôi chưa bao giờ đạt được điều đó.

những gì bạn thực sự có thể tự động hóa:

gần như mọi thứ khác, mặc dù vậy. nghiên cứu tự chạy. scraper và bản tóm tắt hàng tuần về những gì mọi người đang yêu cầu không cần bạn chút nào một khi chúng đã được thiết lập.

việc viết phần lớn được tự động hóa. tôi đưa cho claude chủ đề và góc nhìn của tôi và để nó soạn thảo bài đăng, rồi tôi viết lại bằng lời của chính mình. văn phong AI giờ đã rõ ràng với mọi người và độc giả reddit đặc biệt giỏi phát hiện nó.

phiên bản tốt hơn là khiến nó đọc subreddit trước khi nó viết một từ nào. bạn đã có ba tháng bài đăng đã scrape từ bước nghiên cứu, vậy hãy bảo claude xem những bài thực sự hiệu quả, tìm ra cách những người đó viết và định dạng nào tồn tại được ở đó, và biến điều đó thành một file skill để viết bài bằng giọng của cộng đồng đó. nó tự động lưu skill và mọi bản nháp sau đó đều ra đúng hình dạng thay vì giọng chung chung mà nó mặc định dùng.

mỗi subreddit có giọng điệu riêng, đây là sự khác biệt giữa một bài đăng chạm được đến mọi người và một bài nhận được bốn bình luận nói rằng nó nghe giống AI.

rồi bạn bàn giao chính việc đăng bài. việc này đơn giản để thuê trên upwork hoặc onlinejobs.ph, theo giờ hoặc trả tiền theo bài đăng. những gì họ cần là một tài liệu với thông tin đăng nhập tài khoản, một lịch trình tài khoản nào đăng ở đâu vào ngày nào, các bản nháp, và một trang câu trả lời cho những câu hỏi mọi người hỏi nhiều nhất. giữ email khôi phục trên một địa chỉ chỉ bạn kiểm soát và không bao giờ bàn giao mật khẩu đó.

hãy làm thủ công trong vài tuần đầu tiên để bạn biết một bài đăng tốt trông như thế nào trong cộng đồng đó. một khi bạn biết, bạn có thể đặt các phần lặp lại lên một agent. tôi dùng hermes cho việc này vì nó chạy theo lịch trình tự thân và kết nối với các api, vậy nên nó có thể tiếp cận apify v.v. chỉ dẫn đại khái là: scrape những subreddit này mỗi tuần, xem điều gì đang hiệu quả, và có hai bài đăng đã viết sẵn chờ tôi mỗi ngày. rồi nó ping bạn khi chúng sẵn sàng và bạn đọc chúng, sửa bất cứ điều gì nghe không ổn, và tự đăng chúng.

vậy hình dạng của nó là một agent tìm ra những gì mọi người muốn và viết các bài đăng, và bạn dành khoảng hai mươi phút một ngày để kiểm tra và gửi bài.

các DM vẫn thủ công và tôi không nghĩ điều đó sẽ sớm thay đổi. đó là cùng một vấn đề phát hiện như việc đăng bài, và nó cũng là phần nơi tiền thực sự xảy ra, vậy nên đó là điều cuối cùng bạn muốn một bot làm tệ.

những gì đi vào bài đăng

hãy cho đi toàn bộ phương pháp. không phải một phiên bản đã loại bỏ phần hữu ích. phiên bản thật.

với unloopa tôi sẽ viết ra cách tìm doanh nghiệp trên google maps, cách xây dựng cho họ một trang web bằng các công cụ miễn phí, cách kết nối trang web đó với một google sheet để chủ sở hữu có thể tự chỉnh sửa nó, và email chính xác để gửi. bất kỳ ai cũng có thể đọc bài đăng đó và đi vận hành toàn bộ mọi thứ mà không bao giờ nói chuyện với tôi.

bản năng của bạn nói rằng điều đó phá hủy doanh số của bạn. nó làm điều ngược lại. cắt bỏ phần hữu ích là điều khiến một bài đăng cảm thấy giống một quảng cáo, và không ai đọc hay chia sẻ một quảng cáo. trao đi tất cả là điều duy nhất thuyết phục một người lạ rằng bạn biết chủ đề này.

bán thông tin cũng không thay đổi điều này. sản phẩm của tôi là một file PDF và tôi vẫn trả lời mọi thứ miễn phí. không ai trả tiền cho một bí mật tôi đã giữ lại. họ trả tiền để có tất cả ở một nơi thay vì lắp ráp lại chúng

tìm chi tiết duy nhất khiến mọi người dừng lại

viết nó sao cho nó không đọc giống một quảng cáo

bài đăng phải đọc giống sự giúp đỡ. khoảnh khắc nó nghe giống marketing, reddit xóa nó và các bình luận sẽ tấn công bạn.

không có link trong bài đăng/bình luận là có chủ ý. reddit và các moderator sẽ giết một bài đăng có link trong đó, và một link biến toàn bộ mọi thứ thành một quảng cáo trong đầu người đọc nên không điều gì khác bạn viết chạm được đến họ. việc khiến mọi người nhắn tin cho bạn cũng lọc ra mọi người không nghiêm túc.

trên các bài đăng về sức khỏe tôi sẽ kết thúc bằng một dòng nói rằng tôi đã viết xuống mọi thứ đã giúp tôi và tôi có thể gửi nó nếu ai đó muốn.

khi nào đăng bài:

đăng bài khi mọi người của bạn đang thức. với khán giả US điều đó có nghĩa là buổi sáng của họ, và nếu một bài đăng không đi đến đâu, hãy thử lại cùng bài đó vào buổi tối của họ khoảng 6pm hoặc 7pm.

nhưng đừng chỉ lấy điều đó làm quy tắc. hãy ngồi và nghĩ về ngày thực tế của người bạn đang bán cho. khi nào họ cầm điện thoại, họ có thức đêm với vấn đề này không, họ có kiểm tra reddit tại nơi làm việc không. nghe có vẻ là một việc ngớ ngẩn để dành thời gian và đó là sự khác biệt giữa một bài đăng được nhìn thấy và một bài chết. thử vài lần và bạn sẽ tìm thấy khung giờ.

các tin nhắn là công việc kinh doanh thực sự

không doanh thu nào từng đến trực tiếp từ một bài đăng. nó đến từ những gì xảy ra sau đó.

điều tôi sẽ làm thay vào đó là đặt một dòng ở cuối nói rằng tôi sẵn lòng trả lời các câu hỏi.

mọi người đọc nó và nhắn tin cho bạn, và một bài đăng hiệu quả mang lại rất nhiều tin nhắn như vậy mỗi ngày. ai đó cho bạn biết họ đang đối phó với điều gì và hỏi phải làm gì về nó. vậy bạn giúp họ một cách đàng hoàng. tôi sẽ đi sâu 5-10 tin nhắn với mọi người, đưa ra lời khuyên thật cho tình huống cụ thể của họ.

những người gửi DM là những người ấm [ghi chú dịch: "warm" ở đây chỉ những khách hàng tiềm năng đã có hứng thú]. hãy nghĩ về những gì họ đã phải làm để đến được đó. họ đọc toàn bộ bài đăng, vào hồ sơ của bạn, mở một cuộc trò chuyện và gõ tình huống của họ cho một người lạ. không ai làm điều đó trừ khi họ thực sự muốn vấn đề biến mất.

sản phẩm xuất hiện sau đó, một khi cuộc trò chuyện đã đáng giá thời gian của họ. với hướng dẫn, đó là việc đề cập tôi đã viết toàn bộ mọi thứ xuống ở một nơi.

không ai trải nghiệm điều đó như một lời chào hàng, vì đến lúc đó họ đã quyết định rằng tôi biết mình đang nói về điều gì.

lượng truy cập cứ tiếp tục đến vì reddit xếp hạng tốt như vậy trên google, một thread/bài đăng bạn viết một lần vẫn tiếp tục kéo mọi người đến trong nhiều năm. tôi vẫn ở trang đầu cho một số tìm kiếm xung quanh hướng dẫn cũ đó và nó mang mọi người đến mỗi ngày mà không cần tôi làm gì.

tóm tắt

chạy các prompt/thiết lập ở trên, rồi đi đọc nơi những người đó đã ở và kiểm tra rằng các câu hỏi thực sự cứ tiếp tục xuất hiện. xây dựng câu trả lời cho một trong số chúng. có một tài khoản với karma thật trên đó, điều này mất vài tuần bình luận. đăng toàn bộ phương pháp miễn phí mà không có link trong đó. trả lời mọi tin nhắn một cách đàng hoàng và đề cập sản phẩm ở cuối.

nghiên cứu và việc viết có thể tự chạy. việc đăng bài được làm thủ công hoặc bạn mất các tài khoản.
