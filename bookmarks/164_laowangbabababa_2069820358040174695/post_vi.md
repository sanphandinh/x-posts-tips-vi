# Một bài giảng siêu chi tiết về GitHub: đăng ký, xác thực hai yếu tố, tìm kiếm, tạo kho lưu trữ, issue, Git cục bộ, triển khai, fork, star, pull, push

- **Tác giả:** 产品经理老王霸 (@laowangbabababa)
- **Thời gian:** 2026-06-01 16:50:49 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/laowangbabababa/status/2061384966227849698
- **Loại:** quote-article

> Bài viết được @laowangbabababa chia sẻ (quote) ngày 2026-06-24 23:30:03 (Asia/Saigon): https://x.com/laowangbabababa/status/2069820358040174695

![Ảnh bìa](image_01.jpg)

Đây là một bài hướng dẫn GitHub ở cấp độ "ông bố bỉm sữa" [người mới hoàn toàn cũng theo được]. Nếu bạn là người yêu thích lập trình bằng AI, bài viết này sẽ giúp ích cho bạn rất nhiều.

GitHub ghê gớm đến mức nào? Nó có 180 triệu nhà phát triển, ít nhất hơn 600 triệu kho lưu trữ. Các dự án mã nguồn mở của Tencent, Alibaba, ByteDance mà bạn biết đều sẽ được đưa lên GitHub.

Nội dung trên đó đủ mọi loại, tất cả đều là mã nguồn mở miễn phí, ví dụ như OpenClaw đang cực kỳ hot gần đây, có người số, có kho Skill, thậm chí còn có cả mã nguồn đổ bộ lên Mặt Trăng của Apollo, v.v.

GitHub không phải là đặc quyền riêng của lập trình viên, vì khả năng lập trình của AI đã mạnh lên, bây giờ gần như ai cũng cần có một kho GitHub.

Tiếp theo, Lão Vương sẽ dẫn bạn học các tính năng cốt lõi của nó, bao gồm:

- Cách đăng ký, tìm kiếm, sử dụng GitHub

- Tìm hiểu các điểm tính năng chi tiết của GitHub

- Cách gửi và sao lưu dự án GitHub

### Trước hết nói về mã nguồn mở là gì

Trước khi nói về GitHub, hãy làm rõ một vấn đề cơ bản hơn. Người ta nói mình đã mở mã nguồn đoạn code của mình, rốt cuộc là có ý nghĩa gì.

Code về bản chất là văn bản, bạn viết một đoạn chương trình, nó chính là một file văn bản. Không mở mã nguồn có nghĩa là đoạn văn bản này chỉ nằm trong máy tính của bạn, người khác không nhìn thấy. Mở mã nguồn có nghĩa là bạn đưa file văn bản này lên GitHub, đặt thành kho công khai, bất kỳ ai cũng có thể xem, có thể sao chép, có thể lấy về sửa.

Nhưng mở mã nguồn không đồng nghĩa với từ bỏ quyền sở hữu. Bạn vẫn có thể đặt trong code một giấy phép, quy định người khác được dùng nó làm gì, không được làm gì. Giấy phép MIT lỏng nhất, gần như không hạn chế. Giấy phép GPL nghiêm ngặt nhất, người khác dùng code của bạn thì code của chính họ cũng phải mở mã nguồn. Không đặt gì cả thì về mặt pháp lý mặc định giữ lại mọi quyền, nhưng thực tế chẳng ai quản nổi.

Hiểu rõ tiền đề này, mọi thao tác tiếp theo đều xoay quanh nó.

![](image_02.jpg)

### Lại nói về sự khác biệt giữa Git và GitHub

Hai cái tên trông giống nhau, nhưng không phải là một.

Git là một công cụ quản lý phiên bản, cài trên máy tính của bạn. Nó giúp bạn ghi lại mỗi lần sửa code, ai đã sửa cái gì vào lúc nào, bất cứ lúc nào cũng quay lại được bất kỳ phiên bản lịch sử nào. Git không cần nối mạng, dùng trên một máy cũng được.

GitHub là một trang web, chạy trên đám mây. Nó lưu trữ kho Git lên máy chủ, cho phép bạn chia sẻ code với người khác, cùng nhau phát triển. Bạn đẩy kho Git cục bộ lên GitHub, người khác liền có thể nhìn thấy và tải xuống.

