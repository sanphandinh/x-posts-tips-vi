# Cách dựng một nhà máy UGC AI trong Claude Code — LLM Wiki kiểu Karpathy cho quảng cáo UGC

- **Tác giả:** Machina (@EXM7777)
- **Thời gian:** 2026-08-06 22:54:08 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/EXM7777/status/2085393996583735528
- **ID:** 2085393996583735528
- **Tương tác (lúc tải):** likes: 195, reposts: 12, replies: 8, quotes: 2, bookmarks: 437, impressions: 25,435
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 69/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Bài bọc gọi Andrej Karpathy là đồng sáng lập OpenAI — giữ như lời tác giả, không sửa. Mọi prompt (headshot, fullbody, biến thể trước/sau, sản phẩm NOON, khung Seedance, các cụm khóa) giữ nguyên bản và có bản dịch ngay dưới. Các số liệu (khoảng một phần tư người xem, kiểm người tiêu dùng, 3,5 từ/giây, v.v.) là lời tác giả, dịch nguyên, không xác minh. Mọi video đều dưới 50MB nên được giữ.


## Nội dung bài (bản dịch đầy đủ)

tôi thật sự không hiểu vì sao chẳng ai đang xây cái này...

Andrej Karpathy, đồng sáng lập OpenAI, đã giới thiệu "LLM Wiki" — một knowledge graph bên trong Obsidian

tôi đã tự xây phiên bản của mình cho AI UGC và đây đúng là cách bạn có thể làm giống vậy:
- bắt đầu bằng việc scrape hàng trăm quảng cáo để trích hook, kịch bản, voiceover và CTA
- prompt Claude Code biến cái này thành một Obsidian Vault
- viết kịch bản bằng Fable 5 rồi gửi chúng tới Higgsfield Supercomputer
- sinh avatar bằng Nano Banana Pro và clip bằng Seedance

bài dưới đây dạy bạn cách xây toàn bộ workflow từng bước:

## Bài được quote

- **Tác giả:** Machina (@EXM7777)
- **Thời gian:** 2026-08-06 20:48:26 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/EXM7777/status/2085362363214201033
- **ID:** 2085362363214201033
- **Loại:** X Article
- **Tiêu đề gốc:** How to build an AI UGC factory in Claude Code:
- **Tiêu đề dịch:** Cách xây một nhà máy UGC AI trong Claude Code:

### Nội dung X Article được quote (bản dịch đầy đủ)

Tôi sẽ dạy bạn cách đi từ người mới hoàn toàn trong AI UGC tới việc sở hữu một agent sản xuất các quảng cáo đã hoàn thành trên autopilot. Tôi sẽ đưa bạn đúng các prompt, các công cụ để dùng, các skill để xây, và toàn bộ pipeline từ nghiên cứu tới media đã xong... cộng cách nối tất cả vào higgsfield supercomputer cho một vòng chạy không cần bạn
UGC nghĩa là những quảng cáo trông như một khách hàng đã quay chúng trên điện thoại, vì đó là định dạng người ta thực sự xem... và mọi video trong bài này đều ra từ đúng pipeline này: thương hiệu bịa, người dẫn được sinh, ngôn ngữ danh mục thật
bạn cũng sẽ nhận các luật sinh chỉ hiện ra sau những lần render thất bại thật: ngón thứ sáu, tuýp bị nhân đôi, dây buộc tự thắt, nhãn tan thành nhiễu

và hãy nắm một điều trước khi bất kỳ công cụ nào được nêu tên: lời bán quảng cáo, phần render chỉ cần đứng tránh đường của chúng
một bài kiểm người tiêu dùng chạy năm nay đã đặt quảng cáo người và quảng cáo AI đối đầu trên cùng các brief chiến lược, và các quảng cáo người vẫn thắng
chỉ khoảng một phần tư người xem thậm chí nhận ra các quảng cáo AI là AI... vậy cái tách hai bên là nghề, và nghề sống trong lời
nghĩa là nhà máy bắt đầu ở ngôn ngữ khách hàng và kết thúc ở render, không bao giờ ngược lại

