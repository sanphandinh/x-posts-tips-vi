# App Store so với Google Play: Những gì tôi học được khi phát hành cùng một ứng dụng lên cả hai

- **Tác giả:** Beto (@betomoedano)
- **Thời gian:** 2026-08-11 20:13:15 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/betomoedano/status/2087165450362683445
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Gần đây tôi đã phát hành cùng một ứng dụng theo dõi thói quen lên App Store và Google Play.

Cùng một ứng dụng. Cùng một codebase React Native và Expo. Hai trải nghiệm phát hành hoàn toàn khác nhau.

Các yêu cầu cơ bản thì dễ tìm. Apple thu $99 mỗi năm. Google thu phí đăng ký một lần $25. Bạn cần Xcode cho cách làm iOS ở máy local và Android Studio cho cách làm Android ở máy local.

Đó không phải là phần thú vị.

Điều quan trọng là những quyết định có thể khóa bạn vào một thứ gì đó, làm chậm việc phát hành, hoặc quay lại gây phiền khi bạn phát hành bản cập nhật tiếp theo. Đây là bảy điều tôi học được trước, trong và sau khi đưa cùng một ứng dụng lên cả hai cửa hàng.

💡 Để có trải nghiệm đọc tốt nhất, hãy xem trên [blog của tôi](https://codewithbeto.dev/blog/app-store-vs-google-play)

### Trước khi bạn phát hành

### 1. Tên ứng dụng của bạn có thể thay đổi, nhưng danh tính kỹ thuật của nó thì không

Mỗi ứng dụng đều có một mã định danh kỹ thuật. Apple gọi nó là bundle identifier. Android gọi nó là package name. Nó thường trông như thế này:

dev.codewithbeto.kojun

Giá trị này không hướng tới khách hàng. Sẽ không ai từ chối ứng dụng của bạn vì mã định danh xấu, và người dùng có lẽ sẽ không bao giờ nhìn thấy nó.

Nhưng một khi ứng dụng đã được phát hành, mọi bản cập nhật trong tương lai đều cần giữ nguyên danh tính đó. Apple và Google dùng nó để kết nối mọi bản build đã tải lên với trang giới thiệu ứng dụng hiện có trên cửa hàng.

Vì vậy hãy chọn một thứ gắn với thương hiệu và tên ứng dụng của bạn trước lần tải lên đầu tiên.

Nếu bạn đã phát hành một ứng dụng với mã định danh xấu, đừng hoảng. Thường thì không đáng tạo một trang giới thiệu hoàn toàn mới chỉ để làm cho một giá trị bị ẩn trông đẹp hơn. Cứ giữ nó và đi tiếp.

Sự phân biệt hữu ích rất đơn giản:

- Tên ứng dụng công khai và nội dung trên cửa hàng của bạn có thể thay đổi theo thời gian.

- Bundle identifier và package name của bạn nên được coi là vĩnh viễn.

### 2. Hỗ trợ iPad là một cam kết dài hạn

Đây là một trong những chi tiết mà tôi nghĩ không đủ nhà phát triển biết.

Khi chuẩn bị phiên bản iOS, tôi đã đặt supportsTablet thành false. Ứng dụng đã sẵn sàng cho iPhone, nhưng tôi chưa thiết kế và kiểm thử mọi màn hình cho iPad.

Hỗ trợ iPad có nghĩa nhiều hơn là cho phép ứng dụng mở trên màn hình lớn hơn. Nó có nghĩa là:

- Kiểm thử mọi màn hình trên iPad.

- Đảm bảo layout hoạt động trên nhiều kích thước hơn.

- Tạo các tài nguyên cửa hàng cần thiết cho iPad.

- Tiếp tục hỗ trợ những người dùng đó trong các bản cập nhật tương lai.

Apple thường không cho phép một bản cập nhật hạn chế các thiết bị mà các phiên bản trước đã hỗ trợ, vì khách hàng hiện tại vẫn cần nhận được bản cập nhật. Bạn có thể đọc thêm trong [tài liệu về khả năng tương thích thiết bị](https://developer.apple.com/library/archive/documentation/DeviceInformation/Reference/iOSDeviceCompatibility/DeviceCompatibilityMatrix/DeviceCompatibilityMatrix.html) của Apple.

Điều này không có nghĩa là mọi ứng dụng mới đều nên tắt hỗ trợ máy tính bảng. Nó có nghĩa là bạn nên chọn một cách có chủ đích.

Đối với lần phát hành đầu tiên, tôi thà hỗ trợ iPhone cho đàng hoàng và thêm trải nghiệm iPad hoàn thiện sau, còn hơn tuyên bố hỗ trợ ngay từ ngày đầu và dành mọi bản cập nhật tương lai để vật lộn với những layout mà tôi chưa từng thiết kế.

Nếu bạn đang chuẩn bị phát hành iOS, tôi đã ghi lại toàn bộ quá trình từ tạo bản build local đến gửi qua App Store Connect:

🎥 [Cách phát hành ứng dụng của bạn lên App Store](https://youtu.be/VN4IfPpj-JU)

### 3. Loại tài khoản nhà phát triển Google của bạn có thể làm thay đổi thời điểm ra mắt hàng tuần

Google Play cung cấp tài khoản nhà phát triển Personal và Organization. Cả hai đều có thể phát hành và kiếm tiền từ ứng dụng, vì vậy đây không phải là chuyện có một bảng điều khiển mạnh hơn.

Sự khác biệt quan trọng là những gì Google yêu cầu trước khi bạn có thể đến được Production.

Các tài khoản nhà phát triển Personal mới cần chạy một đợt kiểm thử kín (closed test) với ít nhất 12 người kiểm thử tham gia liên tục trong 14 ngày trước khi họ có thể đăng ký quyền truy cập production. Kiểm thử nội bộ không đáp ứng yêu cầu này. Google giải thích toàn bộ quá trình trong [yêu cầu kiểm thử đối với các tài khoản Personal mới](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en).

Tôi đã gặp phải điều này khi phát hành ứng dụng của chính mình.

Tài khoản gốc của tôi là Personal, vì vậy Production bị khóa. Tôi sẽ cần 12 người kiểm thử trong 14 ngày cho ứng dụng này. Nếu một người kiểm thử rời đi trong giai đoạn đó, điều đó có thể làm chậm quá trình thêm nữa.

Trong trường hợp của tôi, chuyển đổi sang tài khoản Organization là hợp lý. Tôi đã có Code with Beto LLC, một số D-U-N-S, và thông tin doanh nghiệp khớp nhau. Việc chuyển đổi tự nó mất khoảng 20 phút vì tôi đã có sẵn mọi thứ.

Điều đó không có nghĩa là bạn nên tạo một công ty giả để bỏ qua đợt kiểm thử.

Google nói tài khoản Organization là dành cho các doanh nghiệp và tổ chức hợp pháp. Quá trình xác minh yêu cầu một số D-U-N-S, giấy tờ tùy thân chính thức do chính phủ cấp của một người được ủy quyền đại diện cho tổ chức, và các tài liệu chính thức của tổ chức. Tùy thuộc vào quốc gia của bạn, điều đó có thể bao gồm bằng lái xe hoặc giấy tờ tùy thân chính phủ khác cộng với giấy đăng ký kinh doanh hoặc tài liệu của cơ quan thuế. Tên pháp lý và địa chỉ cũng cần khớp với hồ sơ thanh toán và hồ sơ D-U-N-S của bạn. Google ghi lại toàn bộ [quá trình xác minh danh tính](https://support.google.com/android-developer-console/answer/16641416?hl=en).

Google hiện khuyến nghị chờ ít nhất 72 giờ sau khi chuyển đổi tài khoản trước khi gửi một ứng dụng mới, mặc dù quá trình chuyển đổi của chính tôi dường như nhanh hơn nhiều. Hãy nhớ điều đó nếu bạn đang lên kế hoạch ra mắt xung quanh việc chuyển đổi.

Nếu bạn là sinh viên, người làm vì sở thích, hoặc nhà phát triển cá nhân, hãy dùng tài khoản Personal và lên kế hoạch cho đợt kiểm thử kín. Hãy tuyển hơn 12 người để một người rời đi không khởi động lại đồng hồ của bạn. Bạn bè, đồng nghiệp, người dùng hiện tại, và các cộng đồng kiểm thử nhà phát triển hợp pháp đều là những lựa chọn tốt hơn so với việc cố giả mạo một tài khoản Organization.

Tôi hiểu tại sao Google muốn kiểm thử thật. Android chạy trên một loạt thiết bị khổng lồ. Nhưng tôi cũng nghĩ quy tắc này khiến việc phát hành trở nên khó khăn không cần thiết đối với các nhà phát triển indie muốn kiểm chứng một ý tưởng nhỏ. Không có gì ngạc nhiên khi một số nhà phát triển phát hành phiên bản iOS trước và cứ trì hoãn Android.

Đối với toàn bộ quá trình Android, video hướng dẫn này bao gồm bundle đã ký, thiết lập Play Console, yêu cầu kiểm thử, và phát hành Production:

🎥[ Cách phát hành ứng dụng của bạn lên Google Play](https://youtu.be/wcexBIANCCk)

### 4. Miễn phí so với trả phí phức tạp hơn vẻ bề ngoài

Tôi đã phát hành phiên bản iOS của ứng dụng với giá $0.99. Đối với Android, ban đầu tôi chọn miễn phí.

Có hai quyết định kiếm tiền khác nhau ẩn ở đây:

1. Thu tiền của mọi người trước khi họ tải ứng dụng.

1. Cho họ tải miễn phí và bán tính năng, nội dung, hoặc gói đăng ký thông qua mua hàng trong ứng dụng.

Hầu hết các ứng dụng di động sử dụng mô hình thứ hai. Một trang giới thiệu miễn phí vẫn có thể kiếm tiền thông qua mua hàng trong ứng dụng và gói đăng ký. Chọn miễn phí không có nghĩa là mô hình kinh doanh của bạn phải miễn phí mãi mãi.

Hạn chế này cụ thể là về giá tải xuống trả trước trên Google Play. Một khi một ứng dụng đã được cung cấp miễn phí, Google không cho phép bạn biến trang giới thiệu đó thành lượt tải trả phí. Bạn sẽ cần một ứng dụng mới với package name mới. Một ứng dụng trả phí có thể trở thành miễn phí sau này. Google giải thích điều này trong [tài liệu về định giá ứng dụng](https://support.google.com/googleplay/android-developer/answer/6334373?hl=en-EN).

Vì vậy quyết định phụ thuộc vào những gì bạn đang bán:

- Nếu toàn bộ ứng dụng là một lần mua đơn giản, đặt giá trả trước là con đường dễ nhất.

- Nếu ứng dụng có gói đăng ký, credit tiêu hao, hoặc tính năng trả phí, tải miễn phí với mua hàng trong ứng dụng thường là mô hình tốt hơn.

- Nếu bạn thực sự muốn lượt tải trả phí trên Google Play nhưng không chắc về giá cuối cùng, tôi sẽ bắt đầu trả phí. Bạn có thể làm cho nó miễn phí sau này, nhưng bạn không thể đi theo hướng ngược lại.

Mua hàng trong ứng dụng thêm một lớp thiết lập nữa bên trong ứng dụng của bạn, App Store Connect, và Google Play Console. Tôi trình bày cách triển khai với RevenueCat trong bài học khóa học này:

🎓 [Bài học: Mua hàng trong ứng dụng](https://codewithbeto.dev/rnCourse/inAppPurchases)

### Trong quá trình phát hành

### 5. Các nhà phát triển Expo cần hiểu Prebuild sở hữu những gì

Quá trình phát hành hoạt động với bất kỳ stack di động nào, nhưng React Native và Expo thêm một mô hình tư duy quan trọng.

Trong quá trình phát triển, bạn thường sẽ làm việc với một development build. Khi đến lúc phát hành, bạn cần một release build đã ký để phân phối.

Bạn có thể tạo bản phát hành đó ở máy local bằng Xcode và Android Studio, hoặc sử dụng dịch vụ build trên cloud như EAS Build. Cả hai cách cuối cùng đều sử dụng cùng các toolchain nền tảng gốc và thông tin xác thực ký.

Đối với một dự án Expo, npx expo prebuild tạo ra các thư mục ios và android gốc từ cấu hình ứng dụng của bạn. Tùy chọn --clean xóa các thư mục đó và tạo lại chúng. Expo ghi lại hành vi này trong [hướng dẫn Continuous Native Generation](https://docs.expo.dev/workflow/continuous-native-generation/).

Điều đó có nghĩa là bạn không nên tùy tiện chỉnh sửa các tệp bên trong các thư mục gốc đã tạo. Những thay đổi đó có thể biến mất vào lần tiếp theo bạn chạy Prebuild.

Thay vào đó:

- Giữ các giá trị cấp ứng dụng trong app.json hoặc app.config.ts.

- Sử dụng config plugin cho các thay đổi gốc cần tồn tại qua việc tạo lại.

- Chạy Prebuild lại để áp dụng những thay đổi đó vào các dự án gốc.

- Nếu bạn cố ý duy trì các dự án gốc bằng tay, hãy coi đó là một workflow khác và đừng xóa chúng bằng prebuild --clean.

Đối với Android, tôi đã tạo App Bundle đã ký ở máy local trong Android Studio. Nếu bạn làm tương tự, hãy lưu tệp keystore, alias, và mật khẩu. AAB có thể thay thế được. Thông tin xác thực của bạn mới là phần quan trọng.

### 6. Android có hai khóa ký, không phải một

Tính năng ký tự động của Apple ẩn hầu hết sự phức tạp của việc ký đối với một lần phát hành App Store bình thường. Chọn team của bạn trong Xcode, bật ký tự động, và Xcode xử lý các chứng chỉ và provisioning profile.

Android làm cho các phần trở nên rõ ràng hơn.

Khi bạn phát hành một Android App Bundle hiện đại với Play App Signing, hai khóa có công việc riêng biệt:

1. Upload key: Khóa này nằm bên trong tệp .jks ở máy local. Bạn dùng nó để ký AAB trước khi tải lên.

1. App-signing key: Google bảo vệ khóa này và dùng nó để ký các APK đã tối ưu mà mọi người thực sự cài đặt.

Google xác minh bản tải lên của bạn, tạo các APK cho các thiết bị khác nhau, và ký các APK đó bằng app-signing key. Tài liệu chính thức của Android giải thích toàn bộ [quy trình Play App Signing](https://developer.android.com/studio/publish/app-signing).

Sự tách biệt này là tin tốt.

Nếu bạn mất upload key, bạn có thể yêu cầu đặt lại upload-key mà không cần tạo ứng dụng mới hoặc mất người dùng, đánh giá, và trang giới thiệu của mình. Điều đó rất khác với việc mất khóa ký cuối cùng đối với một ứng dụng cũ không sử dụng Play App Signing.

Bạn vẫn nên bảo vệ keystore ở máy local:

- Đừng bao giờ commit nó lên GitHub.

- Giữ các bản sao lưu đã mã hóa ở nhiều hơn một nơi.

- Lưu alias và mật khẩu trong một trình quản lý mật khẩu.

- Đừng tạo khóa mới mỗi lần bạn thay đổi nhà cung cấp build.

Có một chi tiết nữa khiến mọi người mắc phải. Nếu Google Sign-In, Firebase, Maps, App Links, hoặc một nhà cung cấp khác yêu cầu dấu vân tay chứng chỉ production, bạn thường cần chứng chỉ app-signing từ Play Console. Dấu vân tay upload-key ở máy local không phải là chữ ký mà khách hàng nhận được trên thiết bị của họ.

### Sau khi bạn gửi

### 7. Được phê duyệt không nhất thiết có nghĩa là phát hành ngay lập tức

Trên iOS, vượt qua vòng xét duyệt và công khai ứng dụng có thể là hai thời điểm riêng biệt.

App Store Connect cho phép bạn phát hành ứng dụng tự động sau khi được phê duyệt, phát hành tự động không sớm hơn một ngày bạn chọn, hoặc phát hành thủ công sau khi được phê duyệt. Nếu chọn phát hành tự động, việc phê duyệt có thể làm cho phiên bản có sẵn trước khi phần còn lại của đợt ra mắt của bạn sẵn sàng.

Đối với hầu hết các đợt ra mắt, tôi khuyên dùng phát hành thủ công. Phiên bản có thể đến trạng thái Pending Developer Release trong khi bạn hoàn thành chiến dịch, phối hợp với một đội marketing, hoặc đơn giản là thực hiện một lần kiểm tra sẵn sàng cuối cùng. Khi mọi người đã sẵn sàng, bạn tự phát hành nó.

Phát hành thủ công cho bạn quyền kiểm soát sau khi được phê duyệt. Nó không làm cho thời gian xét duyệt trở nên có thể dự đoán được.

Một khi việc thiết lập Google Play cuối cùng đã hoàn tất, bản phát hành production của tôi đã được phê duyệt trong khoảng 15 phút.

Điều đó thật buồn cười vì bản thân vòng xét duyệt là phần nhanh nhất của toàn bộ quá trình. Thiết lập tài khoản, ký bundle, kiểm thử, tạo trang giới thiệu, hoàn thành các biểu mẫu chính sách, và mở khóa Production mất nhiều thời gian hơn nhiều.

Nhưng tôi sẽ không bao giờ hứa rằng ứng dụng của bạn cũng sẽ được xét duyệt trong 15 phút.

Thời gian xét duyệt phụ thuộc vào ứng dụng, lịch sử tài khoản, quyền, chính sách, khối lượng công việc của người xét duyệt, và việc bản gửi có đặt ra câu hỏi mới hay không. Đôi khi Apple hoặc Google xét duyệt một ứng dụng nhanh chóng. Những lần khác nó nằm đó lâu hơn nhiều so với dự kiến mà không có lời giải thích hữu ích.

Hãy xây dựng sự không chắc chắn đó vào kế hoạch phát hành của bạn:

- Để dành chỗ cho một lần từ chối, một lần sửa, và một lần gửi nữa.

- Kiểm thử bản build trên cửa hàng, không chỉ development build.

- Lưu các tin nhắn của người xét duyệt và trả lời bằng các bước tái hiện rõ ràng.

Apple cũng cung cấp xét duyệt nhanh cho các trường hợp khẩn cấp thực sự, chẳng hạn như một lỗi production nghiêm trọng hoặc một sự kiện liên quan trực tiếp đến ứng dụng của bạn. Tôi đã yêu cầu chúng vài lần, và theo kinh nghiệm của tôi, chúng đã được phê duyệt trong khoảng năm phút. Điều đó không được đảm bảo, và không phải là thứ để lạm dụng.

🎥 (short): [Apple có thể phê duyệt ứng dụng của bạn trong 5 phút](https://youtube.com/shorts/m65wSPBbsQk)

Nếu ứng dụng của bạn sử dụng React Native hoặc Expo, các bản cập nhật over-the-air cũng có thể giúp với các bản sửa JavaScript và tài nguyên tương thích trong khi bạn chuẩn bị bản phát hành cửa hàng tiếp theo. Chúng không thay thế bản cập nhật binary khi mã gốc thay đổi, và chúng không nên được coi là cách để lách các chính sách của cửa hàng. Hãy nghĩ về chúng như một lưới an toàn cho các loại thay đổi mà chúng được thiết kế để xử lý.

### Sẵn sàng đưa ứng dụng React Native của bạn ra thị trường?

Khóa học React Native đi sâu hơn với 75 phút về phát hành App Store và Google Play, cộng với các bài học đầy đủ về EAS Build, Submit, Update, và Workflows.

🚀 [Bài học: Mua hàng trong ứng dụng](https://codewithbeto.dev/rnCourse/inAppPurchases)

– Beto
