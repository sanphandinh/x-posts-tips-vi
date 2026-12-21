# Đừng dùng một câu để "quay số" nữa! 6 bước xây workflow làm video, để AI dùng code ra phim ổn định.

- **Tác giả:** Eian (@EianLu)
- **Thời gian:** 2026-10-29 18:03:23 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/EianLu/status/2115761407774118044
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Nếu tạm thời bạn chưa dùng được Claude, đổi sang model khác, ví dụ DeepSeek, đọc xong bài này tin là cũng sẽ thu hoạch được gì đó.

Trước hết nói một nhận thức cơ bản, tôi thấy bây giờ dùng AI làm video, tuyệt đối là một cửa gió [ghi chú dịch: "风口" — cơ hội/trào lưu lớn đang lên] rất lớn.

Dùng tốt năng lực này, bạn có thể dùng nó làm một loạt video, đi các nền tảng mạng xã hội khác nhau để dựng kênh.

Đợi video nổi rồi, tự nhiên sẽ có đơn hàng quảng cáo tìm đến, đồng thời còn tích luỹ được một lượng lớn người hâm mộ.

Hơn nữa hiện nay rất nhiều nền tảng trong nước cũng đang đẩy mảng video AI này.

Ví dụ Xiaohongshu có hoạt động 「AI 替我说」 (AI nói thay tôi), Douyin có 「vibe 知识大赏」 (giải thưởng kiến thức vibe), đều là chương trình khuyến khích cho loại video này.

Ví dụ cái tôi làm cách đây không lâu: 「一座城的年轮」 (Vòng tuổi của một thành phố) trên toàn mạng có hơn 20 vạn lượt xem, cũng thu hút rất nhiều bạn bè đi làm lại, đặc biệt là trên nền tảng X, trong 1 ngày tôi tăng hơn nghìn người theo dõi, cũng nhận được không ít lời tư vấn.

> Bài đăng được nhúng: https://x.com/i/status/2111662397278847478

Nhưng tôi phát hiện thực ra đối với việc dùng AI làm video, rất nhiều người vẫn còn hiểu lầm, ví dụ tôi nhận được rất nhiều tin nhắn riêng, hỏi tôi prompt của video là gì, nhưng thực ra thật sự không có loại prompt cấp thần nào có thể dùng một đoạn văn là khiến AI tạo ra một video rất kinh ngạc đâu, hơn nữa tôi thấy một video thật sự tốt, căn bản cũng không phải chỉ dựa vào một câu prompt là tạo ra được, ở giữa có rất nhiều quy trình, rất nhiều bước.

Tức là năng lực model của Claude có mạnh đến đâu, làm video vẫn phải coi trọng quy trình cơ bản.

Thứ chúng ta cần xây dựng là một bộ quy trình làm việc có hệ thống, vừa ra phim ổn định vừa nắm chắc chất lượng video.

Cho nên bài này, tôi sẽ đem bộ workflow "dùng code làm video" mà mình đã chạy thông, chia thành 6 bước nói rõ toàn bộ.

Nếu tạm thời chưa dùng được Claude, đổi sang model khác, ví dụ DeepSeek, tin là cũng sẽ có chỗ đáng tham khảo.

### Một, Cái hố tôi từng giẫm phải: một video sửa 8 phiên bản

Một sự thật rất đau lòng là:

Cách làm video của đa số người hiện nay là: cho Claude một đoạn prompt, rồi tạo ra một video, video không vừa ý, lại đối chiếu với video đã tạo ra để bắt lỗi.

Trước đây tôi cũng làm vậy, có một video tôi sửa 8 phiên bản mới cơ bản vừa ý, sau này tôi phát hiện thế này không đúng, trong này có một vấn đề rất nghiêm trọng là mấy bước quy trình ở giữa quyết định một bộ phim tốt hay dở, toàn bộ bị tôi bỏ qua rồi.

Tôi có quá nhiều kinh nghiệm xương máu rồi, bạn chỉ cần bắt nó một bước tới nơi, thứ nó cho bạn chính là mẫu template giống hệt đầy đường.

Sau này nghĩ thông rồi, nguyên nhân xuất hiện tình huống này cũng rất đơn giản, toàn bộ quá trình đều là model làm, nó vì muốn nộp bài cho xong, theo tiềm thức sẽ lấy chiêu mặc định an toàn nhất, đại chúng nhất để đối phó với bạn, đừng hỏi tôi sao biết, tôi chịu thiệt quá nhiều rồi haha.

