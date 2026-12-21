# Chúng tôi đạt 7 triệu lượt xem trên YouTube với nội dung hoàn toàn tự động

- **Tác giả:** Mau Baron (@maubaron)
- **Thời gian:** 2026-03-09 01:43:49 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/maubaron/status/2030716132093460742
- **Loại:** quote-article

> Bài viết được @mdnlabs chia sẻ (quote) ngày 2026-03-09 07:45:57 (Asia/Saigon): https://x.com/mdnlabs/status/2030807267755294988

![Ảnh bìa](image_01.jpg)

Kênh YouTube của chúng tôi hiện có 61k người đăng ký và chúng tôi chưa từng tự đăng hay tự làm bất kỳ bài đăng nào. Mọi thứ đều hoàn toàn tự động.

![](image_02.jpg)

@ErnestoSOFTWARE và tôi chỉ mất 10 phút để tạo 700 bài đăng, và tôi sắp chỉ cho bạn chính xác cách bạn cũng có thể làm được điều này.

Đây không nên là chiến lược phân phối chính của bạn, nhưng, các video này dễ làm đến mức vẫn đáng để đưa vào như MỘT PHẦN trong chiến lược của bạn trên con đường tìm kiếm sự thống trị toàn bộ thị trường.

Định dạng này rất đơn giản: dùng các video viral quen thuộc làm hook (đoạn mở đầu gây chú ý) rồi ghép một CTA (lời kêu gọi hành động) trực tiếp vào video, đây là một ví dụ:

