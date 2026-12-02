# Nghĩ về bài Shopify chuyển từ React Native sang native

- **Tác giả:** Alex (@aleqsio)
- **Thời gian:** 2026-09-11 00:35:27 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/aleqsio/status/2098103071259668557
- **ID:** 2098103071259668557
- **Tương tác (lúc tải):** likes: 280, reposts: 32, replies: 20, quotes: 12, bookmarks: 139, impressions: 61,380
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 44/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh, gồm cả X Article được quote của Mustafa Ali / Shopify. Thời gian 12 tuần và các nhận định là lời của bài gốc, dịch nguyên.


## Nội dung bài (bản dịch đầy đủ)

Đây là những gì tôi nghĩ về bài viết migration RN → native của @ShopifyEng:

Khi tôi xây lại UI của Expo Go bằng Jetpack Compose năm ngoái, tôi đã cảm thấy rằng mọi framework UI khai báo đều khá giống nhau khi dùng, và rằng các agent làm tốt việc chuyển giữa chúng ở lớp trình bày. Vậy nên tôi không ngạc nhiên khi Shopify thấy có thể viết lại khá nhanh một app RN hiện có thành hai codebase native riêng. Đó vốn luôn là phần dễ hơn.

Tôi nghĩ vấn đề chính nằm ở việc bảo đảm lớp logic nghiệp vụ không phân kỳ khi chẳng còn gì giữ chúng lại với nhau. Chúng tôi đã đưa vào một vài khác biệt nhỏ giữa hai nền tảng Expo Go dù đã cố rất mạnh để không làm vậy.
Và nhất quán so với cảm giác nền tảng là thêm một câu hỏi về khẩu vị, không phải thứ một agent sẽ luôn giải hộ bạn.

Tôi không nghĩ react-native sẽ biến mất, nhưng tôi chắc chắn cảm thấy react-native đang tiến hóa, sẽ tiến hóa thêm, và tôi có vài dự đoán:

➡️ Ngày càng nhiều UI mức thấp là native component (hoặc ExpoUI hoặc module expo local với file code native lẫn với JS).
Agent giỏi viết lớp trình bày, vậy sao phải bận tâm có list JS với tất cả độ phức tạp và cái giá hiệu năng đó?

➡️ OTA quan trọng hơn bao giờ hết, hãy chuẩn bị cho thay đổi từ trước.
Thời gian review store chậm so với code push rẻ đẩy người ta cho phép tùy biến nhiều hơn từ JS, về cơ bản coi lớp JS như UI điều khiển từ server.

➡️ Các mô thức UI mới nghĩa là RN vẫn còn giá trị.
Hãy nghĩ các giao diện tùy chỉnh, theo từng user (UI làm cho bạn được stream trong chat, app tùy biến, v.v.) — bạn cần một lớp trừu tượng mức cao được thông dịch, dễ định nghĩa hơn và có SDK.

➡️ Tập trung vào brownfield không có ranh giới rõ. Agent tự chọn muốn xây trải nghiệm bằng native hay bằng JS, với hầu hết component/API/thư viện đều có cả lối vào JS và native.

Nói chung: tôi không nghĩ cái giá viết code mức thấp đang giảm làm các trừu tượng tự động trở nên lỗi thời. Bạn được không công sức cộng đồng quyết định/ánh xạ các quirks của nền tảng, thứ nếu không sẽ tốn token và công kỹ sư, hoặc tệ hơn, sẽ bị bỏ sót và thành một vết xước dài trong app của bạn.

Tôi nghĩ điều đó khiến việc làm cho các trừu tượng không bị khóa-in trở nên cần thiết. Dùng những ý kiến và component mức cao này khi chúng có lý và mang lại giá trị, còn không thì dùng mức thấp thật dễ và rẻ.

Đó là lý do tôi hào hứng với những thứ như Expo UI, API module mới, các thư viện @swmansion của chúng tôi chạy được cho cả RN và native, và mọi nỗ lực khác chúng tôi đã làm với tư cách cộng đồng để việc trộn các cách tiếp cận đó trở nên khả thi và ít đau.

## Bài được quote

- **Tác giả:** Mustafa Ali (@mustafa01ali)
- **Thời gian:** 2026-09-10 20:54:36 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/mustafa01ali/status/2098047492772249730
- **ID:** 2098047492772249730
- **Loại:** X Article
- **Tiêu đề gốc:** Shopify is moving from React Native to Native
- **Tiêu đề dịch:** Shopify đang chuyển từ React Native sang Native

### Nội dung X Article được quote (bản dịch đầy đủ)

Shopify đang chuyển toàn bộ app di động của chúng tôi từ React Native trở lại Swift và Kotlin.
Việc all-in React Native năm 2020 đã cực kỳ thành công với chúng tôi. Chúng tôi tiết kiệm rất nhiều thời gian bằng cách xây tính năng một lần, cho phép các developer không có nền tảng di động đóng góp vào app, và thôi không còn phải đuổi theo sự ngang bằng tính năng không ngừng.

Từ đó, LLM đã tốt lên rõ rệt. Chúng có thể dùng một triển khai iOS để xây bản Android và ngược lại, giúp developer làm việc ngoài stack quen thuộc, và giữ hai nền tảng thẳng hàng qua spec, test và review dùng chung.

Native vẫn nghĩa là xây và bảo trì phần mềm trên hai nền tảng. Điều đó chưa biến mất. Nhưng LLM giờ làm đủ phần triển khai, dịch, test và review tới mức đó không còn là yếu tố quyết định như năm 2020.

Điều đó làm các cuộc viết lại greenfield trở nên thực tế. Shop đi từ proof of concept tới một app native viết lại hoàn toàn trên các app store trong 12 tuần. Các app khác cũng đang được tiến hành.

Từ đầu, chúng tôi đã muốn đóng góp lại cho React Native và giúp nó tốt hơn. Chúng tôi biết ơn cộng đồng đã đón nhận React Native Skia, FlashList và Restyle, và chúng tôi cam kết chuyển giao chúng một cách sạch, với mốc thời gian rõ và không gây bất ngờ cho những người phụ thuộc vào chúng.

React Native là lựa chọn đúng với chúng tôi năm 2020. Native là lựa chọn đúng với chúng tôi bây giờ. Mục tiêu không đổi: xây app tốt hơn và ship nhanh hơn.

Chi tiết thêm tại đây: https://shopify.engineering/back-to-native

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 1700x680, nguồn: https://pbs.twimg.com/media/HR3Bg9OWoAQYiNW?format=jpg&name=orig
