# Kiếm tiền với AI agent trên Reddit (hướng dẫn đầy đủ)

- **Tác giả:** Chris (@everestchris6)
- **Thời gian:** 2026-08-09 21:11:58 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/everestchris6/status/2086455451429060984
- **ID:** 2086455451429060984
- **Tương tác (lúc tải):** likes: 592, reposts: 41, replies: 24, quotes: 14, bookmarks: 1,780, impressions: 117,875
- **Loại:** X Article
- **Tiêu đề gốc:** make money with AI agents on reddit (full guide)
- **Tiêu đề dịch:** Kiếm tiền với AI agent trên Reddit (hướng dẫn đầy đủ)
- **Bookmark #:** 61/99
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh, giọng chữ thường. Giữ nguyên tên riêng (Reddit, Claude, ChatGPT, Apify, Cursor, Hermes, Upwork, unloopa) và các prompt gốc, kèm bản dịch tiếng Việt ngay dưới mỗi prompt. Các số liệu doanh thu/lượt xem là lời của tác giả, dịch nguyên, không xác minh thêm. Tác giả tự nêu việc mua/chuyển tài khoản Reddit đi ngược thỏa thuận người dùng, và các tài khoản/tự động hóa của ông đã bị cấm; dịch nguyên, không bổ sung hướng dẫn. Bản gốc có vài chỗ viết dở (câu 'reassembling them' cắt giữa chừng, 'i put real money into test this'); dịch bám sát.


## Text đi kèm bài post

https://t.co/Tzyg8tmICV

## Nội dung bài (bản dịch đầy đủ)

tôi đã kiếm khoảng 1.000 đô/ngày trên reddit chỉ bằng cách đăng bài và trả lời dm.

đây là toàn bộ cẩm nang:
tới cuối bài này bạn sẽ biết cách tìm một vấn đề người ta đã trả tiền để giải, cách xây thứ giải nó, và cách đứng trước những người đó miễn phí. tôi cũng sẽ chỉ bạn cách dựng một agent chạy khoảng 95% quy trình này cho bạn.
trước hết, vì sao reddit:
có một cộng đồng cho mọi vấn đề một người có thể có. dù bạn đang nghĩ bán gì, đã có người với đúng vấn đề đó tụ họp ở một chỗ và nói về nó mỗi ngày. bạn không phải đi tìm họ hay xây khán giả trước.
các bài post cũng xếp hạng trên google. reddit nằm gần đầu kết quả tìm kiếm cho gần như mọi câu người ta gõ vào, nên một bài bạn viết một lần cứ tiếp tục được tìm thấy bởi những người chẳng bao giờ mở reddit.
mỗi cộng đồng này là một danh sách đang chạy những thứ người ta muốn mà không tìm được, ngồi đó công khai. vậy bạn không đoán một sản phẩm rồi mới đi săn người mua sau. bạn đọc những gì họ đã đang hỏi, rồi bán lại cho họ ngay tại chỗ đó.
đó là điều tôi đã làm với saas của mình, một công cụ tự bán website cho doanh nghiệp địa phương. reddit là marketing duy nhất nó từng có và nó đã làm khoảng 1.000 đô một ngày từ gần như bài post đầu tiên. bài giải thích phương pháp google sheet đạt 1,1 triệu lượt xem và 1,4 nghìn upvote. một bài khác về một PDF 9 đô đạt 1,2 triệu. trước đó tôi bán một hướng dẫn PDF về một vấn đề sức khỏe mà chính tôi đã trải. tiền nhỏ hơn, nhưng tôi gần như đã ngừng đăng về nó hai năm trước và người ta vẫn nhắn tôi về nó mỗi tuần.

vậy đây là toàn bộ theo thứ tự, bắt đầu từ việc bán gì.

