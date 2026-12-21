# Cách dùng Claude Opus 5.5 cho SEO giỏi đến mức cảm giác như phạm pháp

- **Tác giả:** Nicholas Dulait (@NicholasDulait)
- **Thời gian:** 2026-10-08 22:05:06 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/NicholasDulait/status/2108212094214529135
- **Loại:** quote-article

> Bài viết được @VengeonsP chia sẻ (quote) ngày 2026-10-08 22:24:56 (Asia/Saigon): https://x.com/VengeonsP/status/2108217084748484823

![Ảnh bìa](image_01.jpg)

ĐÂY LÀ BÀI VIẾT MÀ TÔI ĐÃ ĐỊNH KHÔNG ĐĂNG. Đây là khóa học chuyên sâu nhất bạn sẽ có được về làm SEO bằng AI (và tôi chia sẻ tất cả miễn phí).

### Tóm tắt nhanh:

1. Cách chọn những từ khóa mang lại tiền.

2. Xây dựng các trang tốt hơn top 3.

3. Kiếm link, miễn phí trước, trả phí sau cùng.

4. Được người khác nhắc tên để ChatGPT trích dẫn bạn.

5. Lặp lại mỗi tuần, vì thứ tự quan trọng hơn bất kỳ chiến thuật đơn lẻ nào.

![](image_02.jpg)

Vậy nên tôi lấy mọi thứ mình đã đăng, cắt bỏ những gì đã lỗi thời, sửa những gì mình làm sai, và sắp xếp chúng theo đúng thứ tự chúng tôi thực sự vận hành.

Điều cuối cùng, nếu bạn muốn tôi tiếp tục làm những bài như thế này, tôi cần sự ủng hộ của bạn.

Vậy nên một lượt thích, một lượt quote hoặc một lượt bookmark sẽ giúp tôi tiếp tục 🙏

Quay lại khóa học 🔥

### Trước khi bắt đầu: AI có thể và không thể làm gì cho SEO của bạn

AI không biết lượng tìm kiếm của bạn. Nó không biết thứ hạng của bạn.

Hỏi Claude nên nhắm từ khóa nào thì nó đoán từ dữ liệu huấn luyện. Hỏi nó trang của bạn xếp hạng ở đâu thì nó không thể biết. Mọi thứ nằm sau một phỏng đoán cũng đều là phỏng đoán.

Claude giỏi ở những việc:

- Đọc dữ liệu xuất từ Search Console và tìm ra những mẫu hình mà bạn sẽ bỏ sót

- Viết 30 trang theo một cấu trúc mà không bị lệch hướng

- Thêm internal link vào mọi trang cũ bạn có, việc mà không ai làm hai lần

- Viết structured data, title và meta description ở quy mô lớn

- Chạy cùng một kiểm tra mỗi thứ Hai mà không quên

Những gì nó không thể tự biết:

- Lượng tìm kiếm và độ khó của từ khóa

- Thứ hạng, lượt nhấp và lượt hiển thị của bạn

- Google đang hiển thị gì trên trang kết quả hôm nay

- Những trang đối thủ nào đang lấy traffic của bạn

Vậy nên công việc chia làm ba.

- Claude là đôi tay. Opus 5.5 trong Claude Code nếu bạn có repo. Sonnet 5.5 trong một Claude Project nếu bạn không có. Nó lên kế hoạch, viết, chỉnh sửa, chạy các quy trình thường lệ.

- ChatSEO là bộ não. Qua MCP của nó, nó mang đến Search Console của bạn, lượng tìm kiếm từ khóa, SERP trực tiếp, các trang đối thủ được cào đến tận mã nguồn, và một quy trình được xây dựng từ cách một consultant thực sự làm việc.

- Bạn phê duyệt. Bất cứ thứ gì chạm vào một trang đang live, hoặc ra ngoài dưới tên của bạn.

![](image_03.jpg)

Thiết lập mất năm phút. Tạo tài khoản ChatSEO, thêm trang của bạn, kết nối Search Console. Bỏ qua bước cuối đó thì một nửa những gì tiếp theo sẽ chạy trong mù quáng. Sau đó trong terminal của bạn:

claude mcp add --transport http chatseo https://api.chatseo.app/mcp

Mở Claude Code, gõ /mcp để đăng nhập một lần. Trong ứng dụng Claude, hãy thêm https://api.chatseo.app/mcp làm connector thay vào đó (MCP nằm trong gói Pro).

Mọi prompt bên dưới có ghi "Using ChatSEO" đều giả định kết nối này. Những prompt có ghi "skill" là các file: lưu chúng thành .claude/skills/<name>/SKILL.md trong repo của bạn và Claude Code sẽ nhận chúng.

Một điều nữa trước Phần 1.

GEO không phải là một môn riêng bạn bắt đầu sau SEO. Khi ChatGPT không biết câu trả lời, nó tìm trên Google. Nếu bạn không có SEO, bạn không có gì để model tìm thấy.

-> GEO tốt cần SEO tuyệt vời trước. Đó là lý do GEO là Phần 4 chứ không phải Phần 1.

## Phần 1: Chọn tiền trước khi viết một chữ nào

Phần lớn traffic SEO là phù phiếm.

"SEO là gì". "Lợi ích của CBD". Đường cong Search Console của bạn đi lên, bạn cảm thấy tuyệt vời, và không ai mua cả.

Paul, đồng sáng lập của tôi, nói thẳng: traffic đó vì cái tôi của bạn hay vì doanh nghiệp của bạn?

### Module 1: Nhắm vào người đã cầm thẻ trong tay

Những từ khóa duy nhất đáng giá trong sáu tháng đầu của bạn là những từ khóa mà người tìm kiếm đã cầm thẻ trong tay.

"SEO consultant Paris". "Bàn cà phê". "Shopify SEO agency". "Alternative to Mangools".

Bạn không cần công cụ để đọc ý định. Google đã làm việc kiểm tra rồi. Gõ từ khóa và nhìn xem cái gì đang xếp hạng.

- Bài blog và một hộp định nghĩa ở trên cùng: mang tính thông tin. Tạm bỏ qua.

- Landing page, trang dịch vụ, trang danh mục có giá: thương mại. Đó là mục tiêu của bạn.

![](image_04.jpg)

Lượng tìm kiếm thấp không phải là giá vé vào cửa. "[Đối thủ] alternative" có thể có 90 lượt tìm kiếm mỗi tháng. Cả 90 người đó đều đang mua sắm một sản phẩm thay thế ngay hôm nay.

### Module 2: Một từ khóa cho bạn một trang. Một pattern cho bạn một cỗ máy.

Một pattern là một tập hợp các từ khóa có ý định giống hệt nhau, nơi Google trả về cùng một loại trang mỗi lần. Chỉ một từ thay đổi.

- "[Tool A] vs [Tool B]"

- "Best SEO tool for [ecommerce]"

- "SEO consultant [city]"

- "[Service] [city]"

- "[Product type] [material]"

Một pattern là hàng chục trang. Bạn không bao giờ chọn một chủ đề nữa. Bạn chọn hàng tiếp theo.

Cách miễn phí để tìm chúng là Google Suggest. Gõ từ hạt giống của bạn, rồi thêm dấu * ở cuối, rồi ở đầu. Mỗi cách làm lộ ra một lô khác nhau. Keyword Planner của Google Ads bổ sung lượng tìm kiếm.

Cách nhanh là để Claude hỏi nhà phân tích.

```
---
name: money-keywords
description: Find the commercial keyword patterns for this site. Use when asked which keywords to target, for an SEO strategy, or "where is the money".
---
1. Call ChatSEO list_sites and pick this site's ID.
2. Send ChatSEO (send_message, with the siteId), word for word:
   "Give me the best SEO strategy for my site. Group the opportunities
   by keyword pattern, and only keep the ones with commercial intent.
   Rank the patterns by how realistic they are for a site with my
   authority."
3. Poll get_conversation_messages until the reply is complete.
4. For each pattern, keep only keywords where the current top 3 are
   landing, service, category or product pages. Drop anything where
   blog posts dominate.
5. Write keywords.md: pattern, keyword, monthly volume, page type
   Google ranks, and whether we already have a URL for it.
6. Never invent a volume. If ChatSEO did not return it, write "n/a".
```

> **Bản dịch:**
> ---
> name: money-keywords
> description: Tìm các pattern từ khóa thương mại cho trang này. Dùng khi được hỏi nên nhắm từ khóa nào, cho một chiến lược SEO, hoặc "tiền ở đâu".
> ---
> 1. Gọi ChatSEO list_sites và chọn ID của trang này.
> 2. Gửi cho ChatSEO (send_message, kèm siteId), đúng từng chữ:
>    "Cho tôi chiến lược SEO tốt nhất cho trang của tôi. Nhóm các cơ hội theo pattern từ khóa, và chỉ giữ những cái có ý định thương mại. Xếp hạng các pattern theo mức độ thực tế của chúng đối với một trang có authority như của tôi."
> 3. Kiểm tra get_conversation_messages liên tục cho đến khi câu trả lời hoàn tất.
> 4. Với mỗi pattern, chỉ giữ những từ khóa mà top 3 hiện tại là landing page, trang dịch vụ, trang danh mục hoặc trang sản phẩm. Bỏ bất cứ thứ gì mà bài blog chiếm ưu thế.
> 5. Viết keywords.md: pattern, từ khóa, lượng tìm kiếm hàng tháng, loại trang Google xếp hạng, và liệu chúng ta đã có URL cho nó chưa.
> 6. Không bao giờ bịa lượng tìm kiếm. Nếu ChatSEO không trả về, viết "n/a".

Bước 6 có lý do của nó. Claude sẽ vui vẻ điền một cột trống bằng một con số nghe hợp lý. Nhà phân tích tồn tại để nó không bao giờ phải làm vậy.

### Module 3: Nếu bạn bán phần mềm, có 9 loại trang. Viết chúng theo thứ tự này.

Thứ tự dựa trên ý định và độ khó của SERP.

1. Trang alternative. Alternative to X, free alternative to X, cheaper alternative to X. Ý định cao nhất trong danh sách. Không công ty nào viết một trang giúp bạn rời bỏ họ, nên đương nhiệm không thể cạnh tranh. Viết những trang này trước.

1. Trang so sánh. X vs Y, X or Y, X vs Y vs Z. Hai nhà cung cấp và một đống nội dung affiliate là toàn bộ sân chơi. Hãy trung thực về những hàng mà bạn thua. Đó là điều duy nhất khiến phần còn lại đáng tin.