đây là những gì bên trong:
cỗ máy: một nền tảng, hai cửa
tầng nghiên cứu: tìm UGC thực sự bán được
kho vault: hàng trăm kịch bản thắng trong một thư mục obsidian
toán kịch bản: tầng copywriting chuyển đổi
avatar: một người dẫn sống sót qua mọi clip
các luật sinh: model làm được gì và không làm được gì
cách tôi prompt Seedance, từng clip một
lần chạy nhà máy: hook trước, rồi mọi thứ song song
lắp ráp, và cổng bắt những gì bạn bỏ sót
nếu bạn muốn bộ kit đầy đủ đứng sau bài này, các khung prompt, mẫu vault và các brief sẵn chạy, đó là việc cộng đồng AI ops thời gian thực tại weeklyaiops.com dành cho
cỗ máy: một nền tảng, mọi model
một quảng cáo UGC đơn chạm một model ảnh cho shot sản phẩm, một model khác cho character sheet, một model video cho các clip, và audio trên mỗi cái, điều mà bình thường nghĩa là bốn gói đăng ký và bốn hàng đợi render
higgsfield đặt tất cả lên một bề mặt sau một lần đăng nhập, và nền tảng được xây cho việc dùng agentic, đúng thứ một nhà máy cần
bạn có hai lựa chọn: supercomputer, cách dễ, một agent chạy trên chính nền tảng...
hoặc cách tự xây, nơi mọi model higgsfield đều địa chỉ hóa được thẳng từ Claude Code và agent của chính bạn giữ pipeline, cái gì được sinh, khi nào, với model nào, theo thứ tự nào
supercomputer đáng được nhìn lâu hơn, vì UGC đúng là khối việc nó được xây cho
một quảng cáo UGC cần những loại việc agent hoàn toàn khác nhau trong một pipeline: nghiên cứu sản phẩm và niche, viết kịch bản, sinh ảnh sản phẩm và nhân vật, biến still thành clip video, rồi cắt, clip và lắp montage...
bình thường đó là năm công cụ và năm chỗ bàn giao, và mỗi chỗ bàn giao là một nơi để mất chất lượng
supercomputer làm tất cả ở một chỗ mà bạn không phải setup gì:
bạn mô tả sản phẩm, nó chạy nghiên cứu, viết, sinh ảnh, render các clip, làm montage, và tinh kết quả tới khi UGC mạch lạc... và việc lập kế hoạch không tốn gì cho tới khi bạn render, nên khám phá là miễn phí
phần còn lại của bài này là cách tự xây, được dựng như một nhà máy
nhưng nhà máy không bắt đầu với một lần render

tầng nghiên cứu: tìm cái bán được trước khi bạn sinh bất cứ thứ gì
việc đầu là khai thác các quảng cáo đã chạy, và ý tôi là luận điểm bán, không bao giờ là vẻ ngoài
tôi đủ may được thử sản phẩm từ @eptwts, một research agent cho creative chưa được công bố... bạn hỏi nó các quảng cáo chạy tốt nhất trong một niche và nó trả về các video, các creator, đúng các dòng hook và các nhịp kịch bản, và nó đã chịu một phần lớn nghiên cứu của tôi cho bản build này
không có nó, đường thủ công vẫn chạy được:
tìm danh mục sản phẩm trên TikTok Shop và sắp theo cái đang chuyển, rồi xem các quảng cáo gần đây của các creator đứng đầu
kéo các thư viện quảng cáo (creative center của TikTok, thư viện của Meta) với giới hạn thật của chúng: chúng hiện cái đang chạy, không phải cái chuyển đổi, nên mọi thứ bạn tìm được là ứng viên, không bao giờ là người thắng đã chứng minh
lưu mọi quảng cáo có lực kéo thật vào vault (mục sau) kèm link của nó... link là biên nhận, và một swipe file không có biên nhận sẽ mục
các mô thức dưới đây hiện ra trong mọi niche tôi quét, và chúng đáng hơn bất kỳ prompt nào trong bài này:
một kẻ thù được nêu tên: các quảng cáo kem chống nắng thắng đều tấn công vệt trắng (white cast) bằng đúng tên, các quảng cáo áo ngực thắng tấn công gọng đâm lúc sáu giờ chiều... hook gọi ra thất bại của danh mục, và người xem cảm thấy được nhìn thấy
bằng chứng vật lý sống: quảng cáo áo ngực lớn nhất chứng minh tuyên bố bằng một bài kiểm uốn trên camera, các quảng cáo kem chống nắng thắng tán kem vào da theo thời gian thực... việc hiện làm điều mà việc kể không làm được
thẩm quyền từ sự kiệt sức: "cái duy nhất tôi chịu nổi" bán tốt hơn các chứng chỉ chuyên gia, vì người dẫn đã kiếm được phán quyết bằng cách chịu đựng các lựa chọn thay thế
một chi tiết làm việc tin: dải silicone, đai rộng mềm, khóa trước... mọi cái thắng neo tuyên bố vào một chi tiết vật lý người xem có thể kiểm
và quy tắc thứ tự quyết định mọi thứ phía hạ nguồn: phàn nàn của khách hàng trước, quảng cáo đối thủ sau
nghiên cứu đối thủ tìm ứng viên và khoảng trống... hướng đi tới từ điều người mua phàn nàn bằng chính lời của họ, nên hãy khai thác review và bình luận trước khi bạn từng mở một thư viện quảng cáo

khi bạn có tháo một quảng cáo thắng, hãy tách bản tháo thành hai hồ sơ
hồ sơ thuyết phục: họ hook, nhịp thời gian, lúc sản phẩm vào, thiết bị chứng minh, phản đối nào được trả lời, CTA
hồ sơ bắt hình: thiết bị, khung hình, ánh sáng, các nhát cắt
bạn thừa kế hồ sơ thuyết phục và quyết lại mọi chữ... một bản tháo chỉ phân tích thẩm mỹ, độ rung và ánh sáng và mic, là đang đo nửa không bán được
mọi hồ sơ các bản tháo sinh ra cần một nhà, và nhà đó là một thư mục các file markdown