hầu hết người ta làm ngược, họ xây thứ gì đó trước rồi mới đi tìm người để bán.
hãy làm chiều kia. hãy đi đọc subreddit trước khi làm bất cứ thứ gì.
cùng những câu hỏi xuất hiện hết lần này tới lần khác trong mọi cộng đồng. người ta hỏi cách xử lý một việc, hỏi liệu có công cụ nào cho một việc cụ thể, hỏi cái gì đã chạy với ai khác. bạn sẽ thấy mô thức sau vài giờ lướt. những câu hỏi lặp lại đó là một danh sách những thứ người ta muốn mà không tìm được, và danh sách đó đáng giá hơn bất kỳ ý tưởng nào bạn tự nghĩ ra.
kiến thức của chính bạn quan trọng ở đây, nhưng chỉ vì nó cho phép bạn trả lời đúng một trong những câu hỏi đó.
đây là một prompt để kéo nó ra khỏi bạn
phần khó không phải là bạn chẳng biết gì đáng bán. mà là thứ bạn biết đã từ lâu không còn cảm giác như kiến thức.
dán cái này vào claude/chatgpt và trả lời thành thật. nó sẽ hỏi bạn, rồi nói cho bạn thực sự có gì ở trong đó.

```
you are helping me find something i can sell based on what i already know. ask me one question at a time and wait for my answer before moving on. don't summarise or encourage me between questions.
ask me these in order, and follow up on anything vague or general:
what do people come to you for help with, even in small ways?
what did you have to work out for yourself because nobody would explain it properly?
what takes you ten minutes now that used to take you weeks?
where have you watched people waste money doing something the wrong way?
what do you know that would take someone else a year to learn from scratch?
once i've answered all five, do this:
pull out every specific piece of knowledge i gave you and throw away anything generic.
for each one, tell me exactly who has that problem right now, and what that person would type into google at 2am when it's bothering them.
name the subreddits where those people are.
then tell me which of these are worth pursuing and which aren't, and be blunt about it. if one of them has no audience that pays for anything, say so and tell me why instead of forcing it into a product.
for the ones that survive, give me a search string in the form site:reddit.com/r/[subreddit] "how do i" and tell me to go read the last three months of results before i believe any of this.
do not give me a business name, a plan, or a landing page. stop at the idea and the check.
```

Bản dịch tiếng Việt:

```
bạn đang giúp tôi tìm thứ gì đó tôi có thể bán dựa trên những gì tôi đã biết. hỏi tôi từng câu một và đợi câu trả lời trước khi đi tiếp. đừng tóm tắt hay động viên tôi giữa các câu hỏi.
hỏi tôi những câu này theo thứ tự, và hỏi thêm bất cứ điều gì mơ hồ hoặc chung chung:
mọi người tới nhờ bạn giúp việc gì, dù là những việc nhỏ?
bạn đã phải tự tìm ra điều gì vì không ai chịu giải thích tử tế?
việc gì giờ chỉ mất bạn mười phút mà trước đây từng mất nhiều tuần?
bạn đã chứng kiến người ta phí tiền làm sai cách ở đâu?
bạn biết điều gì mà người khác phải mất một năm để học từ đầu?
khi tôi đã trả lời cả năm câu, làm việc này:
lôi ra từng mảnh kiến thức cụ thể tôi đã đưa và bỏ đi mọi thứ chung chung.
với mỗi cái, nói chính xác ai đang có vấn đề đó ngay lúc này, và người đó sẽ gõ gì vào google lúc 2 giờ sáng khi nó đang làm họ bận tâm.
nêu tên các subreddit nơi những người đó ở.
rồi nói cho tôi cái nào đáng theo và cái nào không, và hãy thẳng. nếu một trong số đó không có khán giả nào trả tiền cho bất cứ gì, hãy nói vậy và nói vì sao, thay vì cố nhồi nó thành một sản phẩm.
với những cái sống sót, cho tôi một chuỗi tìm kiếm dạng site:reddit.com/r/[subreddit] "how do i" và bảo tôi đi đọc kết quả ba tháng gần nhất trước khi tin bất kỳ điều nào trong này.
đừng đưa cho tôi tên việc kinh doanh, một kế hoạch, hay một trang đích. dừng ở ý tưởng và bước kiểm.
```

