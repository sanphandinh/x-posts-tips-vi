# App Store và Google Play: Những gì tôi học được khi phát hành cùng một ứng dụng lên cả hai cửa hàng

- **Tác giả:** Beto (@betomoedano)
- **Thời gian:** 2026-08-11 20:13:15 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/betomoedano/status/2087165450362683445
- **ID:** 2087165450362683445
- **Tương tác (lúc tải):** likes: 259, reposts: 14, replies: 8, quotes: 1, bookmarks: 484, impressions: 25,297
- **Loại:** X Article
- **Tiêu đề gốc:** App Store vs Google Play: What I Learned Publishing the Same App to Both
- **Tiêu đề dịch:** App Store và Google Play: Những gì tôi học được khi phát hành cùng một ứng dụng lên cả hai cửa hàng
- **Bookmark #:** 60/99
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh. Giữ nguyên tên riêng và thuật ngữ kỹ thuật (App Store, Google Play, Expo, EAS Build, Prebuild, bundle identifier, package name, D-U-N-S, RevenueCat, Play App Signing, v.v.). Số liệu phí, thời gian review và trải nghiệm tài khoản là lời của tác giả, dịch nguyên, không xác minh thêm.


## Text đi kèm bài post

https://t.co/fQnoZLsafP

## Nội dung bài (bản dịch đầy đủ)

