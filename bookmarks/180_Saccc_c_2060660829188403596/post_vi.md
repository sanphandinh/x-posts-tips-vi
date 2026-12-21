# Vũ khí tối thượng của Codex — skill, biến Codex của bạn từ học sinh tiểu học thành tiến sĩ

- **Tác giả:** Sac (@Saccc_c)
- **Thời gian:** 2026-05-27 11:00:55 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Saccc_c/status/2059484972361056498
- **Loại:** quote-article

> Bài viết được @Saccc_c chia sẻ (quote) ngày 2026-05-30 16:53:21 (Asia/Saigon): https://x.com/Saccc_c/status/2060660829188403596

![Ảnh bìa](image_01.jpg)

Thuật ngữ skill chắc mọi người đều không lạ, nhưng trong Codex App, làm sao dùng skill để nâng giới hạn trên của AI lên vô hạn?

Bài viết này sẽ dùng ngôn ngữ đơn giản nhất để dạy bạn mọi thứ về skill trong Codex App, giúp Codex của bạn tiến hóa hoàn toàn.

Chúng ta sẽ lần lượt giới thiệu các nội dung sau:

1、Cài đặt, sử dụng và đề xuất skill tích hợp sẵn

2、Phương pháp cài đặt skill của bên thứ ba

3、Cách tạo skill thuộc về riêng mình

---

### Một, cài đặt, sử dụng và đề xuất skill tích hợp sẵn

Trước tiên, chúng ta cần hiểu cách cài đặt và sử dụng skill tích hợp sẵn chính thức. Các skill do chính thức cung cấp rất phong phú về chủng loại, mạnh mẽ, và đã có thể đáp ứng phần lớn nhu cầu sử dụng hằng ngày.

1、Hai cách cài đặt: Plugins và Skills

Sau khi vào Codex App, nhấp vào Plugins ở góc trên bên trái để vào chợ tiện ích mở rộng chính thức. Nơi này được chia thành hai phần: Plugins và Skills.

![](image_02.jpg)

Skills là các chỉ dẫn nhiệm vụ có thể tái sử dụng, có thể hiểu là "năng lực chuyên biệt" của Codex. Sau khi cài đặt, khi Codex gặp nhiệm vụ tương ứng, nó sẽ xử lý theo hướng dẫn trong Skill.

Plugins thì có thể hiểu là gói mở rộng năng lực đã được đóng gói sẵn, bên trong thường chứa nhiều Skill, cũng có thể cung cấp thêm năng lực công cụ hoặc kết nối dịch vụ bên thứ ba.

Nói cách khác, cài skill là thêm cho Codex một năng lực cụ thể nào đó; cài Plugin thì giống như cài một lần cả một bộ năng lực trong một tình huống nào đó. Skill chứa trong Plugin cũng sẽ xuất hiện trong trang quản lý Skills, nên bạn cũng có thể hiểu Plugin là một cách cài Skill hàng loạt.

![](image_03.jpg)

Cách cài đặt rất đơn giản: trên trang Plugins hoặc Skills, tìm tên cụ thể, nhấp vào dấu "+" bên cạnh là có thể cài đặt.

![](image_04.jpg)

Đối với việc cài skill, lưu ý sau khi cài xong, nhấp vào nút làm mới ở phía trên là có thể dùng trực tiếp.

![](image_05.jpg)

2、Đề xuất Plugins và Skills hữu ích

1️⃣Plugins

- Thiết yếu cho dân văn phòng đi làm: Documents+Spreadsheets+Presentations. Tương ứng với bộ ba word, excel, ppt, giá trị của chúng không cần nói nhiều

- Thiết yếu cho Vibe Coding: GitHub+Vercel+Supabase. GitHub giúp Codex đọc trực tiếp kho lưu trữ của bạn, xử lý PR và Issue; Vercel dùng để triển khai trang web và ứng dụng; Supabase phụ trách xử lý cơ sở dữ liệu + dịch vụ backend

- Chỉnh sửa video: HyperFrames+Remotion. Hai công cụ chỉnh sửa video hoàn toàn bằng mã, một cái dựa trên html, một cái dựa trên React, đều rất dễ dùng. Tôi đã dùng chúng để làm không ít video hoạt hình, hiệu quả rất đỉnh

- Hai công cụ thao tác thần thánh: Computer use+Chrome. Computer use có thể trực tiếp giúp Codex thao tác các ứng dụng trên máy tính của bạn, Chrome cho phép Codex truy cập trình duyệt bạn đã đăng nhập, dùng để thu thập thông tin, thao tác các trang web đã đăng nhập

2️⃣Skills

Ba skill được cấu hình mặc định nhưng bạn nhất định phải biết:

Image Gen: gọi GPT Image2 để tạo hình ảnh, làm hình tham khảo thiết kế, hình tư liệu đều rất phù hợp

Skill Creator: giúp bạn tạo, cập nhật skill một cách hệ thống

Skill Installer: giúp bạn cài skill từ kho chính thức/bên thứ ba

3、Cách sử dụng trong thực chiến

Sau khi cài xong, có thể gọi plugin và skill bằng hai cách:

1️⃣Gọi tường minh: trực tiếp đưa plugin/skill vào prompt.