Tức là, Git là cuốn sổ ghi phiên bản trên máy tính của bạn, GitHub là bản sao lưu trên đám mây cộng với nền tảng chia sẻ của cuốn sổ đó.

![](image_03.jpg)

### Tài khoản GitHub

Mở trình duyệt, thanh địa chỉ nhập github.com, nhấn Enter. Ở chính giữa trang nhấp nút Sign up màu xanh lá.

![](image_04.jpg)

Cần điền bốn mục: email, mật khẩu, tên người dùng, quốc gia.

Email cứ dùng Gmail trực tiếp. Nếu không có, hãy đăng ký trước một cái, địa chỉ web:

Không chỉ GitHub, sau này làm phát triển còn dùng đến cơ sở dữ liệu Supabase, triển khai Vercel, tên miền Cloudflare, tất cả những thứ này đều hỗ trợ đăng nhập một chạm bằng tài khoản Google. Một Gmail trong trình duyệt Chrome là bao trọn hết, đỡ phiền phức đăng ký đi đăng ký lại.

Email QQ và email 163 thường ném thư xác minh vào hộp thư rác, không khuyến khích dùng.

![](image_05.jpg)

Tên người dùng là dấu hiệu nhận diện của bạn trên GitHub, sau này sẽ xuất hiện trong mọi liên kết code, đừng đặt những cái tên tạm thời kiểu test001, hãy dùng phiên âm tên thật hoặc ID tiếng Anh dùng lâu dài.

Mật khẩu nên để trình duyệt tự động tạo mật khẩu mạnh, lưu vào trình quản lý mật khẩu. Mật khẩu tự nghĩ ra có khả năng cao trùng với nơi khác, một chỗ rò rỉ là cả mạng gặp họa.

Điền xong, giải câu đố xác minh, GitHub sẽ gửi vào email của bạn một thư xác minh, trong đó có một mã xác minh gồm 8 chữ số. Sao chép dán trở lại để xác minh, đăng ký liền hoàn thành.

### Bật xác thực hai yếu tố

Việc đầu tiên sau khi đăng ký, bật xác thực hai yếu tố 2FA.

GitHub từ năm 2023 bắt buộc mọi tài khoản đã đóng góp code phải bật 2FA. Chỉ cần bạn từng tải file lên, từng gửi Issue, từng gửi PR, trong vòng 90 ngày phải bật, nếu không tài khoản sẽ bị hạn chế.

Đường dẫn là, nhấp ảnh đại diện ở góc trên bên phải, chọn Settings, menu bên trái nhấp Password and authentication, tìm Two-factor authentication, nhấp Enable.

![](image_06.jpg)

Trong ba cách, khuyến khích Authenticator app. Trên điện thoại tải Google Authenticator, quét mã liên kết xong, mỗi lần đăng nhập ngoài mật khẩu còn phải nhập mã động 6 số trong App.

![](image_07.jpg)

Sau khi liên kết hoàn thành, GitHub sẽ cho bạn 16 mã khôi phục.

Mã khôi phục nhất định phải lưu kỹ. Điện thoại mất, App bị xóa, 16 mã này là chiếc chìa khóa cứu mạng duy nhất.

Sao chép vào trình quản lý mật khẩu hoặc in ra khóa trong ngăn kéo.

![](image_08.jpg)

### Tạo kho lưu trữ

Có tài khoản rồi, việc đầu tiên là tạo một kho của riêng mình. Kho là đơn vị nhỏ nhất chứa code trên GitHub, một dự án một kho.

Góc trên bên phải nhấp biểu tượng dấu cộng, chọn New repository. Vào trang tạo mới, điền vài mục:

![](image_09.jpg)

Tên kho, toàn bộ chữ tiếng Anh viết thường, giữa các từ dùng dấu gạch nối. Ví dụ my-first-project, đừng dùng tiếng Trung.

Description mô tả, một câu nói rõ kho này dùng để làm gì. Điền hay không đều được, khuyến khích điền, sau này tự mình quay lại nhìn một cái là hiểu.

Public hay Private. Kho công khai bất kỳ ai cũng có thể nhìn thấy code của bạn, kho riêng tư chỉ bạn và người bạn mời mới nhìn thấy. Tài khoản miễn phí cả hai loại đều có thể tạo không giới hạn, yên tâm chọn.