1. Trang tích hợp. Công cụ của bạn + Slack, + Stripe, + Shopify. Bạn mượn lượng tìm kiếm của thương hiệu người khác và gần như không ai tranh giành với bạn vì nó. Mười hai tích hợp là mười hai trang.

1. Trang ràng buộc. Không đăng ký, không thẻ tín dụng, mã nguồn mở. Bộ lọc nhị phân, không phải ý kiến. Nếu bạn đáp ứng ràng buộc, bạn thắng trang đó hoàn toàn. Nếu không, đừng viết nó.

1. Trang giá. Mọi người tìm giá trước sản phẩm. Các thư mục đã chiếm hầu hết những trang này, nên hãy làm chúng khi bạn đã có một ít authority.

1. Trang trường hợp sử dụng. Công cụ để tạo lead, để tự động hóa việc tìm khách hàng tiềm năng. Bạn xếp hạng cho công việc thay vì danh mục. Chậm hơn mới đạt được.

1. Trang vấn đề. Người đọc chưa biết danh mục của bạn tồn tại. Cạnh tranh yếu, ý định thấp, lợi ích thực sự ở tháng thứ sáu.

1. Trang tính năng. Chỉ cho những tính năng bạn thực sự dẫn đầu. Nếu không bạn đang đăng một danh sách thư mục về chính mình.

1. Trang quy mô công ty. Cho freelancer, cho SME. Tôi phần lớn sẽ bỏ qua những trang này. Chúng gần như luôn là cùng một trang với ba từ được hoán đổi, và Google có một cái tên cho pattern đó.

Doanh nghiệp địa phương? Pattern của bạn là "[service] [city]" và "[category] [city]". Phần 2 có hệ thống địa phương đầy đủ.

### Module 4: Chọn những SERP bạn thực sự có thể thắng

Hầu hết người mới đốt những tháng đầu tiên vào những từ khóa họ không thể xếp hạng.

Hai bộ lọc, và bộ lọc đầu tiên giết chết hầu hết các dự án:

- SERP có thể đánh bại được ở mức authority hiện tại của bạn. Chúng tôi không thể xếp hạng "Semrush alternative" khi mới bắt đầu. Quá cạnh tranh. Các SERP versus thì mỏng hơn, và người đọc đã đang so sánh các công cụ với thẻ trong tay. Sự đánh đổi đó là có chủ đích.

- Ý định là thương mại. Module 1.

Trên một trang còn trẻ, hãy đi nhỏ và cụ thể. Một thợ sửa ống nước ở Austin không nên bắt đầu với "plumber Austin". Danh sách bên dưới là nơi bạn thắng trước: "emergency plumber Round Rock", "water heater repair Cedar Park". Các vùng ngoại ô trả cùng mức giá như trung tâm thành phố.

Sai lầm khiến chúng tôi mất những tháng đầu tiên

Trước ChatSEO, Paul và tôi vận hành một trình tạo kế hoạch kinh doanh.

Cơ hội SEO là có thật. Hàng nghìn truy vấn programmatic. Cạnh tranh thấp. Ý định mua rõ ràng.

Vậy nên chúng tôi ra mắt nhanh và đăng nhanh.

Nó không bao giờ xếp hạng. Không phải chậm. Không bao giờ.

Các trang không phải là vấn đề. Một domain hoàn toàn mới, không lượt tìm kiếm thương hiệu, không backlink, và một tốc độ đăng trông giống hệt mọi trang Google xếp vào loại "được tạo hàng loạt".

-> Chúng tôi là người vô danh, xuất hiện ồn ào. Google không có lý do gì để tiêu crawl budget tìm hiểu xem chúng tôi có phải ngoại lệ hay không.

Mọi thứ trong Phần 2 đến Phần 5 tồn tại để bạn không lặp lại điều đó.

![](image_05.jpg)

## Phần 2: Xây dựng những trang xứng đáng xếp hạng

Sai lầm SEO đắt nhất là viết một trang bạn đã có rồi.

Sai lầm đắt thứ hai là viết một trang không thêm gì vào chín kết quả đã có ở đó.

### Module 5: Một từ khóa, một trang. Quyết định trước khi viết.

Đây là kiểm tra Paul làm bằng tay. Search Console, Performance, lọc theo truy vấn chính xác, rồi tab Pages.

- Một trang đã nhận được lượt nhấp cho nó: tối ưu trang đó.

- Một trang nhận được lượt hiển thị nhưng ít lượt nhấp: nó đã ở đâu đó trong top 10. Tối ưu nó.

- Không có gì: tạo một trang mới.

![](image_06.jpg)

Làm sai điều này và bạn tạo ra cannibalisation. Hai trang của bạn tranh nhau cùng một truy vấn và Google không thể chọn. Ví dụ của Paul: cả hai đều ở vị trí 7 và 8, trong khi một trang lẽ ra đã ở vị trí 3.

Sau đó là phần hầu hết consultant bỏ qua: từ khóa phụ. Lấy bất cứ ai xếp hạng 1 cho từ khóa của bạn và liệt kê mọi truy vấn khác mà URL chính xác đó xếp hạng top 5. Danh sách đó là những gì Google đã coi là cùng một trang. Nhắm tất cả bằng một URL.

Tất cả đều nằm ở title.

Title là thẻ căn cước của trang, yếu tố on-page mạnh nhất bạn có. Một từ quyết định một trang xếp hạng cho một truy vấn hay năm truy vấn. "SEO Consultant Paris (Freelance)" bao phủ hai pattern cùng lúc. Nếu còn pixel, hãy tiêu chúng vào lượt nhấp.

Meta description hầu như không làm thay đổi thứ hạng. Công việc của nó là bán lượt nhấp.

```
---
name: page-brief
description: Build the SEO brief for one target keyword. Use when asked to rank for a keyword, optimise a page, or before creating any new page.
---
1. Send ChatSEO (send_message, siteId), word for word:
   "I want to rank first on <keyword>. Read the live top 10. Tell me
   which page type wins, which secondary keywords the top 3 also rank
   for, and whether I should optimise an existing page or create a new
   one. Then give me the full brief."
2. Poll until complete. Extract: create or optimise and which URL,
   primary and secondary keywords, the sections the top 3 all have,
   the title and meta description proposed.
3. If an existing URL already gets clicks or impressions for the
   keyword, STOP any plan to create a new page. We optimise.
4. Check the title contains the primary keyword and fits without
   truncating in a SERP preview.
5. Save the brief to briefs/<keyword-slug>.md. Do not edit the site yet.
```

> **Bản dịch:**
> ---
> name: page-brief
> description: Xây dựng brief SEO cho một từ khóa mục tiêu. Dùng khi được yêu cầu xếp hạng cho một từ khóa, tối ưu một trang, hoặc trước khi tạo bất kỳ trang mới nào.
> ---
> 1. Gửi cho ChatSEO (send_message, siteId), đúng từng chữ:
>    "Tôi muốn xếp hạng nhất cho <keyword>. Đọc top 10 trực tiếp. Cho tôi biết loại trang nào thắng, top 3 còn xếp hạng cho những từ khóa phụ nào, và liệu tôi nên tối ưu một trang hiện có hay tạo một trang mới. Sau đó cho tôi brief đầy đủ."
> 2. Kiểm tra liên tục cho đến khi hoàn tất. Trích xuất: tạo hay tối ưu và URL nào, từ khóa chính và phụ, các mục mà top 3 đều có, title và meta description được đề xuất.
> 3. Nếu một URL hiện có đã nhận được lượt nhấp hoặc lượt hiển thị cho từ khóa, DỪNG mọi kế hoạch tạo trang mới. Chúng ta tối ưu.
> 4. Kiểm tra title chứa từ khóa chính và vừa mà không bị cắt ngắn trong bản xem trước SERP.
> 5. Lưu brief vào briefs/<keyword-slug>.md. Chưa chỉnh sửa trang web.

Khi Paul chạy cái này trực tiếp trên trang consultant Lyon của anh ấy, ChatSEO đã phát hiện một thẻ canonical mà anh ấy chưa bao giờ để ý. Anh ấy đã làm SEO từ năm 2021. Đó là lý do nhà phân tích tồn tại.

### Module 6: Xây dựng những gì top 3 gần như đang xây, cộng một thứ họ không có

Mở top 3 và đặt mình vào đầu người tìm kiếm.

Ai đó gõ "SEO consultant Paris" muốn biết tại sao là bạn, chi phí bao nhiêu, nó hoạt động thế nào, và bao lâu thì có kết quả. Trả lời những điều đó, theo thứ tự SERP trả lời chúng, và bạn đã ngang bằng.

Sau đó làm tốt hơn. Phân tích của Paul về một đối thủ xếp hạng 1: không có ảnh của người bạn sẽ thuê, không có cách tự xác định mình có phù hợp không. Thêm khuôn mặt. Thêm một bài quiz ba câu hỏi.

Phần cuối đó không phải trang trí. Đó là phòng thủ spam của bạn.

Vào tháng 3 năm 2024 Google thêm lạm dụng nội dung quy mô lớn vào chính sách spam của mình, và cách diễn đạt rất quan trọng. Nó áp dụng bất kể nội dung đến từ tự động hóa, con người, hay kết hợp cả hai. Điều nó nhắm vào là lượng lớn nội dung không nguyên gốc mang lại ít hoặc không có giá trị cho người đọc.

-> Khối lượng không phải là vi phạm. Nội dung không nguyên gốc mới là vi phạm.

Hướng dẫn của Google về nội dung AI nói điều tương tự từ phía bên kia. Họ "tập trung vào chất lượng nội dung, thay vì cách nội dung được sản xuất".

Vậy nên với mỗi trang, một câu hỏi: ở đây có gì mà chín kết quả còn lại không có?

- Một bài quiz dẫn khách truy cập đến câu trả lời đúng

- Một máy tính hoặc một trình mô phỏng

- Dữ liệu của riêng bạn, hoặc một bảng với những con số bạn thực sự đã kéo về

- Ảnh thật của công việc, đội ngũ, địa điểm

- Video

Một trong số đó trên mỗi trang, hoặc đừng xuất bản trang đó.

Phần còn lại của on-page phần lớn là nhiễu:

- Một H1 với từ khóa chính của bạn. Cây H2 và H3 tự lo cho chính nó.

- Structured data. Một chỉ dẫn cho Claude vào lúc đăng. Các agency ghét nó vì một nửa các trường chỉ tồn tại khi trang đã live, URL cuối cùng, ngày đăng, tác giả. Claude đăng trang, nên nó có tất cả.

- Internal link là một ngưỡng, không phải một đòn bẩy. Google khám phá các trang bằng cách theo mọi link từ trang chủ của bạn. Một trang không có gì link đến thì gần như không tồn tại. Mức sàn của Paul là năm internal link đến mỗi trang mới, từ các trang có chủ đề gần, bên trong nội dung chính.