Cách gọi plugin là nhập "@" trong ô nhập, ví dụ @github; cách gọi skill là nhập "/" hoặc "$" trong ô nhập, ví dụ $imagegen. Hiệu quả gọi tường minh như sau:

![](image_06.jpg)

2️⃣Gọi ngầm: trực tiếp mô tả nhiệm vụ của bạn, Codex sẽ tự động khớp và gọi plugin/skill phù hợp dựa trên nội dung nhiệm vụ, không cần chỉ định thủ công.

Ví dụ:

> 帮我做一个 Tesla 的宣传片：先生成一张具有科技感的Tesla相关海报作为视频封面，再用动感图表和转场把续航、自动驾驶等核心参数串联成一系列动画，最后以 Logo 酷炫收尾。

> [Bản dịch: Giúp tôi làm một video quảng bá cho Tesla: trước tiên tạo một poster liên quan đến Tesla mang cảm giác công nghệ làm ảnh bìa video, rồi dùng biểu đồ động và hiệu ứng chuyển cảnh để nối các thông số cốt lõi như quãng đường di chuyển, lái tự động thành một loạt hoạt hình, cuối cùng kết thúc ấn tượng bằng Logo.]

Trong trường hợp đã cài skill HyperFrames và ImageGen, Codex sẽ trực tiếp gọi chúng để làm video.

---

### Hai, cài đặt và tải Skill của bên thứ ba

Ngoài skill tích hợp sẵn chính thức, bạn còn có thể cài các skill bên thứ ba hữu ích khác trong Codex App, cách làm cũng rất đơn giản.

Trực tiếp nhập địa chỉ kho GitHub vào ô nhập và bảo Codex giúp bạn cài, Codex sẽ tự động gọi skill skill-installer này để cài đặt.

Mặc định sẽ cài vào thư mục toàn cục, dùng chung cho mọi dự án, ví dụ:

> 帮我安装 <GitHub仓库URL> 这个仓库的 skills

> [Bản dịch: Giúp tôi cài skills của kho <GitHub仓库URL> này]

Nếu bạn chỉ muốn dùng trong một dự án nào đó, hãy dùng cách cài ở cấp dự án, bảo Codex cài vào thư mục dự án, ví dụ:

> 帮我安装 <GitHub仓库URL> 这个仓库的 skills到当前工作目录下

> [Bản dịch: Giúp tôi cài skills của kho <GitHub仓库URL> này vào thư mục làm việc hiện tại]

Lưu ý: nếu sau khi cài không dùng được skill, có thể khởi động lại Codex App để làm mới và tải lại.

---

### Ba, cách tạo skill của riêng mình

Bạn có thể tùy chỉnh skill của mình bằng hai cách.

Cách một: dùng skill-creator để tạo

Trực tiếp dùng skill tích hợp sẵn skill-creator này để tạo, Codex sẽ hỏi bạn nội dung cụ thể của skill, thời điểm kích hoạt, và sau khi hiểu đầy đủ nhu cầu sẽ tạo cho bạn tệp Skill.md hoàn chỉnh.

![](image_07.jpg)

Ví dụ bạn muốn tạo một skill chọn chủ đề, bạn có thể nhập như sau:

> 用 $skill-creator 帮我创建一个 X 选题 Skill。激活后，系统自动结合我的账号定位与近期热点，并根据当前输入内容，结构化推荐 5 个选题方向，并阐明各选题的差异化切入角度。

> [Bản dịch: Dùng $skill-creator giúp tôi tạo một Skill chọn chủ đề cho X. Sau khi kích hoạt, hệ thống tự động kết hợp định vị tài khoản của tôi với các điểm nóng gần đây, và dựa trên nội dung nhập hiện tại, đề xuất có cấu trúc 5 hướng chủ đề, đồng thời làm rõ góc tiếp cận khác biệt của mỗi chủ đề.]

Cách hai: chắt lọc skill từ các cuộc trò chuyện và thực hành trong quá khứ

Đây là cách tôi đề xuất hơn.

Sau khi bạn dùng Codex một thời gian, chắc chắn sẽ tích lũy được một số cách làm việc hiệu quả. Ví dụ một nhiệm vụ nào đó bạn lặp lại dùng cùng một quy trình và đạt hiệu quả tốt; hoặc trong một quy trình làm việc, bạn thường xuyên sửa chữa một số cách làm của Codex. Những điều này đều có thể lắng đọng thành Skill.

Hơn nữa vì các quy trình này đã được kiểm chứng thực tế, chứa đựng những cái bẫy bạn đã vấp và những cách làm đã sửa, Skill chắt lọc ra thường ổn định và hiệu quả hơn so với tạo từ đầu.

Ví dụ gần đây tôi vẫn luôn thực hành quy trình dùng HyperFrames tạo video bằng mã này, một số quy trình làm việc có thể tái sử dụng có thể chắt lọc thành skill:

> 我们在这个项目里做了很多 HyperFrames 视频动画，帮我把其中可复用的通用流程提炼成一个 Skill，包括动画制作、常见报错的处理方法等。

> [Bản dịch: Chúng ta đã làm rất nhiều video hoạt hình HyperFrames trong dự án này, giúp tôi chắt lọc quy trình chung có thể tái sử dụng trong đó thành một Skill, bao gồm cách làm hoạt hình, phương pháp xử lý các lỗi thường gặp, v.v.]