Ba tùy chọn khởi tạo ở dưới. Add a README file đánh dấu chọn, đây là bộ mặt của kho, mở kho ra cái đầu tiên nhìn thấy chính là nó. Add .gitignore chọn None, sau này nói tiếp. Choose a license nếu không định mở mã nguồn cho người khác dùng, có thể không chọn.

Nhấp nút Create repository màu xanh lá, kho liền được tạo xong. Bây giờ bên trong chỉ có một file README.md, sau này đẩy code cục bộ lên sẽ dần dần đầy đặn. Lão Vương khi tạo kho mới nhất định đánh dấu README, kho không có README người khác nhấp vào là đi, căn bản sẽ không xem kỹ.

![](image_10.jpg)

### Tìm kiếm dự án

Trên GitHub có hàng trăm triệu kho, tìm được thứ bạn cần là kỹ năng thực tế đầu tiên.

Thanh tìm kiếm ở trên cùng gõ chữ trực tiếp là tìm được. Ví dụ nhập OpenClaw, nhấn Enter. Trang kết quả tìm kiếm bên trái có một cột bộ lọc theo loại, chuyển sang Repositories để xem kho, chuyển sang Code để xem nội dung code.

![](image_11.jpg)

Vài ký hiệu giới hạn thường dùng nhất, kết hợp lại có thể chính xác đến mức vô lý:

- language:python, chỉ tìm dự án Python

- stars:>1000, chỉ lấy dự án hot có số Star vượt một nghìn

- pushed:>2026-01-01, dự án năm nay vẫn còn cập nhật, đang hoạt động

- in:name, từ khóa xuất hiện trong tên kho

Kết hợp lại mà dùng. Muốn tìm dự án học máy viết bằng Python, Star vượt năm nghìn, năm nay vẫn hoạt động, trong ô tìm kiếm gõ: machine learning language:python stars:>5000 pushed:>2026-01-01.

Lão Vương hằng ngày tìm giải pháp mã nguồn mở, so sánh đối thủ cạnh tranh, tra cứu cách triển khai tham khảo, toàn dựa vào bộ cú pháp tìm kiếm này. Nhanh hơn một bậc độ lớn so với tìm trên công cụ tìm kiếm kiểu giới thiệu dự án nào đó, kết quả đưa ra cũng sạch, không có bài viết bơm SEO kẹp ở giữa.

![](image_12.jpg)

### Đọc hiểu một kho lưu trữ

Trên GitHub một dự án chính là một kho, tiếng Anh là Repository. Mở bất kỳ trang kho nào, từ trên xuống dưới, mỗi khu vực và nút bấm đều giảng rõ ràng.

![](image_13.jpg)

Tên kho, định dạng là tên người dùng / tên kho, nhấp tên người dùng có thể nhảy tới trang chủ của người đó.

Bên cạnh có một nhãn nhỏ ghi Public hay Private, công khai hay riêng tư.

![](image_14.jpg)

Lại sang phải ba nút:

![](image_15.jpg)

Star, lưu lại cộng thích. Nhấp xong kho vào hộp lưu của bạn, trong menu ảnh đại diện mục Your stars có thể tìm thấy. Số Star càng cao chứng tỏ dự án càng được ưa chuộng, khi tìm dự án mã nguồn mở hãy nhìn con số này trước.

Fork, sao chép toàn bộ kho thành một bản vào dưới tài khoản của chính bạn. Sao chép xong là bản sao độc lập của bạn, sửa tùy ý không ảnh hưởng dự án gốc.

Watch, đăng ký thông báo cập nhật. Nhấp xong kho này có Issue mới, PR, phát hành phiên bản, bạn đều sẽ nhận được thông báo. Không cần thông báo thì đừng nhấp, để mặc định là được.

Bên dưới thanh ngang là một hàng thẻ tab. Hằng ngày chỉ dùng ba cái đầu tiên.

Lại nữa,

Code, trang mặc định, nơi xem code và file. Mọi thao tác đều ở đây.

![](image_16.jpg)

Issues, khu vực phiếu công việc. Báo bug, đề xuất nhu cầu, hỏi cách dùng, đều đăng bài ở đây. Có vấn đề với dự án mã nguồn mở, trước tiên đến đây tìm xem có ai đã hỏi chưa.