Cho nên về sau tôi làm một lần rà soát toàn diện, phát hiện một bộ phim từ có ý tưởng đến thành phẩm, ở giữa thực ra có 6 bước:

1. Định nhu cầu: bộ phim này muốn nói gì, cho ai xem, những tư liệu nào bắt buộc phải dùng tư liệu thật

2. Tìm tham chiếu: xác định bộ phim này nên trông như thế nào

3. Ra storyboard: xác định mỗi đoạn diễn gì, câu chuyện và lời thuyết minh có đúng không

4. Phối nhạc: giải quyết nhạc đi thế nào, nhịp phách khớp ở đâu?

5. Khởi công: dùng code làm ra từng khung hình.

6. Nghiệm thu lưu trữ: khung hình nào không đúng, vì sao không đúng? Rồi lưu kinh nghiệm lần này lại.

Toàn bộ quy trình giống như sửa nhà vậy: trước tiên định phong cách, rồi đi xem nhà mẫu, sau đó ra bản vẽ thi công, rồi khởi công, cuối cùng nghiệm thu.

Không hiểu cũng không sao, 6 bước này Claude đều tự làm được, mấu chốt là làm sao để nó làm.

Thông thường mà nói 6 bước này là tách riêng, nên đi từng bước một, tuyệt đối không phải nén toàn bộ thành một bước đi hết.

Cho nên việc chúng ta phải làm, chính là trước khi nó chính thức bắt đầu render, đem mấy bước này từng bước một thực hiện đến nơi đến chốn.

Dưới đây tôi sẽ đem kinh nghiệm làm video của mình, từng bước một nói rõ.

### Hai, 6 bước làm ra một bộ phim

![](image_02.jpg)

Bước 1, định nhu cầu: viết phiếu lập dự án, đừng viết bài văn ngắn cảm xúc không khí

Trước hết nói một tình huống rất thường gặp, nói với AI "giúp tôi làm một video sản phẩm có chất cảm", đây chính là ví dụ sai điển hình, hơn nữa còn không tính là bài văn ngắn nữa.

Tuyệt đối đừng tin một câu ra thẳng, ra thì ra được, nhưng bạn ra được người khác cũng ra được,

đặc sắc của chính video của bạn hoàn toàn không có, mùi AI là từ đó mà ra.

Phiếu lập dự án chỉ làm một việc, tách sự thật trong video và chỗ có thể để model tự phát huy ra.

Nói đơn giản hơn nữa là, ống kính đẩy kéo thế nào, vị trí máy ở đâu, model có thể tự tư duy thiết kế, mở đầu nó cũng có thể giúp bạn thiết kế có hook hơn, nhưng tư liệu thật trong video không được tuỳ tiện phát huy.

Cách đúng là, trước khi chính thức khởi công, phải nghĩ rõ mấy câu hỏi này trước:

- • Video này dự định đăng trên nền tảng nào, dùng để cho ai xem?

- • Sau khi xem xong, một việc bạn muốn người khác nhớ nhất là gì?

- • Những thứ nào bắt buộc phải dùng tư liệu thật, tuyệt đối không được bịa, ví dụ Logo, giao diện sản phẩm, dữ liệu.

- • Những thứ nào là video này tuyệt đối không được xuất hiện?

Sau khi nghĩ rõ những câu hỏi này, bước đầu tiên chính là đưa phiếu lập dự án đã viết cho AI,

không biết viết có thể tham khảo template của tôi, cứ điền vào chỗ trống là được:

```
【立项单】
1. 一句话：这支片子看完，观众要记住______
2. 发在哪：______（这决定了画幅和时长）
3. 多长：______秒
4. 真素材清单（只许用这些）：
Logo：______
产品界面截图 / 数据：______
字体、颜色：______
音乐：______
5. 想要的感觉：______（照着参考片说，越具体越好）
6. 不想要的：______
7. 红线：界面和数据一律用真的，缺了就停下来问我，不准自己画！
8. 最后交给我：分镜表、缩略图看板、成片、封面、源码

```