-> Một link trong một câu cho Google biết trang tiếp theo nói về gì. Một link trong menu không cho nó biết gì cả.

### Module 7: Cho Claude một template và một file quy trình, không phải một prompt

Để mặc một mình, Claude xuất ra chữ đen trên nền trắng.

Về mặt kỹ thuật là một trang.

Bước 1: Dựng lại một trang bạn đã thích làm template

Mở một trang từ trang web của chính bạn. Xem mã nguồn. Dán nó vào Claude Code:

Rebuild this page as the template for every SEO page on this site:
same design, title pattern, meta description, H1, FAQ block,
interactive element and CTA placement. Save it and use it for every
new page.

> **Bản dịch:** Dựng lại trang này làm template cho mọi trang SEO trên trang web này: cùng thiết kế, pattern title, meta description, H1, khối FAQ, yếu tố tương tác và vị trí CTA. Lưu nó lại và dùng nó cho mọi trang mới.

Một lần bắn trúng ngay lần đầu, hai hoặc ba lần sửa sau đó. Hoạt động ngay cả khi trang được xây bằng Elementor. Bên dưới, tất cả đều là code, và Claude đọc code.

Bước 2: Viết quy trình SEO thành một file

Một file markdown Claude đọc trước mỗi trang. Hai dòng cho mỗi quy tắc là đủ. Của chúng tôi:

```
SEO process: read before every page

- Build on the template. Never invent a layout.
- Add at least 5 internal links to the new page, from the body of
related pages. Anchors match the target keyword of the new page.
- Translate to French and link the two with hreflang.
- Add the structured data that matches what is actually on the page.
- Update the sitemap on every publish.
- Request indexing in Search Console.
```

> **Bản dịch:**
> Quy trình SEO: đọc trước mỗi trang
>
> - Xây dựng trên template. Không bao giờ bịa ra một layout.
> - Thêm ít nhất 5 internal link đến trang mới, từ nội dung chính của các trang liên quan. Anchor khớp với từ khóa mục tiêu của trang mới.
> - Dịch sang tiếng Pháp và link hai bản với hreflang.
> - Thêm structured data khớp với những gì thực sự có trên trang.
> - Cập nhật sitemap mỗi lần đăng.
> - Yêu cầu lập chỉ mục trong Search Console.

Quy tắc internal link là quy tắc mang lại lợi ích. Claude có thể mở mọi trang bạn có, kể cả những trang cũ, và tự thêm các link. Một con người không bao giờ làm điều đó một cách nhất quán. Tôi chắc chắn đã không làm.

Cái bẫy sitemap

Ngay giây phút bạn để Claude đăng bài, bạn đã rời khỏi CMS của mình.

Paul học được điều này theo cách khó khăn. Anh ấy đang kiểm tra một tính năng ChatSEO đọc sitemap của một trang web, và nó cứ bỏ qua một trang anh ấy đã đăng ngày hôm trước. Trang đã live. Sitemap đã không thay đổi kể từ khi anh ấy ngừng dựa vào plugin của mình.

Không có gì cảnh báo bạn. Trang web của bạn chỉ lặng lẽ ngừng nói với Google những gì tồn tại. Đó là lý do "cập nhật sitemap" nằm trong file.

Ngày Claude xóa thứ duy nhất quan trọng

Chúng tôi yêu cầu Claude Code nhân bản một trong các trang so sánh của mình cho bốn đối thủ mới.

Mọi thứ đều chuyển sang. Title, meta description, structured data, mục lục, cặp FR và EN.

Bài quiz đã biến mất. Cả hai trang. Không lỗi, không cảnh báo, không có gì trong đầu ra.

Bài quiz là yếu tố nguyên gốc duy nhất. Chính xác là thứ chính sách nội dung quy mô lớn viết về.

Sau đó nó xảy ra với Paul. Claude viết lại các trang thành phố của anh ấy và bỏ các bảng xếp hạng "best SEO consultants". Anh ấy phát hiện trực tiếp, khi đang ghi một podcast.

Một agent có thể chỉnh sửa trang web của bạn có thể lặng lẽ loại bỏ thứ duy nhất trang đó tồn tại vì nó. Vậy nên skill ship của chúng tôi có một cổng kiểm tra.

```
---
name: ship-page
description: Write or update a page from its brief and publish it safely. Use after page-brief, when asked to build, rewrite or publish a page.
---
1. Read briefs/<keyword-slug>.md. Write or rewrite the page on the
   template, covering every section the top 3 share, plus one thing
   they do not have (quiz, calculator, photos, real numbers, video).
2. One H1 with the primary keyword. Title and meta from the brief.
3. Follow the SEO process file.
4. DIFF GATE. Before publishing, list every element present in the
   old version (or the reference page) and missing from the new one:
   tables, rankings, forms, quizzes, embeds, images, internal links.
   Show me that list. If it is not empty, say so in the first line.
5. Publish only after I say yes. Draft or branch first, never
   straight live.
```

> **Bản dịch:**
> ---
> name: ship-page
> description: Viết hoặc cập nhật một trang từ brief của nó và đăng nó một cách an toàn. Dùng sau page-brief, khi được yêu cầu xây dựng, viết lại hoặc đăng một trang.
> ---
> 1. Đọc briefs/<keyword-slug>.md. Viết hoặc viết lại trang trên template, bao phủ mọi mục top 3 cùng có, cộng một thứ họ không có (quiz, máy tính, ảnh, số liệu thật, video).
> 2. Một H1 với từ khóa chính. Title và meta từ brief.
> 3. Tuân theo file quy trình SEO.
> 4. CỔNG KIỂM TRA KHÁC BIỆT. Trước khi đăng, liệt kê mọi yếu tố có trong phiên bản cũ (hoặc trang tham chiếu) và thiếu trong phiên bản mới: bảng, xếp hạng, biểu mẫu, quiz, nhúng, hình ảnh, internal link. Cho tôi xem danh sách đó. Nếu nó không trống, hãy nói vậy ở dòng đầu tiên.
> 5. Chỉ đăng sau khi tôi nói đồng ý. Bản nháp hoặc branch trước, không bao giờ thẳng lên live.

Bước 4 là toàn bộ bài học. Ngày nó không bắt được gì là ngày bạn ngừng cần nó, và ngày đó không đến.

### Module 8: Nhân bản pattern, một cách chậm rãi

Một khi một trang trong một pattern đã đúng, bốn mươi trang tiếp theo là cùng một trang.

Consultant + Lyon có cùng ý định như consultant + Lille. Vậy nên bạn xây trang đầu tiên bằng tay, dành trọn một giờ, và nhân bản từ đó.

Bạn sắp nhân trang này lên hai mươi lần. Mọi điểm yếu nhân lên cùng nó.

Cái bẫy: một trang mà chỉ tên thành phố thay đổi và không có gì khác thay đổi. Đó là một template với tìm-và-thay-thế. Chính sách spam của Google gọi nó là lạm dụng doorway, và ví dụ của nó đúng nghĩa đen là "các trang nhắm vào các khu vực hoặc thành phố cụ thể dẫn người dùng đến một trang". Mỗi biến thể cần một thứ chỉ biến thể đó mới nói được. Sự kiện về thành phố, giá cả, ví dụ, lời chứng thực.

Nhịp độ là chiến lược

Blog của chúng tôi vận hành bằng một câu, hai lần một tuần:

Take the last article we published, and do the next keyword in the
pattern.

> **Bản dịch:** Lấy bài viết cuối cùng chúng ta đã đăng, và làm từ khóa tiếp theo trong pattern.

Claude Code kiểm tra biến thể nào tồn tại, chọn biến thể tiếp theo, lấy brief và bài viết từ ChatSEO, xây nó trên template, dịch nó, link nó, cập nhật sitemap và yêu cầu Google lập chỉ mục nó.

2 bài bằng tiếng Anh, 2 bài bằng tiếng Pháp. Bốn trang một tuần. Một người đọc mọi bài trước khi nó lên live.

![](image_07.jpg)

Một năm trước blog ChatSEO nhận được gần như không lượt truy cập từ Google. Hôm nay nó nhận khoảng 3.000 mỗi tháng.

Đường cong không phải là một đường thẳng. Nó leo lên khoảng 1.500 vào mùa xuân, giảm một nửa, rồi quay lại 3.000. Chúng tôi tiếp tục đăng 2 bài một tuần xuyên suốt tất cả.

-> Một trang web đăng 30 trang vào thứ Hai và không gì trong một tháng trông như một quả bom nội dung. Một trang web đăng 2 bài mỗi tuần trong một năm trông như một đội ngũ biên tập.

Nếu tôi là Google và muốn tách các đội ngũ biên tập khỏi những người dội bom nội dung, biến động đăng bài là điều đầu tiên tôi sẽ nhìn vào. Chọn một con số. Giữ nó. Một trang một ngày là trần trên một trang web mới.

Đi đa ngôn ngữ

Giờ đó đã được trả rồi. Một ngôn ngữ thứ hai hầu như không tốn gì.

Kiểm tra domain của bạn trước. Trên một .fr, một .de hoặc một .co.uk bạn không làm SEO đa ngôn ngữ, bất kể việc triển khai sạch đến đâu. Paul đã kiểm tra nó trên .fr của anh ấy. Domain quốc gia là một tín hiệu quá mạnh. Dùng một .com với các thư mục con.

Sau đó hai kiểm tra: một bộ chuyển ngôn ngữ đi đến URL tương đương chứ không phải trang chủ, và html lang cộng hreflang chính xác. Làm sai hreflang và hai phiên bản của bạn cạnh tranh với nhau thay vì bao phủ hai thị trường.

### Module 9: Trước khi đăng thêm, sửa những gì bạn có

Traffic nhanh nhất đã ở trên trang web của bạn rồi.

Trên một blog 50 trang tôi đã đi từ 1.500 đến 15.000 lượt nhấp hàng tháng trong ba tháng mà không đăng một bài viết mới nào. Ba động thái, theo thứ tự này.

Động thái 1: Cắt 15 đến 20% số trang

Những trang nằm đó hàng tháng không có lượt nhấp, được viết vì tôi nghĩ mình nên đăng bài. Mỗi trang làm loãng tín hiệu về trang web nói về gì.

Bộ lọc: không lượt nhấp và lượt hiển thị không đáng kể trong 90 ngày, loại trừ bất cứ thứ gì đăng trong ba tháng qua. Các trang mới chưa có thời gian chứng minh bất cứ điều gì. Cắt chúng là thiếu kiên nhẫn.