vault: hàng trăm kịch bản thắng trong một thư mục
mục này là tài sản lớn dần với mọi quảng cáo bạn lưu, và nó đứng trước mọi lần sinh có chủ đích
mở một obsidian vault (một thư mục các file markdown) và cho mọi quảng cáo thắng một note:
link tới quảng cáo đang sống
bản chép lời, từng chữ
dòng hook, được gắn tag họ của nó
bản đồ nhịp kèm thời gian: hook, nỗi đau, cơ chế, bằng chứng, CTA
thiết bị chứng minh nó dùng
cách diễn đạt CTA
một dòng về vì sao nó thắng
rồi ba file ngân hàng mà các note nuôi:
hooks.md, mọi hook bạn đã bắt, nhóm theo họ
ctas.md, mọi chỗ chốt trông tự nhiên
một note map-of-content mỗi niche, liên kết các quảng cáo của nó


lý do cái này tới sớm: các kịch bản của bạn ăn vault này
một kịch bản viết từ mười cái thắng đã bắt đi xa hơn trang trắng, vì nó bắt đầu ở chỗ niche đã đáp, và các wikilink cho bạn thấy rằng lời gọi vệt trắng và lời gọi gọng đâm là cùng một nước mặc các danh mục khác nhau, nên bạn có thể mang một hình hook đã chứng minh vào một niche chưa thấy nó
sự chuyển đó là lý do bạn lưu hàng trăm cái này... và vault chỉ trả lời khi các lời được đo
toán kịch bản: tầng copywriting
lời chính là nhịp, vì model video kéo dòng nói để lấp đúng độ dài clip bạn yêu cầu
vậy toán được cố định trước khi viết:
lời nói talking head chạy khoảng 3,5 từ mỗi giây
một quảng cáo 30 giây khoảng 105 từ, hơn kém mười phần trăm... được đếm, không bao giờ đoán, vì con số CHÍNH LÀ tốc độ diễn
mỗi clip được sinh giữ dưới 9 giây, nên một quảng cáo 30 giây là bốn hoặc năm clip được khâu
dòng của mỗi clip là thời lượng của nó nhân 3,5... một clip 6 giây mang khoảng 21 từ
vượt ngân sách thì phần diễn vội, thiếu thì nó kéo... hãy đếm từ trước khi bạn render bất cứ thứ gì

các họ hook, từ các lần quét và vault: mở bằng một lời đề nghị, một lời thú, hoặc một lời gọi ra
"i own six push-up bras and i hate five of them" là một hook thú từ bản build của chính tôi, viết từ các phàn nàn danh mục thật... một hook hỏi trong cùng chỗ đọc yếu hơn vì nó trì hoãn tuyên bố

Bản dịch hook: "tôi có sáu chiếc áo ngực push-up và tôi ghét năm chiếc"

các luật kịch bản còn lại:
một thông điệp mỗi quảng cáo... một kịch bản mang hai niềm tin thì không mang cái nào
mọi quảng cáo kết trên CTA, không gì sau nó
nếu giọng làm vỡ tên thương hiệu, hãy viết lại chính tả trong kịch bản theo cách nó phải nghe
viết như người dẫn nói: rút gọn, mô liên kết, các câu bạn sẽ nói với bạn... hãy đọc mọi dòng thành tiếng trước khi nó render, vì model sẽ nói đúng những gì bạn viết
kịch bản quyết định cái được nói... giờ chúng ta xây người nói nó
avatar: một người dẫn sống sót qua mọi clip
một mô tả chữ không phải bộ nhớ căn tính
mô tả cùng một người phụ nữ trong hai prompt và bạn nhận hai người phụ nữ khác nhau, vì mỗi lần sinh bắt đầu từ đầu... cách sửa là một character sheet mà model có thể thấy
quy trình của tôi, rồi đúng các prompt:
sinh một headshot với một model chân dung photoreal: tuổi, da, tóc, một dòng tủ đồ khép, vẻ ảnh điện thoại
sinh fullbody TỪ headshot đó làm tham chiếu, cùng trang phục
đúng hai ảnh đó đi cùng mọi clip đơn làm tham chiếu, không bao giờ crop lại, không bao giờ sinh lại
đây là một prompt headshot sinh một người dẫn bạn có thể giữ cho cả một chiến dịch, từng chữ:

```
casual iPhone-quality selfie-style headshot portrait of a woman in her late 20s, warm chestnut brown hair in a loose low bun with face-framing strands, hazel eyes, light olive skin with a few freckles, friendly wry expression, minimal natural makeup. wearing a heather-grey ribbed tank top, small gold stud earrings, no other jewellery. soft indoor daylight, plain bedroom wall behind, slightly imperfect framing, authentic phone-photo look, not studio, not glossy
```