>
> 1. Một câu: xem xong bộ phim này, khán giả phải nhớ ______
> 2. Đăng ở đâu: ______ (điều này quyết định tỉ lệ khung hình và thời lượng)
> 3. Dài bao nhiêu: ______ giây
> 4. Danh sách tư liệu thật (chỉ được dùng những thứ này):
> Logo: ______
> Ảnh chụp giao diện sản phẩm / dữ liệu: ______
> Font chữ, màu sắc: ______
> Âm nhạc: ______
> 5. Cảm giác muốn có: ______ (nói theo phim tham chiếu, càng cụ thể càng tốt)
> 6. Thứ không muốn: ______
> 7. Lằn ranh đỏ: giao diện và dữ liệu nhất loạt dùng đồ thật, thiếu thì dừng lại hỏi tôi, không được tự vẽ!
> 8. Cuối cùng giao cho tôi: bảng storyboard, bảng thumbnail, thành phẩm, ảnh bìa, mã nguồn

Nếu làm phim quảng cáo sản phẩm, bạn cũng có thể đưa link website cho Claude

để nó tự thu thập đầy đủ ảnh chụp giao diện cần làm thành animation.

Sau khi hoàn thành chúng ta chỉ cần xem qua phần tư liệu này một lượt, xác nhận không có vấn đề là được.

Bước 2, tìm tham chiếu: đưa phim tham chiếu, để nó trước tiên hiểu rõ phim tham chiếu vì sao tốt?

Đa số tình huống, chúng ta đều không thể dùng ngôn ngữ chuyên nghiệp để mô tả rõ hình ảnh mình muốn, trong này có rất nhiều tên gọi chuyên môn, đẩy kéo thế nào, di chuyển máy quay thế nào, khi chúng ta nói không ra, thì chỉ có thể giao những thứ này cho model, để nó tự quyết định, rồi nó sẽ tự chắp vá một bộ.

Nhưng thế lại quay về tình huống trước đó, nó sẽ lấy chiêu mặc định an toàn nhất, đại chúng nhất để đối phó.

Lúc này trực tiếp đưa phim tham chiếu tuyệt đối là hiệu quả nhất, mạnh hơn nhiều so với tự mình ở đó rất cố gắng mô tả, mô tả không chuẩn, model còn càng dễ hiểu sai, ngược lại sẽ gây hiệu quả không tốt.

Trực tiếp lấy một bức ảnh hoặc một đoạn phim ngắn, hoặc thư mục tác phẩm mình từng làm trước đây đưa cho nó, để nó trước tiên hiểu rõ những phim tham chiếu này vì sao đẹp.

Prompt dùng cái này:

```
这是我找的几个参考片：[文件或链接]
先别急着动手，帮我拆一下它们为什么好看：
- 用了哪几个颜色？给我具体色号，别写“高级感”这种虚词
- 字体是什么风格，大标题和小字差多少
- 观众第一眼会看向哪里
- 节奏多快，平均几秒换一次画面
- 东西是怎么动的：干脆利落、慢慢滑过去，还是带一点回弹
- 画面有没有颗粒感、纸张感这类质感
拆完整理成一份风格说明给我。
注意：学的是感觉，别照搬人家的人物、Logo 和文案
```

> Đây là mấy phim tham chiếu tôi tìm được: [file hoặc link]
> Đừng vội động tay, giúp tôi mổ xẻ xem chúng vì sao đẹp:
> - Dùng mấy màu nào? Cho tôi mã màu cụ thể, đừng viết từ rỗng kiểu "cảm giác cao cấp"
> - Font chữ phong cách gì, tiêu đề lớn và chữ nhỏ chênh nhau bao nhiêu
> - Khán giả nhìn đầu tiên sẽ nhìn vào đâu
> - Nhịp độ nhanh cỡ nào, trung bình mấy giây đổi hình một lần
> - Đồ vật chuyển động thế nào: dứt khoát gọn gàng, từ từ trượt qua, hay mang chút độ nảy lại
> - Hình ảnh có cảm giác hạt, cảm giác giấy loại chất cảm này không
> Mổ xẻ xong sắp xếp thành một bản thuyết minh phong cách cho tôi.
> Chú ý: học là học cảm giác, đừng bê nguyên nhân vật, Logo và câu chữ của người ta

Hoàn thành bước này, nó thường sẽ cho bạn một bản thuyết minh phong cách, chứ không đơn thuần mô phỏng theo hình ảnh của phim tham chiếu.

Bản thuyết minh phong cách này, chính là nhà mẫu của bộ phim này của bạn, mọi hình ảnh về sau đều phải theo phong cách của nó mà chế tác.

Bước 3, ra storyboard: trước tiên chốt hình ảnh và câu chuyện

![](image_03.jpg)

