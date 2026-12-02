# Đừng còn “rút thăm” bằng một câu! 6 bước xây workflow video, để AI dùng code ra phim ổn định

- **Tác giả:** Eian (@EianLu)
- **Thời gian:** 2026-10-29 18:03:23 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/EianLu/status/2115761407774118044
- **ID:** 2115761407774118044
- **Tương tác (lúc tải):** likes: 1,727, reposts: 229, replies: 71, quotes: 56, bookmarks: 3,285, impressions: 228,293
- **Loại:** X Article
- **Tiêu đề gốc:** 别再用一句话抽卡了！6步构建视频工作流，让AI用代码稳定出片。
- **Tiêu đề dịch:** Đừng còn “rút thăm” bằng một câu! 6 bước xây workflow video, để AI dùng code ra phim ổn định
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc bằng tiếng Trung. Một số mẫu, bảng phân cảnh, prompt gom 6 bước và sơ đồ thư mục trong bản `plain_text` bị trống; đã chú thích tại chỗ.

## Tóm tắt (tiếng Việt)

Tác giả khuyên đừng tạo video AI bằng một câu prompt may rủi, mà hãy xây workflow 6 bước (chốt nhu cầu, tìm tham khảo, ra phân cảnh, phối nhạc, làm bằng code, nghiệm thu và lưu kho) để AI ra video ổn định hơn.

## Nội dung bài (bản dịch đầy đủ)

Nếu tạm chưa dùng được Claude, đổi sang mô hình khác, ví dụ DeepSeek, đọc xong bài này mình tin bạn cũng sẽ có thu hoạch.
Trước hết nói một nhận thức cơ bản: mình thấy giờ dùng AI làm video đúng là một cửa gió rất lớn.
Dùng tốt năng lực này, bạn có thể làm một chuỗi video, mở kênh trên các mạng xã hội khác nhau.
Khi video nổi, tự sẽ có đơn thương mại tìm tới, đồng thời tích được một lượng lớn fan.
Và hiện nhiều nền tảng trong nước cũng đang đẩy tuyến video AI.
Ví dụ Xiaohongshu có hoạt động 「AI nói hộ tôi」, Douyin có 「vibe kiến thức đại thưởng」, đều là chương trình khích lệ cho loại video này.
Ví dụ bộ mình làm gần đây: 「Vân niên của một thành phố」 trên toàn mạng có hơn 200.000 người xem, cũng thu hút nhiều bạn đi làm lại, đặc biệt trên X, trong 1 ngày mình tăng hơn nghìn follow, cũng nhận không ít lời hỏi.

Nhưng mình thấy với việc dùng AI làm video, nhiều người vẫn còn hiểu nhầm, ví dụ mình nhận rất nhiều tin riêng hỏi prompt của video là gì, nhưng thật sự không có loại prompt thần thánh nào chỉ một đoạn là để AI sinh ra một video rất choáng; và mình nghĩ một video thật sự hay cũng không thể chỉ dựa một câu prompt mà ra được, ở giữa có rất nhiều quy trình, rất nhiều bước.
Nghĩa là năng lực mô hình của Claude mạnh đến mấy, làm video vẫn phải coi trọng quy trình cơ bản.
Điều ta cần xây là một workflow có hệ thống, vừa ra phim ổn định vừa nắm được chất lượng video.
Vì vậy bài này mình sẽ chia rõ cả 6 bước của bộ workflow “làm video bằng code” mà mình đã chạy thông.
Nếu tạm chưa dùng được Claude, đổi sang mô hình khác như DeepSeek, mình tin cũng có chỗ đáng tham khảo.

I. Hố mình đã giẫm: một video sửa tới 8 bản
Một sự thật rất đau:
Cách làm video của hầu hết mọi người hiện nay là: đưa Claude một đoạn prompt, rồi sinh một video, không ưng thì soi lỗi trên video đã sinh.
Trước mình cũng làm vậy, có video mình sửa 8 bản mới tạm ưng, sau mới thấy không đúng, vì những bước giữa quyết định một bộ phim hay dở đã bị mình nhảy hết.
Mình có quá nhiều kinh nghiệm máu xương, chỉ cần bắt nó xong một phát, nó đưa cho bạn toàn template đồng phục đầy đường.
Sau nghĩ ra, lý do cũng đơn giản: cả quá trình do mô hình làm, để cho xong việc, nó bản năng lấy công thức mặc định an toàn, đại chúng nhất để cho qua; đừng hỏi mình biết thế nào, mình thiệt đủ rồi haha.