Bản dịch: `chân dung headshot kiểu selfie chất lượng iPhone thường ngày của một người phụ nữ ngoài 20, tóc nâu hạt dẻ ấm búi thấp lỏng với vài lọn visai, mắt hazel, da ô liu sáng với vài tàn nhang, biểu cảm thân thiện hơi mỉa, makeup tự nhiên tối giản. mặc áo tank gân màu xám heather, khuyên tai nụ vàng nhỏ, không trang sức khác. ánh sáng ngày trong nhà nhẹ, tường phòng ngủ trơn phía sau, khung hình hơi không hoàn hảo, vẻ ảnh điện thoại thật, không studio, không bóng`

mọi cụm trong đó đều có một việc, và đây là chỗ các nhân vật chân thực thực sự được thắng:
"iPhone-quality selfie-style" đặt cảm biến... model biết ảnh điện thoại trông thế nào, nên hãy nêu lớp thiết bị, không bao giờ "photorealistic"
các tàn nhang là một neo căn tính... những khuyết điểm nhỏ, cố định sống sót xuyên các lần sinh và làm độ trôi hiện ra tức thì, nên hãy cho mọi nhân vật một cái (tàn nhang, một nốt ruồi, một hình chân mày cụ thể)
"face-framing strands" là quy tắc tóc... tóc hoàn hảo đọc như đã render, lọn lỏng đọc như người, và model video sẽ làm chúng chuyển động giúp bạn sau
"slightly imperfect framing" giết vẻ studio trong một cụm
"minimal natural makeup" vì da cần kết cấu... da bóng không tỳ vết là dấu AI ồn nhất đơn trong UGC
một dòng tủ đồ khép, vì trang phục này giờ tồn tại trong mọi clip
rồi fullbody, được sinh với Nano Banana dùng headshot làm tham chiếu:

```
full-body casual photo of the SAME woman as the reference image, identical face, hair and outfit: late 20s, chestnut brown hair in a loose low bun, heather-grey ribbed tank top, relaxed black lounge joggers, barefoot, small gold stud earrings, no other jewellery. standing relaxed in a cozy bedroom, soft daylight, phone-photo realism, full figure visible head to feet, natural posture
```

Bản dịch: `ảnh toàn thân thường ngày của CÙNG người phụ nữ với ảnh tham chiếu, khuôn mặt, tóc và trang phục giống hệt: ngoài 20, tóc nâu hạt dẻ búi thấp lỏng, áo tank gân xám heather, quần jogger lounge đen thoải, chân trần, khuyên tai nụ vàng nhỏ, không trang sức khác. đứng thư thái trong một phòng ngủ ấm, ánh sáng ngày nhẹ, vẻ thật như ảnh điện thoại, toàn thân hiện từ đầu tới chân, tư thế tự nhiên`

"the SAME woman as the reference image, identical face" là dòng đang làm việc... và hãy giữ trang phục giống hệt giữa hai ảnh, vì model video lấy trung bình bất cứ thứ gì nó thấy


Nano Banana cũng là cách bạn làm các biến thể nhân vật khi câu chuyện cần hai trạng thái của cùng một người, một trước và một sau... hãy sinh trạng thái một trước, rồi đưa nó lại với "the SAME character as the reference image, identical face, eyes, nose and shirt, but now with a FULL head of thick wavy hair"... cùng nhân vật, hai trạng thái, và nhát cắt giữa chúng là cả quảng cáo

Bản dịch cụm: `CÙNG nhân vật với ảnh tham chiếu, khuôn mặt, mắt, mũi và áo giống hệt, nhưng giờ với MỘT MÁI tóc dày, xoăn sóng ĐẦY`

một sheet được xây cách này giữ một người dẫn xuyên năm lần sinh riêng, xuyên năm phòng khác nhau... cùng mặt, cùng tàn nhang, cùng áo tank
hai bài học casting mà bản build buộc phải có:
casting là bằng chứng: với quảng cáo kem chống nắng, tuyên bố là "bạn thậm chí không thấy nó trên da", nên người dẫn có làn da sâu, vì vệt trắng đọc tệ nhất ở đó... ai ở trên camera chứng minh điều mà prompt không chứng minh được
khuôn mặt khóa cả hai chiều: styling mặt của một avatar tới từ ảnh tham chiếu của nó, và không prompt nào ghi đè được... bạn không thêm makeup vào một sheet mặt trần và không gỡ nó khỏi một sheet đã makeup, nên nếu mặt cần một vẻ cụ thể, hãy xây sheet với vẻ đó đã sẵn trong đó
sản phẩm nhận cùng cách xử lý: still riêng của nó, được sinh một lần, gắn vào mọi clip nơi nó xuất hiện, được mô tả bằng cùng lời trong mọi prompt, với kích thước thật được nêu
một prompt sản phẩm render một nhãn sạch ngay lần thử đầu:

