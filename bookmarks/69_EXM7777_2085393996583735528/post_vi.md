# Cách xây một nhà máy UGC bằng AI trong Claude Code:

- **Tác giả:** Machina (@EXM7777)
- **Thời gian:** 2026-08-06 20:48:26 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/EXM7777/status/2085362363214201033
- **Loại:** quote-article

> Bài viết được @EXM7777 chia sẻ (quote) ngày 2026-08-06 22:54:08 (Asia/Saigon): https://x.com/EXM7777/status/2085393996583735528

![Ảnh bìa](image_01.jpg)

Tôi sẽ dạy bạn cách đi từ người hoàn toàn mới bắt đầu với AI UGC đến sở hữu một agent sản xuất quảng cáo hoàn chỉnh ở chế độ tự động. Tôi sẽ đưa cho bạn đúng các prompt, các công cụ cần dùng, các skill cần xây, và toàn bộ pipeline từ nghiên cứu đến sản phẩm media hoàn chỉnh... cộng thêm cách nối tất cả vào higgsfield supercomputer để tạo một vòng lặp chạy mà không cần bạn

UGC nghĩa là những quảng cáo trông như khách hàng tự quay bằng điện thoại của họ, vì đó là định dạng mọi người thực sự xem... và mọi video trong bài này đều ra từ đúng pipeline này: thương hiệu bịa ra, người dẫn được tạo ra, ngôn ngữ thật của ngành hàng

bạn cũng sẽ nhận được các quy luật tạo hình chỉ lộ ra sau những lần render thất bại thật: ngón tay thứ sáu, tuýp bị nhân đôi, dây giày tự buộc, nhãn tan thành nhiễu