Vấn đề storyboard phải giải quyết rất đơn giản, đa số lúc bạn sẽ phát hiện video bạn muốn và bộ phim ai cho bạn hoàn toàn không phải một chuyện, còn có tình tiết câu chuyện, đặc biệt là video dạng giảng giải, lời thuyết minh AI viết và thứ bạn muốn nói hoàn toàn không giống, đợi video làm xong mới phát hiện, muốn sửa lại phải lật đổ toàn bộ làm lại từ đầu.

Cho nên để giảm làm lại, phải ra storyboard trước, chốt phong cách và hình ảnh của toàn bộ câu chuyện, rồi mới hoàn thiện là được.

Đây là bước vô cùng quan trọng, nhất định phải làm!

Viết storyboard chỉ cần nhớ một điểm: bắt buộc phải viết rõ mỗi thời điểm, thông tin khán giả phải tiếp nhận là gì.

Bước này cũng để Claude hoàn thành, để nó theo ví dụ dưới đây, xuất cho bạn bảng storyboard video hoàn chỉnh.

Ở đây lấy một phim quảng cáo App ghi sổ 15 giây làm ví dụ:

```
0-3 秒    直接上痛点：一堆乱七八糟的小票和截图糊满屏幕，配一句“这个月的钱又去哪了？”
3-8 秒    产品出手：手指点一下“拍照记账”，小票自动变成一条条账单
8-12 秒   前后对比：左边是乱糟糟的小票，右边是一张清清楚楚的月度报表
12-15 秒  收尾：App 图标加一句下载引导，稳稳停住

```

> 0-3 giây Vào thẳng điểm đau: một đống hoá đơn nhỏ và ảnh chụp màn hình lộn xộn dán đầy màn hình, kèm một câu "Tiền tháng này lại đi đâu rồi?"
> 3-8 giây Sản phẩm ra tay: ngón tay chạm một cái vào "Chụp ảnh ghi sổ", hoá đơn nhỏ tự động biến thành từng dòng hoá đơn
> 8-12 giây So sánh trước sau: bên trái là hoá đơn nhỏ lộn xộn, bên phải là một bảng báo cáo tháng rõ ràng rành mạch
> 12-15 giây Kết thúc: biểu tượng App cộng một câu hướng dẫn tải xuống, dừng lại vững vàng

Mỗi đoạn đều phải viết rõ ba việc: lúc bắt đầu hình ảnh trông thế nào, lúc kết thúc trông thế nào, và đoạn này vì sao tồn tại.

Có lời thuyết minh thì lời thuyết minh của mỗi đoạn cũng cùng viết vào bảng storyboard, khớp trước mỗi câu chữ với hình ảnh tương ứng.

Nếu làm hiệu ứng động UI, càng phải yêu cầu nghiêm ngặt như vậy.

Làm ra một bảng storyboard như vậy, hữu dụng hơn không biết bao nhiêu lần so với trực tiếp nói với nó một câu "làm hình ảnh có sức sống hơn một chút".

Bảng storyboard chính là bản vẽ thi công trong việc sửa nhà, nếu có một đoạn ngay cả AI cũng không nói ra được vì sao phải có, thì trực tiếp cắt đoạn đó đi.

Bước 4, phối nhạc: để âm thanh và hình ảnh giẫm trên cùng một điểm

![](image_04.jpg)

Phối nhạc có hai cách, định nhạc trước rồi xếp hình ảnh hoặc hình ảnh làm xong cuối cùng mới phối nhạc, bất kể cách nào nhạc đều bắt buộc phải khớp với nhịp điệu của hình ảnh.

Bất kể là nhạc bản quyền hay khúc nhạc tự làm, việc đầu tiên chính là để AI phân tích nhạc nền, đo ra điểm nhịp phách, rồi khớp theo nhịp phách mà cắt hình ảnh.

Nếu hiệu ứng âm thanh là dùng code tổng hợp, thì đem điểm kích hoạt của mỗi hiệu ứng âm thanh, và mốc thời gian điều khiển sự thay đổi hình ảnh đặt trên cùng một hệ thời gian, không cần hiểu điều này nghĩa là gì, đem câu này gửi cho AI là được.

Làm như vậy là để tránh một vấn đề: âm thanh và hình ảnh không đồng bộ.

Ví dụ trong hình ảnh nút bấm đã ấn xuống rồi, tiếng click vẫn chưa vang, hoặc cắt ống kính không giẫm trên điểm trống.

Claude ở phương diện này làm rất tốt, thường sẽ tự kiểm tra, cho nên tôi gần như không gặp vấn đề này, nhưng GPT thì có, hơn nữa mấy lần đều như vậy.