chỉ dẫn cuối khá quan trọng vì nó được thiết kế để dừng ở một ý tưởng rồi bạn tự đi xác minh, vì một ý tưởng ra từ cửa sổ chat mà chưa được đối chiếu với người thật về cơ bản chẳng đáng gì
phiên bản nhanh là các toán tử tìm kiếm google, vì thanh tìm của chính reddit thì tệ. tìm `site:reddit.com/r/subredditname "how do i"` và bạn sẽ có mọi thread bắt đầu như thế. đổi cụm từ thành bất cứ gì người ta nói khi họ bị kẹt. "is there a tool that", "does anyone know how to", "i wish there was". rồi mở menu tools của google và lọc ba tháng gần nhất,

điều đó cho bạn một cảm giác về nó, còn với phiên bản thật bạn muốn dữ liệu thực.
kết nối Apify MCP với claude. nó ở mcp.apify.com rồi nói với claude bạn cần gì bằng tiếng thường. đại loại: using the apify MCP, find me a good reddit scraper, i need every post and comment from r/whatever for the last three months. nó sẽ đi tìm đúng actor, chạy, và trả dữ liệu lại cho bạn.

rồi bạn chỉ nó vào đống đó. đưa cho nó thứ gì đó như thế này:

```
here is three months of posts and comments from r/[subreddit]. read all of it and tell me:
the problems that come up over and over, ranked by how often people raise them and how upset they sound when they do.
for each one, quote me two or three real lines from the data so i can see how these people actually describe it.
which of these problems people are already trying to pay someone to solve, and what they're currently using instead.
then tell me which single one i should build for, and what the product should be. a PDF guide or a paid newsletter, nothing more complicated than that. if none of these problems is worth building for, say that instead of forcing one.
```

Bản dịch tiếng Việt:

```
đây là ba tháng bài post và bình luận từ r/[subreddit]. đọc hết và nói cho tôi:
những vấn đề xuất hiện hết lần này tới lần khác, xếp theo mức thường xuyên người ta nêu và mức họ nghe có vẻ bực khi nêu.
với mỗi cái, trích hai hoặc ba dòng thật từ dữ liệu để tôi thấy những người này thực sự mô tả nó thế nào.
trong các vấn đề này, vấn đề nào người ta đã đang cố trả tiền cho ai đó để giải, và họ hiện đang dùng gì thay thế.
rồi nói cho tôi nên xây cho đúng một cái nào, và sản phẩm nên là gì. một hướng dẫn PDF hoặc một newsletter trả phí, không phức tạp hơn thế. nếu không vấn đề nào đáng xây, hãy nói vậy thay vì cố ép một cái.
```

vậy toàn bộ phần nghiên cứu được dựng từ những gì người ta viết công khai trong ba tháng gần nhất.
bán cho người cần nó ngay bây giờ
một điều tôi nhận thấy ở cả hai sản phẩm. nó chạy tốt hơn nhiều khi những người bạn bán muốn vấn đề biến mất hôm nay.
ai đó đang xử lý một vấn đề sức khỏe đang ảnh hưởng tới tuần của họ thì đang tìm câu trả lời ngay lúc này. một chủ doanh nghiệp đang mất khách vì website hỏng thì đang tìm ngay lúc này. so với ai đó đang nghĩ chơi liệu có nên học một kỹ năng lúc nào đó, người sẽ đọc bài của bạn, đồng ý, rồi chẳng làm gì.
vậy khi bạn đi qua những subreddit đó, hãy chú ý câu hỏi được viết thế nào. sự khẩn cấp hiện ra trong cách dùng từ.
tôi cũng sẽ nói nửa còn lại, vì nó quan trọng. người ta ở trạng thái đó dễ bị lợi dụng và bạn không nên làm vậy. chỉ bán vào một vấn đề bạn thực sự hiểu và thực sự có thể giúp. nếu không, bạn sẽ bị lộ rất nhanh trong một cộng đồng như thế.
xây thứ đó:
sản phẩm của bạn là một hướng dẫn PDF hoặc một newsletter trả phí. đừng xây phần mềm cho cái đầu tiên. bạn đã có nghiên cứu từ bước trên, vậy hãy bảo claude viết hướng dẫn từ đó, dùng đúng ngôn ngữ người ta đã dùng trong các thread ấy chứ không phải những từ bạn sẽ chọn. đó là điều khiến nó đọc như được viết cho họ.
một newsletter đáng cân nhắc hơn một PDF một lần nếu khán giả ở phía nhỏ hơn, vì ít người mua hơn nghĩa là bạn cần mỗi người đáng giá hơn một lần bán. tôi tính 9 đô một tháng cho cái của tôi, đủ thấp để ai đó đang thực sự xử lý vấn đề không dừng lại để nghĩ về nó.
rồi bạn cần một nơi để gửi người ta tới. phần đó tôi làm trong cursor với extension claude code, tôi đã có một file skill với stack và các component sẵn trong đó, nên bạn đính file ấy, nói nó trang dùng để làm gì, và nó dựng trang đích. bạn có thể tìm file skill ở đây: https://t.me/+pbCBBtUEtu1lZDA1
mọi thứ khác trong bài này chạy trong claude trên web hoặc ứng dụng desktop. trang đích là phần duy nhất cần cursor.