Vì vậy sau đó mình điểm lại toàn diện, thấy từ có ý đến thành phẩm, ở giữa thực ra có 6 bước:
1. Chốt nhu cầu: bộ này nói gì, cho ai xem, chất liệu nào bắt buộc phải dùng footage thật
2. Tìm tham khảo: chốt bộ này phải trông như thế nào
3. Ra phân cảnh: chốt từng đoạn diễn gì, chuyện và lời thuyết minh đã đúng chưa
4. Phối nhạc: nhạc đi thế nào, nhịp khóa ở đâu?
5. Bắt tay làm: dùng code làm ra từng khung.
6. Nghiệm thu lưu kho: khung nào sai, vì sao sai? Rồi lưu kinh nghiệm lần này lại.

Cả quy trình giống sửa nhà: trước chốt phong cách, rồi đi xem nhà mẫu, rồi ra bản vẽ thi công, rồi mới khởi công, cuối cùng nghiệm thu.
Không hiểu cũng không sao, 6 bước này Claude đều tự làm được, mấu chốt là làm sao để nó làm.
Bình thường 6 bước này là tách riêng, phải đi từng bước, tuyệt đối không dồn hết thành một bước.
Vì vậy việc ta cần làm là, trước khi nó chính thức render, lần lượt落地 từng bước này.
Dưới đây mình sẽ giảng rõ từng bước kinh nghiệm làm video của mình.

II. 6 bước để ra một bộ phim

Bước 1, chốt nhu cầu: viết phiếu lập hạng mục, đừng viết “văn vở cảm giác không khí”
Nói trước một tình huống rất phổ biến: bảo AI “giúp mình làm một video sản phẩm có chất”, đó là ví dụ rất sai, thậm chí còn không đáng gọi là văn vở.
Đừng tin chuyện một câu ra luôn; ra thì ra được, nhưng bạn ra được thì người khác cũng ra được,
đặc sắc của video bạn hoàn toàn không có, “mùi AI” đến từ đó.
Phiếu lập hạng mục chỉ làm một việc: tách phần sự thật trong video với phần mô hình được phép tự phát.
Nói đơn giản hơn: máy đẩy-kéo thế nào, đặt máy ở đâu, mô hình có thể tự nghĩ thiết kế, phần mở đầu nó cũng có thể thiết kế móc hơn, nhưng footage thật trong video thì không được phát tùy ý.

Cách đúng là, trước khi chính thức khởi công, phải nghĩ rõ vài câu hỏi này:
• Video này định đăng nền tảng nào, cho ai xem?
• Xem xong, điều bạn muốn người khác nhớ nhất là gì?
• Thứ gì bắt buộc dùng footage thật, tuyệt đối không bịa, ví dụ logo, giao diện sản phẩm, số liệu.
• Thứ gì tuyệt đối không được xuất hiện trong video này?
Nghĩ rõ rồi, bước đầu là đưa phiếu lập hạng mục đã viết cho AI,
không biết viết thì tham khảo mẫu của mình, điền chỗ trống là được:

*(Trong bản plain_text gốc, mẫu phiếu lập hạng mục bị trống.)*

Nếu làm phim quảng cáo sản phẩm, bạn cũng có thể đưa link website cho Claude
để nó tự thu thập đủ ảnh chụp giao diện cần làm thành animation.
Xong thì ta chỉ cần xem lại bộ nguyên liệu này, xác nhận ổn là được.

Bước 2, tìm tham khảo: đưa phim tham khảo, để nó hiểu trước vì sao phim đó hay
Phần lớn trường hợp ta khó dùng ngôn ngữ chuyên môn để mô tả rõ khung hình muốn có, trong đó có nhiều thuật ngữ, đẩy-kéo thế nào, vận máy thế nào; khi nói không ra thì chỉ còn giao cho mô hình tự quyết, rồi nó sẽ tự ghép một bộ.
Nhưng lại trở về tình huống trước: nó sẽ lấy công thức mặc định an toàn, đại chúng nhất để cho qua.
Lúc này đưa thẳng phim tham khảo là hiệu quả nhất, hơn hẳn việc tự mình cố mô tả; mô tả không chuẩn, mô hình càng dễ hiểu sai, phản tác dụng.
Cứ đưa một tấm ảnh hoặc một clip ngắn, hoặc thư mục tác phẩm mình từng làm, để nó hiểu trước vì sao những bản tham khảo đó đẹp.
Prompt dùng cái này:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