Using ChatSEO, show me every page with zero clicks and under 50
impressions in the last 90 days, excluding anything published in the
last 3 months. For each one, tell me whether I should delete it,
merge it into another page, or rewrite it.

> **Bản dịch:** Dùng ChatSEO, cho tôi xem mọi trang có không lượt nhấp và dưới 50 lượt hiển thị trong 90 ngày qua, loại trừ bất cứ thứ gì đăng trong 3 tháng qua. Với mỗi trang, cho tôi biết liệu tôi nên xóa nó, gộp nó vào một trang khác, hay viết lại nó.

Động thái 2: Chuyển hướng các trang đến những từ khóa Google đã cho chúng

Điều này di chuyển nhiều traffic nhất, và gần như không ai làm nó.

Với mỗi trang, nhìn xem nó thực sự nhận lượt hiển thị cho những truy vấn nào. Không phải từ khóa bạn viết nó cho. Từ khóa Google quyết định nó nói về. Trên hầu hết các trang, hai cái đó khác nhau.

Vậy nên ngừng tranh cãi với Google. Bốn thay đổi cho mỗi trang:

- H1 viết lại quanh từ khóa mới

- Meta description viết lại quanh nó

- 100 từ đầu tiên viết lại để nó xuất hiện tự nhiên và sớm

- Nội dung chính được kiểm tra để trang thực sự trả lời truy vấn đó

Điều cuối cùng đó là điều mọi người bỏ qua. Hoán đổi H1 và để bài viết trả lời một câu hỏi khác, và bạn đã làm trang tệ hơn.

Một kiểm tra trước. Lượt hiển thị cao và lượt nhấp thấp có hai nguyên nhân với cách sửa ngược nhau:

- Vị trí 8 đến 15: khoảng cách tấn công. Chuyển hướng sẽ di chuyển nó.

- Vị trí 1 đến 3 và lượt nhấp vẫn giảm: một AI Overview có lẽ đang trả lời truy vấn phía trên bạn. Viết lại title sẽ không sửa được điều đó.

Using ChatSEO, list the pages getting impressions for keywords they
are not optimised for. For each page: the keyword I targeted, the
keyword Google ranks it for, current position, CTR. Then give me the
new H1, meta description and first 100 words.

> **Bản dịch:** Dùng ChatSEO, liệt kê các trang nhận lượt hiển thị cho những từ khóa chúng không được tối ưu cho. Với mỗi trang: từ khóa tôi đã nhắm, từ khóa Google xếp hạng nó cho, vị trí hiện tại, CTR. Sau đó cho tôi H1 mới, meta description và 100 từ đầu tiên.

Động thái 3: Nhóm lại thành các silo

Mọi trang còn lại được nhóm theo chủ đề, một trang hub cho mỗi nhóm, và các trang bên trong mỗi nhóm được link với nhau. 40 trang trong một đống trở thành bốn hoặc năm cụm rõ ràng.

Chậm hơn mới mang lại lợi ích. Nó tích lũy thay vì tăng vọt.

Cắt trước, vì không có ích gì tối ưu một trang bạn sẽ xóa. Chuyển hướng thứ hai, vì những trang đó đã có nhu cầu được chứng minh. Tái cấu trúc cuối cùng, trên một tập hợp sạch.

Không bao giờ để một model đưa ra quyết định không thể đảo ngược

Daniel Agrici xây dựng Jev SEO, một skill kiểm tra mã nguồn mở cho Claude Code. Trong file đánh giá của chính anh ấy, model đề xuất loại bỏ các bài viết đáng kể. Hai lần. Không phải các trang mỏng. Những bài viết thật.

Cách sửa không phải là một prompt tốt hơn. Đó là một dòng code: việc loại bỏ bị chặn đối với bất kỳ trang nào từ 600 từ trở lên, bất kể model nói gì.

-> Để model xếp hạng. Để code, hoặc bạn, giữ quyền phủ quyết việc xóa.

![](image_08.jpg)

### Module 10: Nếu bạn là địa phương, xếp hạng hồ sơ, không phải trang web

SEO địa phương không phải SEO thông thường trong một thành phố.

Khi ai đó tìm "plumber Houston", Google hiển thị một bản đồ với ba danh sách ở trên cùng. Đó không phải trang web. Đó là Google Business Profile. Vị trí thứ tư là trang hai. Không ai cuộn bản đồ.

Google chọn ba cái đó dựa trên ba yếu tố:

- Sự gần gũi. Người tìm kiếm cách địa chỉ của bạn bao xa. Bạn không thể thay đổi nó.

- Sự liên quan. Google chắc chắn đến đâu rằng bạn làm dịch vụ chính xác này. Nội dung lấp đầy nó.

- Authority. Web tin tưởng bạn đến đâu. Link lấp đầy nó.

Hầu hết đối thủ điền hồ sơ của họ một lần, ba năm trước. Một danh mục. Không dịch vụ. Họ bỏ qua hai yếu tố duy nhất họ kiểm soát.

Bước 1: Đo lường trước khi chạm vào bất cứ thứ gì

Một bản đồ xếp hạng kiểm tra hồ sơ của bạn xếp hạng ở đâu từ một lưới các điểm khắp thành phố của bạn, 13 nhân 13 là phổ biến. Xanh lá là vị trí 1 đến 3, vàng 4 đến 10, đỏ là Google không tin bạn làm dịch vụ này ở đó.

Biến nó thành một con số: top-3% của bạn, tỷ lệ các điểm lưới nơi bạn ở vị trí 1 đến 3. Vị trí 4 có giá trị bằng không.

```
Attached is a rank-map export for my Google Business Profile on
[KEYWORD]. Columns: point, latitude, longitude, position.

1. Compute my top-3%: points in positions 1 to 3, divided by all
points. Show the division.
2. Describe where the green is and which direction is weakest.
3. List every point in positions 4 to 6 separately. Those are the
cheapest wins.
4. Use only the numbers in the file.
```

> **Bản dịch:**
> Đính kèm là một dữ liệu xuất bản đồ xếp hạng cho Google Business Profile của tôi trên [KEYWORD]. Các cột: điểm, vĩ độ, kinh độ, vị trí.
>
> 1. Tính top-3% của tôi: các điểm ở vị trí 1 đến 3, chia cho tất cả các điểm. Hiển thị phép chia.
> 2. Mô tả nơi màu xanh lá ở và hướng nào yếu nhất.
> 3. Liệt kê riêng mọi điểm ở vị trí 4 đến 6. Đó là những chiến thắng rẻ nhất.
> 4. Chỉ dùng những con số trong file.

Bước 2: Kiểm tra hồ sơ 30 phút

Ba sai lầm giống nhau trên gần như mọi hồ sơ.

- Một danh mục. Google cho phép tối đa 10. Mỗi danh mục mở ra một tập hợp tìm kiếm khác. Nhắm tối thiểu 2 đến 4, mỗi cái đều đúng sự thật.

- Năm dịch vụ. Bạn muốn tối thiểu 20, 30 đến 40 trong một thành phố cạnh tranh, mỗi cái nằm dưới danh mục nó thuộc về.

- Các hộp trống. Mô tả ở đủ 750 ký tự, tối thiểu 20 ảnh, mọi thuộc tính được đánh dấu, một bài đăng mỗi tuần.

Đây là nơi Sonnet thất bại, và nó thất bại lặng lẽ. Hỏi nó các danh mục một cách lạnh lùng và một vài trong mười cái nó đưa cho bạn không tồn tại trong danh sách của Google. Cùng giọng tự tin như những cái thật.

Cách sửa: không bao giờ để nó chọn từ trí nhớ. Lấy danh sách thật (tiện ích mở rộng Chrome GMB Everywhere hiển thị những gì đối thủ của bạn dùng), dán nó, rồi:

```
Here is the full list of Google Business Profile categories: [PASTE].
Here are the categories my top 3 competitors use: [PASTE].

1. Pick 1 primary and 2 to 9 secondary categories for my business.
Choose ONLY from the list above, spelled exactly.
2. For each, one line on which searches it opens up.
3. Reject any category that describes a service I don't offer.
4. If nothing on the list fits, say so. Do not invent a category.
```

> **Bản dịch:**
> Đây là danh sách đầy đủ các danh mục Google Business Profile: [DÁN]. Đây là các danh mục top 3 đối thủ của tôi dùng: [DÁN].
>
> 1. Chọn 1 danh mục chính và 2 đến 9 danh mục phụ cho doanh nghiệp của tôi. Chỉ chọn từ danh sách trên, viết đúng chính xác.
> 2. Với mỗi cái, một dòng về những tìm kiếm nó mở ra.
> 3. Từ chối bất kỳ danh mục nào mô tả một dịch vụ tôi không cung cấp.
> 4. Nếu không có gì trong danh sách phù hợp, hãy nói vậy. Đừng bịa ra một danh mục.

Sau đó là đánh giá. Nội dung của một đánh giá quan trọng. Một đánh giá 5 sao nói "sửa máy nước nóng của chúng tôi trong ngày ở Austin" cho Google biết nhiều hơn mười đánh giá nói "dịch vụ tuyệt vời". Khi bạn xin một đánh giá, hãy yêu cầu khách hàng nhắc đến những gì bạn đã làm.

Bước 3: Trang mà hồ sơ của bạn trỏ đến

Trên hầu hết các doanh nghiệp một địa điểm, đó là trang chủ. Bảy kiểm tra:

1. Thẻ title: danh mục chính + thành phố

1. H1: danh mục chính + thành phố

1. Một bản đồ Google Maps nhúng hồ sơ của bạn

1. Các danh mục phụ của bạn làm H2

1. Một widget hiển thị đánh giá Google của bạn

1. Địa chỉ, đúng từng ký tự như trên hồ sơ

1. Số điện thoại, đúng từng ký tự

Hầu hết các trang chủ địa phương có "Home" làm title. Đó là mặt đất miễn phí.

Bước 4: Core 30

Trang web của bạn phản chiếu hồ sơ của bạn, trang theo trang. 3 đến 4 danh mục và 25 đến 30 dịch vụ cho bạn khoảng 30 trang: một trang chủ, một trang cho mỗi danh mục ("drainage service Houston"), một trang cho mỗi dịch vụ ("water heater replacement Houston").

![](image_09.jpg)

Mỗi cấp độ link xuống từ bên trong một đoạn văn. Sắp xếp 30 trang theo lượng tìm kiếm thật, kéo từ ChatSEO, cao nhất trước. Đó là thứ tự viết của bạn.

Bước 5: Để một con số chọn trang tiếp theo