sau đó bạn có một sản phẩm và một nơi để mua nó, và việc duy nhất còn lại là đưa người ta tới đó.
reddit thực sự hoạt động thế nào
giờ tới phần cơ học, vì đây là chỗ bài post đầu tiên của hầu hết người ta chết
follower gần như chẳng làm gì trên reddit. hệ thống follow tồn tại nhưng hầu như không ai thấy bài của bạn vì họ follow bạn. tôi có không follower nào khi bắt đầu và tài khoản ấy suốt đời chỉ nhặt được 174 người trên những bài đạt hàng triệu lượt xem. nó chẳng tạo khác biệt gì.
cái quan trọng là karma. karma là điểm bạn tích khi bài post và bình luận được upvote, và hầu hết subreddit đáng đăng đều đặt một mức tối thiểu trước khi cho bạn đăng.
hai chi tiết người ta bỏ sót. nhiều subreddit kiểm tra cụ thể comment karma, không phải tổng, nên một tài khoản được một bài nổi nâng đỡ vẫn sẽ không đủ điều kiện. và rất nhiều nơi cũng yêu cầu tài khoản phải được một độ tuổi nhất định, điều mà không lượng karma nào sửa được.
nếu bạn không đạt, automod gỡ bài của bạn trong vài giây. bạn nhận một tin nhắn giải thích bạn thiếu gì và không một con người nào đã thấy những gì bạn viết.
để tham chiếu, tài khoản tôi dùng có khoảng 6.800 karma và đã năm tuổi. đó không phải con số lớn. nó chỉ vừa đủ để trông thật.

tài khoản đã già, và chúng thực sự là gì:
vậy người ta đi tìm mua một tài khoản đã đáp ứng các yêu cầu đó.
một tài khoản cũ và một tài khoản có karma là hai sản phẩm khác nhau. thứ thường được bán là cái gì đó được đăng ký trong quá khứ, dùng vài tuần, rồi bị bỏ đó. nó thực sự già và nó vẫn vô dụng, vì bạn đăng từ nó và automod gỡ giống như với một tài khoản mới toanh.
đó là điều không ai nói với bạn. chỉ riêng tuổi gần như chẳng giúp bạn qua được gì.
nếu bạn vẫn mua, hãy kiểm bốn thứ. tài khoản già tới mức nào, có bao nhiêu karma trên đó, karma đó tới từ bình luận hay từ bài post, và liệu tài khoản đã “xong đời” chưa.
xong đời nghĩa là bị shadowban, hoặc trước đó đã bị ai đó dùng để spam. shadowban là cái độc vì mọi thứ trông bình thường từ bên trong tài khoản. bài của bạn hiện trên profile của chính bạn và không ai khác thấy được. bạn sẽ cho rằng bài flop trong khi nó chưa từng hiện với bất kỳ ai. hãy mở profile trong cửa sổ riêng tư khi đã đăng xuất, nếu các bài còn đó thì bạn ổn, và nếu trang trống thì tài khoản đã chết. hãy làm vậy trước khi trả tiền cho ai.

