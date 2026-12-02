# AIにTikTokライブさせて広告収益を得る方法

- **Tác giả:** えんま (@enma_fire)
- **Thời gian:** 2026-11-25 10:07:01 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/enma_fire/status/2125426000729440604
- **ID:** 2125426000729440604
- **Tương tác (lúc tải):** likes: 84, reposts: 5, replies: 2, quotes: 1, bookmarks: 270, impressions: 135,623
- **Loại:** X Article
- **Tiêu đề:** AIにTikTokライブさせて広告収益を得る方法

## Tóm tắt (tiếng Việt)

Hướng dẫn để nhân vật nữ ảo do AI điều khiển livestream trên TikTok nhằm kiếm doanh thu quảng cáo: tạo video khuôn mặt, cài bộ công cụ trên máy, viết luật tính cách và cách trả lời, rồi đưa bình luận vào luồng phát.

## Nội dung bài (X Article, plain_text đầy đủ)

まずこれを見てください👇
 
いま、AIの女の子が
コメントに返事しながら
勝手に配信してくれます。
画面の子がコメントを見て、
しゃべって口まで合わせて動く。
やばすぎません？？？？
やり方は、この4つです👇
1. 顔になる動画を用意する
2. 動かす一式をパソコンに入れる
3. 性格と返事のルールを書く
4. 配信に乗せて、コメントを流す
この順でやれば、
同じように回せます。
1. 顔の画像を作って動画にする
最初に用意するのは、
画面に出す顔です。
まず ChatGPT で、
顔の画像を作ります。
 
画像を作る画面を開いて、
この文章をそのまま投げてください👇
 
気に入った1枚を保存してください。
次に、その画像を動画にします。
使うのは Kling です。
 
https://kling.ai/
画像から動画を作る画面を開いて、
さっきの画像を読み込みます。
最初と最後のフレームに、
同じ画像を置く。
尺は10秒でOKです。
投げる文章は、これです👇
 
出てきたら、動画を保存します。
公式の動きに合わせて、
25fpsに整えます。
FFmpegはここから入れてください👇
https://ffmpeg.org
整えるコマンドは👇
 
できた face.mp4 が、
配信の顔になります。
2. 動かす一式をパソコンに入れる
使うのは、LiveTalkingです。
口パクから映像の出し方まで、
一式入ってます。
NVIDIAのグラボが入った
パソコンで進めてください。
wav2lipなら、公式は
RTX 3060から、と出してます。
まず配信ソフトのOBSを、
ここから入れてください👇
https://obsproject.com/ja/download
入れたら、いちどOBSを開いて、
そのまま閉じてOKです。
仮想カメラが登録されます。
次に、本体を入れます。
リポジトリ👇
https://github.com/lipku/LiveTalking
仮想カメラの出し方
https://doc.livetalking.ai/docs/virtualcam/
環境づくりは、公式どおりです。
https://docs.conda.io/en/latest/miniconda.html
入れたら、これを上から実行してください👇
 
CUDAの版が12.8じゃないときは、
nvidia-smiで確認して、
公式の入れ方に合わせてください👇
https://pytorch.org/get-started/previous-versions
モデルは、Googleドライブ
から落とします。
https://drive.google.com/drive/folders/1FOC_MD6wdogyyX_7V1d4NDIO7P9NlSAJ?usp=sharing
wav2lip256.pth を
models/ に置いて、
名前を変えます。
新しい名前はこれです👇
 
s3fd.pth は、この場所へ👇
 
見本の顔の圧縮ファイルは、
解凍して、フォルダごと 
data/avatars/ へ。
ファイル名は、これです👇
 
さっき作った動画で、
形象を作ります。
これを実行してください👇
 
img_sizeは256のまま。
出来たファイルは
data/avatars に入ります。
コメントに返事させる頭は、
公式どおりダッシュスコープの
Qwenを使います。
APIキーは、
ここから取ってください👇
https://bailian.console.aliyun.com/
取ったキーは、チャットに貼らず、
.env に書いてください。
 
ここまでで、入れる作業は終わりです。
3. 性格と返事のルールを書いておく
次に、子の性格を決めます。
公式の初期設定だと、
短い知識アシスタントになってます。
ここを、配信の子の人設に変えます。
直す場所は llm.py です。
system の文章を、
これに差し替えてください👇
 
返事のルールも、
同じ場所に足しておいてください👇
 
名前は、ひなのままでもいいし、
好きな名前に変えてもOKです。
口調を変えたいときも、
同じところを直せば足ります。
声は、最初から入ってる
Edge TTSを使います。
日本語の声なら、
これを指定します👇
 
起動👇
 
見本の顔で先に試すなら、
指定を、これに変えてください👇
 
起動できたら、ブラウザで
このページを開きます。
http://localhost:8010/virtualcam.html
ここに文字を入れて送ると、
そのまましゃべります。
口が動くところまで、
ここで確認できます。
先に一回、短い言葉を
読ませてみてください。
画面の子が口を開けて、
声と同時に動いたらOKです。
4. 配信に乗せてコメントを流す
映像は、仮想カメラから出ます。
OBSを開いて、
ソースを足します。
足すのは、
「映像キャプチャデバイス」。
音声は、パソコンの音を
拾うようにしておきます。
画面のすみに、
「AIによる配信」って
テキストを出しておいてください。
YouTubeの配信は、
ここから作れます👇
https://studio.youtube.com
配信を作るとき、
AIの使用は「はい」にします。
OBSからYouTubeへつないで、
配信開始。
ここからが本番です。
画面の入力欄は、
書いた言葉をそのまま読みます。
場つなぎの一言を読ませるときは、
こっちで足ります。
コメントに返事させたいときは、
chat で投げます。
sessionid は 0 です。
ターミナルなら、これです👇
コピー
curl -X POST http://localhost:8010/human \
  -H "Content-Type: application/json" \
  -d "{\"sessionid\":\"0\",\"type\":\"chat\",\"text\":\"ひなさん、はじめまして\"}"
何回も流すなら、これでもいけます👇
コピー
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
配信しながらチャットを見て、
来たコメントを、こっちに投げる。
返す文章は、自分で考えなくていい。
コメントを流すと、
頭が文章を作って、
声が出て、口が動く。
配信の画面は、
そのままずっと回ってます。
楽すぎね？？w
ざっとまとめると
やることは、これだけです。
✅ 顔の画像を作って、動画にする
✅ 一式を入れて、人設を書く
✅ 配信に乗せて、コメントを流す
コメントが来るたびに、
画面の子が返事してくれる。
自分で撮らなくても、
画面の子は作れる。
返す作業を、先に任せられる。
ここがでかいです。
今回はこんな感じで終わろうと思います。
それでは！

## Media

- `image_01.jpg` (photo): https://pbs.twimg.com/media/HX8Hp4hbsAAmZ45.jpg?name=orig
- `video_02.mp4` (video): https://video.twimg.com/amplify_video/2125420124228538368/vid/avc1/718x1280/bWCikkCyYs36TOK5.mp4
- `video_02_thumb.jpg` (preview): https://pbs.twimg.com/amplify_video_thumb/2125420124228538368/img/MQ-RRVvKVsz0cOt3.jpg
- `image_03.png` (photo): https://pbs.twimg.com/media/HX8EmYPbMAEB2gd.png?name=orig
- `image_04.jpg` (photo): https://pbs.twimg.com/media/HX8Eiokb0AAZhgv.jpg?name=orig

