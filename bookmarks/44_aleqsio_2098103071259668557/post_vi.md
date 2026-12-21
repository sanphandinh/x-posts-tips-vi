# Shopify đang chuyển từ React Native sang Native

- **Tác giả:** Mustafa Ali (@mustafa01ali)
- **Thời gian:** 2026-09-10 20:54:36 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/mustafa01ali/status/2098047492772249730
- **Loại:** quote-article

> Bài viết được @aleqsio chia sẻ (quote) ngày 2026-09-11 00:35:27 (Asia/Saigon): https://x.com/aleqsio/status/2098103071259668557

![Ảnh bìa](image_01.jpg)

Shopify đang chuyển toàn bộ ứng dụng di động của chúng tôi từ React Native trở lại Swift và Kotlin.

Việc dồn toàn lực vào React Native năm 2020 đã thành công lớn đối với chúng tôi. Chúng tôi tiết kiệm được rất nhiều thời gian nhờ xây dựng tính năng một lần, giúp các developer không có nền tảng mobile cũng đóng góp được vào ứng dụng, và không còn phải liên tục đuổi theo việc đồng bộ tính năng giữa các nền tảng.

Kể từ đó, các LLM đã trở nên tốt hơn rất nhiều. Chúng có thể dùng bản triển khai iOS để xây dựng phiên bản Android và ngược lại, giúp developer làm việc ngoài stack quen thuộc của mình, và giữ hai nền tảng đồng bộ với nhau thông qua spec, test và review dùng chung.

Native vẫn có nghĩa là xây dựng và duy trì phần mềm trên hai nền tảng. Điều đó không biến mất. Nhưng giờ đây các LLM có thể đảm nhận đủ phần triển khai, chuyển đổi, kiểm thử và review đến mức nó không còn là yếu tố quyết định như hồi năm 2020 nữa.

Điều đó đã khiến việc xây dựng lại từ đầu trở nên khả thi. Shop đã đi từ bản proof of concept đến một [ứng dụng native được xây dựng lại hoàn toàn](https://shopify.engineering/shop-app-migration) trên các cửa hàng ứng dụng trong 12 tuần. Các ứng dụng khác cũng đang được tiến hành.

Ngay từ đầu, chúng tôi đã muốn đóng góp trở lại cho React Native và giúp nó tốt hơn. Chúng tôi biết ơn cách cộng đồng đón nhận React Native Skia, FlashList và Restyle, và chúng tôi cam kết chuyển giao chúng một cách sạch sẽ, với lộ trình rõ ràng và không có bất ngờ nào cho những người đang dựa vào chúng.

React Native là lựa chọn đúng đối với chúng tôi vào năm 2020. Native là lựa chọn đúng đối với chúng tôi lúc này. Mục tiêu không thay đổi: xây dựng ứng dụng tốt hơn và phát hành nhanh hơn.

Thêm chi tiết tại đây: https://shopify.engineering/back-to-native