những tài khoản rẻ nhất đang được chào hầu như luôn farm karma bằng cách đăng lại nội dung cũ, thứ mà reddit giỏi phát hiện, và những tài khoản đó bị gắn cờ rất nhanh. trả nhiều hơn cũng không sửa được vấn đề gốc, vì bạn vẫn đang trả tiền cho tuổi trong khi thứ bạn cần là karma.
làm nóng tài khoản của chính bạn:
đây là điều tôi thực sự sẽ bảo bạn làm. lấy một tài khoản cũ, hoặc mua một cái purely vì tuổi, rồi tự đặt karma lên đó.
hai tuần đầu bạn không đăng gì. bạn bình luận. khoảng mười lăm cái một ngày ở các subreddit chung lớn, trả lời những thứ bạn thực sự có câu trả lời. nó không cần suy nghĩ và nó vượt gần như mọi yêu cầu karma bạn sẽ gặp.
nó còn làm một việc nữa. nó để lại cho tài khoản một lịch sử đọc như một con người, điều quan trọng khi một moderator nhìn profile của bạn sau khi bạn đăng.
tài khoản tôi dùng là một tài khoản của chính tôi từ nhiều năm trước. kéo đủ sâu thì có tôi hỏi các câu về sức khỏe năm 2021, chẳng liên quan gì tới thứ tôi bán sau này. đó là vẻ một tài khoản thật.
hãy rõ về các quy tắc
thỏa thuận người dùng của reddit không cho phép bán hoặc chuyển nhượng tài khoản, nên việc mua một cái phá thỏa thuận đối với cả hai người liên quan. chạy nhiều tài khoản để đẩy cùng một sản phẩm cũng đi ngược cách hầu hết các subreddit này được thiết kế để vận hành.
điều đó nghĩa là, trên thực tế, một lệnh cấm không phải vận rủi, đó là kết cục cuối cùng.
tài khoản đó giờ bị cấm vĩnh viễn, nó năm tuổi, 6.800 karma, hàng triệu lượt xem trên các bài ấy. tôi biết nó sẽ tới và nó vẫn xảy ra. vậy hãy coi mỗi tài khoản là tạm thời và giữ một tài khoản khác đang xây karma ở phía sau.

