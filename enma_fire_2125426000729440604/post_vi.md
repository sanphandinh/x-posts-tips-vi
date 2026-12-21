# Cách cho AI livestream TikTok để kiếm tiền quảng cáo

- **Tác giả:** えんま (@enma_fire)
- **Thời gian:** 2026-11-25 10:07:01 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/enma_fire/status/2125426000729440604
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Trước hết hãy xem cái này👇

[![Video](image_04.jpg)](https://x.com/enma_fire/status/2125426000729440604)

*Video — bấm vào ảnh để xem trên X.*

Bây giờ, cô gái AI
vừa trả lời bình luận
vừa tự phát sóng luôn.

Cô gái trên màn hình nhìn bình luận,
nói chuyện và miệng cũng cử động khớp theo.

Quá đỉnh đúng không????

Cách làm gồm 4 bước này👇

1. Chuẩn bị video làm khuôn mặt
2. Cài bộ công cụ vận hành vào máy tính
3. Viết tính cách và quy tắc trả lời
4. Đưa lên livestream và chuyển bình luận vào

Làm theo thứ tự này
là bạn cũng vận hành được tương tự.

### 1. Tạo ảnh khuôn mặt rồi biến thành video

Thứ đầu tiên cần chuẩn bị
là khuôn mặt hiển thị trên màn hình.

Trước hết dùng ChatGPT
để tạo ảnh khuôn mặt.

![](image_02.jpg)

Mở màn hình tạo ảnh,
rồi gửi nguyên văn đoạn này👇

```
写実的な日本人の若い女性のライブ配信者。16:9、胸から上。カメラ目線で正面を向いている。口は自然に閉じたまま、歯は見せない。穏やかで落ち着いた表情。シンプルな部屋の背景。やわらかい室内光。写真のようなリアルさ。文字、ロゴ、透かしは入れない。
```

> Bản dịch: Một nữ streamer người Nhật trẻ, tả thực. Tỉ lệ 16:9, từ ngực trở lên. Nhìn thẳng vào camera, hướng mặt về phía trước. Miệng khép tự nhiên, không lộ răng. Biểu cảm dịu dàng, điềm tĩnh. Phông nền phòng đơn giản. Ánh sáng trong nhà mềm mại. Chân thực như ảnh chụp. Không chèn chữ, logo hay watermark.

Lưu lại một tấm bạn ưng ý.

Tiếp theo, biến ảnh đó thành video.
Công cụ dùng là Kling.

![](image_03.jpg)

https://kling.ai/

Mở màn hình tạo video từ ảnh,
rồi nạp ảnh vừa tạo vào.

Ở frame đầu và frame cuối,
đặt cùng một ảnh.
Độ dài 10 giây là OK.

Đoạn văn gửi vào là đoạn này👇

```
写実的なライブ配信。カメラ目線のまま、正面を向き続ける。口は最初から最後まで自然に閉じたまま。しゃべらない。大きく笑わない。動きはごく小さく、自然なまばたき、肩のわずかな呼吸、頭の微かな動きだけ。表情は穏やか。カメラは完全に固定。ズームしない。パンしない。画角は最初のフレームと同じ。カットなし。文字や透かしは出さない。
```

> Bản dịch: Livestream tả thực. Giữ nguyên ánh mắt nhìn vào camera, tiếp tục hướng mặt về phía trước. Miệng khép tự nhiên từ đầu đến cuối. Không nói. Không cười lớn. Chuyển động cực kỳ nhỏ, chỉ chớp mắt tự nhiên, vai phập phồng nhẹ theo nhịp thở, đầu cử động rất khẽ. Biểu cảm dịu dàng. Camera cố định hoàn toàn. Không zoom. Không lia máy. Góc máy giống frame đầu tiên. Không cắt cảnh. Không hiện chữ hay watermark.

Ra video rồi thì lưu video lại.

Chỉnh về 25fps
cho khớp với chuyển động chính thức.
FFmpeg cài từ đây👇
https://ffmpeg.org

Lệnh để chỉnh là👇

```
ffmpeg -y -i kling.mp4 -vf fps=25 -an -c:v libx264 -pix_fmt yuv420p face.mp4

```

File face.mp4 làm xong
sẽ là khuôn mặt của buổi livestream.

### 2. Cài bộ công cụ vận hành vào máy tính

Công cụ dùng là LiveTalking.
Từ khớp miệng (lip-sync) đến cách xuất hình ảnh,
đều có đủ cả bộ.

Hãy làm trên máy tính
có card đồ họa NVIDIA.
Với wav2lip, tài liệu chính thức ghi
từ RTX 3060 trở lên.

Trước hết cài phần mềm phát sóng OBS
từ đây👇
https://obsproject.com/ja/download

Cài xong, mở OBS một lần
rồi cứ thế đóng lại là OK.
Camera ảo sẽ được đăng ký.

Tiếp theo, cài phần chính.
Repo👇
https://github.com/lipku/LiveTalking

Cách xuất ra camera ảo
https://doc.livetalking.ai/docs/virtualcam/

Việc dựng môi trường làm theo tài liệu chính thức.
https://docs.conda.io/en/latest/miniconda.html

Cài xong, chạy các lệnh này từ trên xuống👇

```
git clone https://github.com/lipku/LiveTalking.git
conda create -n livetalking python=3.12
conda activate livetalking
pip install torch==2.9.1 torchvision==0.24.1 torchaudio==2.9.1 --index-url https://download.pytorch.org/whl/cu128
cd LiveTalking
pip install -r requirements.txt
pip install pyvirtualcam pyaudio
```

Nếu phiên bản CUDA không phải 12.8,
hãy kiểm tra bằng nvidia-smi
rồi làm theo cách cài chính thức👇
https://pytorch.org/get-started/previous-versions

Model thì tải từ
Google Drive xuống.
https://drive.google.com/drive/folders/1FOC_MD6wdogyyX_7V1d4NDIO7P9NlSAJ?usp=sharing

Đặt wav2lip256.pth
vào models/
rồi đổi tên.
Tên mới là thế này👇

```
wav2lip.pth
```

Còn s3fd.pth đặt vào vị trí này👇

```
wav2lip/face_detection/detection/sfd/s3fd.pth

```

File nén khuôn mặt mẫu
thì giải nén, rồi đưa cả thư mục
vào data/avatars/.

Tên file là thế này👇

```
wav2lip256_avatar1.tar.gz

```

Dùng video vừa tạo
để tạo hình tượng (avatar).
Hãy chạy lệnh này👇

```
python -m avatars.wav2lip.genavatar --video_path face.mp4 --img_size 256 --avatar_id myavatar

```

img_size giữ nguyên 256.
File tạo ra
nằm trong data/avatars.

Phần "bộ não" trả lời bình luận
dùng Qwen của DashScope
theo tài liệu chính thức.

API key
lấy từ đây👇
https://bailian.console.aliyun.com/

Key lấy được đừng dán vào chat,
hãy ghi vào .env.

```
DASHSCOPE_API_KEY=ここにキー

```

> Bản dịch: DASHSCOPE_API_KEY=key của bạn ở đây

Đến đây là xong phần cài đặt.

### 3. Viết sẵn tính cách và quy tắc trả lời

Tiếp theo, quyết định tính cách của cô gái.

Cài đặt ban đầu chính thức
là một trợ lý kiến thức ngắn gọn.
Hãy đổi chỗ này thành nhân vật (persona) của cô gái livestream.

Chỗ cần sửa là llm.py.
Hãy thay đoạn văn system
bằng đoạn này👇

```
あなたはライブ配信中の女の子です。名前はひな。日本語で、短く、会話するように話します。明るくて、ちょっと軽い感じ。視聴者を置いてけぼりにしない。知らないことは作らない。攻撃的なコメントには乗らず、やんわり話を戻す。

```

> Bản dịch: Bạn là một cô gái đang livestream. Tên là Hina. Nói tiếng Nhật, ngắn gọn, như đang trò chuyện. Vui vẻ, hơi nhẹ nhàng thoải mái. Không để người xem bị bỏ lại phía sau. Không bịa những điều mình không biết. Không hưởng ứng bình luận công kích, nhẹ nhàng đưa câu chuyện trở lại.

Quy tắc trả lời cũng
thêm vào cùng chỗ đó👇

```
返事は1回あたり1〜2文まで。コメントしてくれた人の名前があれば、先に呼ぶ。スーパーチャットやメンバー加入が来たら、先にお礼を言う。質問には短く答えて、最後に会話が続く一言を添える。長く説明しない。同じ言い回しを連続で使わない。
```

> Bản dịch: Mỗi lần trả lời tối đa 1–2 câu. Nếu có tên người bình luận, hãy gọi tên họ trước. Nếu có Super Chat hoặc người đăng ký thành viên, hãy cảm ơn trước. Trả lời câu hỏi ngắn gọn, cuối câu thêm một lời để cuộc trò chuyện tiếp tục. Không giải thích dài dòng. Không dùng cùng một cách diễn đạt liên tiếp.

Tên giữ nguyên là Hina cũng được,
đổi thành tên bạn thích cũng OK.
Khi muốn đổi giọng điệu,
sửa cùng chỗ đó là đủ.

Giọng nói dùng Edge TTS
đã có sẵn từ đầu.
Nếu là giọng tiếng Nhật,
hãy chỉ định giọng này👇

```
ja-JP-NanamiNeural

```

Khởi động👇

```
python app.py --transport virtualcam --model wav2lip --avatar_id myavatar --tts edgetts --REF_FILE ja-JP-NanamiNeural

```

Nếu muốn thử trước bằng khuôn mặt mẫu,
hãy đổi chỉ định thành thế này👇

```
wav2lip256_avatar1

```

Khởi động được rồi thì mở trang này
bằng trình duyệt.
http://localhost:8010/virtualcam.html

Nhập chữ vào đây rồi gửi,
cô gái sẽ nói nguyên văn như vậy.
Đến cả phần miệng cử động
cũng kiểm tra được ở đây.

Trước hết hãy thử cho đọc
một câu ngắn một lần.
Nếu cô gái trên màn hình mở miệng
và cử động cùng lúc với giọng nói là OK.

### 4. Đưa lên livestream và chuyển bình luận vào

Hình ảnh xuất ra từ camera ảo.

Mở OBS,
thêm một source.
Thứ cần thêm là
"Thiết bị ghi hình" (Video Capture Device).

Âm thanh thì để thu
tiếng của máy tính.

Ở góc màn hình,
hãy hiện dòng chữ
"Phát sóng bằng AI" (AIによる配信).

Livestream YouTube
tạo được từ đây👇
https://studio.youtube.com

Khi tạo buổi phát sóng,
mục sử dụng AI chọn "Có".

Kết nối từ OBS tới YouTube,
rồi bắt đầu phát sóng.

Từ đây mới là phần chính.

Ô nhập trên màn hình
sẽ đọc nguyên văn lời bạn viết.
Khi muốn cho đọc một câu lấp khoảng trống,
dùng cái này là đủ.

Khi muốn cô gái trả lời bình luận,
hãy gửi bằng chat.
sessionid là 0.

Nếu dùng terminal thì thế này👇

Sao chép

curl -X POST http://localhost:8010/human \
  -H "Content-Type: application/json" \
  -d "{\"sessionid\":\"0\",\"type\":\"chat\",\"text\":\"ひなさん、はじめまして\"}"

Nếu chuyển vào nhiều lần, dùng cách này cũng được👇

Sao chép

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

Vừa phát sóng vừa xem chat,
bình luận nào đến thì chuyển sang đây.

Câu trả lời không cần tự nghĩ.

Chuyển bình luận vào,
"bộ não" sẽ tạo câu văn,
giọng nói phát ra, miệng cử động.

Màn hình livestream
cứ thế chạy mãi.

Dễ quá đi mất??w

### Tóm tắt sơ qua

Việc cần làm chỉ có thế này.

✅ Tạo ảnh khuôn mặt, biến thành video
✅ Cài cả bộ công cụ, viết nhân vật
✅ Đưa lên livestream, chuyển bình luận vào

Mỗi khi có bình luận đến,
cô gái trên màn hình sẽ trả lời.

Không cần tự quay,
vẫn tạo được cô gái trên màn hình.

Giao trước việc trả lời cho AI.
Chỗ này mới là điểm lớn.

Lần này mình xin kết thúc ở đây.

Vậy nhé!