Pull requests, khu vực yêu cầu hợp nhất. Người khác muốn đóng góp code cho dự án này, liền gửi thay đổi ở đây chờ phê duyệt. Khi dùng Fork và PR đóng góp code cho dự án mã nguồn mở mới dùng đến.

Sáu thẻ phía sau Actions, Projects, Wiki, Security, Insights, Settings, tuần đầu tiên làm quen không dùng đến, không cần quan tâm.

Thẻ Code là nơi cốt lõi nhất của toàn bộ kho, chia thành ba cột trái giữa phải.

![](image_17.jpg)

Góc trên bên trái có một ô thả xuống chọn nhánh, mặc định hiển thị main. main chính là nhánh chính, code phiên bản đầu tiên ở đây. Một số dự án sẽ có các nhánh dev, develop v.v., không cần quan tâm, chỉ xem main là được.

Danh sách file ở giữa, giống hệt thư mục trên máy tính. Nhấp thư mục để vào, nhấp tên file để xem code. Bên cạnh mỗi tên file có một dòng chữ nhỏ hiển thị thời gian sửa cuối cùng và mô tả, nhấp vào xem lần đó cụ thể đã sửa những code nào, dòng đỏ là dòng đã xóa, dòng xanh lá là dòng mới thêm.

Phía trên danh sách file là nút Code màu xanh lá, đây chính là lối vào tải code xuống.

Bên dưới danh sách file là README.md, mở kho ra sẽ tự động hiển thị ở vị trí nổi bật nhất. README là cuốn sách hướng dẫn dự án do tác giả viết, thường bao gồm bốn phần: dự án là gì, cài đặt thế nào, dùng thế nào, vài ví dụ. Xem một dự án lạ, trước tiên xem README, liền biết kho này có đáng xem kỹ hay không.

Cột thông tin About bên phải, hiển thị giới thiệu dự án, ngôn ngữ lập trình chính, số Star, số Fork. Kéo xuống dưới có khu vực phát hành phiên bản Releases, nếu tác giả từng phát hành phiên bản chính thức, ở đây sẽ có số phiên bản và gói tải xuống. Muốn tải phiên bản ổn định không cần clone toàn bộ kho, đến Releases tìm gói nén tương ứng là được.

Nếu trong README không viết cách cài đặt, dự án này phần lớn không định cho người khác dùng, hoặc người bảo trì không kịp viết tài liệu. Đổi sang một dự án cùng loại có README sẽ tiết kiệm thời gian hơn.

### Hệ thống phiếu công việc Issues

Thẻ Issues ở trên cùng của kho, có thể hiểu là bảng nhắn tin cộng hệ thống nhiệm vụ cộng trung tâm báo bug của dự án này.

![](image_18.jpg)

Bất kỳ ai cũng có thể gửi Issue ở đây, dùng để báo bug, đề xuất tính năng mới, hỏi cách dùng. Nhấp nút New issue, viết tiêu đề và nội dung, gửi là xong.

Trước khi gửi Issue cho dự án mã nguồn mở hãy làm hai việc: trước tiên trên trang Issues tìm xem có ai đã gửi vấn đề tương tự chưa, Issue trùng lặp người bảo trì sẽ đóng thẳng. Lại xem thư mục gốc của kho có CONTRIBUTING.md hoặc ISSUE\_TEMPLATE hay không, điền theo định dạng đối phương yêu cầu.

### Thao tác Git cục bộ

Không cần cài Git, không cần học thuộc lệnh. Mở công cụ lập trình AI của bạn (Cursor, Copilot, Claude Code, Trae đều được), trực tiếp nói chuyện với nó là được. Dưới đây là vài câu cần nói với nó.

Khi biến dự án thành kho Git, nói với Agent: 帮我初始化 Git 仓库。

*Dịch: Giúp tôi khởi tạo kho Git.*

![](image_19.jpg)

Tải kho của người khác xuống, sao chép địa chỉ kho lại, nói với Agent: 帮我把这个仓库克隆到本地 github.com/xxx/xxx。

*Dịch: Giúp tôi clone kho này về máy cục bộ github.com/xxx/xxx.*

Sửa code xong gửi lên, nói với Agent: 提交所有改动，说明是：修复了登录页白屏。