cái gì khiến bạn bị cấm khi bạn cố tự động hóa
tôi đã bỏ tiền thật vào việc kiểm điều này để bạn không cần phải làm.
tôi đã thử vpn, proxy riêng, rồi mọi tổ hợp của chúng tôi nghĩ ra được.
mọi phiên bản đều kết thúc giống nhau, với các tài khoản bị cấm, thường trong vài ngày sau bài đăng tự động đầu tiên.
địa chỉ ip của bạn là thứ ít nhất họ đang nhìn. reddit đọc fingerprint trình duyệt, nhịp các hành động của bạn, tài khoản làm gì ở hai phía của việc đăng, và bao nhiêu tài khoản từng đụng cùng một setup. tôi cứ tin mình chỉ còn cách một cấu hình nữa là nó chạy, và tôi chưa bao giờ đúng.
thứ bạn thực sự có thể tự động hóa:
gần như mọi thứ khác, dù vậy. phần nghiên cứu chạy một mình. scraper và bản tóm tắt hàng tuần về những gì người ta đang hỏi không cần bạn chút nào một khi đã được dựng.
phần viết thì phần lớn được tự động hóa. tôi đưa claude chủ đề và góc của tôi rồi để nó nháp bài, rồi tôi viết lại bằng lời của mình. văn AI giờ đã lộ với người ta và độc giả reddit giỏi bất thường ở việc phát hiện nó.
phiên bản tốt hơn là bắt nó đọc subreddit trước khi viết một chữ. bạn đã có ba tháng bài đã scrape từ bước nghiên cứu, vậy hãy bảo claude nhìn những bài thực sự chạy, tìm ra cách những người đó viết và định dạng nào sống sót ở đó, rồi biến điều đó thành một file skill để viết bài bằng giọng của cộng đồng ấy. nó tự lưu skill và mọi bản nháp sau đó ra đúng hình thay vì giọng chung chung mặc định.
mỗi subreddit có tông riêng, đây là khác biệt giữa một bài hạ cánh được và một bài nhận bốn bình luận bảo nó nghe như AI.
rồi bạn bàn giao chính việc đăng. việc này thuê trên upwork hoặc onlinejobs.ph khá thẳng, theo giờ hoặc trả theo bài. thứ họ cần là một tài liệu với thông tin đăng nhập tài khoản, một lịch tài khoản nào đăng ở đâu vào ngày nào, các bản nháp, và một trang câu trả lời cho những câu người ta hỏi nhiều nhất. giữ email khôi phục trên một địa chỉ chỉ bạn kiểm soát và không bao giờ đưa mật khẩu đó.
hãy tự làm bằng tay vài tuần trước để bạn biết một bài tốt trông thế nào trong cộng đồng đó. một khi biết, bạn có thể đặt các phần lặp lại lên một agent. tôi dùng hermes cho việc này vì nó tự chạy theo lịch và kết nối tới api, nên nó tới được apify v.v. chỉ dẫn đại khái: scrape các subreddit này mỗi tuần, nhìn cái gì đang chạy, và có hai bài được viết sẵn chờ tôi mỗi ngày. rồi nó ping bạn khi chúng sẵn sàng và bạn đọc, sửa những gì nghe lệch, rồi tự đăng.
vậy hình dạng của nó là một agent tìm những gì người ta muốn và viết các bài, còn bạn bỏ khoảng hai mươi phút một ngày để kiểm và nộp.
các dm thì vẫn thủ công và tôi không nghĩ điều đó sớm thay đổi. đó là cùng bài toán phát hiện như việc đăng, và cũng là phần tiền thực sự xảy ra, nên đó là thứ cuối cùng bạn muốn một bot làm dở.
đưa gì vào bài post
hãy cho không toàn bộ phương pháp. không phải một phiên bản đã gỡ phần hữu ích. phiên bản thật.
với unloopa tôi viết ra cách tìm doanh nghiệp trên google maps, cách dựng cho họ một site bằng công cụ miễn phí, cách nối site đó với một google sheet để chủ tự sửa được, và đúng email để gửi. ai cũng có thể đọc bài đó rồi đi chạy toàn bộ mà không cần nói chuyện với tôi.
bản năng nói rằng điều đó phá doanh số của bạn. nó làm điều ngược lại. cắt phần hữu ích mới là thứ khiến một bài cảm giác như quảng cáo, và không ai đọc hay chia sẻ một quảng cáo. đưa hết tất cả là thứ duy nhất thuyết phục một người lạ rằng bạn biết chủ đề.
bán thông tin cũng không làm điều này đổi. sản phẩm của tôi là một PDF và tôi vẫn trả lời mọi thứ miễn phí. không ai trả tiền cho một bí mật tôi đã giấu. họ trả tiền để có tất cả ở một chỗ thay vì phải lắp lại chúng
tìm một chi tiết khiến người ta dừng lại
viết sao cho nó không đọc như một quảng cáo
bài post phải đọc như sự giúp đỡ. khoảnh khắc nó nghe như marketing, reddit gỡ nó và bình luận sẽ tấn công bạn.
không link trong bài/bình luận là có chủ đích. reddit và các moderator sẽ giết một bài có link trong đó, và một link biến cả bài thành một quảng cáo trong đầu người đọc nên không gì khác bạn viết sẽ đáp xuống. bắt người ta nhắn bạn cũng lọc ra tất cả những ai không nghiêm túc.
trên các bài về sức khỏe tôi sẽ kết bằng một dòng nói tôi đã viết xuống mọi thứ đã giúp tôi và tôi có thể gửi qua nếu ai muốn.