```
product photography of a matte soft-white plastic sunscreen tube standing upright, flip cap down. label design: warm orange wordmark 'NOON' in clean modern sans-serif, below it smaller text 'daily SPF 50' and 'invisible finish · 50 ml'. minimal skincare aesthetic, soft daylight studio lighting, pale warm background, gentle shadow. centered, whole tube visible
```

Bản dịch: `ảnh sản phẩm một tuýp kem chống nắng nhựa trắng mềm mờ đứng thẳng, nắp lật hướng xuống. thiết kế nhãn: wordmark cam ấm 'NOON' chữ sans-serif hiện đại sạch, bên dưới chữ nhỏ hơn 'daily SPF 50' và 'invisible finish · 50 ml'. thẩm mỹ skincare tối giản, ánh sáng studio ban ngày nhẹ, nền ấm nhạt, bóng dịu. đặt giữa, cả tuýp hiện`

hai quy tắc ẩn trong đó: nêu đúng chữ nhãn trong ngoặc kép kèm kiểu font, nếu không model sẽ bịa typography... và mô tả vật bằng lời chất liệu (nhựa trắng mềm mờ, nắp lật, bóng dịu), không bao giờ bằng tính từ thương hiệu

và hãy in tên thương hiệu LỚN trên sản phẩm... chữ là thứ mong manh nhất trong bất kỳ khung hình nào... một tag vải nhỏ sẽ vỡ bốn cách khác nhau xuyên một chiến dịch trong khi một nhãn tuýp đậm đọc sạch trong mọi clip

các sheet giữ mọi người giống nhau từ clip này sang clip khác... các luật dưới đây giữ cảnh khỏi gãy quanh họ
các luật sinh
mọi thứ trong mục này đều ra từ một lần render thất bại trước, đó là lý do nó đáng giá
model có thể giữ bất cứ thứ gì và không được đổi gì
nó giữ một tuýp hoàn hảo trong mười lăm giây... bảo nó nhặt tuýp lên và bạn nhận một tuýp nhân đôi, một tay phía sai, một ngón thứ sáu, hoặc vật dịch chuyển giữa các khung
nó không thể cài một nút, thắt một dây, mở nắp chai, hoặc đẩy một bàn chân vào giày... ép nó và bạn nhận một ống tay tự mặc, một nút thắt tự thắt giữa các khung, một nắp không bao giờ ra, hoặc một bàn chân thứ ba không thân
và nó cũng không hiện được một sự biến đổi: một vệt kem đang được xoa thì hoặc ngồi đông cứng như một sticker hoặc biến giữa hai khung
luật sống sót qua tất cả: mọi đổi trạng thái xảy ra xuyên một nhát cắt
shot một, vệt nằm trên tay cô ấy... cắt... shot hai, hòa một nửa... cắt... shot ba, da sạch
mỗi clip là một trạng thái được giữ, không clip nào chứa phần chuyển, và quảng cáo vẫn hiện đủ bản demo, vì bộ não người xem cung phần đổi đúng cách nó đã làm trong mọi phim đã dựng từ khi việc dựng tồn tại


các luật hỗ trợ, mỗi cái từ một thất bại thật:
vật bắt đầu trong tay: không bao giờ viết một động tác nắm, chỗ với-và-nhấc là nơi giải phẫu gãy
đếm vật trên toàn cảnh: "một tuýp" là không đủ, hệ thống sẽ vui vẻ dựng một tuýp có thương hiệu thứ hai trên kệ nền... hãy viết "exactly one tube in the entire scene, no duplicate on any surface, no reflection copies"

Bản dịch cụm: `đúng một tuýp trong toàn bộ cảnh, không bản sao trên bất kỳ bề mặt nào, không bản sao từ phản chiếu`
khép tủ đồ: bất cứ thứ gì bạn để không nêu sẽ bị bịa và bị khóa... để mở và hệ thống thêm một nhẫn bạc chẳng ai hỏi, nên khóa đọc "small gold studs, no other jewellery of any kind, no rings, no watch"

Bản dịch cụm: `nụ vàng nhỏ, không trang sức nào khác thuộc bất kỳ loại nào, không nhẫn, không đồng hồ`
một hành động mỗi clip: các danh sách hành động dày, có thứ tự làm gãy mọi thứ, lời trước... một cảnh, một hành động liên tục, một cảm xúc
người xem chính là camera: nêu thiết bị quay và model sẽ render một điện thoại vào shot... hãy mô tả khung hình thay vào đó
mặt neo, sản phẩm trôi: căn tính giữ xuyên các clip với một sheet tốt, chi tiết sản phẩm biến dạng giữa chúng... hãy lặp mô tả sản phẩm nguyên văn trong mọi prompt như bạn lặp dòng nhân vật
một tầng cuối nằm dưới tất cả những cái này: thanh ghi kỹ thuật
kết mọi prompt clip bằng một khối camera-và-âm thanh: "iPhone front-facing 23mm equivalent, gentle handheld drift, built-in mic, no music"... khối đó là khác biệt giữa cảnh quay đọc như một điện thoại được chống và cảnh quay đọc như một video được sản xuất, và đó là tầng gần như mọi người quên viết

