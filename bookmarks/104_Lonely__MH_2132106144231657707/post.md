# 超详细｜GPT-6.3 + Google Pro零成本做数字人：中文 4 步、英文 3 步、5 种翻车

- **Tác giả:** Leaf Yeah! (@leaf_sanren)
- **Thời gian:** 2026-12-13 20:24:07 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/leaf_sanren/status/2132104281272861177
- **Loại:** quote-article

> Bài viết được @Lonely__MH chia sẻ (quote) ngày 2026-12-13 20:31:32 (Asia/Saigon): https://x.com/Lonely__MH/status/2132106144231657707

![Ảnh bìa](image_01.jpg)

9 月我[横评了 14 个数字人方案](https://x.com/leaf_sanren/stat[us/210](https://x.com/leaf_sanren/status/2123352552305754457)4888575754228185)，能用的只有 HeyGen AV5，一分钟 7.2 美元。11 月换成视频模型，便宜了一截，但还是要另外花钱。

这周 GPT-6.3 Astra 发布，我让它拿着我的 Google 会员通宵干活，做出了这两条：

[![Video](image_02.jpg)](https://x.com/leaf_sanren/status/2132104281272861177)

*Video — bấm vào ảnh để xem trên X.*

左边说英文，换了一副音色；右边说中文，用的是克隆的我自己的声音。除了会员费，一分钱没多花。

没那么真，但不差。何况数字人也不用特别真，我之前一条数字人口播，在抖音放了 30 万：

![](image_03.jpg)

今天把做法全拆开：GPT-6.3 调度，Google 会员出片，零成本做一个你自己的数字人。 每一步的积分、坑和一键指令都附上。

> 前提：你得有一个 Google AI Pro 会员，外加一个能跑 Agent 的订阅（我用的 ChatGPT Plus）。用 Google 自家的 Agent（Antigravity）的话，Google 会员一个就够。

本篇目录：

- 01 一张照片 + 一段原声：两条路线怎么选

- 02 会员额度：一个月够做几分钟

- 03 中文版①｜定妆照：一张图决定老不老

- 04 中文版②｜Flow 出片：让照片开口说中文

- 05 中文版③｜克隆声音：10 秒原声就够

- 06 中文版④｜对口型：让嘴跟上你的声音

- 07 英文版｜录段自拍，8 积分出一条

- 08 5 种做法翻车实录：不说中文、皮肤糊、恐怖谷

───

## 01 一张照片 + 一段原声：两条路线怎么选

两条视频用的都是 Google AI Pro 会员里自带的两样东西：

- Google Flow：Google 的 AI 视频工具，给它一张照片和一段台词，它就能生成一个人对着镜头说话的视频。

- Colab：Google 的云端笔记本，能借它机房里的显卡，跑网上开源的模型，比如克隆声音、改嘴型。

再加一个 Agent 当调度，替你抢显卡、装环境、看片挑刺。这次我用的是 GPT-6.3。

你要准备的，就是一张自己的照片和一段 10 秒的原声。走哪条路线，看你对这三件事的要求：

1. 要不要像你本人？

1. 要不要说中文？

1. 要不要用你自己的声音？

只说英文，声音用不用自己的无所谓：只用 Flow 就够。在 Flow 里录段自拍建个虚拟形象，直接出片，就是开头左边那条。第 7 节讲，3 步。

三个都要：Flow 出画面和表演，再到 Colab 上克隆你的声音、把嘴型改成跟你的声音对上，就是右边那条。步骤多，第 3 到第 6 节是中文版的 4 步。

坦白讲，Google 这套天生偏英文、偏"不克隆你自己"。 只要一个英文主播，事情简单得多；要它说中文、还用你的声音，才需要多出来的那几步。

### 为什么这次交给 GPT-6.3

这种活要反复"出片、看片、改"，以前我都交给 Antigravity（Google 出的 Agent，底层是 Gemini，能直接看视频）。

这次换成 GPT-6.3，三个原因：

- 它能看视频了。 以前的 GPT 只能把视频抽成一张张截图去猜，动作顺不顺、嘴对不对得上，它看不出来。6.3 是原生多模态，看视频、听声音的能力跟 Gemini 4 一个水平，能自己看成片、自己挑毛病。

- 它不磨蹭了。 上一代 GPT 爱过度思考，慢、额度烧得快，干长活很容易半路停。6.3 这几个毛病都改了，一个 20 美元的 Plus 账号就能通宵跑。

- 它是新模型，我要测它。 就是想看看它到底行不行。

结果是行。但这套流程不挑 Agent，用 Antigravity 一样跑得通，连 GPT 会员都省了。

### 站在谁的肩膀上

开工前翻了不少推友的分享，这两篇帮助最大。

黄小木 @ai_xiaomu 的数字人长文，把本地开源数字人的几种跑法（MiniMax H3、LatentSync、美团 LongCat）放在一起比，还给了"像不像本人"的打分方法：

> Bài đăng được nhúng: https://x.com/i/status/2122653224997937307

黄老师 @servasyy_ai 的 H3 本地部署保姆教程，62 万浏览，部署 H3 的坑基本都在里面：

> Bài đăng được nhúng: https://x.com/i/status/2085251627880255525

我们在这些基础上，用 Google 会员把整套跑通了。

───

## 02 会员额度：一个月够做几分钟

### 会员里有什么

Google AI Pro（每月 20 美元）：

- Flow 积分每月 1000 个。生成视频扣积分，月底清零，不攒。

- Colab 算力每月 200 个单元。借显卡按小时扣单元，每笔有效期约 3 个月，用不完会攒着。

- Flow 里生图（Nano Banana 3）、把视频超分到 720P / 1080P，都不扣积分。

Google AI Ultra 给得多得多：

- 100 美元那档：Flow 每月 10000 积分，Colab 约 1000 个单元。

- 200 美元那档：Flow 每月 25000 积分，Colab 约 2000 个单元。

很多人买 Ultra 本来是为了写代码。这些视频积分和显卡算力，等于白送。

### 一个月能做几分钟

我是 Pro，按 Pro 算：

- 中文 + 你的声音：一段 8 秒要 Flow 24 积分，加 Colab 2 个单元左右。1000 积分够做 40 段左右，一个月大约 5 分钟口播。Colab 那 200 个单元反而用不完，卡脖子的是 Flow 积分。

- 英文虚拟形象：一段 8 秒只要 8 积分，再免费超分到 720P，一个月能做 16 分钟左右。

一条 1 分钟的口播，大部分镜头可以切成录屏和配图，真正要数字人露脸的没几段。

我这三天把十几种做法全试了一遍，总共花了 Flow 积分 167 个左右、Colab 32.49 个单元，付费接口一次没调。

### 装好 Colab 命令行

Colab 那几步全交给 Agent，你只需要装一次官方命令行：

```bash
uv tool install google-colab-cli
colab usage
```

第一次运行会弹浏览器授权，选你订了会员的那个 Google 账号。记住三条就够了：

- colab usage：还剩多少单元

- colab sessions：有没有忘了关的机器

- colab stop：关机

机器开着就在扣单元，发呆也扣。

───

## 03 中文版①｜定妆照：一张图决定老不老

花费：0 积分

### 为什么要单独做一张定妆照

Flow 生成视频，第一帧用什么图，后面整条就长什么样。

我一开始图省事，直接拿手机口播视频截了一张：张着嘴、手里攥着麦、光线偏暗。出来的数字人眼角皱纹一大堆，看着老了好几岁。

顺便吐槽一句：Flow 特别容易把人做出皱纹，显老显丑。 首帧再不干净，就雪上加霜。

换成一张专门生成的定妆照（闭嘴、微笑、手不挡脸、柔光），同一个人，舒服很多：

![](image_04.jpg)

### 怎么做

在 Flow 里用 Nano Banana 3（Flow 自带的生图模型，不扣积分），上传一张你自己的正脸照片，配一段结构化提示词。

提示词的写法学的是 @jasonzhou1993 的人像克隆模板，把"必须是同一个人""皮肤要真实""闭嘴、不挡脸"这些硬要求一条条写死：

```text
Generate one image of the SAME real man as in the reference photo, strictly following this JSON spec. Keep his identity unmistakable (same face shape, eyes, nose, mouth, ears, hairline, black thin-frame glasses).
{"critical_constraints": [
 "IDENTITY: exactly the man in the reference photo, not a lookalike",
 "SKIN: real skin texture with visible pores, natural, mild under-eye shadow only, no heavy wrinkles emphasis",
 "TEXT: no text, captions, logos or app interface anywhere; plain black T-shirt without print",
 "PHONE: no phone, microphone, tripod or second device visible",
 "EXPRESSION: mouth closed, relaxed slight smile, calm eyes, intensity 4 of 10",
 "MEDIUM: must read as an unretouched phone video frame grab",
 "HANDS: both hands below frame, nothing covering the face or chin"],
"negative_prompt": ["8K, oversharpened, HDR, airbrushed, plastic skin, waxy, doll face", "motion blur, mouth open, hand in front of face, microphone", "text, captions, watermark"],
"scene": "living room in the evening, light grey sofa, warm soft key light from front-left, no harsh top light",
"camera": "vertical 9:16 phone front camera at eye level, about 60 cm away, medium close-up from mid-chest up"}
```

眼镜、场景、衣服换成你自己的。不想自己改，就把照片和这段丢给 GPT-6.3，让它照着你的样子重写一版。

### 坑

- 一定要闭嘴、手放下。 首帧张着嘴，模型会接着这个口型往下演，第一句话就容易对不上。

- 别让它"美颜"过头。 写明 real skin、no airbrushed，不然会变成塑料脸，一眼假。

───

## 04 中文版②｜Flow 出片：让照片开口说中文

花费：720P、8 秒，24 积分；超分到 1080P，0 积分

### 怎么做

在 Flow 里选"首帧生视频"，模型选 Omni 1.2 Flash，竖屏 9:16、720P、8 秒，首帧放上一步的定妆照。

表演提示词要写细：情绪、语速、手势、"台词只说一遍"。场景和表演用英文写，台词用中文、不加引号：

```text
Vertical 9:16 phone selfie talking-head video, one continuous shot. The man from the first frame sits on his sofa and talks directly to his phone's front camera like a casual Chinese creator vlog, relaxed and genuine, medium pace, with a small natural smile and one easy hand gesture rising into frame. Natural casual Mandarin Chinese male voice, warm, conversational, with tiny natural pauses between phrases. The person says exactly, in Mandarin Chinese: 会员每个月送的积分，其实能直接做数字人。今天我就用谷歌全家桶，给大家跑一遍。 The speaker says the line exactly once, word for word, nothing added, then smiles and holds still. Static phone framing with tiny natural micro-movements, real skin, no beauty filter, natural room sound only. Absolutely no text, no captions, no subtitles, no watermark, no background music.
```

出片后，在 Flow 里点超分，720P 升到 1080P，不扣积分。

到这一步，你已经有一条会说中文的数字人了，只是声音是模型配的。 声音无所谓的话，可以停在这。

### 坑

- 别用 360P 省积分。 360P 只要 8 积分，但说中文时表情、嘴型明显僵，超分也救不回来，只适合拿来预览。

- 中文写场景会被烧成字幕。 我用中文写"客厅、灰沙发"，成片底下多了一行字幕。场景一律英文写，结尾写明 no subtitles。

- 台词控制在 8 秒说得完。 说不完，模型会抢话、吞字。长文案拆成一句一段，分开生成。

───

## 05 中文版③｜克隆声音：10 秒原声就够

花费：Colab 几分钟算力

### 为什么要单独克隆

Flow 没法用你的声音说中文（第 7 节细说），所以声音要另外做。

我用的是 IndexTTS，B 站开源的声音克隆模型：给它 10 秒你的原声，它就能用你的声音念任何台词。

台词要跟上一步 Flow 那条一字不差，后面才能对得上嘴。

### 像不像

拿声纹识别模型比了一下（满分 1）：克隆出来的声音和我本人原声相似度 0.87；两个不相干的人，一般只有 0.2 左右。

我自己听，音色像很多，语气比真人平一点。

### GPT-6.3 干了什么

从这一步开始要在 Colab 上跑，GPT-6.3 干的都是我最不想干的脏活：

- 抢显卡。 Colab 的好卡（A100）全世界都在抢，被拒是常态。它写了个脚本每 30 秒申请一次，通宵那晚连续被拒 52 次，第 53 次抢到。

- 装环境、下模型。 只下要用的那几个文件。

- 跑完就关机记账。 每一步花了多少单元，它自己记在日志里。

### 坑

- 硬盘写满，整台机器直接崩。 A100 的硬盘一共 236G，有一次整库下载模型，把硬盘塞满，机器当场挂掉。下东西前先算空间，只下需要的文件夹。

- 成品每分钟拉回本地。 机器随时可能被回收，那次崩掉，成片全靠这招保住。

- IndexTTS 其实用 CPU 也能跑。 一句话一分钟左右，不一定非要抢显卡。

───

## 06 中文版④｜对口型：让嘴跟上你的声音

花费：Colab A100 跑一轮约 2 个单元（含装环境）

### 为什么要重画

Flow 那条的嘴，是跟着模型自己配的声音动的。直接把你的克隆声换上去，嘴就对不上。

我一开始试过偷懒：不动画面，只把克隆声一句一句挪到对应位置。整体还行，但句子里面经常差半拍。

所以要用 LatentSync（字节开源的对口型模型）把嘴重画一遍：只改嘴巴附近，眼神、表情、手势全保留 Flow 原来的。

### GPT-6.3 干了什么

这一步最能看出它会看视频，它会自己验收：

- 用人脸识别打分，看重画以后还像不像我本人。

- 用对口型检测打分，看嘴和声音差几帧。

- 把关键几秒的嘴部截图拼在一起自己看，发现牙齿发虚、嘴角发软，就换参数再跑一轮。

最后它把画面和原始音轨重新合在一起，确认声音没被压缩，才交给我。

### 坑

- 牙齿和口腔会发软。 重画的区域放大看，齿面不如原片清晰，有时口腔偏黑。正常手机屏幕上不太看得出来。

- 帧率要统一。 Flow 出的是 24 帧，LatentSync 要 25 帧，先转再跑，不然越往后越错位。

- 声音别被二次压缩。 模型输出的音轨采样率很低，最后要换回原始克隆音轨。

### 一键复制给 Agent

第 5、6 节打包成一段，连同第 4 节的成片一起交给 GPT-6.3（或 Antigravity）：

```text
我有一个 Google AI Pro 会员，Colab 命令行已经登录。请在 Colab 上帮我完成数字人的"换声 + 对口型"：

输入：
- Flow 生成的数字人视频：<路径>（台词：<原文>）
- 我的原声 10 秒：<路径>

步骤：
1. 申请 A100（没有就 G4），被拒就每 30 秒重试，别用 T4。开机后每隔几分钟跑一行简单代码保活。
2. 只下载必要的模型文件，硬盘用到 85% 立刻停。
3. 用 IndexTTS 克隆我的声音，念出与视频完全相同的台词；停顿对齐视频里的说话节奏。
4. 用 LatentSync 1.6 按克隆声重画嘴型，视频先转 25 帧。
5. 自己验收：人脸相似度、对口型偏移、关键几秒嘴部截图拼图，不满意就调参数重跑，最多 3 轮。
6. 最终成片用原始克隆音轨封装，不要二次压缩。
7. 产物每分钟拉回本地；跑完立刻关机，确认 colab sessions 为空，把消耗的单元数记下来告诉我。

预算上限 10 个单元，禁止调用任何付费接口。
```

中文这条路到这就走完了。 只做英文的话，下面这条简单得多。

───

## 07 英文版｜录段自拍，8 积分出一条

花费：360P、8 秒，8 积分；超分到 720P，0 积分

开头左边那条英文视频，就是这么做的。不用 Colab、不用克隆声音、不用重画嘴，第 3 节的定妆照还能接着用。

### 第 1 步：录一段自拍，建虚拟形象

打开 Flow 的"角色"页面，点"创建我的虚拟形象"：

![](image_05.jpg)

它会让你用手机扫码：

![](image_06.jpg)

手机上打开相机权限，对着镜头录几秒，上传，回到电脑上就建好了。录的时候它只让我念了一串英文数字：

![](image_07.jpg)

### 第 2 步：准备一张好看的参考照片

只靠录的那段自拍，出来的形象会跟录制当天一模一样。我录那天没打扮，虚拟形象直接显老一圈，鱼尾纹特别明显。

所以要再喂一张参考照片：用第 3 节的定妆照，或者拿 Nano Banana 3 把你的照片轻度美颜一下（不扣积分）。脸跟着虚拟形象走，气色、穿着、场景跟着参考照片走。

### 第 3 步：出片

生成视频时，素材选"我"（你的虚拟形象），再加上那张参考照片，用英文写表演和台词。提示词可以直接拿第 4 节那段，把台词和口音改成英文：

```text
... Natural casual male voice with a light Asian accent, warm, conversational ... The person says exactly, in English: Your Google AI Pro plan already gives you enough credits to make a digital human. Today I'll show you how. ...
```

选 360P、8 秒出片，再免费超分到 720P。

### 坑

- 官方写明只支持英语。 它也能说中文，但声音就不是你了。我拿声纹比了一下，说中文时跟"完全不给声音参考"差不多。

- 换场景别全靠提示词。 只用文字描述换场景，人会走样，声音也会变。要换场景，就喂一张对应场景的参考照片。

───

## 08 5 种做法翻车实录：不说中文、皮肤糊、恐怖谷

前面两条路线，是三天里试了十几种做法以后筛出来的。剩下这些也有意思，需求不一样的话，有的其实够用。

### 1｜Google 现成数字人：英文好用，中文直接罢工

- Vids（Google 的视频制作工具）：一张照片就能建形象，出片快、1080P、英文口型自然，Pro 每月 25 次。但中文台词直接提示"尚不支持此语言"。

- Gemini API：跟 Flow 是同一个模型，但开发者接口不收音频，没法喂你的声音；视频也没有免费额度，720P 大约 0.07 美元一秒。有会员的话，不如直接在 Flow 里用积分。

做英文、不在乎声音，Vids 其实挺好用。

### 2｜Veo 3.1 Lite：两句台词，只说出一句

Flow 里另一个能选的视频模型。GPT-6.3 通宵时顺手测了一下：两句台词直接报"音频被过滤"；改成一句才出片，表情不错，但后半段就没词了。

[![Video](image_08.jpg)](https://x.com/leaf_sanren/status/2132104281272861177)

*Video — bấm vào ảnh để xem trên X.*

### 3｜开源 H3：声音是你，皮肤糊、法令纹深

MiniMax H3 是开源模型，画面和声音一起生成。给它定妆照和克隆好的声音，GPT-6.3 在 Colab 上直接跑出 1080P。

声音是你的，但皮肤偏糊，笑起来法令纹特别深。

[![Video](image_09.jpg)](https://x.com/leaf_sanren/status/2132104281272861177)

*Video — bấm vào ảnh để xem trên X.*

### 4｜H3 + 真人视频：眼神稳了，嘴噘成 O 形

小木文章里提到，多喂一段自己说话的视频，"像不像本人"的分数能明显提高。我们照着加了一段 3 秒的真人正脸视频，眼神确实稳了不少，但嘴偶尔会噘成 O 形。

可能是参考视频选得不够好，也可能是参数没调到位。加不加参考视频，差别没想象中大，开源模型的天花板就在那儿。

[![Video](image_10.jpg)](https://x.com/leaf_sanren/status/2132104281272861177)

*Video — bấm vào ảnh để xem trên X.*

### 5｜自训 LoRA：从巨恐怖练到小恐怖

这是那晚最好玩的一条。GPT-6.3 挑了 20 张我的照片，在 Colab 的 L4 显卡上，给开源的 Wan 2.1 小模型（13 亿参数）训练了一个"专属于我"的小插件（LoRA），训练 300 步。

前方略恐怖：

![](image_11.jpg)

训练前是个完全不认识的人，训练后发型、眼镜、背景都像了，但那张脸……从"巨恐怖"变成了"小恐怖"，还是不行。

海外推友的经验是，小模型容量不够，又要像本人、又要皮肤真、又要动作自然，顾不过来；真想练得像，得上 140 亿参数的大模型，再配几十张不同角度的照片和视频。会员里这点算力就不太够了。

───

## 写在最后

回头看这三个月：

- 9 月，训练好的闭源数字人，像，但一分钟 7.2 美元。

- 11 月，视频模型直接生成，便宜一截，还是要单独付钱。

- 现在，一个 Google 会员，开源闭源搭着用，成本压到零。

它没有真人那么真，我也不想吹。但一条中文口播、一段英文出海介绍，已经能直接拿来用。

最熬人的那几步，抢显卡、装环境、看片挑刺、半夜关机，以前得自己盯着，现在丢给 GPT-6.3 或者 Antigravity，睡一觉起来收片。

你要是也有 Google 会员，今晚就去 Flow 看看这个月还剩多少积分。用不完，月底就清零了。

> 再说一遍：这里的“零成本”，指的是在你已经有谷歌会员的前提下，可以不多花一分钱（antigravity完全可替代GPT 6.3），就能搞一个不错的数字人。Google AI Pro的含金量还在提升！！！