khi nào đăng:
đăng khi người của bạn đang thức. với khán giả Mỹ nghĩa là buổi sáng của họ, và nếu một bài chẳng đi tới đâu, thử lại cùng bài đó vào buổi tối của họ khoảng 6 giờ hoặc 7 giờ tối.
nhưng đừng chỉ lấy đó làm quy tắc. hãy ngồi nghĩ về ngày thực của người bạn đang bán. họ cầm điện thoại khi nào, họ có thức đêm với vấn đề này không, họ có kiểm reddit lúc làm việc không. nghe như một việc ngốc để bỏ thời gian và đó là khác biệt giữa một bài được thấy và một bài chết. thử vài lần và bạn sẽ tìm ra cửa sổ.
các tin nhắn mới là việc kinh doanh thật
không doanh thu nào tới trực tiếp từ một bài post. nó tới từ những gì xảy ra sau đó.
thay vào đó tôi sẽ đặt một dòng ở cuối nói tôi sẵn lòng trả lời câu hỏi.
người ta đọc rồi nhắn bạn, và một bài chạy tốt mang rất nhiều tin như thế mỗi ngày. ai đó kể họ đang xử lý gì và hỏi nên làm gì. vậy bạn giúp họ tử tế. tôi sẽ đi sâu 5–10 tin với người ta, đưa lời khuyên thật cho tình huống cụ thể của họ.
những người dm là những người đang ấm. hãy nghĩ họ phải làm gì để tới đó. họ đọc hết bài, vào profile của bạn, mở một cuộc chat và gõ tình huống của họ cho một người lạ. không ai làm vậy trừ khi họ thực sự muốn vấn đề biến mất.
sản phẩm xuất hiện sau, một khi cuộc trò chuyện đã đáng thời gian của họ. với hướng dẫn, đó là việc nhắc tôi đã viết toàn bộ xuống một chỗ.
không ai trải nghiệm điều đó như một lời chào hàng, vì lúc đó họ đã quyết tôi biết mình đang nói về cái gì.
traffic cứ tiếp tục tới vì reddit xếp hạng rất tốt trên google, một thread/bài bạn viết một lần cứ kéo người ta vào suốt nhiều năm. tôi vẫn ở trang đầu với một số lượt tìm quanh hướng dẫn cũ đó và nó mang người ta tới mỗi ngày mà không cần tôi làm gì.
tóm tắt
chạy các prompt/setup ở trên, rồi đi đọc nơi những người đó đã ở và kiểm rằng các câu hỏi thực sự cứ lặp lại. xây câu trả lời cho một trong số chúng. có một tài khoản với karma thật, việc đó mất vài tuần bình luận. đăng toàn bộ phương pháp miễn phí, không có link trong đó. trả lời mọi tin nhắn tử tế và nhắc tới sản phẩm ở cuối.
phần nghiên cứu và phần viết có thể tự chạy. việc đăng thì làm bằng tay, không thì bạn mất các tài khoản.

## Ảnh

- `image_01.jpg` — cover, 3000x1200, nguồn: https://pbs.twimg.com/media/HPSTkMqbgAAgU3M?format=jpg&name=orig
- `image_02.png` — article media, 498x532, nguồn: https://pbs.twimg.com/media/HPRiUJLakAA4OBk?format=png&name=orig
- `image_03.jpg` — article media, 1450x570, nguồn: https://pbs.twimg.com/media/HPRgQA1bMAMiOg_?format=jpg&name=orig
- `image_04.jpg` — article media, 3024x1706, nguồn: https://pbs.twimg.com/media/HPSG3bOa8AA_qeg?format=jpg&name=orig
- `image_05.jpg` — article media, 2228x1320, nguồn: https://pbs.twimg.com/media/HPSGvD0a8AAaPD6?format=jpg&name=orig
- `image_06.png` — article media, 1342x64, nguồn: https://pbs.twimg.com/media/HPRjWMPasAAK_5z?format=png&name=orig
- `image_07.jpg` — article media, 1178x1016, nguồn: https://pbs.twimg.com/media/HPSHsu7aoAAq_u9?format=jpg&name=orig