Cho nên vẫn viết một chút haha.

Một bộ nhạc nền tốt, dùng tai nghe phải có lên xuống và cấu trúc

Âm nặng đánh thẳng vào lòng người, âm nhẹ như nước chảy róc rách

Nếu nghe bình bình nhạt nhạt, thì nghĩ cách sửa lại.

Bước 5, khởi công: dùng code làm ra hình ảnh

Nguyên lý render bằng code

Trước hết nói xem Claude khởi công thế nào.

Lấy 《一座城的年轮》 (Vòng tuổi của một thành phố) tôi làm mà nói, 3,573 khung hình, toàn bộ đều do Claude viết code render ra, không có một khung hình nào là dùng model video kiểu Seedance tạo ra.

Đó là vì Claude làm video, căn bản không phải đang "vẽ" video, mà là đang "viết" video.

Model video kiểu Seedance, là trực tiếp tạo ra cả một đoạn video, hình ảnh toàn dựa vào model tưởng tượng.

Claude không giống vậy, thứ nó viết là một chương trình.

Hiểu đơn giản, chương trình này giống như một bản thuyết minh mang theo thời gian: bạn tuỳ tiện báo một thời điểm, ví dụ 37 giây, nó liền có thể nói cho bạn giây này mỗi thứ trên màn hình ở đâu, trông thế nào, màu gì, tức là hình ảnh của giây này.

Rồi lại để công cụ render bắt đầu từ giây 0, từng khung hình từng khung hình hỏi xuống, chụp lại mỗi khung hình, rồi render tổng hợp thành một file video.

Làm như vậy lợi ích lớn nhất chính là: hình ảnh video có thể kiểm soát, sửa cũng đặc biệt tiện!

Một hình ảnh nào đó trong video không đúng, sửa code tương ứng.

Đoạn phụ đề nào màu không đúng, sửa một dòng code là được.

Tư liệu nào muốn đổi, đổi file trong thư mục, rồi render lại một lượt.

Mà model video truyền thống kiểu Seedance, vì muốn sửa một chi tiết nhỏ trong hình ảnh, nó phải tạo lại toàn bộ ống kính, hơn nữa còn có thể sửa hỏng hình ảnh vốn rất tốt của phiên bản trước, phương diện này ưu thế của code vô cùng rõ ràng.

Phải chú ý một chút là code làm video cũng không phải có thể giải quyết toàn bộ vấn đề.

Ví dụ người thật xuất hiện, cảnh quay cảm giác quay thật rất mạnh, động tác nhân vật phức tạp,

dựa vào code thì không xử lý nổi, vẫn phải dựa vào quay thật hoặc model video kiểu Seedance.

Như giới thiệu sản phẩm, trình diễn giao diện phần mềm, trực quan hoá dữ liệu, animation chữ, sơ đồ quy trình, dùng Claude viết code để làm, chính là đòn giáng cấp độ [ghi chú dịch: "降维打击" — tấn công hạ chiều, ý là áp đảo hoàn toàn] đích thực.

Một số điểm nhỏ của hiệu ứng động video:

Tôi từng thử làm rất nhiều animation, phát hiện rất nhiều animation chỉ là đem đồ vật dọc theo một đường cong, từ một nơi chuyển đến một nơi khác. Mà hiệu ứng động video tốt, có thể khiến người ta nhìn ra đồ vật nặng nhẹ và chính phụ, trong này có mấy chi tiết nhỏ:

- • Đồ vật nhỏ (nút bấm, công tắc, biểu tượng nhỏ): động tác phải nhanh, cạch một cái là vào vị trí, đừng dây dưa.

- • Đồ vật lớn (panel, cửa sổ pop-up, cả khối hình ảnh): phải có chút trọng lượng, rơi xuống dừng lại vững vàng.

- • Chữ: vào sân có thể nhanh chuẩn ác, nhưng vào rồi nhất định phải dừng lâu thêm một chút, để người ta đọc xong.

Cho nên trong này điều mấu chốt nhất chính là trực tiếp nói rõ với AI: đồ vật kích thước không giống nhau, cách chuyển động cũng không giống nhau, mỗi loại đồ vật chuyển động thế nào, cần xác định trước.