Bản dịch khối: `iPhone camera trước tương đương 23mm, trôi cầm tay nhẹ, mic có sẵn, không nhạc`
với vẻ và các luật đã được xử lý, một clip còn lại khoảng một trăm từ chỉ đạo
cách tôi prompt Seedance, từng clip một
Seedance là cỗ máy video tôi chạy mọi clip qua, vì nó nhận tham chiếu ảnh cho căn tính, một tham chiếu audio cho giọng, và sinh lời nói ngay trong cùng một lượt
prompt clip là một khung xương cố định, dưới 120 từ... đây là hình, đã được điền cho một quảng cáo áo ngực:

```
a realistic, authentic UGC ad, handheld front-camera selfie video, 9:16. keep the character consistent with the reference images. her voice matches the reference audio exactly

standing in front of her open closet with a mirror, holding the blush-pink bra in one hand. delivery: fed up, venting to a friend. she says exactly: "they all do the same trade. great shape for the first hour, and by six pm the wires are digging and you're counting minutes till home"

the bra stays in her hand as an object the whole clip, never worn. she is fully dressed in her grey ribbed tank top. no on-screen text or captions
```

Bản dịch:

```
một quảng cáo UGC chân thực, xác thực, video selfie camera trước cầm tay, 9:16. giữ nhân vật nhất quán với các ảnh tham chiếu. giọng cô ấy khớp đúng audio tham chiếu

đứng trước tủ đồ mở có gương, cầm chiếc áo ngực hồng blush một tay. diễn: chán ngán, xả với một người bạn. cô ấy nói đúng: "chúng đều cùng một cuộc đổi chác. form đẹp giờ đầu, và tới sáu giờ chiều gọng đâm và bạn đang đếm phút tới lúc về nhà"

chiếc áo ngực ở trong tay cô ấy như một vật suốt clip, không bao giờ được mặc. cô ấy mặc đủ áo tank gân xám. không chữ hay phụ đề trên màn hình
```

khung xương luôn cùng năm phần: một dòng thanh ghi, một dòng cảnh, một từ diễn, đúng câu thoại, các quy tắc cứng... các ảnh tham chiếu chịu vẻ, nên một prompt dài chỉ đánh với chúng
các chi tiết trong khung xương đó quyết định clip có cảm giác sống hay không:
"she says exactly:" với dòng trong ngoặc kép... model nói từng chữ kèm khớp miệng, nên kịch bản bạn viết là kịch bản bạn nghe
một từ diễn, không phải một chồng tính từ... "delivery: fed up" sinh một phần diễn, "natural authentic relatable energy" sinh không gì
hãy cho mắt một mục tiêu... mắt giữ ống kính suốt tám giây đọc như chết, nên hãy viết ánh nhìn vào: "around second 8 she pauses, glances down at her hand, gives a small half-laugh, then looks back to camera"... một cái nhìn đi rồi nhìn lại là bản nâng hiện thực rẻ nhất tôi biết

Bản dịch cụm: `khoảng giây thứ 8 cô ấy dừng, liếc xuống tay, cười nửa tiếng nhỏ, rồi nhìn lại camera`
hãy viết các vi-hành vi, không bao giờ tâm trạng... một hơi trước khi nói, một nửa nụ cười lắng xuống, ngón tay chỉnh độ cầm... chuyển động nhỏ, không chủ ý là cái đọc như người, và bạn có nó bằng cách nêu tên nó, không bao giờ bằng cách xin "realistic"
một tín hiệu vật lý mỗi clip... dây chuyền đung đưa theo chuyển động, các lọn tóc chuyển khi cô ấy quay, và khung hình thôi cảm giác đứng yên
chỉ số giây nguyên, 4 tới 9, và tôi sống ở 5 tới 8... model nhịp dòng theo thời lượng, nên số từ và số giây phải khớp
"holds the final pose to the last frame" trên clip đóng... nó cho chỗ khâu một điểm ra sạch thay vì một nhát chặt giữa cử chỉ

Bản dịch cụm: `giữ pose cuối tới khung hình cuối`
các set đã sống... "slightly cluttered counter, everyday products in the background, not staged"... phòng gọn đọc như render, bừa đọc như một ngày thứ ba

Bản dịch cụm: `mặt tủ hơi lộn xộn, sản phẩm hàng ngày ở nền, không dựng cảnh`

với giọng: audio gốc với luồng neo cho bạn một giọng nhất quán xuyên mọi clip mà không tốn gì thêm... nếu bạn muốn thiết kế giọng thay vào đó, hãy sinh dòng hook trong ElevenLabs trước và file đó trở thành neo, cùng luồng, thêm một bước