[![Video](image_03.jpg)](https://x.com/maubaron/status/2030716132093460742)

*Video — bấm vào ảnh để xem trên X.*

Thật sự chỉ đơn giản vậy thôi, các hook có thể lấy từ bất kỳ nhà sáng tạo viral nào, trong ví dụ này chúng tôi dùng hook từ ZackD Films.

---

### Bước #1: Tìm các hook viral của bạn

Đây là phần quan trọng nhất của toàn bộ quy trình. Hãy dành thời gian tìm các nhà sáng tạo có số liệu tốt, lý tưởng nhất là người dùng của bạn thường xuyên xem những video này.

Đây là lý do tôi thích các video của ZackD, anh ấy liên tục đạt hàng triệu lượt xem cho mỗi bài đăng và rất có thể đối tượng mục tiêu của bạn cũng đang xem chúng.

Dù nhà sáng tạo là ai, bạn cũng phải đảm bảo video mang lại cảm giác brainrot [nội dung gây nghiện, xem không dứt được] cho người dùng. Đây là một phần của cú sốc khiến những video này hiệu quả.

Trong bài viết này tôi sẽ chỉ dùng các video của ZackD.

### Bước #2: Tạo đoạn clip CTA cho ứng dụng của bạn

Dùng trình chỉnh sửa tùy chọn của bạn, bạn sẽ tạo một đoạn clip CTA nhỏ để sau đó ghép vào hook.

Trong trường hợp của chúng tôi, chúng tôi chỉ lấy một số hình ảnh từ Pinterest và dùng CapCut để thêm một số hiệu ứng chuyển cảnh và hiệu ứng.

Hãy đảm bảo bạn dùng một bài hát viral dễ nhận biết, phù hợp với đoạn clip CTA của bạn.

Đây là một video hướng dẫn ngắn về cách tạo đoạn clip này:

[![Video](image_04.jpg)](https://x.com/maubaron/status/2030716132093460742)

*Video — bấm vào ảnh để xem trên X.*

### Bước #3: Cào dữ liệu và ghép mọi thứ lại với nhau bằng Python:

Sau khi bạn đã xác định được nhà sáng tạo mà bạn muốn lấy hook và đã chỉnh sửa xong đoạn clip nhỏ của mình, giờ bạn đã sẵn sàng tạo một script sẽ cào các video từ YouTube rồi ghép chúng lại với nhau.

Bạn có thể làm việc này đơn giản hay phức tạp tùy ý, thực tế đây có thể là một agent OpenClaw làm mọi thứ cho bạn.

Nhưng tôi muốn nói về những điều cơ bản trước, rồi sau đó bạn có thể tiến xa hơn và tự biến nó thành một agent nếu muốn.

Việc tạo trình cào dữ liệu (scraper) đơn giản như tạo một môi trường ảo Python mới và bảo Claude Code tạo scraper cho bạn.

Về cơ bản, bạn muốn bảo Claude dùng một trình duyệt headless (không giao diện) để cào video khi được cung cấp URL của một nhà sáng tạo

Đây là một hướng dẫn ngắn về cách tạo script này với Claude:

[![Video](image_05.jpg)](https://x.com/maubaron/status/2030716132093460742)

*Video — bấm vào ảnh để xem trên X.*

Và đây là CHÍNH XÁC prompt kiểu người nguyên thủy mà tôi đã dùng trong video:

> Hey Claude, I need you to create for me a scraper that uses a headless browser to download the YouTube Shorts videos from a given creator and then scroll down and download the next one and then scroll down and down on the next video and so on and so forth for ten times for ten different videos. The way this is going to work is I'm going to provide to you the link of a certain YouTube profile and then you're going to start downloading the videos from that creator. The link is going to be to their YouTube Shorts and again I just want to scrape each video one by one for ten different times, okay.

> [Bản dịch] Này Claude, tôi cần bạn tạo cho tôi một scraper dùng trình duyệt headless để tải các video YouTube Shorts từ một nhà sáng tạo cho trước, rồi cuộn xuống và tải video tiếp theo, rồi cuộn xuống và xuống nữa ở video tiếp theo, cứ thế mười lần cho mười video khác nhau. Cách hoạt động sẽ là: tôi sẽ cung cấp cho bạn liên kết tới một hồ sơ YouTube nhất định, rồi bạn sẽ bắt đầu tải các video từ nhà sáng tạo đó. Liên kết sẽ dẫn tới YouTube Shorts của họ và một lần nữa, tôi chỉ muốn cào từng video một, mười lần khác nhau, được chứ.

Sau khi cào xong tất cả các video bạn muốn, giờ là lúc ghép chúng lại thành một video duy nhất mà sau đó bạn sẽ lên lịch đăng lên TikTok

Một lần nữa, đây chỉ là việc bảo Claude Code làm cho bạn, không cần làm phức tạp chút nào.

Đây là cách làm:

[![Video](image_06.jpg)](https://x.com/maubaron/status/2030716132093460742)

*Video — bấm vào ảnh để xem trên X.*

Đây là CHÍNH XÁC prompt kiểu người nguyên thủy mà tôi đã dùng:

> Hey Claude! Now I need you to create a script and to run it that grabs the first three seconds of the YouTube videos that you just downloaded. In the downloads folder you're going to grab only the first three seconds and then immediately after you want to stitch the video titled CTAvideo.mp4 found in the same folder you're on. You're going to show the YouTube video for the first three seconds and then switch to CTA Video. You're going to do the same thing for each one of the videos, grabbing always the same CTA video. Go!

> [Bản dịch] Này Claude! Giờ tôi cần bạn tạo một script và chạy nó, script này lấy ba giây đầu tiên của các video YouTube mà bạn vừa tải xuống. Trong thư mục tải xuống, bạn sẽ chỉ lấy ba giây đầu tiên, rồi ngay sau đó bạn ghép video có tên CTAvideo.mp4 nằm trong cùng thư mục bạn đang ở. Bạn sẽ hiển thị video YouTube trong ba giây đầu tiên rồi chuyển sang Video CTA. Bạn sẽ làm điều tương tự với từng video, luôn lấy cùng một video CTA. Làm đi!

---

Một khi đã tạo xong các video, tất cả những gì bạn cần làm là lên lịch đăng chúng bằng công cụ tùy chọn của bạn.

Chúng tôi dùng post bridge của @jackfriks nhưng bất kỳ công cụ nào cũng được. YouTube hơi khó tính nên tôi khuyên bạn nên đăng thủ công trong tuần đầu tiên trước khi tự động hóa hoàn toàn.

Nói vậy thôi, chúng tôi đã tải lên qua một công cụ lên lịch ngay từ ngày đầu tiên nhưng chúng tôi bị shadow ban (hạn chế hiển thị ngầm) nhiều lần trong quá trình này và phải mất nhiều tuần mới thoát ra được.

Vậy là xong, giờ bạn đã biết cách tạo một hệ thống hoàn chỉnh giúp bạn tạo hàng trăm video chỉ trong vài phút theo đúng nghĩa đen.