Sau khi sửa xong, lại để model tự kiểm tra một chút, tiêu chuẩn kiểm nghiệm chính là: mỗi lần hình ảnh chuyển động xong, khán giả có biết mắt bước tiếp theo nên nhìn đi đâu không. Nếu không biết, đoạn animation này chính là đang tranh sân khấu với thông tin cốt lõi, cần sửa.

Nhiều tỉ lệ khung hình làm riêng

![](image_05.jpg)

Thông thường mà nói, chúng ta làm xong một bộ phim, chắc chắn không phải chỉ đăng lên một nền tảng,

mỗi nền tảng yêu cầu về tỉ lệ khung hình đều không giống nhau, có màn hình ngang, cũng có màn hình dọc.

Màn hình ngang 16:9 và màn hình dọc 9:16, bố cục hoàn toàn không giống nhau.

Cho nên tốt nhất đừng làm xong một video ngang, rồi dùng phần mềm dựng phim trực tiếp cắt một miếng dọc ra.

Đã dùng code làm ra video, thì thống nhất dùng cách sửa của code: tư liệu, trục thời gian, câu chuyện đều dùng cùng một bộ, chỉ là trong mã nguồn bố trí riêng cho mỗi tỉ lệ khung hình.

Màn hình ngang chỗ rộng, có thể đặt thêm một chút thông tin nền;

màn hình dọc thì phải làm phép trừ, đồ vật ít một chút, cỡ chữ lớn một chút, rồi từ trên xuống dưới xếp rõ ràng;

màn hình vuông chữ phải gọn chặt hơn, mỗi hình ảnh dừng thời gian cũng có thể ngắn một chút.

Mỗi tỉ lệ khung hình đều phải riêng ra một bảng thumbnail, riêng xác nhận xong, rồi mới render thành phẩm.

Bước 6, nghiệm thu: trước tiên ra thumbnail để AI tự bắt lỗi, rồi lưu trữ bản vẽ

![](image_06.jpg)

Đây là bước dễ bỏ qua nhất, nhưng thực ra vô cùng quan trọng.

Việc phía trước hoàn thành rồi, rất nhiều người liền trực tiếp để AI render thành phẩm, rồi tự mình xem, góp ý kiến. Nhưng tình huống thực tế là, cho dù tự mình xem rồi, cũng có thể vẫn không có cách nói chính xác ra chỗ nào không đúng. Cách đỡ tốn công nhất chính là: trước tiên để nó ra một bảng thumbnail.

Mỗi nút thắt quan trọng chụp một khung hình, ghép lại với nhau.

Cầm bức hình này, để AI theo mấy điểm dưới đây kiểm tra trọng điểm:

```
缩到手机大小，字还看得清吗？
界面和数据是真的，还是它偷偷画的？
转场中间那几帧，有没有糊成一团？
前 2 秒能不能把人留住？
最后一帧能不能直接拿来当封面？
```

> Thu nhỏ đến kích thước điện thoại, chữ còn nhìn rõ không?
> Giao diện và dữ liệu là thật, hay là nó lén vẽ?
> Mấy khung hình ở giữa chuyển cảnh, có nhoè thành một cục không?
> 2 giây đầu có thể giữ người lại không?
> Khung hình cuối cùng có thể trực tiếp lấy làm ảnh bìa không?

Kiểm tra xong, để nó chỉ chọn ra vấn đề nghiêm trọng nhất, nói rõ hình ảnh có vấn đề ở giây thứ mấy, sửa thế nào, rồi chỉ sửa mấy đoạn này, chỉ render lại mấy đoạn này, đừng làm lại toàn bộ phim.

Nghiệm thu xong, còn một việc cuối cùng: cố định hoá quy trình chế tác.

Nếu toàn bộ phim làm xong, về sau không quản nữa, mọi quyết định đều đặt trong lịch sử trò chuyện,

thì thực ra vẫn chưa tích luỹ ra một bộ quy trình video của riêng mình.

Cho nên chúng ta nên để AI sắp xếp lại một chút, đem mọi quyết định quan trọng đều sắp xếp thành tài liệu, đặt trong thư mục chuyên dụng, lần sau lại làm phim tương tự, AI liền có thể trực tiếp đọc, hiệu suất phương diện này trực tiếp kéo đầy.

Thư mục của tôi đại khái chia như vậy:

```
我的视频工作室/
 ├── 立项单.md      这支片子要说什么，哪些产品信息不能动
 ├── 风格说明.md    颜色、字体、动作规矩，还有不准用的套路
 ├── 分镜表.md      每一秒演什么，每个镜头为什么要有
 ├── 素材/          确认过的 Logo、截图、音乐
 ├── 源码/          做视频的代码
 ├── 检查记录/      每一轮的缩略图看板和改了什么
 └── 成片/          各个画幅导出的视频
```