*Dịch: Gửi mọi thay đổi, mô tả là: Đã sửa lỗi trang đăng nhập trắng màn hình.*

Đẩy lên GitHub, nói với Agent: 推送到 GitHub。

*Dịch: Đẩy lên GitHub.*

Kéo bản cập nhật từ xa về, nói với Agent: 拉一下最新代码。

*Dịch: Kéo code mới nhất về một chút.*

Cục bộ đã có code muốn liên kết với kho trống vừa tạo trên GitHub, nói với Agent: 帮我把这个项目关联到 GitHub 上的 xxx 仓库，然后推送上去。

*Dịch: Giúp tôi liên kết dự án này với kho xxx trên GitHub, rồi đẩy lên đó.*

Chỉ sáu câu này. Agent ở hậu trường tự động thực thi mọi thứ, bao gồm khi đẩy lần đầu tự động cấu hình sẵn SSH Key, bạn không cần quan tâm nó cụ thể đã làm gì.

![](image_20.jpg)

### Triển khai đưa lên mạng

Code đẩy lên GitHub xong, làm sao để người khác nhìn thấy tác phẩm của bạn trong trình duyệt. Nói với Agent là được.

Trang HTML tĩnh đi qua GitHub Pages, nói với Agent: 帮我把这个仓库部署到 GitHub Pages。 Ba mươi giây sau Agent cho bạn một địa chỉ công khai dạng tên người dùng của bạn.github.io/tên kho, bất kỳ ai mở ra cũng xem được.

*Dịch: Giúp tôi triển khai kho này lên GitHub Pages.*

Dự án framework frontend kiểu React, Vue, Next.js đi qua Vercel, nói với Agent: 帮我把这个项目部署到 Vercel。 Agent sẽ tự động liên kết kho GitHub, tự động build, tự động cấp một tên miền vercel.app. Sau này mỗi lần git push, Vercel tự động triển khai lại. Gói miễn phí cho dự án cá nhân là đủ dùng.

*Dịch: Giúp tôi triển khai dự án này lên Vercel.*

Blog của chính Lão Vương chính là do GitHub Pages lưu trữ, 1 năm không tốn một xu, tốc độ tải còn nhanh hơn nhiều máy chủ ảo trả phí trong nước.

Thích hợp để đặt: hồ sơ tác phẩm cá nhân, blog, trang tài liệu dự án mã nguồn mở. Không thích hợp: ứng dụng cần cơ sở dữ liệu backend, hệ thống cần đăng nhập đăng ký.

![](image_21.jpg)

### Fork sao chép kho lưu trữ

Cơ chế hợp tác cốt lõi nhất của GitHub chính là hai động tác này. Giảng riêng, vì đây là nền tảng của hợp tác mã nguồn mở.

Vào bất kỳ kho công khai nào, góc trên bên phải có một nút Fork. Nhấp xong, GitHub sẽ sao chép toàn bộ kho một cách đầy đủ thành một bản vào dưới tài khoản của chính bạn, bạn có quyền kiểm soát hoàn toàn đối với bản sao này.

Kho fork ra có thể sửa tùy ý, không ảnh hưởng dự án gốc. Tác giả gốc cập nhật code mới, phía bạn sẽ không tự động đồng bộ, muốn đồng bộ thì nhấp một cái Sync fork.

Khi nào Fork? Muốn đóng góp code cho dự án của người khác, trước tiên Fork về dưới tài khoản của mình, sửa trong bản sao của mình, sửa xong khởi tạo Pull Request xin hợp nhất trở lại dự án gốc. Hoặc muốn dựa trên code của người khác sửa thành một phiên bản của riêng mình.

### Pull Request yêu cầu hợp nhất

PR là bước then chốt của hợp tác mã nguồn mở. Quy trình là:

Trước tiên Fork dự án mục tiêu về dưới tài khoản của mình. Dùng git clone kéo kho Fork của mình về cục bộ. Ở cục bộ sửa code, add, commit, push đẩy lên.

Mở trang GitHub của kho Fork của mình, trên cùng sẽ xuất hiện thanh nhắc màu vàng, hỏi bạn có muốn khởi tạo Compare and pull request hay không. Nhấp xong điền tiêu đề và mô tả, nói rõ mình đã sửa cái gì, vì sao sửa như vậy, rồi nhấp Create pull request.