Bước này xong, nó thường đưa một bản mô tả phong cách, chứ không chỉ bắt chước khung hình của phim tham khảo.
Bản mô tả phong cách đó chính là “nhà mẫu” của bộ này, mọi khung hình sau phải làm theo phong cách đó.

Bước 3, ra phân cảnh: chốt khung hình và câu chuyện trước

Vấn đề phân cảnh giải quyết rất đơn giản: phần lớn lúc bạn sẽ thấy video mình muốn và bộ AI đưa hoàn toàn không cùng một chuyện; còn cốt truyện, đặc biệt video dạng giảng, lời thuyết minh AI viết khác hẳn điều bạn muốn nói, đợi làm xong mới phát hiện, muốn sửa lại phải lật toàn bộ làm lại.
Vì vậy để giảm làm lại, phải ra phân cảnh trước, chốt phong cách và toàn bộ khung hình câu chuyện, rồi mới hoàn thiện.
Đây là bước rất quan trọng, nhất định phải làm!
Viết phân cảnh chỉ cần nhớ một điểm: phải viết rõ tại mỗi mốc thời gian, thông tin khán giả cần nhận là gì.
Bước này cũng để Claude làm, bảo nó theo ví dụ dưới, xuất cho bạn bảng phân cảnh đầy đủ của video.
Ở đây lấy ví dụ một phim quảng cáo app ghi chép 15 giây:

*(Trong bản plain_text gốc, bảng phân cảnh ví dụ bị trống.)*

Mỗi đoạn phải viết rõ ba việc: lúc bắt đầu khung hình thế nào, lúc kết thúc thế nào, và vì sao đoạn này tồn tại.
Nếu có lời thuyết minh, hãy viết luôn lời từng đoạn vào bảng phân cảnh, khớp trước từng câu với khung hình tương ứng.
Nếu làm motion UI thì càng phải yêu cầu chặt như vậy.
Làm được một bảng phân cảnh như vậy, hơn việc nói một câu “cho khung hình sống động hơn” không biết bao nhiêu lần.
Bảng phân cảnh chính là bản vẽ thi công trong sửa nhà; nếu có đoạn ngay AI cũng nói không ra vì sao phải có, thì cắt đoạn đó luôn.

Bước 4, phối nhạc: để âm thanh và hình giẫm cùng một nhịp

Phối nhạc có hai cách: chốt nhạc rồi mới xếp hình, hoặc hình xong mới phối nhạc; dù cách nào nhạc cũng phải khớp nhịp với hình.
Dù nhạc bản quyền hay tự làm, việc đầu là để AI phân tích nhạc nền, đo các điểm nhịp, rồi cắt hình theo nhịp.
Nếu effect được tổng hợp bằng code, thì đặt điểm kích hoạt từng effect và timestamp điều khiển thay đổi hình trên cùng một trục thời gian; không cần hiểu nghĩa là gì, gửi câu này cho AI là được.
Làm vậy để tránh một vấn đề: âm-hình lệch nhịp.
Ví dụ trong hình nút đã nhấn xuống, tiếng click chưa vang, hoặc cắt ống không giẫm đúng nhịp trống.
Claude làm việc này rất tốt, thường tự kiểm, nên mình几乎 không gặp, nhưng GPT thì có, và đã vài lần như vậy.
Nên mình vẫn viết ra haha.
Một bản nhạc nền hay, nghe phải có nhấp nhô và cấu trúc
Âm nặng đập thẳng vào người, âm nhẹ như nước chảy
Nếu nghe bằng phẳng, hãy tìm cách sửa thêm.

Bước 5, bắt tay làm: dùng code làm ra khung hình
Nguyên lý render bằng code
Nói trước Claude “khởi công” thế nào.
Lấy bộ 《Vân niên của một thành phố》 mình làm, 3.573 khung hình, toàn bộ do Claude viết code render ra, không một khung nào sinh từ mô hình video kiểu Seedance.
Vì Claude làm video, vốn không phải đang “vẽ” video, mà đang “viết” video.
Mô hình video như Seedance là sinh thẳng cả một đoạn, khung hình toàn dựa mô hình tưởng tượng.
Claude khác, nó viết một đoạn chương trình.
Hiểu đơn giản, đoạn chương trình đó như một bản hướng dẫn gắn thời gian: bạn báo một mốc, ví dụ giây 37, nó nói được giây đó mỗi thứ trên màn hình ở đâu, trông thế nào, màu gì, tức khung hình của giây đó.
Rồi để công cụ render hỏi từ giây 0, từng khung một, cắt từng khung, rồi render ghép thành file video.