> Studio video của tôi/
>  ├── Phiếu-lập-dự-án.md      Bộ phim này muốn nói gì, những thông tin sản phẩm nào không được động vào
>  ├── Thuyết-minh-phong-cách.md    Màu sắc, font chữ, quy củ động tác, còn có chiêu không được dùng
>  ├── Bảng-storyboard.md      Mỗi giây diễn gì, mỗi ống kính vì sao phải có
>  ├── Tư-liệu/          Logo, ảnh chụp màn hình, âm nhạc đã xác nhận
>  ├── Mã-nguồn/          Code làm video
>  ├── Hồ-sơ-kiểm-tra/      Bảng thumbnail mỗi vòng và đã sửa gì
>  └── Thành-phẩm/          Video xuất ra của các tỉ lệ khung hình

Có thư mục này, làm bộ tiếp theo sẽ trở nên vô cùng nhẹ nhàng.

Đổi phiếu lập dự án và tư liệu đi, quy củ trong thuyết minh phong cách, danh sách kiểm tra, định dạng bàn giao đều có thể nguyên dạng tiếp tục dùng, không cần lại lặp lại nói với AI một lượt.

Đây cũng là mấu chốt có thể ổn định làm ra bộ video tiếp theo hay không.

Đồng thời cũng là cách hữu hiệu nhất phòng AI làm nhiệm vụ dài làm làm bỗng nhiên đi chệch hướng.

Cho dù giữa chừng đứt đoạn, nó cũng có thể tự lật lại thư mục một lượt, xem làm đến bước nào rồi, còn thiếu gì, tiếp tục làm xuống.

Nếu bạn lười tự mình từ số không dựng lên, cũng có thể trực tiếp dùng Skill có sẵn,

cái tôi dùng làm vòng tuổi chính là Skill mã nguồn mở của Lemomo: Lemo Opuscar

### Ba, Prompt có sẵn: nhào 6 bước ở trên thành một đoạn prompt

Tôi nhào 6 bước ở trên thành một đoạn prompt, trực tiếp sao chép, sửa sửa nội dung trong ngoặc là dùng được:

```
你现在是这支视频的导演，也是写代码的动效师。
我们用代码来做这支片子，
像装修一样一步一步来，每一步做完先停下来给我看。

第一步：定需求
这支片子 [X] 秒，给 [谁] 看，看完要记住：[一句话]。
只能用我给的素材：[素材文件夹]。缺什么就停下来问我，
不准自己画界面、编数据。

第二步：找参考
先看 [参考片]，拆出配色、字体、构图、节奏、动作手感，写成“风格说明.md”给我确认。

第三步：出分镜
写“分镜表.md”：每一段几秒到几秒、开始和结束是什么画面、这一段为什么要有；有解说词的话一起写上。我确认了再往下做。

第四步：配音乐
先分析配乐，量出节拍点。切镜头、音效和画面变化都卡在节拍上，用同一套时间点。

第五步：开工
小东西动作干脆，大东西落得沉稳，文字进场快、停得久。
每一帧都要能单独渲染出来，方便以后只改其中一段。
16:9 和 9:16 在源码里分开排版，不准拿横屏硬裁。

第六步：验收和存档
渲染全片之前，每个关键节点截一帧拼成一张图，自己先检查：字看不看得清、素材是不是真的、转场有没有糊、前 2 秒有没有钩子。
挑出最严重的 3 个问题，标清楚第几秒、怎么改，只改这几段。
做完后把立项单、风格说明、分镜表、检查记录都存进项目文件夹。

最后交给我：各个画幅的成片、封面、缩略图看板、全部源码，再加一句话告诉我还有哪里拿不准，需要我亲自看一眼。
```