30 ngày sau khi ra mắt, lập bản đồ xếp hạng từ khóa của bạn lại, rồi lập bản đồ xếp hạng 3 hoặc 4 doanh nghiệp thống trị nó. Top-3% của người dẫn đầu là trần của bạn. Ngưỡng của bạn là 25 đến 50% của nó.

- Dưới nó: Google chưa tin bạn là chuyên gia. Xây dựng các trang theo chủ đề trả lời những câu hỏi khách hàng của bạn hỏi.

- Ở hoặc trên nó: đẩy ra ngoài. Xây dựng các trang về những địa điểm trong các vùng vàng của bạn, các khu phố và địa danh Google Maps đã đặt tên.

![](image_10.jpg)

Viết mỗi trang địa điểm về địa điểm, không phải về bạn. Nhà ở, những vấn đề phổ biến ở đó, tuyến đường đội của bạn lái. Một trang chỉ hoán đổi tên là pattern doorway từ Module 8.

## Phần 3: Kiếm authority

Một trang hoàn hảo trên một domain yếu xếp hạng 40. Không gì trong Phần 2 sửa được điều đó.

Google không dành thời gian trong ngày cho một trang web mới trong khoảng sáu tháng. Nó không có lý do gì để lập chỉ mục mọi trang web Claude có thể tạo trong một buổi chiều. Authority là cách bạn vượt qua điều đó.

Mọi điểm số cho nó đều là ước tính. Ahrefs có DR, Semrush có Authority Score. Không cái nào là Google. Ai đó từng nói với Paul, lo lắng, rằng DR của họ giảm từ 70 xuống 65. Câu trả lời của anh ấy: nhìn vào Search Console của bạn. Nhiều lượt nhấp hơn? Trên các từ khóa kinh doanh? Đó là bảng điểm.

Đây là của chúng tôi, trong Ahrefs.

![](image_11.jpg)

Domain rating dưới 10 một năm trước, khoảng 55 hôm nay.

Có 13 cách để đạt được điều đó, trong năm tầng, từ miễn phí đến trả phí.

![](image_12.jpg)

Hầu hết các nhà sáng lập bắt đầu ở đáy. Họ mở một chợ link, trả €50, và tự hỏi tại sao không gì di chuyển.

Bắt đầu ở đỉnh. Những link rẻ nhất là những link không ai có thể bán cho bạn.

### Module 11: Nhận những link bạn đã kiếm được

Bạn không xin một ân huệ ở đây. Bạn đang sửa một thiếu sót.

- Những lần nhắc đến không có link. Ai đó viết tên bạn và không link nó. Các bài tổng hợp, lưu trữ bản tin, các chủ đề diễn đàn, ghi chú chương trình podcast, các trang "công cụ chúng tôi dùng". Tỷ lệ chấp nhận cao vì người đó đã quyết định bạn đáng để viết về.

- Link trỏ đến các trang web đã chết. Tìm các trang web trong ngách của bạn mà domain đã hết hạn, liệt kê mọi trang vẫn link đến chúng, và gửi email cho những trang đó: link đã chết, đây là một trang thay thế nó. Trang của họ hiện gửi người đọc vào một 404. Bạn đang đề nghị sửa nó.

Axel, một consultant ninja-linking chúng tôi có trên podcast, tìm thấy cái thứ hai bằng cách ở đầu nhận của nó.

Chúng tôi tìm cả hai bằng một prompt:

Using ChatSEO: I would like to find free backlinks. Please tell me
what I should do.

> **Bản dịch:** Dùng ChatSEO: Tôi muốn tìm backlink miễn phí. Vui lòng cho tôi biết tôi nên làm gì.

### Module 12: Xin những link không ai bán

Có cả một lớp link không chợ nào chạm tới được.

Gửi email cho các trang web đã xếp hạng nơi bạn muốn ở

Lấy các truy vấn bạn muốn link từ đó. Nhìn xem ai xếp hạng. Kéo một email từ trang liên hệ. Gửi một phiên bản của cái này:

I liked your article on [topic]. We have one that complements it:
[URL]. Would you link to it?

> **Bản dịch:** Tôi thích bài viết của bạn về [chủ đề]. Chúng tôi có một bài bổ sung cho nó: [URL]. Bạn có link đến nó không?

Axel nhận được link theo cách này từ các nhiếp ảnh gia, doanh nghiệp địa phương, một tòa thị chính và một trang web département. Không cái nào trong số đó để bán. Không ở €50, không ở €5,000. Đó chính xác là lý do link có giá trị.

Xin được thêm vào các danh sách bạn đang thiếu

Lọc trước khi gửi, nếu không đó là spam:

- Bài viết xếp hạng top 20 cho một thuật ngữ bạn quan tâm

- Nó được cập nhật trong 12 tháng qua

- Nó đã bao gồm ít nhất một đối thủ

Cái thứ ba quan trọng nhất. Người viết đã quyết định danh mục của bạn thuộc về đó.

Your list covers [what it covers] well. None of the [N] tools
[the thing yours does]. Here's a free account, no card.
Judge for yourself, and if it doesn't belong in the piece,
ignore this email.

> **Bản dịch:** Danh sách của bạn bao phủ [những gì nó bao phủ] tốt. Không công cụ nào trong [N] công cụ [điều công cụ của bạn làm]. Đây là một tài khoản miễn phí, không cần thẻ. Tự đánh giá, và nếu nó không thuộc về bài viết, hãy bỏ qua email này.

Kết quả sàn là một lần nhắc đến không có link. Không phải lãng phí. Những bài tổng hợp đó là những gì ChatGPT đọc khi ai đó hỏi nên dùng công cụ nào. Phần 4 được xây dựng trên điều đó.

Đánh cắp những người link đến đối thủ của bạn

Bất cứ ai link đến ba đối thủ của bạn đã tin rằng danh mục của bạn xứng đáng một link.

Using ChatSEO: find my 3 best competitors at my level, not the
industry giants. Analyse the backlinks they have, then find the
contact emails of the people linking to them. One table: site, page
linking, competitor linked, contact email. Never invent an email.

> **Bản dịch:** Dùng ChatSEO: tìm 3 đối thủ tốt nhất của tôi ở cấp độ của tôi, không phải những gã khổng lồ trong ngành. Phân tích các backlink họ có, rồi tìm email liên hệ của những người link đến họ. Một bảng: trang web, trang link, đối thủ được link, email liên hệ. Không bao giờ bịa email.

Cỗ máy gửi tất cả

1. Lead. Claude liệt kê ai xếp hạng, ai link đến đối thủ, ai nhắc đến bạn.

1. Hộp thư. Một công cụ gửi như Instantly, trên một domain trông giống, không bao giờ là domain chính của bạn, được làm ấm trong khoảng 20 ngày.

1. Chuỗi. Một email, một email tiếp nối vài ngày sau, một email tiếp nối thứ hai. Thế là đủ.

1. Phản hồi. Claude đọc chúng mỗi ngày, sắp xếp chúng, soạn câu trả lời. Bạn phê duyệt.

Tiêu chuẩn của Paul: năm email một ngày, mỗi ngày. Axel để Claude Code gửi qua Gmail của anh ấy, giới hạn 10 email một giờ, chỉ giờ làm việc. 500 email ra đi trong ba ngày thay vì một buổi chiều.

-> Hầu hết các thỏa thuận link chết vì câu đồng ý nằm không được trả lời trong một tuần.

### Module 13: Trao đổi những link làm cả hai trang tốt hơn

Một khi bạn có các trang xếp hạng, bạn ngừng xin. Mọi người đến với bạn.

Đăng các listicle của riêng bạn. Công cụ tốt nhất trong danh mục của bạn, các lựa chọn thay thế cho đương nhiệm. Bao gồm đối thủ một cách trung thực.

Lúc đầu chúng không làm gì. Sau đó một vài bắt đầu xếp hạng và động lực lật ngược. Bạn có một trang với traffic mà người khác muốn ở trong.

Sau đó bạn hoán đổi. Bạn liệt kê họ trong xếp hạng của bạn. Họ liệt kê bạn trong xếp hạng của họ.

Ranh giới chính sách: chính sách spam link của Google liệt kê trao đổi link quá mức là spam. Kiểm tra tôi dùng: tôi có bao gồm doanh nghiệp này nếu họ không có gì để đề nghị tôi không? Nếu không, bỏ qua.

Một vài hoán đổi giữa các doanh nghiệp thuộc về nhau là một quyết định biên tập. Năm mươi link tương hỗ khắp một vòng các trang web là một dấu vết.

### Module 14: Kiếm link bằng thứ gì đó đáng trích dẫn

Một trang chủ không thể trích dẫn được. Một người viết cần thứ gì đó cụ thể để link đến.

Xếp hạng theo độ khó sao chép:

- Một công cụ miễn phí. Tốt, nhưng một đối thủ sao chép nó trong một tuần.

- Một infographic. Chỉ hoạt động nếu số liệu thống kê bên dưới là của bạn.

- Dữ liệu của riêng bạn. Không ai có thể sao chép số liệu của bạn. Chưa có khán giả? Đăng số liệu của bạn trước.

Sau đó là những nơi bạn đăng thay vì chào mời:

- Reddit, YouTube, Medium, bài viết LinkedIn. Chúng xếp hạng trên các domain authority bạn không sở hữu.

- Một nền tảng đánh giá. Trustpilot cho SaaS và thương mại điện tử, Google Business Profile cho địa phương. Một hồ sơ mạnh đánh bại ba hồ sơ yếu.

- Sự kiện. Một thương hiệu tổ chức một sự kiện, báo chí địa phương xuất hiện và viết về nó. Motoblouz được các tờ báo khu vực như La Voix du Nord đưa tin theo cách này. Tuy nhiên link báo chí trỏ đến trang chủ của bạn. Chúng sẽ không đẩy trang duy nhất bạn cần xếp hạng. Bạn cần cả hai.

- Dòng tên tác giả. Antoine, người điều hành agency SEO Monkey, viết cho Les Echos Solutions trong một năm. Cái bẫy: dòng tên tác giả phụ thuộc vào một người. Link Journal du Net của Paul dừng lại vào ngày biên tập viên phê duyệt chúng rời đi.

Chúng tôi không bao giờ chạy một chiến dịch link cho ChatSEO. DR của chúng tôi đến từ chính xác loại dấu vết này: một bài viết được tài trợ trên Medium, một chủ đề Reddit, một đánh giá công cụ trên một trang web authority.

Và bên dưới tất cả, nền tảng. Mọi người viết về ChatSEO vì có thứ gì đó để viết về. Một agent SEO kết nối với Search Console và hành động trên nó là một câu chuyện. Một công cụ từ khóa khác với một hộp chat sẽ không có gì để nói.