Lợi lớn nhất của cách này: khung hình kiểm soát được, sửa cũng đặc biệt tiện!
Một khung trong video sai, sửa đoạn code tương ứng.
Màu phụ đề đoạn nào sai, sửa một dòng là xong.
Muốn đổi tấm nguyên liệu, đổi file trong thư mục, rồi render lại.
Còn mô hình video truyền thống như Seedance, để sửa một chi tiết nhỏ trong khung, nó phải sinh lại cả ống, và có thể làm hỏng khung vốn rất tốt của bản trước; ở điểm này lợi thế của code rất rõ.
Cũng要注意 làm video bằng code không giải được hết mọi vấn đề.
Ví dụ người thật ra hình, cảnh cảm giác quay thật mạnh, động tác nhân vật phức tạp,
dựa vào code thì không xong, vẫn phải quay thật hoặc dùng mô hình video như Seedance.
Còn giới thiệu sản phẩm, demo giao diện phần mềm, trực quan hóa dữ liệu, animation chữ, sơ đồ quy trình, dùng Claude viết code mà làm thì đúng là đánh lệch tầng.

Vài điểm nhỏ về motion video:
Mình đã thử làm nhiều animation, thấy nhiều cái chỉ là đưa đồ trượt theo một đường cong từ chỗ này sang chỗ kia. Motion video hay phải để người xem thấy độ nặng-nhẹ và chính-phụ, trong đó có vài chi tiết nhỏ:
• Đồ nhỏ (nút, công tắc, icon nhỏ): động tác phải nhanh, “cạch” một cái là tới, đừng lê thê.
• Đồ lớn (panel, pop-up, cả khối khung hình): phải có chút trọng lượng, rơi xuống dừng chắc.
• Chữ: vào khung có thể nhanh, chính, mạnh, nhưng vào rồi phải dừng thêm một lúc, để người xem kịp đọc.
Vì vậy điều then chốt nhất là nói thẳng với AI: đồ to nhỏ khác nhau thì cách động khác nhau, mỗi loại động thế nào phải chốt trước.
Sửa xong, để mô hình tự kiểm lại, tiêu chuẩn là: mỗi lần khung hình động xong, khán giả có biết mắt bước tiếp phải nhìn đâu. Nếu không biết, đoạn animation đó đang giành sân với thông tin cốt lõi, cần sửa.

Làm tách theo nhiều khung hình

Thường khi làm xong một bộ, chắc chắn không chỉ đăng một nền tảng,
mỗi nền tảng yêu cầu khung hình khác nhau, có ngang, có dọc.
Ngang 16:9 và dọc 9:16, bố cục hoàn toàn khác.
Vì vậy tốt nhất đừng làm xong một video ngang rồi lấy phần mềm dựng cắt một mảnh dọc ra.
Đã dùng code làm video thì thống nhất cách sửa bằng code: nguyên liệu, trục thời gian, câu chuyện dùng cùng một bộ, chỉ trong mã nguồn sắp xếp riêng cho từng khung hình.
Ngang chỗ rộng, có thể để thêm thông tin nền;
Dọc thì phải làm phép trừ, ít đồ hơn, cỡ chữ lớn hơn, rồi xếp rõ từ trên xuống;
Khung vuông thì chữ phải chặt hơn, thời gian dừng mỗi khung cũng có thể ngắn hơn.
Mỗi khung hình phải ra riêng một bảng thumbnail để xem, xác nhận riêng rồi mới render thành phẩm.

Bước 6, nghiệm thu: trước hết ra bảng thumbnail để AI tự bắt lỗi, rồi lưu bản vẽ vào kho

Đây là bước dễ bị bỏ quên nhất, nhưng thực ra rất quan trọng.
Việc trước xong, nhiều người để AI render thành phẩm luôn, rồi tự xem, tự góp ý. Thực tế là dù tự xem, cũng có thể vẫn không nói chính xác chỗ nào sai. Cách nhàn nhất: trước hết để nó ra một bảng thumbnail.
Cắt một khung ở mỗi nút then chốt, ghép lại.
Cầm tấm đó, để AI kiểm trọng điểm theo vài ý dưới:

*(Trong bản plain_text gốc, danh sách tiêu chí kiểm bị trống.)*