[![Video](image_22.jpg)](https://x.com/EXM7777/status/2085362363214201033)

*Video — bấm vào ảnh để xem trên X.*

và hãy giữ một điều trước khi bất kỳ công cụ nào được nêu tên: chữ mới bán được quảng cáo, bản render chỉ cần đừng cản đường chúng

thử nghiệm với người tiêu dùng chạy trong năm nay đã đặt quảng cáo do người làm và quảng cáo AI đối đầu nhau trên cùng các bản brief chiến lược, và quảng cáo do người làm vẫn thắng

chỉ khoảng một phần tư người xem thậm chí nhận ra quảng cáo AI là AI... vậy điều phân biệt hai bên là tay nghề, và tay nghề nằm ở chữ

nghĩa là nhà máy bắt đầu ở ngôn ngữ của khách hàng và kết thúc ở bản render, không bao giờ ngược lại

![](image_02.jpg)

đây là những gì có bên trong:

- động cơ: một nền tảng, hai cánh cửa

- lớp nghiên cứu: tìm UGC thực sự bán được

- kho chứa: hàng trăm kịch bản thắng trong một thư mục obsidian

- toán kịch bản: lớp viết quảng cáo chuyển đổi được

- avatar: một người dẫn sống sót qua mọi clip

- các quy luật tạo hình: model làm được gì và không làm được gì

- cách tôi prompt Seedance, từng clip một

- lượt chạy nhà máy: hook trước, rồi mọi thứ song song

- lắp ráp, và cổng kiểm tra bắt những gì bạn bỏ sót

nếu bạn muốn bộ kit đầy đủ đằng sau bài này, các khung prompt, template kho chứa và các brief sẵn sàng chạy, đó là việc của cộng đồng real time AI ops tại weeklyaiops.com

### động cơ: một nền tảng, mọi model

một quảng cáo UGC duy nhất chạm tới một model hình ảnh cho ảnh sản phẩm, một model khác cho bảng nhân vật, một model video cho các clip, và âm thanh trên mọi clip đó, điều này bình thường nghĩa là bốn gói đăng ký và bốn hàng đợi render

higgsfield đặt tất cả lên một bề mặt đằng sau một lần đăng nhập, và nền tảng được xây cho việc dùng theo kiểu agentic, đó là điều một nhà máy cần

bạn có hai lựa chọn: supercomputer, cách dễ, một agent chạy ngay trên nền tảng...

hoặc cách tự xây, nơi mọi model của higgsfield đều gọi được thẳng từ Claude Code và agent của riêng bạn giữ pipeline, cái gì được tạo, khi nào, bằng model nào, theo thứ tự nào

supercomputer xứng đáng được nhìn kỹ hơn, vì UGC đúng là khối lượng công việc nó được xây cho

một quảng cáo UGC cần những loại công việc agent hoàn toàn khác nhau trong một pipeline: nghiên cứu sản phẩm và ngách, viết kịch bản, tạo hình sản phẩm và nhân vật, biến ảnh tĩnh thành clip video, rồi cắt, ghép và lắp montage...

bình thường đó là năm công cụ và năm lần bàn giao, và mỗi lần bàn giao là một chỗ để mất chất lượng

supercomputer làm tất cả ở một nơi mà không cần bạn thiết lập bất cứ thứ gì:

bạn mô tả sản phẩm, nó chạy nghiên cứu, viết, tạo hình, render các clip, làm montage, và tinh chỉnh kết quả cho đến khi UGC mạch lạc... và việc lập kế hoạch không tốn gì cho đến khi bạn render, nên khám phá là miễn phí

phần còn lại của bài này là cách tự xây, được xây như một nhà máy

nhưng nhà máy không bắt đầu bằng một bản render

![](image_03.jpg)

### lớp nghiên cứu: tìm cái bán được trước khi bạn tạo bất cứ thứ gì

công việc đầu tiên là khai thác những quảng cáo đã hiệu quả, và tôi nói lập luận bán hàng, không bao giờ là vẻ ngoài

tôi may mắn được thử sản phẩm từ @eptwts, một agent nghiên cứu cho người làm sáng tạo chưa được công bố... bạn hỏi nó các quảng cáo hiệu quả nhất trong một ngách và nó trả về các video, các nhà sáng tạo, đúng các dòng hook và các nhịp kịch bản, và nó gánh một phần lớn nghiên cứu của tôi cho bản dựng này

không có nó, con đường thủ công vẫn hiệu quả:

- tìm ngành hàng sản phẩm trên TikTok Shop và sắp xếp theo cái đang bán chạy, rồi xem các quảng cáo gần đây của các nhà sáng tạo hàng đầu

- kéo các thư viện quảng cáo (trung tâm sáng tạo của TikTok, thư viện của Meta) biết rõ giới hạn trung thực của chúng: chúng cho thấy cái đang chạy, không phải cái chuyển đổi, nên mọi thứ bạn tìm thấy là ứng viên, không bao giờ là kẻ thắng đã được chứng minh

- lưu mọi quảng cáo có sức hút thật vào kho chứa (phần tiếp theo) kèm link của nó... link là biên lai, và một file sưu tầm không có biên lai sẽ mục rữa

các mẫu dưới đây xuất hiện ở mọi ngách tôi quét, và chúng đáng giá hơn bất kỳ prompt nào trong bài này:

- một kẻ thù được gọi tên: các quảng cáo kem chống nắng thắng đều tấn công vệt trắng bằng tên gọi, các quảng cáo áo ngực thắng tấn công gọng đâm vào lúc sáu giờ tối... hook gọi ra thất bại của ngành hàng, và người xem cảm thấy được thấu hiểu

- bằng chứng vật lý trực tiếp: quảng cáo áo ngực lớn nhất chứng minh tuyên bố bằng bài kiểm tra cúi người trước máy quay, những kẻ thắng kem chống nắng tán kem vào da theo thời gian thực... cho thấy làm được điều nói không làm được

- uy tín từ sự kiệt sức: "cái duy nhất tôi chịu được" bán chạy hơn bằng cấp chuyên gia, vì người dẫn đã kiếm được phán quyết bằng cách chịu đựng các lựa chọn thay thế

- một chi tiết làm việc tin tưởng: dải silicon, đai mềm rộng, móc cài phía trước... mọi kẻ thắng neo tuyên bố của nó vào một chi tiết vật lý người xem có thể kiểm tra

và quy tắc thứ tự quyết định mọi thứ phía sau: phàn nàn của khách hàng trước, quảng cáo đối thủ cuối cùng

nghiên cứu đối thủ tìm ứng viên và khoảng trống... hướng đi đến từ điều người mua phàn nàn bằng lời của chính họ, nên khai thác đánh giá và bình luận trước khi bạn từng mở một thư viện quảng cáo

![](image_04.jpg)

khi bạn mổ xẻ một quảng cáo thắng, hãy chia việc mổ xẻ thành hai bản ghi

bản ghi thuyết phục: họ hook, thời điểm nhịp, khi nào sản phẩm bước vào, thiết bị chứng minh, phản đối nào được trả lời, CTA

bản ghi ghi hình: thiết bị, khung hình, ánh sáng, các cú cắt

bạn thừa hưởng bản ghi thuyết phục và quyết định lại mọi chữ... một bản mổ xẻ chỉ phân tích thẩm mỹ, độ rung và ánh sáng và mic, đang đo nửa không bán được

mọi bản ghi việc mổ xẻ tạo ra cần một ngôi nhà, và ngôi nhà là một thư mục các file markdown

![](image_05.jpg)

### kho chứa: hàng trăm kịch bản thắng trong một thư mục

phần này là tài sản lớn lên với mỗi quảng cáo bạn lưu, và nó đến trước bất kỳ việc tạo hình nào có chủ đích

mở một kho obsidian (một thư mục các file markdown) và cho mỗi quảng cáo thắng một ghi chú:

- link tới quảng cáo đang chạy

- bản chép lời, từng chữ một

- dòng hook, được gắn thẻ họ của nó

- bản đồ nhịp kèm thời điểm: hook, nỗi đau, cơ chế, bằng chứng, CTA

- thiết bị chứng minh nó dùng

- cách diễn đạt CTA

- một dòng về vì sao nó thắng

rồi ba file ngân hàng các ghi chú nuôi:

- hooks.md, mọi hook bạn đã bắt được, nhóm theo họ

- ctas.md, mọi đoạn kết nghe tự nhiên

- một ghi chú bản đồ nội dung cho mỗi ngách liên kết các quảng cáo của nó

![](image_06.jpg)

![](image_07.jpg)

lý do điều này đến sớm: kịch bản của bạn ăn kho chứa này

một kịch bản viết từ mười kẻ thắng đã bắt được xuất xưởng hơn trang trắng, vì nó bắt đầu ở nơi ngách đã hạ cánh, và các wikilink cho bạn thấy lời gọi vệt trắng và lời gọi gọng đâm là cùng một chiêu mặc các ngành hàng khác nhau, nên bạn có thể mang một hình dạng hook đã chứng minh vào một ngách chưa từng thấy nó

sự chuyển giao đó là lý do bạn lưu hàng trăm cái này... và kho chứa chỉ trả công khi chữ được đo

### toán kịch bản: lớp viết quảng cáo

chữ là nhịp độ, vì model video kéo dài dòng nói để lấp bất kỳ độ dài clip nào bạn yêu cầu

nên toán được cố định trước khi viết:

- lời nói đầu người nói chạy khoảng 3.5 từ mỗi giây

- một quảng cáo 30 giây khoảng 105 từ, cộng trừ mười phần trăm... được đếm, không bao giờ đoán, vì số đếm LÀ tốc độ truyền đạt

- mỗi clip được tạo ở dưới 9 giây, nên một quảng cáo 30 giây là bốn hoặc năm clip ghép lại

- dòng của mỗi clip là thời lượng của nó nhân 3.5... một clip 6 giây mang khoảng 21 từ

vượt ngân sách và cách truyền đạt vội, thiếu và nó lê thê... đếm từ trước khi bạn render bất cứ thứ gì

![](image_08.jpg)

các họ hook, từ các lượt quét và kho chứa: mở bằng một ưu đãi, một lời thú nhận, hoặc một lời gọi ra

"tôi sở hữu sáu chiếc áo ngực push-up và tôi ghét năm chiếc trong số chúng" là một hook thú nhận từ bản dựng của chính tôi, viết từ phàn nàn thật của ngành hàng... một hook câu hỏi ở cùng vị trí đọc yếu hơn vì nó trì hoãn tuyên bố

![](image_09.jpg)

[![Video](image_23.jpg)](https://x.com/EXM7777/status/2085362363214201033)

*Video — bấm vào ảnh để xem trên X.*

![](image_10.jpg)

các quy luật kịch bản còn lại:

- một thông điệp cho mỗi quảng cáo... một kịch bản mang hai niềm tin mang không niềm tin nào

- mọi quảng cáo kết thúc ở CTA, không gì sau nó

- nếu giọng nói làm méo tên thương hiệu, hãy đánh vần lại nó trong kịch bản theo cách nó nên nghe

- viết như người dẫn nói: dạng rút gọn, mô liên kết, những câu bạn sẽ nói với một người bạn... đọc to mọi dòng trước khi nó render, vì model sẽ nói đúng những gì bạn viết

kịch bản quyết định cái gì được nói... giờ chúng ta xây người nói nó

### avatar: một người dẫn sống sót qua mọi clip

một mô tả văn bản không phải bộ nhớ danh tính

mô tả cùng một người phụ nữ trong hai prompt và bạn nhận hai người phụ nữ khác nhau, vì mỗi lần tạo bắt đầu từ đầu... cách sửa là một bảng nhân vật model có thể thấy

quy trình của tôi, rồi các prompt chính xác:

1. tạo một ảnh chân dung cận mặt bằng một model chân dung photoreal: tuổi, da, tóc, một dòng trang phục khép kín, vẻ ảnh điện thoại

1. tạo ảnh toàn thân TỪ ảnh chân dung đó làm tham chiếu, cùng trang phục

1. hai hình chính xác đó đi theo mọi clip duy nhất làm tham chiếu, không bao giờ cắt lại, không bao giờ tạo lại

đây là một prompt chân dung tạo ra một người dẫn bạn có thể giữ cho cả một chiến dịch, từng chữ một:

> casual iPhone-quality selfie-style headshot portrait of a woman in her late 20s, warm chestnut brown hair in a loose low bun with face-framing strands, hazel eyes, light olive skin with a few freckles, friendly wry expression, minimal natural makeup. wearing a heather-grey ribbed tank top, small gold stud earrings, no other jewellery. soft indoor daylight, plain bedroom wall behind, slightly imperfect framing, authentic phone-photo look, not studio, not glossy

> [Bản dịch: chân dung cận mặt kiểu selfie chất lượng iPhone bình thường của một người phụ nữ cuối độ tuổi 20, tóc nâu hạt dẻ ấm búi thấp lỏng với các sợi tóc ôm mặt, mắt màu hạt dẻ, da ô-liu sáng với vài tàn nhang, biểu cảm thân thiện hơi hài hước, trang điểm tự nhiên tối thiểu. mặc áo ba lỗ gân màu xám heather, bông tai đinh vàng nhỏ, không trang sức nào khác. ánh sáng ban ngày trong nhà mềm, tường phòng ngủ trơn phía sau, khung hình hơi không hoàn hảo, vẻ ảnh điện thoại chân thực, không studio, không bóng bẩy]

mọi cụm từ trong đó có một việc, và đây là nơi nhân vật thực tế thực sự được thắng:

- "iPhone-quality selfie-style" (kiểu selfie chất lượng iPhone) đặt cảm biến... model biết ảnh điện thoại trông thế nào, nên gọi tên lớp thiết bị, không bao giờ "photorealistic"

- tàn nhang là một mỏ neo danh tính... những khiếm khuyết cố định nhỏ sống sót qua các lần tạo và làm độ trôi thấy ngay lập tức, nên cho mỗi nhân vật một cái (tàn nhang, một nốt ruồi, một hình dạng mày cụ thể)

- "face-framing strands" (các sợi tóc ôm mặt) là quy tắc tóc... tóc hoàn hảo đọc là đã render, sợi lỏng đọc là người, và model video làm chúng chuyển động cho bạn sau đó

- "slightly imperfect framing" (khung hình hơi không hoàn hảo) giết vẻ studio trong một cụm từ

- "minimal natural makeup" (trang điểm tự nhiên tối thiểu) vì da cần kết cấu... da bóng bẩy không tì vết là dấu hiệu AI ồn nhất duy nhất trong UGC

- một dòng trang phục khép kín, vì trang phục này giờ tồn tại trong mọi clip

rồi ảnh toàn thân, được tạo bằng Nano Banana dùng ảnh chân dung làm tham chiếu của nó:

> full-body casual photo of the SAME woman as the reference image, identical face, hair and outfit: late 20s, chestnut brown hair in a loose low bun, heather-grey ribbed tank top, relaxed black lounge joggers, barefoot, small gold stud earrings, no other jewellery. standing relaxed in a cozy bedroom, soft daylight, phone-photo realism, full figure visible head to feet, natural posture

> [Bản dịch: ảnh toàn thân bình thường của CÙNG người phụ nữ như hình tham chiếu, mặt, tóc và trang phục giống hệt: cuối độ tuổi 20, tóc nâu hạt dẻ búi thấp lỏng, áo ba lỗ gân màu xám heather, quần jogger mặc nhà đen thoải mái, chân trần, bông tai đinh vàng nhỏ, không trang sức nào khác. đứng thư giãn trong một phòng ngủ ấm cúng, ánh sáng ban ngày mềm, tính thực tế ảnh điện thoại, toàn bộ hình thể thấy từ đầu đến chân, tư thế tự nhiên]

"the SAME woman as the reference image, identical face" (CÙNG người phụ nữ như hình tham chiếu, mặt giống hệt) là dòng làm việc... và giữ trang phục giống hệt giữa hai hình, vì model video lấy trung bình bất cứ thứ gì nó thấy

![](image_11.jpg)

![](image_12.jpg)

Nano Banana cũng là cách bạn tạo các biến thể nhân vật khi câu chuyện cần hai trạng thái của cùng một người, một trước và một sau... tạo trạng thái một trước, rồi đưa nó trở lại với "the SAME character as the reference image, identical face, eyes, nose and shirt, but now with a FULL head of thick wavy hair" (CÙNG nhân vật như hình tham chiếu, mặt, mắt, mũi và áo giống hệt, nhưng giờ với một đầu ĐẦY tóc gợn sóng dày)... cùng nhân vật, hai trạng thái, và cú cắt giữa chúng là toàn bộ quảng cáo

một bảng xây theo cách này giữ một người dẫn qua năm lần tạo riêng biệt qua năm căn phòng khác nhau... cùng mặt, cùng tàn nhang, cùng áo ba lỗ

hai bài học tuyển chọn bản dựng ép buộc:

- tuyển chọn là bằng chứng: cho quảng cáo kem chống nắng tuyên bố là "bạn thậm chí không thể thấy nó trên da", nên người dẫn có da sẫm, vì vệt trắng đọc tệ nhất ở đó... ai trên máy quay chứng minh điều prompt không thể

- mặt khóa cả hai chiều: kiểu mặt của một avatar đến từ ảnh tham chiếu của nó, và không prompt nào ghi đè nó... bạn không thể thêm trang điểm vào một bảng mặt mộc và bạn không thể gỡ nó khỏi một bảng đã trang điểm, nên nếu mặt cần một vẻ cụ thể, xây bảng với vẻ đó đã ở trong nó

sản phẩm nhận cùng cách đối xử: ảnh tĩnh của riêng nó, tạo một lần, gắn vào mọi clip nơi nó xuất hiện, được mô tả bằng cùng chữ trong mọi prompt, với kích thước thật của nó được nêu

một prompt sản phẩm render một nhãn sạch ngay lần thử đầu:

> product photography of a matte soft-white plastic sunscreen tube standing upright, flip cap down. label design: warm orange wordmark 'NOON' in clean modern sans-serif, below it smaller text 'daily SPF 50' and 'invisible finish · 50 ml'. minimal skincare aesthetic, soft daylight studio lighting, pale warm background, gentle shadow. centered, whole tube visible

> [Bản dịch: chụp ảnh sản phẩm một tuýp kem chống nắng nhựa trắng mềm mờ đứng thẳng, nắp bật xuống dưới. thiết kế nhãn: chữ thương hiệu 'NOON' màu cam ấm trong sans-serif hiện đại sạch, bên dưới nó văn bản nhỏ hơn 'daily SPF 50' và 'invisible finish · 50 ml'. thẩm mỹ chăm sóc da tối giản, ánh sáng studio ban ngày mềm, nền ấm nhạt, bóng nhẹ. ở giữa, toàn bộ tuýp thấy được]

hai quy tắc ẩn trong nó: gọi tên văn bản nhãn chính xác trong dấu ngoặc kép kèm kiểu phông của nó, hoặc model bịa kiểu chữ... và mô tả vật bằng chữ vật liệu (nhựa trắng mềm mờ, nắp bật, bóng nhẹ), không bao giờ bằng tính từ thương hiệu

![](image_13.jpg)

và in tên thương hiệu LỚN trên sản phẩm... văn bản là thứ mong manh nhất trong bất kỳ khung hình nào... một thẻ vải nhỏ sẽ méo bốn cách khác nhau qua một chiến dịch trong khi một nhãn tuýp đậm đọc sạch trong mọi clip

![](image_14.jpg)

các bảng giữ mọi người như nhau từ clip này sang clip khác... các quy luật dưới đây giữ cảnh không vỡ quanh họ

### các quy luật tạo hình

mọi thứ trong phần này đến từ một bản render thất bại trước, đó là lý do nó đáng giá gì đó

model có thể giữ bất cứ thứ gì và thay đổi không gì

nó giữ một tuýp hoàn hảo trong mười lăm giây... yêu cầu nó nhặt tuýp lên và bạn nhận một tuýp trùng lặp, một bàn tay sai phía, một ngón tay thứ sáu, hoặc vật dịch chuyển tức thời giữa các khung hình

nó không thể cài một nút, buộc một dây, mở nắp một chai, hoặc đẩy một bàn chân vào một chiếc giày... ép nó và bạn nhận một tay áo tự mặc, một nút thắt tự buộc giữa các khung hình, một nắp không bao giờ rời ra, hoặc một bàn chân thứ ba không thân

và nó cũng không thể cho thấy một sự biến đổi: một vệt kem đang được xoa vào hoặc ngồi đóng băng như một nhãn dán hoặc biến mất giữa hai khung hình

quy luật sống sót qua tất cả: mọi thay đổi trạng thái xảy ra qua một cú cắt

cảnh một, vệt kem ngồi trên tay cô ấy... cắt... cảnh hai, nửa đã tán... cắt... cảnh ba, da sạch

mỗi clip là một trạng thái được giữ, không clip nào chứa chuyển đổi, và quảng cáo vẫn cho thấy bản demo đầy đủ, vì não người xem cung cấp thay đổi theo cách nó đã làm trong mọi phim đã biên tập kể từ khi biên tập tồn tại

![](image_15.jpg)

![](image_16.jpg)

các quy luật hỗ trợ, mỗi cái từ một thất bại thật:

- vật bắt đầu trong tay: không bao giờ viết kịch bản một cú nắm, việc với và nhấc là nơi giải phẫu vỡ

- đếm vật trên toàn cảnh: "one tube" (một tuýp) không đủ, hệ thống sẽ vui vẻ dàn một tuýp có thương hiệu thứ hai trên một kệ nền... viết "exactly one tube in the entire scene, no duplicate on any surface, no reflection copies" (đúng một tuýp trong toàn bộ cảnh, không bản trùng trên bất kỳ bề mặt nào, không bản sao phản chiếu)

- khép trang phục: bất cứ thứ gì bạn để không nêu sẽ bị bịa và khóa... để nó mở và hệ thống thêm một nhẫn bạc không ai yêu cầu, nên khóa đọc là "small gold studs, no other jewellery of any kind, no rings, no watch" (bông tai đinh vàng nhỏ, không trang sức loại nào khác, không nhẫn, không đồng hồ)

- một hành động cho mỗi clip: danh sách hành động có thứ tự dày đặc phá vỡ mọi thứ, văn bản trước... một cảnh, một hành động liên tục, một cảm xúc

- người xem là máy quay: gọi tên thiết bị quay và model render một điện thoại vào cảnh... thay vào đó mô tả khung hình

- mặt neo, sản phẩm trôi: danh tính giữ qua các clip với một bảng tốt, chi tiết sản phẩm biến hình giữa chúng... lặp lại mô tả sản phẩm nguyên văn trong mọi prompt như bạn lặp lại dòng nhân vật

một lớp cuối ngồi dưới tất cả những điều này: thanh ghi kỹ thuật

kết thúc mọi prompt clip bằng một khối máy quay và âm thanh: "iPhone front-facing 23mm equivalent, gentle handheld drift, built-in mic, no music" (iPhone hướng trước tương đương 23mm, trôi cầm tay nhẹ, mic tích hợp, không nhạc)... khối đó là sự khác biệt giữa footage đọc như một điện thoại kê và footage đọc như một video đã sản xuất, và nó là lớp gần như mọi người quên viết

với vẻ ngoài và các quy luật đã xử lý, một clip rút xuống một trăm từ chỉ đạo

### cách tôi prompt Seedance, từng clip một

Seedance là động cơ video tôi chạy mọi clip qua, vì nó nhận tham chiếu hình ảnh cho danh tính, một tham chiếu âm thanh cho giọng, và tạo lời nói gốc trong cùng một lượt

prompt clip là một khung xương cố định, dưới 120 từ... đây là hình dạng, được điền cho một quảng cáo áo ngực:

> a realistic, authentic UGC ad, handheld front-camera selfie video, 9:16. keep the character consistent with the reference images. her voice matches the reference audio exactly

> [Bản dịch: một quảng cáo UGC thực tế, chân thực, video selfie máy quay trước cầm tay, 9:16. giữ nhân vật nhất quán với các hình tham chiếu. giọng của cô ấy khớp chính xác với âm thanh tham chiếu]

> standing in front of her open closet with a mirror, holding the blush-pink bra in one hand. delivery: fed up, venting to a friend. she says exactly: "they all do the same trade. great shape for the first hour, and by six pm the wires are digging and you're counting minutes till home"

> [Bản dịch: đứng trước tủ quần áo mở của cô ấy với một gương, cầm chiếc áo ngực hồng phấn trong một tay. cách truyền đạt: chán ngấy, trút bầu tâm sự với một người bạn. cô ấy nói chính xác: "chúng đều làm cùng một sự đánh đổi. dáng tuyệt vời trong giờ đầu, và đến sáu giờ tối gọng đang đâm và bạn đang đếm từng phút đến nhà"]

> the bra stays in her hand as an object the whole clip, never worn. she is fully dressed in her grey ribbed tank top. no on-screen text or captions

> [Bản dịch: áo ngực ở trong tay cô ấy như một vật cả clip, không bao giờ được mặc. cô ấy mặc đầy đủ áo ba lỗ gân xám của cô ấy. không văn bản trên màn hình hay chú thích]

khung xương luôn là cùng năm phần: một dòng thanh ghi, một dòng cảnh, một từ truyền đạt, trích dẫn chính xác, các quy tắc cứng... các hình tham chiếu mang vẻ ngoài, nên một prompt dài chỉ chống lại chúng

các chi tiết bên trong khung xương đó quyết định clip có cảm thấy sống hay không:

- "she says exactly:" (cô ấy nói chính xác:) với dòng trong dấu ngoặc kép... model nói nó từng chữ một với khớp môi, nên kịch bản bạn viết là kịch bản bạn nghe

- một từ truyền đạt, không một chồng tính từ... "delivery: fed up" (cách truyền đạt: chán ngấy) tạo ra một màn trình diễn, "natural authentic relatable energy" (năng lượng tự nhiên chân thực dễ đồng cảm) tạo ra không gì

- cho mắt một mục tiêu... mắt giữ ống kính trong tám giây đọc là chết, nên viết cái liếc vào: "around second 8 she pauses, glances down at her hand, gives a small half-laugh, then looks back to camera" (khoảng giây 8 cô ấy dừng, liếc xuống tay mình, cười nửa miệng nhỏ, rồi nhìn lại máy quay)... một cái nhìn đi và trở lại là nâng cấp tính thực tế rẻ nhất duy nhất tôi biết

- viết các hành vi vi mô, không bao giờ tâm trạng... một hơi thở trước khi nói, một nụ cười nửa miệng lắng xuống, ngón tay điều chỉnh độ nắm... chuyển động không tự nguyện nhỏ là cái đọc là người, và bạn nhận nó bằng cách gọi tên nó, không bao giờ bằng cách yêu cầu "realistic" (thực tế)

- một tín hiệu vật lý cho mỗi clip... vòng cổ đung đưa với chuyển động, các sợi tóc chuyển động khi cô ấy quay, và khung hình ngừng cảm thấy tĩnh

- chỉ giây nguyên, 4 đến 9, và tôi sống ở 5 đến 8... model nhịp dòng theo thời lượng, nên số từ và số giây phải đồng ý

- "holds the final pose to the last frame" (giữ tư thế cuối đến khung hình cuối) trên clip kết... nó cho việc ghép một điểm ra sạch thay vì một cú chặt giữa cử chỉ

- bối cảnh có người sống... "slightly cluttered counter, everyday products in the background, not staged" (mặt bàn hơi bừa, sản phẩm hằng ngày ở nền, không dàn dựng)... phòng gọn đọc như bản render, bừa bộn đọc như một ngày thứ ba

![](image_17.jpg)

cho giọng: âm thanh gốc với luồng neo cho bạn một giọng nhất quán qua mọi clip mà không tốn thêm gì... nếu bạn muốn thiết kế giọng thay vào đó, tạo dòng hook trong ElevenLabs trước và file đó trở thành mỏ neo, cùng luồng, một bước thêm

![](image_18.jpg)

[![Video](image_24.jpg)](https://x.com/EXM7777/status/2085362363214201033)

*Video — bấm vào ảnh để xem trên X.*

một clip được prompt tốt là một mẫu... lượt chạy dưới đây biến nó thành một quảng cáo

### lượt chạy nhà máy: hook trước, rồi mọi thứ song song

đây là nơi kỹ thuật vòng lặp kiếm được tên của nó... một clip không bao giờ là một lần tạo, nó là một vòng lặp: tạo, xem, thay đổi một biến, tạo lại, cho đến khi clip kiếm được vị trí của nó, và nhà máy là vòng lặp đó lồng bên trong một vòng lớn hơn đi qua toàn bộ danh sách cảnh trong khi bạn làm việc khác

và chính pipeline là một đồ thị, không phải một đường... bảng nhân vật nuôi mọi clip, âm thanh của hook nuôi mọi clip sau, kho chứa nuôi mọi kịch bản, nên vẽ hệ thống của bạn như các nút và cạnh và bạn biết chính xác một lần quay lại làm mất hiệu lực cái gì và cái gì sống sót qua nó... đó là kỹ thuật đồ thị làm công việc thầm lặng dưới nhà máy

đây là cách nối dây cho một quảng cáo 30 giây:

1. render clip HOOK một mình, trước bất cứ thứ gì khác

1. xem nó và phán xét mặt và giọng... nếu một trong hai cảm thấy sai, quay lại ngay, vì mọi thứ khác thừa hưởng clip này, và một danh tính tệ bắt ở đây tốn một clip thay vì toàn bộ lô

1. trích xuất âm thanh của hook đã duyệt và gắn nó làm tham chiếu âm thanh trên mọi clip còn lại, để một giọng mang quảng cáo... nếu bạn thà thiết kế giọng trước, tạo dòng bằng ElevenLabs và dùng file đó làm mỏ neo từ clip một thay vào đó

1. bắn các clip còn lại song song, mỗi cái mang cùng bảng nhân vật, cùng ảnh tĩnh sản phẩm, cùng mỏ neo giọng

1. cho mỗi nhịp một căn phòng hoặc khung hình khác... các clip kề nhau ở một địa điểm đọc như một cú nhảy vỡ, một thay đổi cảnh cho mỗi nhịp đọc như phong cách UGC đa địa điểm gốc

1. tôn trọng giới hạn đồng thời: backend video chạy vài công việc cùng lúc và từ chối phần còn lại, nên nhà máy nộp khi một khe trống, điều đó đúng... giới hạn là cái làm một lượt chạy không giám sát dự đoán được

Claude Code lái mọi lần tạo và ghép kết quả bằng ffmpeg, công cụ video dòng lệnh miễn phí nó đã biết cách dùng: nối các clip theo thứ tự, chuẩn hóa độ lớn, xong... việc biên tập là một lệnh bạn có thể chạy lại trong vài giây

![](image_19.jpg)

và nếu bạn đọc danh sách này và không muốn bất kỳ việc lái nào, đây là vòng lặp supercomputer chạy cho bạn trên nền tảng: cùng nghiên cứu, cùng mỏ neo, cùng chu trình tinh chỉnh, không cần tay

dù sao bản render giờ đang giữ phần của nó... quảng cáo có bán được hay không đã được quyết định ngược lại trong kho chứa, đó là luận điểm của toàn bộ bài này hoạt động theo cả hai chiều

### lắp ráp và cổng kiểm tra

trước khi mắt bạn phán xét bất cứ thứ gì, một kiểm tra máy bắt những gì mắt bỏ qua... tôi gọi của tôi là kiểm tra khung hình

kiểm tra của tôi: kéo mười sáu khung hình cách đều nhau từ quảng cáo hoàn chỉnh và đưa chúng cho một model thị giác với một danh sách kiểm tra cố định... số chi và ngón tay, sự tồn tại của vật, văn bản nhãn đọc từng khung hình, tính liên tục của nền, rò rỉ thiết bị quay

![](image_20.jpg)

một kiểm tra như thế này bắt những gì xem tốc độ đầy đủ bỏ lỡ: một đạo cụ hợp nhất vào sản phẩm, một nền thay đổi giữa cảnh quay, một nhãn đọc ổn ở tốc độ nhưng méo ở mỗi khung hình thứ ba

hai quy tắc đọc phán quyết của nó:

- kiểm tra khung hình mù với cú cắt... nó gắn cờ mọi cú cắt có chủ đích là một vỡ liên tục, vì nó phán xét các khung hình kề nhau, nên đọc báo cáo của nó với danh sách cảnh của bạn mở và bỏ qua các cờ là biên tập của chính bạn

- kiểm tra khung hình đo vỡ, không bao giờ tốt... các clip nó chấm tệ nhất đôi khi là quảng cáo tốt nhất, vì các cảnh quay sạch thường sạch vì hành động đã bị tước khỏi chúng... máy bảo vệ bạn khỏi khuyết điểm, mắt bạn vẫn là phán xét duy nhất liệu nó có bán được hay không

một điều nữa trước khi bạn xuất bản ở bất cứ đâu: các nền tảng yêu cầu quảng cáo do AI tạo mang nhãn AI của chúng, TikTok từ chối media quảng cáo được tạo đáng kể mà không có nó... tiết lộ là một hộp kiểm trong luồng tải lên... tích nó và đi tiếp

### sổ tay

1. khai thác kẻ thắng vào kho chứa: link, bản chép lời, họ hook, bản đồ nhịp, CTA

1. viết từ phàn nàn: hook kẻ thù được gọi tên, một thông điệp, 3.5 từ mỗi giây, kết thúc ở CTA

1. xây các bảng: chân dung, toàn thân từ nó, ảnh tĩnh sản phẩm với một nhãn lớn

1. render hook một mình, duyệt nó, neo phần còn lại bằng âm thanh của nó

1. một trạng thái được giữ cho mỗi clip... mọi thay đổi qua một cú cắt

1. render song song, ghép ffmpeg, kiểm tra khung hình, mắt bạn xuất xưởng nó

lượt chạy đầy đủ đầu tiên vừa trong một buổi tối, và phần lớn đó là chờ render

### nhà máy thực sự để làm gì

không gì trong pipeline này biết nó đang bán sản phẩm gì... cùng vòng lặp bao phủ chăm sóc da, thực phẩm bổ sung, chăm sóc cá nhân, trang phục, trang sức, và thậm chí các định dạng claymation hoặc podcast, vì nhà máy là tài sản và mỗi quảng cáo chỉ là một lượt chạy

[![Video](image_25.jpg)](https://x.com/EXM7777/status/2085362363214201033)

*Video — bấm vào ảnh để xem trên X.*

![](image_21.jpg)

và nếu bạn không có thời gian cho bất kỳ điều này... nếu bạn chỉ muốn quảng cáo tốt ra khỏi lô mà không dành hàng giờ nghiên cứu và tinh chỉnh, tải sản phẩm của bạn lên Higgsfield Supercomputer và nó làm toàn bộ cho bạn: nghiên cứu, kịch bản, hình ảnh, clip, montage, tinh chỉnh cho đến khi nó mạch lạc

các model trong bài này có sẵn cho mọi người đọc nó

kho chứa là phần bạn xây bằng tay, từng quảng cáo thắng một

ngôn ngữ khách hàng vào, quảng cáo ra
