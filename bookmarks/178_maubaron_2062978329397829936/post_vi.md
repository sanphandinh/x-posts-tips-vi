# Cách đạt 100 nghìn người đăng ký YouTube trong 3 giờ (Hướng dẫn đầy đủ)

- **Tác giả:** Mau Baron (@maubaron)
- **Thời gian:** 2026-06-06 02:22:16 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/maubaron/status/2062978329397829936
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Kênh YouTube của chúng tôi có 125 nghìn người đăng ký và chúng tôi chưa bao giờ tự làm hay tải lên một video nào. Đây là một hệ thống hoàn toàn tự động.

Chính chiến lược này đã biến chúng tôi thành những founder app đầu tiên trên thế giới nhận được YouTube Play Button chỉ từ tổng cộng 3 giờ làm việc.

![](image_02.jpg)

Làm việc này về cơ bản là miễn phí và là một trong những chiến lược marketing tự động đã được chứng minh duy nhất. Tất cả những gì nó cần chỉ là hai thứ:

Claude và [Post Bridge](https://www.post-bridge.com/)

Bạn thực sự không cần bất cứ thứ gì khác. Claude sẽ giúp bạn làm video và Post Bridge sẽ lên lịch cho bạn.

(Chúng tôi chưa bao giờ thử bất kỳ công cụ lên lịch nào khác ngoài công cụ này. Việc lên lịch có thể rắc rối vì shadow ban nên tốt nhất hãy dùng công cụ đã được chứng minh mà chúng tôi đã dùng)

![](image_03.jpg)

Để làm rõ, đây không nên là chiến lược phân phối chính của bạn. Chúng tôi chạy nhiều hình thức marketing khác bên cạnh kênh YouTube của mình.

Nhưng video quá dễ làm và tiềm năng tăng trưởng quá tốt đến mức sẽ là ngu ngốc nếu không cho chiến lược này chạy. Chúng tôi có lẽ nhận được khoảng 100 lượt tải xuống/ngày chỉ từ hệ thống tự động hóa YouTube của mình.

Hệ thống chỉ gồm 3 bước đơn giản:

1. Thu thập và tải xuống các video viral từ các kênh YouTube khác

1. Chỉnh sửa một video nhanh 7 giây và ghép nó vào mọi hook bạn đã thu thập

1. Lên lịch nội dung lên kênh YouTube của bạn (chúng ta sẽ nói về ig và tt)

---

## 1. Tìm các hook viral của bạn và thu thập chúng

Đừng nghĩ quá nhiều, chỉ cân nhắc các kênh có hơn 20 triệu người đăng ký vì bạn cần một khán giả đủ lớn để người dùng của bạn cũng đăng ký họ hoặc ít nhất sẽ thấy video thú vị.

Ví dụ tuyệt vời là: ZackD Films và MrBeast Shorts

Tôi thích dùng video của ZackD làm hook, anh ấy liên tục đạt hàng triệu lượt xem mỗi bài đăng và khả năng cao người dùng của bạn đang xem chúng.

Dù creator là ai, bạn phải đảm bảo video mang cảm giác brainrot đối với người dùng. Đây là một phần của cú sốc khiến những video này hiệu quả.

![](image_04.jpg)

Khi bạn đã có kênh của mình, bạn sẽ thu thập video bằng Claude, ở cuối bài viết này có một video hướng dẫn từng bước nhưng đây là prompt bạn sẽ dùng:

I need you to write a Python script that downloads the first 3 seconds from the most recent 300 videos on a YouTube Shorts channel.

Important

- Use `yt-dlp` from Python.

- Use `ffmpeg` to trim each video to only the first 3 seconds.

- Do not download the full video if there is a way to avoid it. If full download is unavoidable, delete the full file after creating the 3-second clip.

- Save all clips into a folder called `hooks`.

- Name the files in order: `hook_001.mp4`, `hook_002.mp4`, `hook_003.mp4`, etc.

- The output clips should be vertical MP4 files if possible.

- The script should handle errors gracefully. If one video fails, skip it and continue.

- Create a `failed_downloads.txt` file with the URLs that failed.

- Create a `downloaded_urls.txt` file with every URL that was successfully processed.

- Avoid downloading duplicates.

- Print progress in the terminal, for example: `Downloading 34/300`.

Input:

I will provide the URL of the YouTube Shorts channel or the first video from the channel.

Task:

1. If I provide a video URL, detect the channel from that video.

2. Get the most recent 300 video URLs from that channel.

3. Download only the first 3 seconds of each video.

4. Save the clips to the `hooks` folder.

5. Make the script easy to run from the terminal.

Before writing the script, tell me what dependencies I need to install and the exact install commands.

Then write the complete Python script and run it.

[Bản dịch prompt trên:

Tôi cần bạn viết một script Python tải xuống 3 giây đầu tiên từ 300 video gần nhất trên một kênh YouTube Shorts.

Quan trọng

- Dùng `yt-dlp` từ Python.

- Dùng `ffmpeg` để cắt mỗi video chỉ còn 3 giây đầu tiên.

- Đừng tải toàn bộ video nếu có cách tránh. Nếu không tránh được việc tải toàn bộ, hãy xóa tệp đầy đủ sau khi tạo clip 3 giây.

- Lưu mọi clip vào một thư mục tên là `hooks`.

- Đặt tên tệp theo thứ tự: `hook_001.mp4`, `hook_002.mp4`, `hook_003.mp4`, v.v.

- Các clip đầu ra nên là tệp MP4 dọc nếu có thể.

- Script nên xử lý lỗi một cách nhẹ nhàng. Nếu một video thất bại, bỏ qua nó và tiếp tục.

- Tạo một tệp `failed_downloads.txt` chứa các URL thất bại.

- Tạo một tệp `downloaded_urls.txt` chứa mọi URL đã được xử lý thành công.

- Tránh tải trùng lặp.

- In tiến độ trong terminal, ví dụ: `Downloading 34/300`.

Đầu vào:

Tôi sẽ cung cấp URL của kênh YouTube Shorts hoặc video đầu tiên từ kênh.

Nhiệm vụ:

1. Nếu tôi cung cấp URL video, hãy phát hiện kênh từ video đó.

2. Lấy 300 URL video gần nhất từ kênh đó.

3. Chỉ tải 3 giây đầu tiên của mỗi video.

4. Lưu các clip vào thư mục `hooks`.

5. Làm cho script dễ chạy từ terminal.

Trước khi viết script, hãy cho tôi biết tôi cần cài những dependency nào và các lệnh cài đặt chính xác.

Sau đó viết script Python hoàn chỉnh và chạy nó.]

---

Prompt này sẽ thu thập 300 video cuối cùng của kênh và lưu 3 giây đầu tiên của các video vào một thư mục.

## 2. Chỉnh sửa một video nhanh 7 giây và ghép nó vào mọi hook bạn đã thu thập

Dùng trình chỉnh sửa tùy chọn của bạn (tôi đề xuất CapCut), bạn sẽ tạo một clip CTA nhỏ mà Claude sẽ ghép vào hook.

Trong trường hợp của chúng tôi, chúng tôi chỉ lấy một số hình ảnh từ Pinterest và thêm một số hiệu ứng chuyển cảnh và hiệu ứng.

Hãy đảm bảo bạn đang dùng một bài hát viral dễ nhận biết phù hợp với clip CTA của bạn.

Đừng làm phức tạp quá, chúng tôi đã dùng đúng cùng một CTA từ đầu kênh và đã đạt hơn 10 triệu tổng lượt xem.

![](image_05.jpg)

Đây là CTA của chúng tôi trông như thế nào:

[![Video](image_06.jpg)](https://x.com/maubaron/status/2062978329397829936)

*Video — bấm vào ảnh để xem trên X.*

Khi bạn đã tạo video của mình, giờ là lúc quay lại Claude Code và bảo nó ghép cùng một CTA vào mỗi clip

Đây là prompt tôi đã dùng:

I need you to write a Python script that takes one CTA video and attaches it to the end of every hook video inside a folder.

Input:

- Hook videos folder path: [PASTE HOOK VIDEOS FOLDER PATH HERE]

- CTA video path: [PASTE CTA VIDEO PATH HERE]

- Output folder path: [PASTE OUTPUT FOLDER PATH HERE]

Task:

For every video inside the hook videos folder:

1. Take the hook video.

2. Attach the CTA video immediately after it.

3. Export the stitched video into the output folder.

4. Keep the videos in the same order as the input folder.

5. Use clear sequential naming for the final exports.

Example:

- First hook video + CTA video → `final_001.mp4`

- Second hook video + CTA video → `final_002.mp4`

- Third hook video + CTA video → `final_003.mp4`

Important requirements:

- Use Python and `ffmpeg`.

- Make sure all final videos are valid MP4 files.

- Make the final videos vertical format, ideally 1080x1920.

- Make sure the hook and CTA video are compatible before stitching.

- If needed, re-encode both videos so they have the same:

  - resolution

  - frame rate

  - audio sample rate

  - video codec

  - audio codec

- Preserve the audio from both the hook and the CTA.

- Do not add any pause, gap, fade, transition, watermark, or extra edit between the hook and CTA.

- If one hook fails, skip it and continue with the rest.

- Create a failure log with any hook videos that failed.

- Create a success log with every final video that was created.

- Print progress in the terminal, for example: `Processing 34/300`.

- Avoid overwriting existing final videos unless I explicitly set an overwrite option to true.

- Make the script easy to run from the terminal with command-line arguments.

Before writing the script:

1. Tell me the dependencies I need.

2. Give me the exact install commands.

3. Then write the complete Python script.

4. Finally, run the script yourself when everything is ready.

[Bản dịch prompt trên:

Tôi cần bạn viết một script Python lấy một video CTA và gắn nó vào cuối mọi video hook bên trong một thư mục.

Đầu vào:

- Đường dẫn thư mục video hook: [PASTE HOOK VIDEOS FOLDER PATH HERE]

- Đường dẫn video CTA: [PASTE CTA VIDEO PATH HERE]

- Đường dẫn thư mục đầu ra: [PASTE OUTPUT FOLDER PATH HERE]

Nhiệm vụ:

Đối với mọi video bên trong thư mục video hook:

1. Lấy video hook.

2. Gắn video CTA ngay sau nó.

3. Xuất video đã ghép vào thư mục đầu ra.

4. Giữ các video theo cùng thứ tự như thư mục đầu vào.

5. Dùng cách đặt tên tuần tự rõ ràng cho các bản xuất cuối cùng.

Ví dụ:

- Video hook đầu tiên + video CTA → `final_001.mp4`

- Video hook thứ hai + video CTA → `final_002.mp4`

- Video hook thứ ba + video CTA → `final_003.mp4`

Yêu cầu quan trọng:

- Dùng Python và `ffmpeg`.

- Đảm bảo mọi video cuối cùng là tệp MP4 hợp lệ.

- Làm các video cuối cùng ở định dạng dọc, lý tưởng là 1080x1920.

- Đảm bảo video hook và CTA tương thích trước khi ghép.

- Nếu cần, mã hóa lại cả hai video để chúng có cùng:

  - độ phân giải

  - tốc độ khung hình

  - tần số lấy mẫu âm thanh

  - codec video

  - codec âm thanh

- Giữ lại âm thanh từ cả hook và CTA.

- Đừng thêm bất kỳ khoảng dừng, khoảng trống, hiệu ứng mờ dần, chuyển cảnh, hình mờ hay chỉnh sửa bổ sung nào giữa hook và CTA.

- Nếu một hook thất bại, bỏ qua nó và tiếp tục với phần còn lại.

- Tạo nhật ký thất bại chứa mọi video hook đã thất bại.

- Tạo nhật ký thành công chứa mọi video cuối cùng đã được tạo.

- In tiến độ trong terminal, ví dụ: `Processing 34/300`.

- Tránh ghi đè các video cuối cùng hiện có trừ khi tôi đặt rõ ràng tùy chọn ghi đè thành true.

- Làm cho script dễ chạy từ terminal bằng các đối số dòng lệnh.

Trước khi viết script:

1. Cho tôi biết các dependency tôi cần.

2. Cho tôi các lệnh cài đặt chính xác.

3. Sau đó viết script Python hoàn chỉnh.

4. Cuối cùng, tự chạy script khi mọi thứ đã sẵn sàng.]

## 3. Lên lịch nội dung

Như tôi đã đề cập trước đó, chúng tôi đã dùng [Post Bridge](https://www.post-bridge.com/) từ đầu kênh YouTube của mình.

Bạn có thể chọn lên lịch nội dung qua bảng điều khiển, hoặc chỉ lấy một khóa API rồi đưa cho Claude và để nó lên lịch.

Post Bridge thực sự sẽ cho phép bạn lên lịch hàng loạt, đó là cách chúng tôi đã dùng trong phần lớn lịch sử kênh của mình, nhưng với 700 video gần nhất chúng tôi lên lịch, chúng tôi thực sự chỉ dùng API và để nó chạy qua đêm.

Giai đoạn khởi động (warm up) cho YouTube có thể hơi rắc rối nên tôi khuyên không nên lên lịch ngay từ ngày đầu. Đây là những gì bạn cần làm thay vào đó:

1. Tạo một tài khoản hoàn toàn mới và khởi động nó trong 30 phút. Trong giai đoạn khởi động, bạn cần đảm bảo đang xem video trong ngách của mình, sau 5 phút đầu tiên, tắt ứng dụng và mở lại. Điều này buộc thuật toán cập nhật và sẽ giúp bạn khởi động tài khoản nhanh hơn.

1. Làm 10 bài đăng đầu tiên của bạn thủ công, tôi đề xuất bắt đầu với 1-2 bài đăng mỗi ngày, không hơn thế.

1. Sau 5-10 ngày, lên lịch càng nhiều nội dung càng tốt với tối đa 5 video mỗi ngày. Cố gắng thu thập càng nhiều video càng tốt, nhắm tới hơn 1.000, rồi lên lịch tất cả. Đây là đòn bẩy thực sự của chiến lược này, bạn làm một lần rồi quên đi.

Nếu trong quá trình này bạn phát hiện YouTube đã shadow ban bạn, hãy tiếp tục đăng ít nhất 10 ngày nữa. Chúng tôi thực sự đã bị shadow ban gần một tháng, nhưng vì chúng tôi quên mất kênh nên không bao giờ nhận ra cho đến khi lượt xem đã trở lại bình thường.

Nếu bạn cũng muốn tải nội dung lên ig và tt, tôi đề xuất gửi chúng dưới dạng bản nháp rồi tải lên thủ công. Hầu hết các tài khoản tự động của chúng tôi trên những nền tảng đó đều đã bị shadow ban

## Hướng dẫn từng bước:

[![Video](image_07.jpg)](https://x.com/maubaron/status/2062978329397829936)

*Video — bấm vào ảnh để xem trên X.*

---

Đây chính xác là hệ thống đã mang lại cho chúng tôi YouTube Play Button chỉ với 3 giờ tổng công việc.

Hãy nhớ chỉ coi đây là một phần của chiến lược phân phối của bạn, nhưng vì video quá dễ làm nên đáng để cho nó chạy ở chế độ nền.