Kiểm xong, chỉ để nó挑 những vấn đề nặng nhất, nói rõ vấn đề nằm ở giây thứ mấy, sửa thế nào, rồi chỉ sửa những đoạn đó, chỉ render lại những đoạn đó, đừng làm lại cả phim.
Nghiệm thu xong còn một việc cuối: đóng cứng quy trình sản xuất.
Nếu làm xong cả bộ rồi bỏ đó, mọi quyết định nằm hết trong lịch sử chat,
thì thực ra vẫn chưa lắng được một bộ quy trình video của riêng mình.
Vì vậy ta nên để AI sắp xếp lại, gom mọi quyết định then chốt thành tài liệu, để trong thư mục riêng; lần sau làm bộ tương tự, AI đọc thẳng được, hiệu quả kéo满 luôn.
Thư mục của mình roughly chia thế này:

*(Trong bản plain_text gốc, sơ đồ thư mục bị trống.)*

Có thư mục này, làm bộ sau sẽ nhẹ vô cùng.
Đổi phiếu lập hạng mục và nguyên liệu, còn luật trong bản mô tả phong cách, checklist, định dạng bàn giao đều dùng tiếp được như cũ, không cần nói lại với AI từ đầu.
Đây cũng là then chốt để ra ổn định được bộ video tiếp theo.
Đồng thời là cách hữu hiệu nhất để ngăn AI làm việc dài rồi đột nhiên chạy lệch.
Dù giữa chừng đứt, nó cũng tự lật thư mục, xem đã tới bước nào, còn thiếu gì, rồi làm tiếp.
Nếu lười tự dựng từ không, cũng có thể dùng Skill có sẵn,
bộ “vân niên” mình dùng Skill mã nguồn mở của Lemomo: Lemo Opuscar

III. Prompt có sẵn: vo 6 bước trên thành một đoạn prompt
Mình đã vo 6 bước trên thành một đoạn prompt, copy thẳng, sửa nội dung trong ngoặc là dùng được:

*(Trong bản plain_text gốc, khối prompt gom 6 bước bị trống.)*

Lần sau làm video mới, lấy bộ này sửa vài từ là dùng tiếp
Không cần mỗi lần bắt đầu từ không, hạn chế tối đa việc “rút thăm”.

IV. Cuối cùng
Với việc dùng Claude làm video, làm ra một video rất hay thật sự không khó, nghĩ từng chút, dù sửa thêm vài vòng cũng được; cái khó là ổn định làm được bộ thứ hai, bộ thứ ba, và các bộ sau còn hơn bộ đầu.
Bộ quy trình này giải đúng vấn đề đó.
Vì vậy lần sau trước khi làm video, hãy tự hỏi ba câu: đã có phiếu lập hạng mục chưa, đã đưa phim tham khảo chưa? Có cách cắt khung để kiểm chưa?
Cả ba đều không có, thì vẫn đang dò bằng may rủi.
Cả ba đều có, mỗi lần làm một bộ, quy trình này sẽ càng vào tay hơn.
Cuối cùng còn phải nói: trước khi bắt đầu làm video, mình đã đọc nhiều bài liên quan, rất có ích, một số phương pháp và cách viết bài rất đáng học, ảnh hưởng lớn tới mình.
Ai quan tâm có thể xem:
Movez《How to build motion design studio with Opus 5.5 (Full-course)》
seeco《Opus 5.5 Motion Design: What the Viral ‘One-Prompt’ Videos Are Hiding》
rari《Motion Engineering: Build a Video Studio Around Opus 5.5》
Về mình
Mình là Eian
Ngày nào cũng ngâm trong AI: viết Skill, làm video, dựng workflow AI.
Thấy có ích thì lưu trước, hoan nghênh theo dõi, cùng tiến bộ.

## Media

- `image_01.jpg` (ảnh): https://pbs.twimg.com/media/HVypS6IbQAAcC_W.jpg?name=orig
- `image_02.jpg` (ảnh): https://pbs.twimg.com/media/HVyc-6NbgAAqow7.jpg?name=orig
- `image_03.jpg` (ảnh): https://pbs.twimg.com/media/HVydjmubcAAOcH0.jpg?name=orig
- `image_04.jpg` (ảnh): https://pbs.twimg.com/media/HVydUUWa4AAt5t5.jpg?name=orig
- `image_05.jpg` (ảnh): https://pbs.twimg.com/media/HVyd7dDa4AAGPgp.jpg?name=orig
- `image_06.jpg` (ảnh): https://pbs.twimg.com/media/HVydJL4akAASfBx.jpg?name=orig
