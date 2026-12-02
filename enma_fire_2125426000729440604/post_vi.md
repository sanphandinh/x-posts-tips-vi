# Cách để AI livestream trên TikTok và kiếm doanh thu quảng cáo

- **Tác giả:** えんま (@enma_fire)
- **Thời gian:** 2026-11-25 10:07:01 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/enma_fire/status/2125426000729440604
- **ID:** 2125426000729440604
- **Tương tác (lúc tải):** likes: 84, reposts: 5, replies: 2, quotes: 1, bookmarks: 270, impressions: 135,623
- **Loại:** X Article
- **Tiêu đề gốc:** AIにTikTokライブさせて広告収益を得る方法
- **Tiêu đề dịch:** Cách để AI livestream trên TikTok và kiếm doanh thu quảng cáo
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc bằng tiếng Nhật. Một số đoạn prompt/lệnh trong bản `plain_text` của X Article bị trống (chỉ còn chỗ trống sau câu “hãy dùng đoạn văn này”), nên không dịch được những phần bị thiếu đó.

## Tóm tắt (tiếng Việt)

Hướng dẫn để nhân vật nữ ảo do AI điều khiển livestream trên TikTok nhằm kiếm doanh thu quảng cáo: tạo video khuôn mặt, cài bộ công cụ trên máy, viết luật tính cách và cách trả lời, rồi đưa bình luận vào luồng phát.

## Nội dung bài (bản dịch đầy đủ)

Trước hết hãy xem cái này 👇

Bây giờ, một cô gái AI
vừa trả lời bình luận
vừa tự phát livestream.
Nhân vật trên màn hình nhìn comment,
nói chuyện, miệng còn cử động khớp luôn.
Đỉnh quá phải không????
Cách làm gồm 4 bước này 👇
1. Chuẩn bị video dùng làm khuôn mặt
2. Cài bộ công cụ điều khiển vào máy tính
3. Viết tính cách và luật trả lời
4. Đưa lên luồng phát, rồi truyền comment vào
Làm đúng thứ tự này
thì các bạn cũng chạy được tương tự.
1. Tạo ảnh khuôn mặt rồi biến thành video
Việc đầu tiên cần chuẩn bị
là khuôn mặt sẽ hiện trên màn hình.
Trước hết, dùng ChatGPT
để tạo ảnh khuôn mặt.

Mở màn hình tạo ảnh,
rồi ném nguyên văn đoạn này vào 👇

*(Trong bản plain_text gốc, nội dung prompt bị trống.)*

Hãy lưu lại 1 tấm ưng ý.
Tiếp theo, biến tấm ảnh đó thành video.
Công cụ dùng là Kling.

https://kling.ai/
Mở màn hình tạo video từ ảnh,
rồi nạp tấm ảnh lúc nãy.
Đặt cùng một tấm ảnh
vào khung hình đầu và khung hình cuối.
Độ dài 10 giây là được.
Đoạn văn ném vào là cái này 👇

*(Trong bản plain_text gốc, nội dung prompt bị trống.)*

Khi ra được thì lưu video lại.
Chỉnh cho khớp chuyển động chính thức,
chuẩn 25fps.
FFmpeg cài từ đây 👇
https://ffmpeg.org
Lệnh chỉnh là 👇

*(Trong bản plain_text gốc, lệnh bị trống.)*

File `face.mp4` làm được
sẽ là khuôn mặt khi livestream.
2. Cài bộ công cụ điều khiển vào máy tính
Công cụ dùng là LiveTalking.
Từ lip-sync đến cách xuất hình,
có đủ một bộ.
Hãy làm trên máy tính
có card đồ họa NVIDIA.
Nếu dùng wav2lip, trang chính thức
ghi là từ RTX 3060 trở lên.
Trước hết, cài phần mềm phát sóng OBS
từ đây 👇
https://obsproject.com/ja/download
Cài xong, mở OBS một lần,
rồi đóng lại là được.
Camera ảo sẽ được đăng ký.
Tiếp theo, cài phần chính.
Repository 👇
https://github.com/lipku/LiveTalking
Cách xuất camera ảo
https://doc.livetalking.ai/docs/virtualcam/
Tạo môi trường thì làm đúng hướng dẫn chính thức.
https://docs.conda.io/en/latest/miniconda.html
Cài xong, hãy chạy lần lượt từ trên xuống 👇

*(Trong bản plain_text gốc, các lệnh cài đặt bị trống.)*

Nếu bản CUDA không phải 12.8,
hãy kiểm tra bằng nvidia-smi
rồi làm theo cách cài chính thức 👇
https://pytorch.org/get-started/previous-versions
Model thì tải từ Google Drive.
https://drive.google.com/drive/folders/1FOC_MD6wdogyyX_7V1d4NDIO7P9NlSAJ?usp=sharing
Đặt `wav2lip256.pth`
vào `models/`,
rồi đổi tên.
Tên mới là cái này 👇

*(Trong bản plain_text gốc, tên file mới bị trống.)*

File `s3fd.pth` thì để vào chỗ này 👇

*(Trong bản plain_text gốc, đường dẫn bị trống.)*

File nén khuôn mặt mẫu
hãy giải nén, rồi cả thư mục
đưa vào `data/avatars/`.
Tên file là cái này 👇

*(Trong bản plain_text gốc, tên file bị trống.)*

Dùng video vừa làm lúc nãy
để tạo hình tượng (avatar).
Hãy chạy cái này 👇

*(Trong bản plain_text gốc, lệnh bị trống.)*