> Bây giờ bạn là đạo diễn của video này, cũng là chuyên viên hiệu ứng động viết code.
> Chúng ta dùng code để làm bộ phim này,
> như sửa nhà vậy từng bước một mà đi, mỗi bước làm xong trước tiên dừng lại cho tôi xem.
>
> Bước thứ nhất: định nhu cầu
> Bộ phim này [X] giây, cho [ai] xem, xem xong phải nhớ: [một câu].
> Chỉ được dùng tư liệu tôi đưa: [thư mục tư liệu]. Thiếu gì thì dừng lại hỏi tôi,
> không được tự vẽ giao diện, bịa dữ liệu.
>
> Bước thứ hai: tìm tham chiếu
> Trước tiên xem [phim tham chiếu], mổ ra phối màu, font chữ, bố cục, nhịp điệu, cảm giác tay của động tác, viết thành "Thuyết-minh-phong-cách.md" cho tôi xác nhận.
>
> Bước thứ ba: ra storyboard
> Viết "Bảng-storyboard.md": mỗi đoạn từ mấy giây đến mấy giây, bắt đầu và kết thúc là hình ảnh gì, đoạn này vì sao phải có; có lời thuyết minh thì cùng viết lên. Tôi xác nhận rồi mới làm tiếp xuống.
>
> Bước thứ tư: phối nhạc
> Trước tiên phân tích nhạc nền, đo ra điểm nhịp phách. Cắt ống kính, hiệu ứng âm thanh và thay đổi hình ảnh đều khớp trên nhịp phách, dùng cùng một hệ thời điểm.
>
> Bước thứ năm: khởi công
> Đồ vật nhỏ động tác dứt khoát, đồ vật lớn rơi xuống trầm ổn, chữ vào sân nhanh, dừng lâu.
> Mỗi khung hình đều phải có thể render riêng ra, tiện cho sau này chỉ sửa một đoạn trong đó.
> 16:9 và 9:16 trong mã nguồn bố trí riêng, không được lấy màn hình ngang cắt cứng.
>
> Bước thứ sáu: nghiệm thu và lưu trữ
> Trước khi render toàn bộ phim, mỗi nút thắt quan trọng chụp một khung hình ghép thành một bức hình, tự kiểm tra trước: chữ nhìn có rõ không, tư liệu có phải thật không, chuyển cảnh có nhoè không, 2 giây đầu có hook không.
> Chọn ra 3 vấn đề nghiêm trọng nhất, đánh dấu rõ giây thứ mấy, sửa thế nào, chỉ sửa mấy đoạn này.
> Làm xong đem phiếu lập dự án, thuyết minh phong cách, bảng storyboard, hồ sơ kiểm tra đều lưu vào thư mục dự án.
>
> Cuối cùng giao cho tôi: thành phẩm của các tỉ lệ khung hình, ảnh bìa, bảng thumbnail, toàn bộ mã nguồn, cộng thêm một câu nói cho tôi còn chỗ nào chưa nắm chắc, cần tôi đích thân xem một cái.

Lần sau làm video mới, trực tiếp đem bộ này qua sửa mấy chữ là tiếp tục dùng được

Không cần mỗi lần đều bắt đầu từ số không, tối đa hoá phòng ngừa quay số.

### Bốn, Cuối cùng

Đối với việc dùng Claude làm video mà nói, làm ra một video rất tốt thật sự không khó, từng chút một mà nghĩ, dù sửa thêm mấy vòng cũng được, nhưng khó là có thể ổn định làm ra bộ thứ hai, bộ thứ 3, hơn nữa bộ sau tốt hơn bộ đầu tiên.

Bộ quy trình này giải quyết chính là vấn đề này.

Cho nên lần sau trước khi làm video, trước tiên hỏi mình ba câu hỏi: phiếu lập dự án có chưa, phim tham chiếu đưa chưa? Có cách chụp khung hình kiểm tra không?

Ba thứ đều không có, vậy vẫn là dựa vào vận may thăm dò.

Ba thứ đều có rồi, mỗi làm một bộ phim, bộ quy trình này sẽ thuận tay thêm một chút.

Cuối cùng còn phải nói một câu: trước khi tôi bắt đầu làm video, tôi đã xem rất nhiều bài viết liên quan, vô cùng hữu ích, một số phương pháp và cách nghĩ làm bài trong đó đều rất đáng tham khảo, đối với tôi có ảnh hưởng vô cùng lớn.

Hứng thú mọi người có thể đi xem:

-  Movez《How to build motion design studio with Opus 5.5 (Full-course)》

- seeco《Opus 5.5 Motion Design: What the Viral ‘One-Prompt’ Videos Are Hiding》

- rari《Motion Engineering: Build a Video Studio Around Opus 5.5》

### Về tôi

Tôi là Eian

Ngày thường suốt ngày ngâm mình trong AI: viết Skill, làm video, dựng workflow AI.

Thấy hữu ích thì lưu lại trước, hoan nghênh theo dõi, cùng nhau tiến bộ.
