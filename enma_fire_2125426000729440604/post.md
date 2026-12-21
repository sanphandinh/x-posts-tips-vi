# AIにTikTokライブさせて広告収益を得る方法

- **Tác giả:** えんま (@enma_fire)
- **Thời gian:** 2026-11-25 10:07:01 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/enma_fire/status/2125426000729440604
- **Loại:** article

![Ảnh bìa](image_01.jpg)

まずこれを見てください👇

[![Video](image_04.jpg)](https://x.com/enma_fire/status/2125426000729440604)

*Video — bấm vào ảnh để xem trên X.*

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

### 1. 顔の画像を作って動画にする

最初に用意するのは、
画面に出す顔です。

まず ChatGPT で、
顔の画像を作ります。

![](image_02.jpg)

画像を作る画面を開いて、
この文章をそのまま投げてください👇

```
写実的な日本人の若い女性のライブ配信者。16:9、胸から上。カメラ目線で正面を向いている。口は自然に閉じたまま、歯は見せない。穏やかで落ち着いた表情。シンプルな部屋の背景。やわらかい室内光。写真のようなリアルさ。文字、ロゴ、透かしは入れない。
```

気に入った1枚を保存してください。

次に、その画像を動画にします。
使うのは Kling です。

![](image_03.jpg)

https://kling.ai/

画像から動画を作る画面を開いて、
さっきの画像を読み込みます。

最初と最後のフレームに、
同じ画像を置く。
尺は10秒でOKです。

投げる文章は、これです👇

```
写実的なライブ配信。カメラ目線のまま、正面を向き続ける。口は最初から最後まで自然に閉じたまま。しゃべらない。大きく笑わない。動きはごく小さく、自然なまばたき、肩のわずかな呼吸、頭の微かな動きだけ。表情は穏やか。カメラは完全に固定。ズームしない。パンしない。画角は最初のフレームと同じ。カットなし。文字や透かしは出さない。
```

出てきたら、動画を保存します。

公式の動きに合わせて、
25fpsに整えます。
FFmpegはここから入れてください👇
https://ffmpeg.org

整えるコマンドは👇

```
ffmpeg -y -i kling.mp4 -vf fps=25 -an -c:v libx264 -pix_fmt yuv420p face.mp4

```

できた face.mp4 が、
配信の顔になります。

### 2. 動かす一式をパソコンに入れる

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

```
git clone https://github.com/lipku/LiveTalking.git
conda create -n livetalking python=3.12
conda activate livetalking
pip install torch==2.9.1 torchvision==0.24.1 torchaudio==2.9.1 --index-url https://download.pytorch.org/whl/cu128
cd LiveTalking
pip install -r requirements.txt
pip install pyvirtualcam pyaudio
```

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

```
wav2lip.pth
```

s3fd.pth は、この場所へ👇

```
wav2lip/face_detection/detection/sfd/s3fd.pth

```

見本の顔の圧縮ファイルは、
解凍して、フォルダごと 
data/avatars/ へ。

ファイル名は、これです👇

```
wav2lip256_avatar1.tar.gz

```

さっき作った動画で、
形象を作ります。
これを実行してください👇

```
python -m avatars.wav2lip.genavatar --video_path face.mp4 --img_size 256 --avatar_id myavatar

```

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

```
DASHSCOPE_API_KEY=ここにキー

```

ここまでで、入れる作業は終わりです。

### 3. 性格と返事のルールを書いておく

次に、子の性格を決めます。

公式の初期設定だと、
短い知識アシスタントになってます。
ここを、配信の子の人設に変えます。

直す場所は llm.py です。
system の文章を、
これに差し替えてください👇

```
あなたはライブ配信中の女の子です。名前はひな。日本語で、短く、会話するように話します。明るくて、ちょっと軽い感じ。視聴者を置いてけぼりにしない。知らないことは作らない。攻撃的なコメントには乗らず、やんわり話を戻す。

```

返事のルールも、
同じ場所に足しておいてください👇

```
返事は1回あたり1〜2文まで。コメントしてくれた人の名前があれば、先に呼ぶ。スーパーチャットやメンバー加入が来たら、先にお礼を言う。質問には短く答えて、最後に会話が続く一言を添える。長く説明しない。同じ言い回しを連続で使わない。
```

名前は、ひなのままでもいいし、
好きな名前に変えてもOKです。
口調を変えたいときも、
同じところを直せば足ります。

声は、最初から入ってる
Edge TTSを使います。
日本語の声なら、
これを指定します👇

```
ja-JP-NanamiNeural

```

起動👇

```
python app.py --transport virtualcam --model wav2lip --avatar_id myavatar --tts edgetts --REF_FILE ja-JP-NanamiNeural

```

見本の顔で先に試すなら、
指定を、これに変えてください👇

```
wav2lip256_avatar1

```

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

### 4. 配信に乗せてコメントを流す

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

### ざっとまとめると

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