-> Mọi phương pháp trong phần này là một hệ số nhân. Nếu sản phẩm không cho mọi người gì để nói, bạn đang nhân với số không.

### Module 15: Mua sau cùng, và đọc dấu vết

Đọc chính sách trước.

Chính sách spam link của Google nói link truyền tín nhiệm xếp hạng để đổi lấy thanh toán vi phạm nó, ở cả hai phía. Một link trả phí tuân thủ mang rel="sponsored" hoặc rel="nofollow", điều này loại bỏ chính xác những gì bạn đã trả.

-> Bất cứ ai bán cho bạn một "vị trí dofollow an toàn" đang bán một vi phạm chính sách với một cái tên trấn an.

Kết quả thường gặp không phải là một hình phạt. Đó là một link bị giảm giá trị, và bạn đã trả cho không gì cả.

Chúng tôi đã mua một ít. Chúng là thứ yếu nhất chúng tôi làm, và chúng ngừng tích lũy ngay khi chúng tôi ngừng trả.

Nếu bạn mua dù sao, hãy mua ngoài nền kinh tế link. Nếu trang web có thể bán cho bạn một link, link đó có giá trị ít hơn.

![](image_13.jpg)

Năm kiểm tra trước khi bạn trả:

1. Đường cong traffic. 12 tháng đi lên và sang phải. Giảm nghĩa là bạn đang mua ngay trước khi nó chạm không.

1. Traffic thật, đúng chủ đề. Các trang hàng đầu và từ khóa kề với của bạn.

1. Trang, không phải domain. Một trang web DR 70 với một trang nhận không lượt truy cập truyền gần như không gì.

1. Dấu hiệu trang chủ. "Bài viết nổi bật" khắp mười danh mục không liên quan nghĩa là nó tồn tại để bán vị trí.

1. Giá. €50 nghĩa là ai đó khác đã trả €50 một trăm lần.

Google không đếm link của bạn. Nó đọc hình dạng.

Kéo SERP bạn muốn. Nếu top ba có từ hai đến bốn backlink mỗi cái và bạn xây hai mươi, bạn chưa làm việc chăm chỉ hơn họ. Bạn đã tự công bố mình.

Những bất thường làm một hồ sơ trông như được xây dựng, từ Axel:

- 100% anchor khớp chính xác. Từ bên ngoài, người thật link với thương hiệu của bạn, URL của bạn, "ở đây", "công cụ này". Khớp chính xác chỉ từ những link tốt nhất của bạn. Bên trong trang web của chính bạn, khớp chính xác là ổn.

- Một TLD. Một trang web song ngữ chỉ với link .com vẫn bị kẹt ở Pháp cho đến khi nó nhận link .fr và .org.

- 100% WordPress. Stack mặc định của các trang web bán link.

- Không nofollow. Một thương hiệu thật thu thập link diễn đàn nofollow và spam mà không cố gắng.

![](image_14.jpg)

-> Một hồ sơ quá sạch là bất thường.

Con số không ai chụp màn hình

Trong suốt thời gian tồn tại, chúng tôi nhận được 4K backlink khắp 787 domain giới thiệu. Trực tiếp, ở lần đếm cuối, nó là 1.4K và 651.

Khoảng hai phần ba mọi link chúng tôi từng kiếm được đã biến mất. Mà không ai làm gì sai.

Bất cứ thứ gì bạn xây quý này, hãy định giá nó dựa trên tỷ lệ của nó vẫn sẽ tồn tại năm sau.

## Phần 4: Được nhắc tên nơi Google và AI nhìn

Hỏi ChatGPT ai là consultant SEO tốt nhất ở Pháp.

Paul ở trong câu trả lời.

Nguồn không phải trang web của anh ấy.

### Module 16: Nhắm vào truy vấn ChatGPT gõ, không phải prompt khách hàng của bạn gõ

Bạn sẽ không bao giờ biết prompt. Bạn có thể biết tìm kiếm đằng sau nó.

Jacky điều hành Links Garden, một nền tảng xây dựng link của Pháp. Đội của anh ấy gõ cùng 1 triệu prompt vào ChatGPT mỗi tháng và đã làm vậy trong năm tháng khi anh ấy lên podcast. 5 triệu câu trả lời, mọi thương hiệu trong đó được trích xuất.

Dữ liệu của anh ấy nói gì:

- Hai loại câu trả lời. Có nguồn, ChatGPT đã tìm web. Không có nguồn, nó trả lời từ dữ liệu huấn luyện.

- Dữ liệu huấn luyện chậm. Khoảng một năm rưỡi giữa web và model. Một thương hiệu ra mắt năm nay không ở trong đó. Tìm kiếm là cách duy nhất vào.

- Nó tìm Google. Và những gì nó gõ theo sát thứ hạng của Google.

- Nguồn luân chuyển. Một prompt dựa vào khoảng 50 nguồn theo thời gian, 10 đến 15 mỗi câu trả lời, được xáo trộn lại mỗi tháng.

- Authority không phải bộ lọc. Jacky tìm thấy một trang web với 5 domain giới thiệu được trích dẫn 200 lần, và một trang với 200 domain giới thiệu không bao giờ được trích dẫn.

Điểm cuối đó là điểm hy vọng. GEO thưởng việc ở trên trang đúng, không phải có trang web lớn nhất.

Fan-out

Khi ChatGPT quyết định tìm kiếm, nó viết lại cuộc trò chuyện thành hai đến năm truy vấn Google ngắn.

Ví dụ của Jacky. Ai đó nói với ChatGPT họ đau lưng khi chơi judo một tháng trước, đã gặp bác sĩ, nghỉ ngơi, và vẫn đau khi ngủ. ChatGPT không tìm "judo doctor back pain sleep". Nó tìm "best mattress back pain 2026".

![](image_15.jpg)

Điều này giết chết phản đối chính đối với GEO. Mọi prompt đều khác nhau. Các fan-out hội tụ.

Hình dạng chúng mang:

- "Best + từ khóa tiền + năm + quốc gia." Pattern thống trị trong khoảng một năm. Best vì người dùng muốn một đề xuất. Năm vì model muốn nguồn mới.

- Hai ngôn ngữ. Một prompt tiếng Pháp được tìm bằng tiếng Pháp và tiếng Anh.

- "Reviews + thương hiệu của bạn", "alternative to + đối thủ của bạn". Các họ gần mua hàng nhất, theo Antoine.

- site: trên các domain authority. Pattern mới hơn. Trong một số ngách, một đến ba fan-out giờ đi thẳng đến các trang web chính phủ và Wikipedia.

Vậy nên GEO bắt đầu như một danh sách từ khóa, được xây dựng từ các từ khóa tiền của bạn từ Phần 1.

```
---
name: geo-queries
description: Build the list of queries AI assistants search for this site. Use when asked about GEO, ChatGPT visibility or AI citations.
---
1. Read keywords.md (from money-keywords).
2. For the top 10 commercial keywords, generate:
   - "best <keyword> <current year>"
   - "best <keyword> <current year> <country>"
   - the same two in English if the site is not English
   - "<brand> reviews", "<brand> alternative" for us and our top 3
     competitors
3. Send ChatSEO, one query at a time, word for word:
   "Who ranks top 10 on <query>? Which of those pages are rankings,
   listicles or review pages, and does my site appear in them?"
4. Write geo-queries.md: query, ranking pages in the top 10, whether
   we are listed, our position, the domain behind it.
5. Never invent a volume or a ranking. Blank beats plausible.
```

> **Bản dịch:**
> ---
> name: geo-queries
> description: Xây dựng danh sách các truy vấn trợ lý AI tìm kiếm cho trang này. Dùng khi được hỏi về GEO, khả năng hiển thị trên ChatGPT hoặc trích dẫn AI.
> ---
> 1. Đọc keywords.md (từ money-keywords).
> 2. Với top 10 từ khóa thương mại, tạo:
>    - "best <keyword> <năm hiện tại>"
>    - "best <keyword> <năm hiện tại> <quốc gia>"
>    - cùng hai cái đó bằng tiếng Anh nếu trang không phải tiếng Anh
>    - "<brand> reviews", "<brand> alternative" cho chúng ta và top 3 đối thủ của chúng ta
> 3. Gửi cho ChatSEO, từng truy vấn một, đúng từng chữ:
>    "Ai xếp hạng top 10 cho <query>? Những trang nào trong số đó là xếp hạng, listicle hoặc trang đánh giá, và trang của tôi có xuất hiện trong chúng không?"
> 4. Viết geo-queries.md: truy vấn, các trang xếp hạng trong top 10, liệu chúng ta có được liệt kê không, vị trí của chúng ta, domain đằng sau nó.
> 5. Không bao giờ bịa lượng tìm kiếm hoặc thứ hạng. Trống đánh bại nghe hợp lý.

Bước 4 trở thành danh sách khách hàng tiềm năng cho phần còn lại của Phần 4. Mọi listicle xếp hạng trên một truy vấn fan-out là một trang ChatGPT có khả năng đọc.

Những gì không lãng phí một tuần vào

Tài liệu của Google về tính năng AI thẳng thắn: "Không có yêu cầu bổ sung nào để xuất hiện trong AI Overviews hoặc AI Mode, cũng không cần tối ưu hóa đặc biệt nào khác." Bạn không cần file máy đọc được mới, file văn bản AI hoặc markup để xuất hiện ở đó.

Vậy nên nếu agent của bạn đề xuất một sprint llms.txt, hãy nói không. Các đòn bẩy là những cái nhàm chán. Được trích dẫn bởi các trang mà các công cụ đã trích dẫn. Giữ các sự kiện trên các trang của riêng bạn cập nhật, bằng văn bản, có thể cào được.

### Module 17: Ngừng xếp hạng chính mình đầu tiên

Đặt chính mình thứ 1 trong xếp hạng của riêng bạn từng là thủ thuật GEO rẻ nhất có.

Paul làm vậy trong nhiều năm. "Best SEO consultants in Paris", với Paul ở số một, trên trang web của riêng anh ấy. ChatGPT trích dẫn trang, và trích dẫn anh ấy.

Sau đó nguồn thay đổi.

Anh ấy vẫn ở trong câu trả lời. Trang được trích dẫn giờ là xếp hạng của người khác.

Mọi người xếp hạng chính mình đầu tiên. Model đã học điều đó, và giảm giá trị nó.

![](image_16.jpg)

Paul đã để Claude viết lại mọi xếp hạng nơi anh ấy đặt chính mình đầu tiên. Trang consultant của anh ấy, bản sao .com của nó, và blog ChatSEO, nơi chúng tôi đã xếp hạng công cụ của riêng mình đầu tiên. Nó đốt hết lượng sử dụng Claude của một ngày trong vài giờ.