Gần đây tôi đã phát hành cùng một ứng dụng theo dõi thói quen lên App Store và Google Play.
Cùng một ứng dụng. Cùng một codebase React Native và Expo. Hai trải nghiệm phát hành hoàn toàn khác nhau.
Các yêu cầu cơ bản thì dễ tìm. Apple tính 99 đô một năm. Google tính phí đăng ký một lần 25 đô. Bạn cần Xcode cho đường iOS local và Android Studio cho đường Android local.
Đó không phải phần thú vị.
Điều quan trọng là những quyết định có thể khóa bạn vào một thứ gì đó, trì hoãn bản phát hành, hoặc quay lại ám khi bạn phát hành bản cập nhật tiếp theo. Đây là bảy điều tôi học được trước, trong, và sau khi đưa cùng một ứng dụng lên cả hai cửa hàng.
💡 Để có trải nghiệm đọc tốt nhất, hãy xem trên blog của tôi
Trước khi phát hành
1. Tên ứng dụng có thể đổi, nhưng danh tính kỹ thuật thì không
Mỗi ứng dụng có một định danh kỹ thuật. Apple gọi đó là bundle identifier. Android gọi đó là package name. Nó thường trông giống thế này:
dev.codewithbeto.kojun
Giá trị này không hướng tới khách hàng. Không ai sẽ từ chối ứng dụng của bạn vì định danh xấu, và người dùng có lẽ sẽ không bao giờ nhìn thấy nó.
Nhưng một khi ứng dụng đã được phát hành, mọi bản cập nhật tương lai đều cần giữ đúng danh tính đó. Apple và Google dùng nó để nối mỗi bản build tải lên với listing cửa hàng hiện có.
Vậy hãy chọn thứ gì gắn với thương hiệu và tên ứng dụng của bạn trước lần tải lên đầu tiên.
Nếu bạn đã phát hành một ứng dụng với định danh xấu, đừng hoảng. Thường thì không đáng tạo một listing hoàn toàn mới chỉ để một giá trị ẩn trông đẹp hơn. Giữ nó và đi tiếp.
Sự phân biệt hữu ích thì giản:
Tên ứng dụng công khai và copy trên cửa hàng có thể tiến hóa.
Bundle identifier và package name nên được coi là vĩnh viễn.
2. Hỗ trợ iPad là một cam kết dài hạn
Đây là một trong những chi tiết tôi nghĩ không đủ nhà phát triển biết.
Khi chuẩn bị phiên bản iOS, tôi đặt `supportsTablet` thành false. Ứng dụng đã sẵn sàng cho iPhone, nhưng tôi chưa thiết kế và kiểm thử mọi màn hình cho iPad.
Hỗ trợ iPad nghĩa là hơn việc cho phép ứng dụng mở trên màn hình lớn hơn. Nó nghĩa là:
Kiểm thử mọi màn hình trên iPad.
Đảm bảo layout chạy được trên nhiều kích thước hơn.
Tạo các asset cửa hàng bắt buộc cho iPad.
Tiếp tục hỗ trợ những người dùng đó trong các bản cập nhật sau.
Apple nói chung không cho phép một bản cập nhật thu hẹp các thiết bị mà các phiên bản trước đã hỗ trợ, vì khách hàng hiện có vẫn cần nhận được cập nhật. Bạn có thể đọc thêm trong tài liệu tương thích thiết bị của Apple.
Điều này không có nghĩa mọi ứng dụng mới đều nên tắt hỗ trợ máy tính bảng. Nó nghĩa là bạn nên chọn một cách có chủ đích.
Với lần phát hành đầu, tôi thà hỗ trợ iPhone đàng hoàng và thêm trải nghiệm iPad đã mài giũa sau, còn hơn tuyên bố hỗ trợ ngay ngày đầu rồi dành mọi bản cập nhật tương lai để vật lộn với những layout tôi chưa từng thiết kế.
Nếu bạn đang chuẩn bị bản phát hành iOS, tôi đã ghi lại toàn bộ quá trình từ tạo bản build local tới nộp qua App Store Connect:
🎥 Cách phát hành ứng dụng của bạn lên App Store
3. Loại tài khoản nhà phát triển Google có thể làm lệch ngày ra mắt hàng tuần
Google Play cung cấp tài khoản nhà phát triển Personal và Organization. Cả hai đều có thể phát hành và kiếm tiền từ ứng dụng, nên đây không phải chuyện có dashboard mạnh hơn.
Khác biệt quan trọng là những gì Google yêu cầu trước khi bạn tới được Production.
Các tài khoản nhà phát triển Personal mới cần chạy một closed test với ít nhất 12 tester liên tục opt-in trong 14 ngày trước khi họ có thể nộp đơn xin quyền production. Internal testing không thỏa yêu cầu này. Google giải thích toàn bộ quá trình trong các yêu cầu kiểm thử cho tài khoản Personal mới.
Tôi đã đụng điều này khi phát hành ứng dụng của chính mình.
Tài khoản ban đầu của tôi là Personal, nên Production bị khóa. Tôi đã phải cần 12 tester trong 14 ngày cho ứng dụng này. Nếu một tester rời đi trong khoảng thời gian đó, việc đó có thể trì hoãn quá trình lần nữa.
Trong trường hợp của tôi, chuyển sang tài khoản Organization là hợp lý. Tôi đã có Code with Beto LLC, một số D-U-N-S, và thông tin doanh nghiệp khớp. Bản thân việc chuyển mất khoảng 20 phút vì tôi đã có sẵn mọi thứ.
Điều đó không có nghĩa bạn nên lập một công ty giả để bỏ qua bài kiểm.
Google nói tài khoản Organization dành cho doanh nghiệp và tổ chức hợp pháp. Quy trình xác minh yêu cầu một số D-U-N-S, giấy tờ tùy thân chính thức của chính phủ từ người được ủy quyền đại diện tổ chức, và các tài liệu tổ chức chính thức. Tùy quốc gia, điều đó có thể gồm bằng lái hoặc giấy tờ tùy thân khác của chính phủ cộng với đăng ký kinh doanh hoặc giấy tờ cơ quan thuế. Tên pháp lý và địa chỉ cũng cần khớp với hồ sơ thanh toán và hồ sơ D-U-N-S. Google có tài liệu về toàn bộ quá trình xác minh danh tính.
Google hiện khuyến nghị đợi ít nhất 72 giờ sau khi chuyển tài khoản trước khi nộp một ứng dụng mới, dù quá trình chuyển của chính tôi trông nhanh hơn nhiều. Hãy nhớ điều đó nếu bạn đang lên kế hoạch ra mắt quanh lần chuyển này.
Nếu bạn là sinh viên, người làm vì sở thích, hoặc nhà phát triển cá nhân, hãy dùng tài khoản Personal và lên kế hoạch cho closed test. Tuyển nhiều hơn 12 người để một người rời đi không làm đồng hồ của bạn chạy lại từ đầu. Bạn bè, đồng nghiệp, người dùng hiện có, và các cộng đồng kiểm thử nhà phát triển hợp pháp đều là lựa chọn tốt hơn việc cố giả một tài khoản Organization.
Tôi hiểu vì sao Google muốn kiểm thử thật. Android chạy trên một dải thiết bị khổng lồ. Nhưng tôi cũng nghĩ quy tắc này làm việc phát hành trở nên khó một cách không cần thiết với các nhà phát triển indie muốn kiểm chứng một ý tưởng nhỏ. Không ngạc nhiên khi một số nhà phát triển phát hành phiên bản iOS trước rồi cứ trì hoãn Android.
Với toàn bộ quá trình Android, bài hướng dẫn này phủ signed bundle, thiết lập Play Console, yêu cầu kiểm thử, và phát hành Production:
🎥 Cách phát hành ứng dụng của bạn lên Google Play
4. Miễn phí so với trả phí tinh tế hơn vẻ bề ngoài
Tôi phát hành phiên bản iOS của ứng dụng với giá 0,99 đô. Với Android, ban đầu tôi chọn miễn phí.
Có hai quyết định kiếm tiền khác nhau đang ẩn ở đây:
Thu phí người ta trước khi họ tải ứng dụng.
Cho họ tải miễn phí rồi bán tính năng, nội dung, hoặc subscription qua mua hàng trong ứng dụng.
Hầu hết ứng dụng di động dùng mô hình thứ hai. Một listing miễn phí vẫn có thể kiếm tiền qua in-app purchase và subscription. Chọn miễn phí không có nghĩa mô hình kinh doanh của bạn phải miễn phí mãi mãi.
Ràng buộc cụ thể là về giá tải xuống trả trước trên Google Play. Một khi một ứng dụng đã được chào miễn phí, Google không cho bạn biến listing đó thành tải xuống trả phí. Bạn sẽ cần một ứng dụng mới với package name mới. Một ứng dụng trả phí có thể trở thành miễn phí sau. Google giải thích điều này trong tài liệu định giá ứng dụng.
Vậy quyết định phụ thuộc vào thứ bạn đang bán:
Nếu toàn bộ ứng dụng là một lần mua đơn giản, đặt giá trả trước là đường dễ nhất.
Nếu ứng dụng có subscription, tín dụng tiêu hao, hoặc tính năng trả phí, tải miễn phí kèm in-app purchase thường là mô hình tốt hơn.
Nếu bạn thực sự muốn tải xuống trả phí trên Google Play nhưng chưa chắc về giá cuối, tôi sẽ bắt đầu với trả phí. Bạn có thể biến nó thành miễn phí sau, nhưng không đi được chiều ngược lại.
In-app purchase thêm một lớp thiết lập nữa bên trong ứng dụng, App Store Connect, và Google Play Console. Tôi phủ phần triển khai với RevenueCat trong bài học khóa này:
🎓 Bài học: In App Purchases
Trong lúc phát hành
5. Nhà phát triển Expo cần hiểu Prebuild nắm những gì
Quá trình phát hành chạy với mọi stack di động, nhưng React Native và Expo thêm một mô hình tư duy quan trọng.
Trong lúc phát triển, bạn thường làm việc với một development build. Khi tới lúc phát hành, bạn cần một release build đã ký để phân phối.
Bạn có thể tạo bản phát hành đó local bằng Xcode và Android Studio, hoặc dùng một dịch vụ build trên mây như EAS Build. Cả hai đường cuối cùng đều dùng cùng toolchain nền tảng gốc và thông tin ký.
Với một dự án Expo, `npx expo prebuild` sinh các thư mục gốc `ios` và `android` từ cấu hình ứng dụng của bạn. Tùy chọn `--clean` xóa các thư mục đó rồi tạo lại. Expo ghi lại hành vi này trong hướng dẫn Continuous Native Generation.
Nghĩa là bạn không nên tùy tiện sửa file bên trong các thư mục gốc được sinh ra. Những thay đổi đó có thể biến mất lần sau bạn chạy Prebuild.
Thay vào đó:
Giữ các giá trị cấp ứng dụng trong `app.json` hoặc `app.config.ts`.
Dùng config plugin cho các thay đổi native cần sống sót qua lần sinh lại.
Chạy Prebuild lần nữa để áp những thay đổi đó lên các dự án native.
Nếu bạn cố ý duy trì các dự án native bằng tay, hãy coi đó là một quy trình khác và đừng xóa chúng bằng `prebuild --clean`.
Với Android, tôi tạo App Bundle đã ký ngay trên máy trong Android Studio. Nếu bạn làm tương tự, hãy lưu file keystore, alias, và mật khẩu. File AAB thì thay được. Thông tin xác thực mới là phần quan trọng.
6. Android có hai khóa ký, không phải một
Automatic signing của Apple giấu phần lớn sự phức tạp của việc ký đối với một bản phát hành App Store thông thường. Chọn team trong Xcode, bật automatic signing, và Xcode lo chứng chỉ cùng provisioning profile.
Android làm các mảnh nhìn thấy rõ hơn.
Khi bạn phát hành một Android App Bundle hiện đại với Play App Signing, hai khóa có việc riêng:
Upload key: Khóa này sống trong file `.jks` local. Bạn dùng nó để ký AAB trước khi tải lên.
App-signing key: Google bảo vệ khóa này và dùng nó để ký các APK đã tối ưu mà người ta thực sự cài.
Google xác minh bản tải lên của bạn, sinh APK cho các thiết bị khác nhau, và ký những APK đó bằng app-signing key. Tài liệu chính thức của Android giải thích toàn bộ luồng Play App Signing.
Sự tách này là tin tốt.
Nếu bạn mất upload key, bạn có thể yêu cầu đặt lại upload-key mà không phải tạo ứng dụng mới hay mất người dùng, đánh giá, và listing. Điều đó rất khác với việc mất khóa ký cuối cho một ứng dụng cũ không dùng Play App Signing.
Bạn vẫn nên bảo vệ keystore local:
Không bao giờ commit nó lên GitHub.
Giữ bản sao lưu đã mã hóa ở hơn một nơi.
Lưu alias và mật khẩu trong trình quản lý mật khẩu.
Đừng tạo khóa mới mỗi lần bạn đổi nhà cung cấp build.
Còn một chi tiết nữa hay bắt người ta. Nếu Google Sign-In, Firebase, Maps, App Links, hoặc một nhà cung cấp khác hỏi fingerprint chứng chỉ production, bạn thường cần chứng chỉ app-signing từ Play Console. Fingerprint upload-key local không phải chữ ký mà khách hàng nhận trên thiết bị của họ.
Sau khi bạn nộp
7. Được duyệt không nhất thiết nghĩa là phát hành ngay
Trên iOS, vượt review và làm ứng dụng công khai có thể là hai thời điểm tách biệt.
App Store Connect cho phép bạn phát hành ứng dụng tự động sau khi được duyệt, phát hành tự động không sớm hơn một ngày bạn chọn, hoặc phát hành thủ công một khi đã được duyệt. Nếu chọn phát hành tự động, việc được duyệt có thể làm phiên bản có mặt trước khi phần còn lại của buổi ra mắt sẵn sàng.
Với hầu hết các lần ra mắt, tôi khuyên phát hành thủ công. Phiên bản có thể tới trạng thái Pending Developer Release trong lúc bạn hoàn tất chiến dịch, phối hợp với đội marketing, hoặc đơn giản làm một lần kiểm tra sẵn sàng cuối. Khi mọi người sẵn sàng, bạn tự phát hành.
Phát hành thủ công cho bạn quyền kiểm soát sau khi được duyệt. Nó không làm thời gian review trở nên đoán được.
Một khi phần thiết lập Google Play cuối cùng đã xong, bản phát hành production của tôi được duyệt trong khoảng 15 phút.
Điều đó buồn cười vì bản thân review là phần nhanh nhất của cả quá trình. Thiết lập tài khoản, ký bundle, kiểm thử, tạo listing, điền các form chính sách, và mở khóa Production mất lâu hơn nhiều.
Nhưng tôi sẽ không bao giờ hứa rằng ứng dụng của bạn cũng sẽ được review trong 15 phút.
Thời gian review phụ thuộc vào ứng dụng, lịch sử tài khoản, quyền, chính sách, khối lượng việc của reviewer, và liệu bản nộp có làm nảy sinh câu hỏi mới hay không. Đôi khi Apple hoặc Google review một ứng dụng nhanh. Những lần khác nó nằm đó lâu hơn nhiều so với dự kiến mà không có lời giải thích hữu ích nào.
Hãy đưa sự bất định đó vào kế hoạch phát hành của bạn:
Chừa chỗ cho một lần bị từ chối, một bản sửa, và một lần nộp nữa.
Kiểm thử bản build cửa hàng, không chỉ development build.
Lưu tin nhắn của reviewer và trả lời kèm các bước tái hiện rõ ràng.
Apple cũng cung cấp expedited review cho các tình huống khẩn cấp thật, như một lỗi production nghiêm trọng hoặc một sự kiện gắn trực tiếp với ứng dụng của bạn. Tôi đã yêu cầu vài lần, và theo trải nghiệm của tôi chúng được duyệt trong khoảng năm phút. Điều đó không được đảm bảo, và không phải thứ để lạm dụng.
🎥 (ngắn): Apple có thể duyệt ứng dụng của bạn trong 5 phút
Nếu ứng dụng của bạn dùng React Native hoặc Expo, cập nhật over-the-air cũng có thể giúp với các bản sửa JavaScript và asset tương thích trong lúc bạn chuẩn bị bản phát hành cửa hàng tiếp theo. Chúng không thay được một bản cập nhật binary khi mã native thay đổi, và không nên bị coi là cách đi vòng quanh chính sách cửa hàng. Hãy nghĩ chúng như một lưới an toàn cho đúng loại thay đổi mà chúng được thiết kế để xử lý.
Sẵn sàng đưa ứng dụng React Native của bạn ra mắt?
Khóa học React Native đi sâu hơn với 75 phút về phát hành App Store và Google Play, cộng các bài học đầy đủ về EAS Build, Submit, Update, và Workflows.
🚀 Bài học: In App Purchases
– Beto

## Ảnh

- `image_01.jpg` — cover, 1983x793, nguồn: https://pbs.twimg.com/media/HPY8UhwWUAAjBqt?format=jpg&name=orig