Giữ `img_size` là 256.
File ra sẽ nằm
trong `data/avatars`.
Phần “đầu” để trả lời comment
dùng Qwen của DashScope,
đúng như hướng dẫn chính thức.
API key
lấy tại đây 👇
https://bailian.console.aliyun.com/
Key lấy được thì đừng dán vào chat,
hãy ghi vào file `.env`.

*(Trong bản plain_text gốc, ví dụ nội dung .env bị trống.)*

Tới đây là xong phần cài đặt.
3. Viết sẵn tính cách và luật trả lời
Tiếp theo, quyết định tính cách của nhân vật.
Cài đặt mặc định của bản chính thức
là một trợ lý kiến thức ngắn.
Hãy đổi chỗ này thành nhân thiết (persona) của nhân vật livestream.
Chỗ sửa là `llm.py`.
Đoạn văn `system`
hãy thay bằng cái này 👇

*(Trong bản plain_text gốc, prompt system bị trống.)*

Luật trả lời cũng
hãy thêm vào cùng chỗ 👇

*(Trong bản plain_text gốc, luật trả lời bị trống.)*

Tên có thể để nguyên là Hina (ひな),
hoặc đổi thành tên các bạn thích cũng được.
Muốn đổi giọng điệu
thì sửa cùng chỗ đó là đủ.
Giọng nói thì dùng Edge TTS
có sẵn từ đầu.
Nếu muốn giọng tiếng Nhật,
hãy chỉ định cái này 👇

*(Trong bản plain_text gốc, mã giọng TTS bị trống.)*

Khởi động 👇

*(Trong bản plain_text gốc, lệnh khởi động bị trống.)*

Nếu muốn thử trước bằng khuôn mặt mẫu,
hãy đổi chỉ định thành cái này 👇

*(Trong bản plain_text gốc, tham số bị trống.)*

Khởi động được rồi thì mở trình duyệt
vào trang này.
http://localhost:8010/virtualcam.html
Gõ chữ vào đây rồi gửi
là nhân vật sẽ nói luôn.
Các bạn có thể kiểm tra tới mức
miệng cử động tại đây.
Hãy cho đọc thử
một câu ngắn trước.
Nếu nhân vật trên màn hình há miệng
và cử động cùng lúc với tiếng nói là OK.
4. Đưa lên luồng phát và truyền comment
Hình ảnh được xuất từ camera ảo.
Mở OBS,
thêm nguồn.
Nguồn cần thêm là
“Video Capture Device” (thiết bị bắt hình).
Phần âm thanh thì để
bắt tiếng từ máy tính.
Ở một góc màn hình,
hãy để dòng chữ
“Phát sóng bằng AI”.
Livestream YouTube
tạo được từ đây 👇
https://studio.youtube.com
Khi tạo buổi phát,
phần sử dụng AI hãy chọn “Có”.
Nối từ OBS sang YouTube,
rồi bắt đầu phát.
Từ đây mới là phần chính.
Ô nhập trên màn hình
sẽ đọc nguyên lời các bạn viết.
Khi muốn cho đọc một câu nối mạch,
dùng cách này là đủ.
Khi muốn cho trả lời comment,
hãy gửi bằng kiểu `chat`.
`sessionid` là 0.
Nếu dùng terminal thì như này 👇
Sao chép

```
curl -X POST http://localhost:8010/human \
  -H "Content-Type: application/json" \
  -d "{\"sessionid\":\"0\",\"type\":\"chat\",\"text\":\"ひなさん、はじめまして\"}"
```

> Bản dịch phần chữ trong lệnh: `ひなさん、はじめまして` = “Hina-san, rất vui được gặp bạn.”

Nếu muốn gửi nhiều lần, cũng có thể dùng cái này 👇
Sao chép

```
import requests

comment = input("コメント: ")
requests.post(
    "http://localhost:8010/human",
    json={
        "sessionid": "0",
        "type": "chat",
        "text": comment,
    },
)
```

> Bản dịch: `コメント:` = “Bình luận:”. Đoạn mã gửi bình luận người dùng nhập vào endpoint local, không dịch phần mã.

Vừa phát vừa nhìn chat,
comment nào tới thì ném vào đây.
Không cần tự nghĩ câu trả lời.
Khi truyền comment vào,
“cái đầu” sẽ viết câu,
phát ra tiếng, miệng cử động.
Màn hình livestream
cứ thế chạy suốt.
Dễ quá ha?? w
Tóm tắt nhanh thì
việc cần làm chỉ có vậy.
✅ Tạo ảnh khuôn mặt, rồi biến thành video
✅ Cài một bộ công cụ, viết nhân thiết
✅ Đưa lên luồng phát, truyền comment vào
Mỗi lần có comment,
nhân vật trên màn hình sẽ trả lời.
Không cần tự quay,
vẫn làm được nhân vật trên màn hình.
Phần trả lời thì giao trước được.
Điểm này mới là lớn.
Lần này mình xin dừng ở đây.
Vậy nhé!

## Media

- `image_01.jpg` (ảnh): https://pbs.twimg.com/media/HX8Hp4hbsAAmZ45.jpg?name=orig
- `video_02.mp4` (video, ~6,4 MB, được đưa vào repo): https://video.twimg.com/amplify_video/2125420124228538368/vid/avc1/718x1280/bWCikkCyYs36TOK5.mp4
- `video_02_thumb.jpg` (ảnh xem trước): https://pbs.twimg.com/amplify_video_thumb/2125420124228538368/img/MQ-RRVvKVsz0cOt3.jpg
- `image_03.png` (ảnh): https://pbs.twimg.com/media/HX8EmYPbMAEB2gd.png?name=orig
- `image_04.jpg` (ảnh): https://pbs.twimg.com/media/HX8Eiokb0AAZhgv.jpg?name=orig