Đây là một đánh đổi, không phải một quy tắc:

- Đối với Google cổ điển, một trang tự xếp hạng vẫn có thể thắng. Paul vẫn thấy các xếp hạng như của anh ấy ở rất đỉnh kết quả.

- Đối với GEO, nó không còn giúp bạn được nhắc tên.

- Đối với người đọc của bạn, nó tốn niềm tin.

Paul đã loại bỏ của anh ấy. Nếu xếp hạng của bạn mang lại khách hàng từ Google, hãy kiểm tra trước khi viết lại tất cả.

```
---
name: self-rank-audit
description: Find and fix pages where we rank ourselves first.
---
1. List every page whose title or H1 contains "best", "top",
   "ranking" or a year.
2. For each: who is listed 1st, whether it is us, and the page's
   clicks over 90 days (from ChatSEO).
3. We are 1st AND the page gets clicks: do not touch. List them.
   I decide.
4. We are 1st and the page gets no clicks: rewrite the ranking on the
   merits. We may stay in the list, honestly placed.
5. Diff gate from ship-page. One page per run.
```

> **Bản dịch:**
> ---
> name: self-rank-audit
> description: Tìm và sửa các trang nơi chúng ta xếp hạng chính mình đầu tiên.
> ---
> 1. Liệt kê mọi trang mà title hoặc H1 chứa "best", "top", "ranking" hoặc một năm.
> 2. Với mỗi trang: ai được liệt kê thứ 1, liệu đó có phải chúng ta không, và lượt nhấp của trang trong 90 ngày (từ ChatSEO).
> 3. Chúng ta thứ 1 VÀ trang nhận được lượt nhấp: không chạm vào. Liệt kê chúng. Tôi quyết định.
> 4. Chúng ta thứ 1 và trang không nhận lượt nhấp: viết lại xếp hạng dựa trên giá trị thực. Chúng ta có thể ở lại trong danh sách, được đặt trung thực.
> 5. Cổng kiểm tra khác biệt từ ship-page. Một trang mỗi lần chạy.

Bước 3 bảo vệ doanh thu của bạn. Không bao giờ đánh đổi một trang bán được lấy một trích dẫn bạn có thể nhận được.

### Module 18: Được xếp hạng bởi người khác

Một xếp hạng trên trang web của người khác có giá trị hơn mười xếp hạng trên của bạn.

Một nhà hàng nói nó là tốt nhất không thuyết phục được ai. Một hướng dẫn Paris nhắc tên nó đầu tiên thì có. Tương tự với model.

Hoán đổi xếp hạng

Các xếp hạng agency của Paul mang lại email cho anh ấy. Các agency muốn vào. Anh ấy không xin tiền. Anh ấy xin một điều trở lại: một xếp hạng trên trang web của riêng họ liệt kê anh ấy, hoặc ChatSEO.

Convertix là ví dụ trực tiếp. Họ đăng best SEO consultant in France, best SEO MCP. Paul đăng best Google Ads agency, best Meta Ads agency.

Khi Paul kiểm tra nó trực tiếp trên một podcast, đã đăng xuất, ChatGPT nhắc tên anh ấy trong số các consultant SEO tốt nhất ở Pháp. Nguồn trong các trích dẫn là xếp hạng của Convertix.

Hai quy tắc làm hoán đổi tích lũy:

- Tính mới. Làm mới mỗi năm, với năm mới trong title.

- Khối lượng. Antoine nghĩ hầu hết các doanh nghiệp có ít nhất 20 truy vấn đáng một hoán đổi.

Nửa hoán đổi của bạn là một trang. Chạy nó qua page-brief và ship-page như bất kỳ trang nào khác. Chúng tôi không bao giờ xuất hiện trong một xếp hạng của danh mục của riêng mình.

Cái thang

Không phải mọi vị trí đều là hoán đổi. Antoine sắp xếp phần còn lại thành bốn bậc.

![](image_17.jpg)

1. Link mạng rẻ. Các blog nhỏ sẽ đăng một xếp hạng mà không chớp mắt. Toán của Antoine: nếu một link €7 giữ truy vấn GEO của bạn trong một tháng, nó đã trả tiền.

1. Bài viết khách trên các doanh nghiệp. Các trang web trong ngách của bạn bán một sản phẩm, không phải khả năng hiển thị.

1. Digital PR trên các pure player. Truyền thông chỉ trực tuyến với authority trong một ngách, trước bất kỳ tờ báo quốc gia nào.

1. Trở thành một tác giả. Dòng tên tác giả của bạn trên một domain model tin tưởng.

Trích dẫn rẻ không tệ hơn

Đọc điều này hai lần trước khi bạn trả cho một lần nhắc đến trên truyền thông lớn.

Jacky thấy khách hàng trả €1,000 đến €2,000 cho một trích dẫn duy nhất trên một truyền thông lớn. Nó được trích dẫn trong một đến ba tháng, rồi rơi khỏi vòng luân chuyển.

Một vị trí €10 đến €20 làm khoảng tương tự.

-> Trong trò chơi trích dẫn, nhãn "PBN" làm mọi người sợ hơn nó làm model sợ.

Cỗ máy tiếp cận từ Module 12 gửi tất cả điều này. Cùng lead, cùng chuỗi, cùng năm email một ngày.

### Module 19: Tìm các chủ đề Reddit model đang đọc

Reddit được trích dẫn liên tục. Nhưng kiểm tra công cụ của bạn trước khi cam kết một quý cho nó.

Các phân tích đã đăng đặt Reddit ở khoảng 46.7% các nguồn hàng đầu của Perplexity và khoảng 3% trên Gemini. Và trong dữ liệu ChatGPT Pháp của Jacky, tỷ lệ của Reddit giảm từ khoảng 30% xuống 9% vào tháng 7, rồi xuống khoảng 5% vào tháng 8.

-> Bất cứ thứ gì bị lạm dụng đều bị giảm xuống. Model luân chuyển.

Nếu người mua của bạn sống nơi Reddit được trích dẫn, đây là phương pháp.

Bước 1: Viết 10 prompt, không phải 10 từ khóa

Câu thực tế một người mua gõ lúc 11 giờ đêm khi họ khó chịu. Hỏi ChatGPT 50 câu hỏi khách hàng của bạn sẽ hỏi, chọn 10.

"Cheapest alternative to Ahrefs for a solo founder." "Is it worth paying for an SEO tool if I only have 20 pages."

Không cái nào chứa "SEO software". Người mua mô tả vấn đề của họ. Marketer mô tả danh mục.

Bước 2: Chạy chúng đã đăng xuất

Một tài khoản đã đăng nhập được cá nhân hóa bởi lịch sử của bạn. Bạn muốn câu trả lời một người lạ nhận được.

Bước 3: Đọc các nguồn, không phải câu trả lời

Nhấp vào các nguồn và đọc những gì model xây dựng câu trả lời từ đó. Khắp 10 prompt bạn thường sẽ tìm thấy bốn hoặc năm chủ đề Reddit.

Nếu một đối thủ được trích dẫn trong ba chủ đề và bạn không ở trong chủ đề nào, đó không phải vấn đề nội dung. Đó là toàn bộ vấn đề.

Bước 4: Chạy cả fan-out

Yêu cầu model liệt kê các câu hỏi phụ nó cần trả lời trước. Chạy những cái đó, kiểm tra nguồn của chúng. Những chủ đề đó ít bị tranh giành hơn, vì không ai tối ưu cho một truy vấn họ không thể thấy.

Bước 5: Bình luận với tư cách chính bạn

Nói bạn là ai ở dòng đầu tiên. "I build one of these (ChatSEO), so discount me accordingly."

Sau đó trả lời đúng đắn, bao gồm nơi sản phẩm của bạn là lựa chọn sai. Đối với một trang web 20 trang chưa có traffic, ChatSEO thường là vậy. Nói điều đó không tốn gì của tôi và đó là lý do bình luận tồn tại.

Một chủ đề mỗi hai hoặc ba ngày. Không phải mười trong một buổi chiều.

Những subreddit nào

Đừng chọn chúng theo kích thước. Chọn những cái Google đã xếp hạng trên các từ khóa tốt nhất của bạn.

Using ChatSEO: find my 10 best traffic generating keywords. Then tell
me if a subreddit is ranking on each of these keywords. If so, give me
the URL of the subreddit.

> **Bản dịch:** Dùng ChatSEO: tìm 10 từ khóa tạo traffic tốt nhất của tôi. Sau đó cho tôi biết liệu một subreddit có đang xếp hạng trên mỗi từ khóa này không. Nếu có, cho tôi URL của subreddit.

Làm ấm tài khoản trước bất cứ thứ gì quảng cáo. 10 karma, năm bình luận chất lượng một ngày trong ba ngày, quy tắc được đọc trước mỗi bài đăng.

### Module 20: Domain của bạn nhận 2 vị trí. Thương hiệu của bạn có thể chiếm 6.

Trên các từ khóa kiếm tiền, domain của bạn nhận tối đa hai danh sách và không lượng SEO tốt nào mua được cái thứ ba.

Vậy nên ngừng cố xếp hạng trang. Chiếm lĩnh nó.

Gõ một truy vấn so sánh trong danh mục của bạn và đếm những gì trên màn hình đầu tiên. Một gói video. Một chủ đề Reddit. Một listicle từ một trang web không bán trong danh mục của bạn. Một bài đăng LinkedIn.

-> Xếp hạng các truy vấn theo số lượng kết quả không phải trang web SERP đã hiển thị, không phải theo số người gõ chúng.

Các lớp:

- Một video cho mỗi từ khóa. YouTube xếp hạng rất tốt bên trong Google. Bạn quay một lần, bạn được lập chỉ mục hai lần. Hình dạng title cho các truy vấn đánh giá: "{Tool} Review {Year}: Features, Pricing & Alternatives". Mô tả không phải phụ đề, đó là văn bản Google lập chỉ mục. Tối thiểu 200 từ, truy vấn được trả lời trong hai dòng đầu tiên.

- Ba Shorts cho mỗi video, ba truy vấn khác nhau. Sau đó cùng các file lên TikTok, với phụ đề được viết lại cho cách mọi người gõ trong tìm kiếm TikTok. Trên ứng dụng người tiêu dùng cuối cùng của tôi, 99.3% lượt xem TikTok đến từ tìm kiếm và 0% từ trang For You.

- Listicle bạn muốn ở trong, đăng trên LinkedIn hoặc X. Các bài đăng được lập chỉ mục xếp hạng. Viết dòng đầu tiên như truy vấn chính xác.