một clip được prompt tốt là một mẫu... lần chạy dưới đây biến nó thành một quảng cáo
lần chạy nhà máy: hook trước, rồi mọi thứ song song
đây là chỗ loop engineering kiếm đúng tên của nó... một clip không bao giờ là một lần sinh, nó là một vòng: sinh, xem, đổi một biến, sinh lại, tới khi clip kiếm được chỗ của nó, và nhà máy là vòng đó được lồng trong một vòng lớn hơn đi hết danh sách shot trong khi bạn làm việc khác
và bản thân pipeline là một graph, không phải một đường... character sheet nuôi mọi clip, audio của hook nuôi mọi clip sau, vault nuôi mọi kịch bản, nên hãy vẽ hệ thống của bạn thành các nút và cạnh và bạn biết đúng một lần re-roll làm mất hiệu lực cái gì và cái gì sống sót... đó là graph engineering đang làm phần việc im lặng dưới nhà máy
đây là cách nối cho một quảng cáo 30 giây:
render clip HOOK một mình, trước mọi thứ khác
xem nó và phán mặt và giọng... nếu cái nào cảm thấy lệch, hãy re-roll ngay, vì mọi thứ khác thừa kế clip này, và một căn tính xấu bị bắt ở đây chỉ tốn một clip thay vì cả lô
trích audio của hook đã duyệt và gắn nó làm tham chiếu audio trên mọi clip còn lại, để một giọng mang cả quảng cáo... nếu bạn muốn thiết kế giọng trước, hãy sinh dòng bằng ElevenLabs và dùng file đó làm neo từ clip một
bắn các clip còn lại song song, mỗi cái mang cùng character sheet, cùng still sản phẩm, cùng neo giọng
cho mỗi nhịp một phòng hoặc khung hình khác... các clip kề nhau trong một địa điểm đọc như một cú nhảy gãy, một đổi cảnh mỗi nhịp đọc như phong cách UGC đa địa điểm gốc
tôn trọng trần đồng thời: backend video chạy vài việc cùng lúc và từ chối phần còn lại, nên nhà máy gửi khi một chỗ trống, điều đó đúng... trần là thứ làm một lần chạy không người trông đoán được
Claude Code dẫn mọi lần sinh và khâu kết quả bằng ffmpeg, công cụ video dòng lệnh miễn phí mà nó đã biết cách dùng: nối các clip theo thứ tự, chuẩn hóa độ lớn, xong... bản dựng là một lệnh bạn có thể chạy lại trong vài giây

và nếu bạn đọc danh sách này và không muốn dẫn gì cả, đây là vòng supercomputer chạy giúp bạn trên nền tảng: cùng nghiên cứu, cùng các neo, cùng vòng tinh, không phải ra tay
dù cách nào, phần render giờ đang giữ đúng phần của nó... việc quảng cáo có bán hay không đã được quyết từ trong vault, đó là luận điểm của cả bài này đang chạy cả hai chiều
lắp ráp và cổng
trước khi mắt bạn phán bất cứ thứ gì, một lần kiểm máy bắt những gì mắt bỏ sót... tôi gọi cái của mình là frame check
lần kiểm của tôi: kéo mười sáu khung cách đều từ quảng cáo đã xong và đưa chúng cho một model thị giác với một checklist cố định... số chi và số ngón, sự bền của vật, chữ nhãn đọc từng khung, tính liên tục của nền, rò thiết bị quay

một lần kiểm như vậy bắt những gì việc xem tốc độ đầy đủ bỏ sót: một đạo cụ hòa vào sản phẩm, một nền đổi giữa take, một nhãn đọc ổn lúc chạy nhanh nhưng vỡ ở mọi khung thứ ba
hai quy tắc khi đọc các phán quyết của nó:
lần kiểm khung mù với nhát cắt... nó gắn cờ mọi nhát cắt có chủ đích như một đứt liên tục, vì nó phán các khung kề, nên hãy đọc báo cáo của nó với danh sách shot mở và bỏ các cờ vốn là các edit của chính bạn
lần kiểm khung đo cái gãy, không bao giờ cái tốt... các clip nó chấm tệ nhất đôi khi là các quảng cáo tốt nhất, vì các take sạch thường sạch vì hành động đã bị lột khỏi chúng... máy bảo vệ bạn khỏi khuyết tật, mắt bạn vẫn là quan tòa duy nhất xem nó có bán được không
một điều nữa trước khi bạn đăng ở bất cứ đâu: các nền tảng đòi quảng cáo do AI sinh phải mang nhãn AI của chúng, TikTok từ chối media quảng cáo được sinh đáng kể nếu không có nó... việc tiết lộ là một checkbox trong luồng tải lên... hãy tick rồi đi tiếp
playbook
khai thác các cái thắng vào vault: link, bản chép lời, họ hook, bản đồ nhịp, CTA
viết từ các phàn nàn: hook kẻ thù được nêu tên, một thông điệp, 3,5 từ mỗi giây, kết trên CTA
xây các sheet: headshot, fullbody từ đó, still sản phẩm với nhãn lớn
render hook một mình, duyệt nó, neo phần còn lại bằng audio của nó
một trạng thái được giữ mỗi clip... mọi đổi xuyên một nhát cắt
render song song, khâu ffmpeg, frame check, mắt bạn ship nó
lần chạy đầy đủ đầu tiên vừa trong một buổi tối, và phần lớn đó là thời gian chờ render
nhà máy thực sự để làm gì
không gì trong pipeline này biết nó đang bán sản phẩm gì... cùng vòng đó phủ skincare, thực phẩm bổ sung, grooming, apparel, trang sức, và cả các định dạng claymation hoặc podcast, vì nhà máy là tài sản và mỗi quảng cáo chỉ là một lần chạy