Gửi xong, người bảo trì dự án gốc sẽ nhận được thông báo. Anh ta đến xem thay đổi code của bạn, có thể để lại lời nhắn bảo bạn sửa vài chỗ, cũng có thể trực tiếp nhấp Merge hợp nhất. Nếu anh ta nhấp hợp nhất, code của bạn liền chính thức đi vào dự án gốc.

![](image_22.jpg)

### Lại nói một số dự án mã nguồn mở

GitHub lưu trữ gần như mọi dự án mã nguồn mở quan trọng trên toàn cầu. Dưới đây liệt kê vài dự án đại diện của các hãng lớn trong nước và cộng đồng. Những dự án này tự thân chính là tài nguyên học tập tốt nhất, mở ra xem cấu trúc code, cách viết README, cách quản lý Issue của chúng, nhanh hơn nhiều so với lật từng bài hướng dẫn một.

Qwen Thông Nghĩa Thiên Vấn của Alibaba, loạt mô hình ngôn ngữ lớn mã nguồn mở của Alibaba, từ 7B đến 72B tham số mở toàn bộ, trên GitHub trọng số mô hình và code huấn luyện đều có thể tải xuống. Địa chỉ:

github.com/QwenLM/Qwen

![](image_23.jpg)

Feishu , công cụ dòng lệnh mã nguồn mở chính thức của Feishu, bao phủ 11 miền nghiệp vụ như tin nhắn, lịch, tài liệu, email, cuộc họp v.v., còn kèm theo 19 AI Agent Skills. Phát hành chưa đầy hai tháng GitHub Star phá mười nghìn.

![](image_24.jpg)

Nói hai cái thú vị.

Mã nguồn đổ bộ Mặt Trăng Apollo 11, mã nguồn gốc của máy tính dẫn đường Apollo 11 năm 1969, 145 nghìn dòng, trên GitHub hơn 30 nghìn Star. Mở kho đó ra, nhìn thấy là tư liệu kỹ thuật tận tay đưa con người lên Mặt Trăng hơn năm mươi năm trước, trong chú thích code thậm chí còn có thể nhìn thấy tiếng lóng tiếng Anh của các kỹ sư thời đó.

Địa chỉ: github.com/chrislgarry/Apollo-11

![](image_25.jpg)

HowToCook, hướng dẫn nấu ăn cho lập trình viên, 80K Star. Kỹ sư Microsoft viết khi cách ly tại nhà, cấu trúc hóa công thức nấu ăn theo tư duy lập trình viên: mỗi món ăn ghi cấp độ khó, nguyên liệu chính xác đến gam, các bước tách thành nhánh điều kiện. Không chứa một dòng code nào, nhưng có thể là kho phi code thực dụng nhất trên GitHub. Địa chỉ:

github.com/Anduin2017/HowToCook

![](image_26.jpg)

English-level-up-tips, 46K Star. Tác giả năm cuối đại học một học kỳ qua 26 môn thi, kỳ thi đại học đề Giang Tô môn tiếng Anh cộng ngữ văn hai môn đứng đầu tỉnh. Cấu trúc 7 lớp từ nhận thức nền tảng đến công cụ AI, mỗi lớp độc lập, chọn mà chép cũng được. Địa chỉ:

github.com/byoungd/English-level-up-tips

Xem những dự án này không cần hiểu hoàn toàn code. Mở mỗi kho trước tiên xem README, hiểu dự án dùng để làm gì. Lại xem cấu trúc file, xem nó được tổ chức thế nào. Nhấp code của vài file cốt lõi xem thử, cảm nhận code của dự án thật trông như thế nào. Việc duyệt xem như vậy tự thân chính là cách học tốt nhất.

Đến bước này, bạn đã có thể đăng ký tài khoản, tìm kiếm dự án, đọc hiểu kho, dùng Git đồng bộ code giữa cục bộ và từ xa, triển khai trang web lên mạng, gửi PR cho dự án mã nguồn mở. Toàn bộ thao tác đủ dùng cho phát triển GitHub đều ở đây.

Còn lại chỉ một việc, mở GitHub, tìm một dự án bạn quan tâm, nhấp vào xem README và cấu trúc file của nó. Lại dùng git clone kéo về cục bộ, sửa chút gì đó, push lên. Đi qua một lần quy trình đầy đủ, những kiến thức này mới là của bạn.