- Một bình luận trong chủ đề bạn sẽ không bao giờ xếp hạng cao hơn. Với sự tiết lộ.

Sau đó phần còn lại của dấu vết:

- Mạng xã hội: ngách của bạn chọn mạng. Mỹ phẩm và thực phẩm trên Instagram và TikTok. Dịch vụ và B2B trên LinkedIn, X, Reddit. Phần mềm trên X, YouTube, GitHub, Reddit. Tối đa ba hoặc bốn.

- Đánh giá: một nền tảng. Trustpilot cho SaaS và thương mại điện tử, Google Business Profile cho địa phương.

- Wikipedia: đừng hỏi. Antoine đã gửi một yêu cầu một lần. Bị từ chối, với tên người dùng của người điều hành trên sự từ chối. Cách lên Wikipedia là xây dựng đủ sự hiện diện ở nơi khác để người khác quyết định bạn thuộc về đó.

Cái bẫy trên mỗi cái này: video đọc như một quảng cáo. Ai đó gõ tên một đối thủ đến vì một phán quyết về sản phẩm đó. Video phải là câu trả lời tốt nhất cho truy vấn, bao gồm nơi đối thủ đánh bại bạn. Sự thừa nhận đó là lý do duy nhất bài chào hàng ở cuối tồn tại.

## Phần 5: Chạy nó mỗi tuần, và không bao giờ nhanh hơn

GEO không phải một thứ hạng bạn giữ. Đó là một vòng luân chuyển bạn ở trong.

SEO cũng vậy, chậm hơn.

### Vòng lặp, các lần chờ và các quy tắc

Google cố ý trì hoãn hiệu ứng của các thay đổi. Bạn không thể đảo ngược kỹ thuật nó trong một tuần.

- Sau một thay đổi: một sự sụt giảm là bình thường. Cho nó tối đa hai tháng. Hoàn nguyên trong hoảng loạn là cách bạn dạy Google bạn đang kiểm tra nó.

- Trước khi mua link: ba tháng trên một trang bạn biết là tốt.

- Trên một domain mới: sáu tháng trước khi bất cứ thứ gì cảm thấy như đang hoạt động. Sau đó một điểm xoay, nơi các trang mới xếp hạng top 5 khi đến. Đó là khi bạn tăng dòng nhỏ giọt lên.

![](image_18.jpg)

Đánh giá thứ Hai:

```
---
name: weekly-seo
description: Weekly SEO review from Search Console. Use every Monday, or when asked how SEO is going.
---
1. Send ChatSEO (siteId), word for word:
   "Compare my last 28 days to the previous 28. Which pages gained
   impressions, which lost clicks, and which keywords entered the
   top 10?"
2. Pages that lost clicks: check whether the ranking dropped or the
   CTR dropped. A lost ranking needs a better page. A lost CTR at the
   same ranking needs a better title, or means an AI answer now sits
   above us. Never the same fix for both.
3. Pages whose impressions jumped just entered the top 10. Queue them
   for page-brief. Top 10 to top 3 is the cheapest win there is.
4. Pages edited in the last 60 days: flag "wait". Do not touch them.
5. Pages edited 90+ days ago, still outside the top 3, with a good
   brief: candidates for links.
6. Write reviews/<date>.md and give me 5 actions, ranked by business
   value, not traffic.
```

> **Bản dịch:**
> ---
> name: weekly-seo
> description: Đánh giá SEO hàng tuần từ Search Console. Dùng mỗi thứ Hai, hoặc khi được hỏi SEO đang thế nào.
> ---
> 1. Gửi cho ChatSEO (siteId), đúng từng chữ:
>    "So sánh 28 ngày qua của tôi với 28 ngày trước đó. Những trang nào tăng lượt hiển thị, những trang nào mất lượt nhấp, và những từ khóa nào vào top 10?"
> 2. Các trang mất lượt nhấp: kiểm tra liệu thứ hạng giảm hay CTR giảm. Một thứ hạng mất cần một trang tốt hơn. Một CTR mất ở cùng thứ hạng cần một title tốt hơn, hoặc nghĩa là một câu trả lời AI giờ nằm phía trên chúng ta. Không bao giờ cùng cách sửa cho cả hai.
> 3. Các trang mà lượt hiển thị nhảy vọt vừa vào top 10. Xếp hàng chúng cho page-brief. Top 10 lên top 3 là chiến thắng rẻ nhất có.
> 4. Các trang chỉnh sửa trong 60 ngày qua: gắn cờ "chờ". Không chạm vào chúng.
> 5. Các trang chỉnh sửa 90+ ngày trước, vẫn ngoài top 3, với một brief tốt: ứng viên cho link.
> 6. Viết reviews/<date>.md và cho tôi 5 hành động, xếp hạng theo giá trị kinh doanh, không phải traffic.

Trang web của riêng Paul giờ mất của anh ấy khoảng mười phút một tuần.

Thứ Hai đầu tiên của tháng, kiểm tra GEO. Chạy lại geo-queries, so sánh với tháng trước, và kiểm tra mọi xếp hạng bên thứ ba bạn được liệt kê trong đó vẫn liệt kê bạn. Sau đó kiểm tra 10 truy vấn của bạn bằng tay, đã đăng xuất, và ghi chú được trích dẫn có hay không.

Bước cuối đó vẫn thủ công có chủ đích. Đội của Jacky cào ChatGPT đã đăng xuất vì API trả về các nguồn khác với ứng dụng web. Mười truy vấn bằng tay mỗi tháng một lần là dữ liệu trung thực. Một bảng điều khiển được xây dựng trên API không phải cùng một thứ.

Đặt cả hai vào một quy trình thường lệ với /schedule trong Claude Code và các báo cáo chờ bạn.

Cuối cùng, các quy tắc agent của bạn vận hành dưới, được viết trước nhiệm vụ đầu tiên của nó:

![](image_19.jpg)

```
ALLOW
- Read Search Console, analytics and ChatSEO
- Create drafts, write to the SEO log

REQUIRE MY APPROVAL
- Publish a page, or update a live one
- Change a title on a page that gets clicks
- Add or change a redirect

BLOCK
- Delete any page
- Edit robots.txt or canonical tags
- Send any email outside the company
- Buy anything
```

> **Bản dịch:**
> CHO PHÉP
> - Đọc Search Console, analytics và ChatSEO
> - Tạo bản nháp, viết vào nhật ký SEO
>
> YÊU CẦU PHÊ DUYỆT CỦA TÔI
> - Đăng một trang, hoặc cập nhật một trang đang live
> - Thay đổi một title trên một trang nhận lượt nhấp
> - Thêm hoặc thay đổi một redirect
>
> CHẶN
> - Xóa bất kỳ trang nào
> - Chỉnh sửa robots.txt hoặc thẻ canonical
> - Gửi bất kỳ email nào ra ngoài công ty
> - Mua bất cứ thứ gì

Và mỗi lần bạn từ chối thứ gì đó, hãy nói tại sao, và để agent viết lý do trong một file "SEO standards" nó đọc trước mỗi bản nháp.

-> File đó trở thành đường lối biên tập của bạn, được viết bởi chính những lần từ chối của bạn. Nó sống lâu hơn công cụ.

### Nơi tôi sai, hoặc ít nhất là may mắn

Chúng tôi bắt đầu với một khán giả. Paul là một trong những SEO nổi tiếng nhất ở Pháp và đã làm việc đó từ năm 2021. Các agency gửi email cho anh ấy để ở trong xếp hạng của anh ấy. Một số link của chúng tôi đến vì mọi người đã biết tên. Một domain mới không thương hiệu bắt đầu chậm hơn chúng tôi.

Hầu hết các phương pháp không phải của chúng tôi. Jacky, Antoine, Axel và Daniel được nhắc tên nơi phương pháp hoặc con số là của họ. Số liệu của Jacky là dữ liệu Pháp trên ChatGPT. Gemini và Claude có thể cân nhắc mọi thứ khác nhau.

Hệ thống địa phương không phải nghiên cứu trường hợp của chúng tôi. ChatSEO không phải doanh nghiệp địa phương. Module 10 là những gì các agency địa phương chạy cho khách hàng của họ, được dựng lại để Claude làm việc viết.

Chúng tôi chọn những trận đấu dễ. Hầu hết pattern của chúng tôi là các truy vấn cạnh tranh thấp. Trên một domain mới đi theo các thuật ngữ đầu thương mại, quy trình chính xác này tạo ra các trang xếp hạng 40. Các skill không sửa authority. Chúng đảm bảo bạn không lãng phí nó.

Nó lão hóa. Các pattern fan-out đã dịch chuyển một lần trong năm nay. Tỷ lệ trích dẫn của Reddit di chuyển theo hệ số sáu trong vài tháng trong dữ liệu của Jacky. Một số Phần 4 sẽ sai vào mùa xuân.

Một công ty. Blog của chúng tôi, các trang web của Paul, một vài khách hàng. Một giai thoại, và tôi thà nói điều đó còn hơn để nó được nói trong các phản hồi.

Phần tôi tự tin khái quát hóa là thứ tự. Phần tôi không tự tin khái quát hóa là tốc độ.

### Những gì tôi sẽ làm với một domain mới ngày mai

- Kết nối Search Console với ChatSEO và chạy money-keywords trước khi viết một trang duy nhất

- Sửa những gì đã tồn tại: cắt, chuyển hướng, nhóm lại

- Xây dựng một trang tham chiếu cho mỗi pattern bằng tay, với page-brief và ship-page

- Viết template và file quy trình, rồi đăng 2 trang một tuần và không bao giờ bỏ một tuần

- Nhận mọi lần nhắc đến không có link, rồi gửi email cho 5 trang web một ngày xếp hạng nơi tôi muốn link

- Đăng các bài tổng hợp của riêng tôi, và trao đổi vị trí một khi chúng xếp hạng

- Bắt đầu geo-queries vào tháng thứ ba, một khi có các trang đáng trích dẫn

- Chạy weekly-seo mỗi thứ Hai và không bao giờ chạm vào một trang chỉnh sửa trong 60 ngày qua

Theo thứ tự đó, vì mỗi cái chỉ hoạt động nếu cái trước tồn tại.

Chọn tiền. Xây dựng tốt hơn top 3. Kiếm link. Được nhắc tên bởi người khác. Chờ. Lặp lại mỗi tuần.

Cảm ơn bạn đã đọc!

🎁 Nếu bạn muốn thuê nhân viên SEO AI đầu tiên của mình (miễn phí) bạn có thể [nhấp vào đây](https://link.chatseo.app/EWdoT9O)