và nếu bạn không có thời gian cho bất kỳ phần nào trong này... nếu bạn chỉ muốn các quảng cáo tốt ra từ lô mà không bỏ hàng giờ nghiên cứu và chỉnh, hãy tải sản phẩm của bạn vào Higgsfield Supercomputer và nó làm cả việc giúp bạn: nghiên cứu, kịch bản, ảnh, clip, montage, được tinh tới khi mạch lạc
các model trong bài này ai đọc bài cũng dùng được
vault là phần bạn xây bằng tay, từng quảng cáo thắng một
ngôn ngữ khách hàng vào, quảng cáo ra

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 1983x793, nguồn: https://pbs.twimg.com/media/HPCx08saIAA9G6H?format=jpg&name=orig
- `quoted_image_02.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx7aEbgAArxhB?format=png&name=orig
- `quoted_image_03.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx42SagAA5lyi?format=png&name=orig
- `quoted_image_04.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx4G6agAA4-ZI?format=png&name=orig
- `quoted_image_05.jpg` — 2400x1016, nguồn: https://pbs.twimg.com/media/HPCx7OUboAAtTfK?format=jpg&name=orig
- `quoted_image_06.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx98AbAAA_xI4?format=png&name=orig
- `quoted_image_07.jpg` — 2400x1126, nguồn: https://pbs.twimg.com/media/HPCx7mIbsAAByi-?format=jpg&name=orig
- `quoted_image_08.jpg` — 1698x1123, nguồn: https://pbs.twimg.com/media/HPCx3VqboAAO0fi?format=jpg&name=orig
- `quoted_image_09.jpg` — 2400x1427, nguồn: https://pbs.twimg.com/media/HPCyAYyacAAsNQ5?format=jpg&name=orig
- `quoted_image_10.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx6qrbYAAlWUR?format=png&name=orig
- `quoted_image_11.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx9vHaoAAmPDk?format=png&name=orig
- `quoted_image_12.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx4efakAARzT3?format=png&name=orig
- `quoted_image_13.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx7B4aEAAx3WU?format=png&name=orig
- `quoted_image_14.jpg` — 2400x1126, nguồn: https://pbs.twimg.com/media/HPCx6d6bYAAoSMJ?format=jpg&name=orig
- `quoted_image_15.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx4S2aIAAGc7W?format=png&name=orig
- `quoted_image_16.jpg` — 2400x1016, nguồn: https://pbs.twimg.com/media/HPCx62IaQAArZsw?format=jpg&name=orig
- `quoted_image_17.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx79DbQAAeRn2?format=png&name=orig
- `quoted_image_18.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx7w3aAAAXxyy?format=png&name=orig
- `quoted_image_19.png` — 2400x1350, nguồn: https://pbs.twimg.com/media/HPCx4qNbwAAKhRw?format=png&name=orig
- `quoted_image_20.jpg` — 3840x2160, nguồn: https://pbs.twimg.com/media/HPCx25SbEAAWTWq?format=jpg&name=orig
- `quoted_image_21.jpg` — 3840x2160, nguồn: https://pbs.twimg.com/media/HPCx34KagAAC7hV?format=jpg&name=orig

### Video của bài được quote

- `quoted_video_01.mp4` — video, 720x1280, 30.4s, bitrate 2176000. Nguồn: https://video.twimg.com/amplify_video/2085362222226866176/vid/avc1/720x1280/m1ODuCyeoenYfh1l.mp4?tag=14
- `quoted_video_02.mp4` — video, 720x1280, 26.4s, bitrate 2176000. Nguồn: https://video.twimg.com/amplify_video/2085362153851396096/vid/avc1/720x1280/rCC2UKnapU5BWFo8.mp4?tag=14
- `quoted_video_03.mp4` — video, 720x1280, 30.4s, bitrate 2176000. Nguồn: https://video.twimg.com/amplify_video/2085362308759560193/vid/avc1/720x1280/MC7Pe2LP9JvujYAF.mp4?tag=14
- `quoted_video_04.mp4` — video, 720x1280, 34.3s, bitrate 2176000. Nguồn: https://video.twimg.com/amplify_video/2085362274924150784/vid/avc1/720x1280/ZsOjSTOvWzwY2ltz.mp4?tag=14

## Video

- `video_01.mp4` — video, 1920x1134, 26.3s, bitrate 2176000. Nguồn: https://video.twimg.com/amplify_video/2085393966011461632/vid/avc1/1218x720/aX42KVss-J3DpsKC.mp4?tag=14
