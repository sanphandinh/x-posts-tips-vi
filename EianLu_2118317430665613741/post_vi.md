# Claude Code / Codex + Seedance làm video AI: quy trình từ một ý tưởng đến thành phẩm

- **Tác giả:** Eian (@EianLu)
- **Thời gian:** 2026-11-05 19:20:06 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/EianLu/status/2118317430665613741
- **ID:** 2118317430665613741
- **Tương tác (lúc tải):** likes: 38,258, reposts: 5,674, replies: 894, quotes: 902, bookmarks: 77,026, impressions: 5,822,714
- **Loại:** X Article
- **Tiêu đề gốc:** Claude code/Codex+Seedance AI视频：从一个想法到成片的全流程
- **Tiêu đề dịch:** Claude Code / Codex + Seedance làm video AI: quy trình từ một ý tưởng đến thành phẩm
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc bằng tiếng Trung. Nhiều khối prompt hoàn chỉnh trong bản `plain_text` của X Article bị trống (tác giả viết “tôi đã gom thành prompt” rồi để trống); đã chú thích tại chỗ. Phần giải thích xung quanh được dịch đầy đủ.

## Tóm tắt (tiếng Việt)

Quy trình đầy đủ từ một ý tưởng đến thành phẩm video AI, dùng Claude Code/Codex làm “đạo diễn” kết hợp Seedance: viết chuyện, phân cảnh, chốt style, viết prompt, sinh video, kiểm tra và giao bài — nhằm giảm việc “rút thăm” may rủi.

## Nội dung bài (bản dịch đầy đủ)

Bài này chỉ giải một vấn đề: làm sao, nhờ một workflow đa mô hình và những lưu ý khi thao tác thật, dùng ít tiền nhất, tỷ lệ “rút thăm” thấp nhất, để ra được một video AI mà chính mình ưng.

Mấy hôm trước mình đăng một post, chia sẻ sơ mình làm video dùng những AI nào: Claude Code, Codex, Seedance.
Nhưng mình thấy biết dùng công cụ thực ra không phải phần khó nhất, ngược lại còn có thể là phần đơn giản nhất.
Từ một ý tưởng đến khi ra một bộ phim, ở giữa sẽ gặp rất nhiều vấn đề, ví dụ: phối hợp giữa các mô hình, dựng cốt truyện, bố cục khung hình, đặt máy, chuyển động ống kính, cách viết prompt, “rút thăm” video, v.v.
Những vấn đề đó mình đều đã gặp thật, cũng đã gom lại viết thành bài này, nên gần như phần lớn vấn đề bạn gặp khi làm video đều có thể tìm được câu trả lời ở đây!

Bài chia 2 phần: tầng công cụ, và tầng thao tác thật; nội dung chính là phần hai, bắt đầu từ một ý tưởng rồi từng bước ra một bộ phim完整, và đưa prompt đầy đủ.

I. Tầng công cụ: để Claude làm tổng đạo diễn, mình chỉ giao tiếp với nó
Mình dùng tổng cộng 3 mô hình: Claude Code, Codex, Seedance, thêm hai công cụ: ffmpeg và Python.
Sự phân công giữa các mô hình khác nhau, quan trọng nhất là Claude Code — nó là tổng đạo diễn, còn 2 cái kia được gắn vào Claude, cứ để Claude gọi là được.

Lợi của cách này là suốt quá trình mình chỉ cần nói chuyện với Claude, không phải cắt cửa sổ hay copy-paste lung tung, rất nhàn và hiệu quả cao.
Nếu tạm chưa có Claude thì dùng Codex cũng được, chỉ là mình thấy Claude thông minh hơn một chút, thẩm mỹ cũng cao hơn, nhưng việc cụ thể thì Codex đều làm được.
Còn cách gắn Seedance và Codex vào Claude Code thì rất đơn giản: nếu máy đã cài Claude và Codex, bạn nói thẳng với Claude là phần ảnh thì gọi Codex sinh; còn Seedance thì đăng ký tài khoản Volcano Engine (火山引擎), xin API key, rồi bảo Claude tự viết script cần viết, điền Key theo yêu cầu của nó là xong, phần còn lại nó lo.

Phân công từng mô hình xem bảng này:

*(Trong bản plain_text gốc, bảng phân công bị trống.)*

Một nguyên tắc quan trọng của thiết kế này là:
Prompt chỉ cần sửa vài chữ, vẽ lại một tấm ảnh cũng không tốn thêm tiền, nhưng sinh lại video thì trả tiền theo giây (ai cũng biết Seedance đắt thế nào rồi!).
Vì vậy lỗi phát hiện được trong chữ thì đừng để sót sang ảnh.
Lỗi phát hiện được trên ảnh thì đừng để sót sang video.

Mình đã viết mô hình cộng tác này thành prompt đầy đủ, trước khi làm video hãy gửi đoạn này cho Claude/Codex trước:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

II. Quy trình đầy đủ từ một ý tưởng đến video hoàn chỉnh
1. Từ một ý tưởng đến cốt truyện hoàn chỉnh
Trước hết, muốn làm video thì bản thân bạn chắc chắn phải có một ý, đại khái đây là câu chuyện thế nào, cốt truyện ra sao, rồi kể ý đó hoặc bản cốt truyện sơ cho AI nghe, không cần quá chi tiết, rồi trò chuyện với AI để nó giúp hoàn thiện, cho đến khi chốt được cốt truyện và mạch chuyện完整.
Mình cho rằng một câu chuyện完整 hay thực ra có tiêu chuẩn, ít nhất phải thỏa các yêu cầu sau:

1.1. Câu chuyện phải khớp logic đời thật
Bản thảo viết xong, mỗi khúc ngoặt phải lần theo hiện thực mà hỏi lại: vì sao lại thế? Đồ lấy từ đâu? Với tới không? Ngoài đời có thật diễn ra vậy không? Trừ khi video bạn làm vốn không cần xét logic đời thật.

1.2. Nói được bằng một câu là mình muốn diễn đạt gì
Viết xong tự hỏi: bộ này rốt cuộc muốn nói gì? Chỗ nào trong cốt truyện thiết kế hay nhất? Nếu chính mình cũng nói không ra, thì bộ này rất có thể cốt truyện nhạt, trường hợp đó hãy sửa thêm.

1.3. Mở đầu phải giữ người
Giờ xem video, vài giây là có thể vuốt đi, nên khung hình bắt mắt nhất phải để phía trước.

1.4. Phản ứng của người xung quanh phải giống người thật
Đây thực ra là điểm rất quan trọng, khuyên mỗi “gánh” hoặc khúc ngoặt trong cốt truyện viết 3 đoạn: vấn đề → nhân vật chính giải quyết thế nào → người xung quanh phản ứng ra sao.
Đặc biệt chú ý phản ứng phải có trước sau, kiểu vài người cùng một giây giơ tay thì nhìn phát biết là mô hình làm, ngoài đời không thể vài người giơ tay cùng lúc, rất giả.

Còn vài chi tiết cũng要注意, ví dụ người thật khi giật mình thì người sẽ hơi thụt ra sau.

1.5. Khung hình trong cốt truyện phải là thứ AI quay được, hoặc dễ quay được
Video AI có một số điểm yếu cố định, ví dụ: người chồng chéo, tay cầm vật nhỏ, chữ, gương và hình phản chiếu, đặc điểm không đối xứng trái-phải, đổi ánh sáng trong một take, một người làm liền ba động tác, góc nhìn xuống không thấy mặt, quá nhiều vai phụ. Những khung này rất dễ “rút thăm”, tức khó ra đúng một phát, nên ngay bước đầu viết chuyện đã phải cố tránh.
Cấu trúc chuyện cũng phải tính: ưu tiên dạng từng đoạn, đây là kiểu ổn nhất, vì giữa các ống không cần nối diễn. Còn cấu trúc mạch lạc liên tục thì dễ “xuyên bang” nhất, càng phải chú ý chỗ nối giữa từng đoạn.

Mình cũng đã gom thành prompt, gửi thẳng cho AI:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

Tới lúc này chuyện của bạn chắc cũng gần chốt, nhưng vẫn chưa được sang bước tiếp.
Mình rất khuyên lúc này hãy mở thêm một agent khác để duyệt lại câu chuyện, nói thẳng với Claude “mở một agent mới để duyệt chuyện này” là được, nhớ chỉ đưa bản chuyện đã chốt, đừng đưa file khác.
Chủ yếu vì agent chính đã nói chuyện với bạn rất lâu, nó biết bạn muốn nói gì, xem chuyện sẽ tự “não bổ”. Agent mới thì chẳng biết gì, giống khán giả xem lần đầu, chỗ nào không hiểu là chỗ thật sự chưa nói rõ, rất có ích cho việc sửa cốt truyện haha.
Các bước duyệt phía sau cũng vậy, chỉ đưa chuyện, không đưa kết luận, để nó xem một lượt theo yêu cầu rồi đưa kết luận sửa.
Có thể dùng prompt này:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

Bước này xong thì việc viết cốt truyện完整 có thể chốt hẳn.

2. Phân cảnh: chốt ngôn ngữ ống kính, bố cục và phối màu
Đây là bước chuẩn bị tiền kỳ quan trọng nhất, vì nó quyết định chất lượng video; mình thậm chí thấy bố cục và phối màu còn quan trọng hơn cốt truyện.
Chuyện hay đến mấy, ống kính không thiết kế tốt thì khung hình vẫn nhạt.
Nhưng ngôn ngữ ống kính với nhiều người khó diễn đạt bằng lời, đẩy-kéo-pan, đặt máy đều là thứ chuyên môn, diễn không rõ thì sao?
Cách hiệu quả nhất là tìm phim tham khảo. Chưa ăn thịt lợn thì cũng đã thấy lợn chạy rồi!
Rồi để Claude xem phim tham khảo từng khung, đo vị trí máy, tỷ lệ vào/ra khung, rồi học mà bắt chước.
Không có phim tham khảo cũng không sao, để Claude tự nghĩ theo các yêu cầu dưới.
Nhưng mỗi ống phải viết rõ: cỡ cảnh, vị trí máy, chuyển động máy, ai đi về đâu (ghi trái-phải trên khung), dựa biểu cảm nào để đẩy chuyện, chuyển sang ống sau thế nào.
Cụ thể có thể tham các yêu cầu sau:

2.1. Mỗi ống đổi góc
Kinh nghiệm của mình: cả phim góc nhìn ngang chính diện tối đa hai lần, còn lại dùng góc nhìn xuống, nhìn lên, từ phía sau, qua vai, quay xuyên đồ vật.
Máy càng nhiều, khung hình càng phong phú.

2.2. Trong khung phải luôn có thứ đang chuyển động
Nếu một ống người đứng im, đồ cũng im, khán giả nhìn như đang xem một tấm ảnh,
đó là ý mình nói “khung chết”.
Vì vậy phần lớn ống, tốt nhất có người hoặc đồ từ ngoài khung đi vào, hoặc từ trong khung đi ra, tức phải thiết kế rõ trong từng ống người đi thế nào.
Nếu người trong ống nhất định không đi, ví dụ thiết kế là ngồi suốt, thì cho thứ khác chuyển động, như một tờ giấy bay qua, hoặc người qua đường đi phía sau.
Còn một trường hợp là máy từ đầu đến cuối không động, gọi là máy cố định.
Nhưng mình thấy máy cố định khó dùng, dùng không khéo khung rất dễ đờ, nên càng phải cho người đi trong khung, ví dụ từ xa lại gần.
Cũng đừng để liền nhau nhiều ống cùng một cỡ khung, ví dụ toàn thân liên tục. Toàn thân, bán thân, cận mặt phải xen nhau.

2.3. Mỗi ống phải viết rõ cụ thể cái gì đang chuyển động
Trước khi viết mỗi ống, hãy tự hỏi: trong ống này rốt cuộc cái gì đang động? Có thể là máy đang động, tiêu điểm chuyển từ người này sang người kia, ánh sáng đang đổi, có thứ bay qua trước máy, hoặc chỉ một cử động nhỏ của nhân vật, như tay run.
Trong đó ít nhất phải có một thứ. Nếu không viết ra được thứ nào, nghĩa là ống này chưa nghĩ xong, phải nghĩ lại.
Nhưng không phải càng động càng tốt, cả phim cứ lắc cứ động cũng không được.
Chỗ đáng động thì động, chỗ đáng tĩnh thì tĩnh, mới có tương phản.

2.4. Chuyển động ống kính phải có lý do, không được động vì động.
Máy động một cái, nhất định vì có thứ muốn cho khán giả thấy. Ba kiểu dùng nhiều nhất:
Thứ nhất là theo một đồ hoặc một người, ví dụ một lá thư bay tới đâu, máy theo tới đó.
Thứ hai là từ từ đẩy gần để lấy cận.
Thứ ba là lúc đầu quay rất gần, rồi từ từ kéo ra, từ gần ra xa.

2.5. Mỗi giây cắt ra đều phải đẹp
Bộ phim dừng ở giây nào, tấm cắt ra cũng phải đẹp.
Cách đơn giản nhất là bố cục tỷ lệ vàng, nói nôm na là để đầu hoặc mắt rơi vào khoảng 38% hoặc 62% từ trái sang phải của khung, chứ không đặt chính giữa. Không hiểu cũng không sao, bảo AI cố dùng bố cục tỷ lệ vàng là được.

2.6. Phối màu phải thiết kế riêng
Đừng giao phối màu cho mô hình tự phát, phải chốt trước khi vẽ tấm đầu.
Ở đây thì theo sở thích của mình.
Có một mẹo nhỏ: thiết kế màu xong nhất định để Claude lập riêng một bảng màu cho từng trường.
Cuối cùng chuyển khung sang trắng đen cho Claude xem một lượt, nếu trắng đen rồi mà người với nền không tách được, nghĩa là tương phản sáng-tối không rõ, lúc đó phải chỉnh lại màu.

Các yêu cầu này mình cũng đã gom thành prompt:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

3. Chốt phong cách vẽ, vẽ ảnh thiết kế
Phân cảnh chốt xong thì tới bước xác định phong cách vẽ.
Phong cách vẽ là lối vẽ của bộ hoạt hình này, ví dụ hoạt hình Miyazaki là vẽ tay, mềm, màu ấm.
Cũng có lối đường nét giản, như cắt giấy, hoặc lối tả thực trông giống ảnh thật, rồi còn kiểu hoạt hình Mỹ, cảm giác nét vẽ tay.
Ở bước này có ảnh tham khảo là tốt nhất, gửi cho AI là được.
Bước này Claude chịu trách nhiệm viết prompt, Codex chịu trách nhiệm vẽ, mình chỉ việc xem có đúng phong cách muốn không.
Phong cách chốt xong, vẽ thêm một tấm thiết kế cho từng nhân vật và đạo cụ cố định.
Thường là chính diện, nghiêng và vài biểu cảm, bước này tương đương chốt gương mặt nhân vật.
Thứ cố định trên người phải viết rõ vị trí, ví dụ hình xăm ở cánh tay trái, không thì mỗi tấm vị trí xăm có thể khác.

4. Ra ảnh khung đầu-cuối của từng đoạn video
Phong cách và ảnh thiết kế đã chắc rồi thì bắt đầu vẽ khung đầu-cuối của từng ống.
Khung đầu-cuối là tấm hình đầu và tấm hình cuối của ống đó.

Đây là bước then chốt nhất để hạ tỷ lệ “rút thăm”.
Vì nếu chỉ dựa vào chữ để sinh video, mô hình rất dễ ra lỗi logic.
Và có thứ, như mưa, mũ, hình xăm, chỉ viết trong chữ là không được, thường quay một lúc là mất, nên những món nhỏ này phải vẽ trên cả khung đầu lẫn khung cuối mới ổn.
Khi vẽ hãy theo thứ tự này:
Đừng vừa vào là vẽ, hãy để AI viết rõ từng ống khung đầu vẽ gì, khung cuối vẽ gì, ở giữa xảy ra gì, để agent duyệt thông rồi mới vẽ, như vậy tiết kiệm nhiều hạn mức Codex. (Một chuyện rất vô lý là từ khi OpenAI gộp hạn mức, mình cảm giác vẽ không được vài tấm là hết hạn mức)
Vẽ trước tấm nhiều nội dung nhất, thường là khung cuối, rồi sửa trên khung cuối để ra khung đầu, như vậy bảo đảm vị trí máy và bố cục hai tấm giống nhau.
Các ống cùng địa điểm, cùng máy, sửa trực tiếp trên tấm trước, không cần vẽ lại, Codex hỗ trợ sửa cục bộ trên ảnh.
Nếu chuyển động máy là từ từ đẩy gần, thì khung cuối có thể cắt một phần khung đầu rồi phóng to. Vì nếu bố cục khung đầu và khung cuối hoàn toàn giống nhau, ống đó coi như đứng im, lúc sinh video sẽ không có hiệu ứng đẩy gần từ từ.
Ảnh Codex ra chưa chắc đúng 16:9, trước khi nộp Seedance phải kiểm một lượt, có vấn đề thì bảo AI cắt sẵn, kích thước khung đầu và khung cuối cũng phải giống nhau.
Còn những chỗ này rất dễ sai, vẽ xong cũng để AI kiểm một lượt, mình đã gom thành prompt, gửi cho AI để nó kiểm theo:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

5. Viết prompt video, duyệt trước khi nộp
Khung đầu-cuối vẽ xong thì viết prompt video.
Trước đây mỗi lần khung sinh ra có vấn đề, mình toàn nghĩ mô hình video kém, sau mới thấy nhiều lúc là do prompt.
Vì vậy có vấn đề hãy nghi prompt trước, rồi mới nghi mô hình; dĩ nhiên nghi rồi cũng chẳng ích gì, vẫn phải quay lại cho tử tế, nhưng dù sao cũng phải viết prompt cho kỹ.
Ở đây mình rất khuyên cố định dùng prompt bảy đoạn, viết rõ từng giây xảy ra gì:

*(Trong bản plain_text gốc, khối prompt bảy đoạn bị trống.)*

Bảng dưới là những lỗi mô hình dễ mắc nhất, và cách viết mình đã thử thấy có ích, lúc viết prompt có thể đối chiếu:

*(Trong bản plain_text gốc, bảng lỗi/cách viết bị trống.)*

Một cách mình hay dùng nữa: trước khi nộp mỗi video, hãy mở thêm một agent, đối chiếu từng chi tiết của prompt và ảnh. Nó duyệt thông mới được nộp Seedance.
Bước này rất có ích, mình đã nhờ cách này bắt được nhiều vấn đề, ví dụ hai tấm cốc chênh kích thước 13%, vành mũ tấm có tấm không, trái phải viết ngược.
Đây cũng là lý do tỷ lệ “rút thăm” của mình cực thấp.
Prompt duyệt trước khi nộp, mở agent mới rồi gửi:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

6. Sinh video
Bước này rất đơn giản, toàn AI tự làm, mình không cần lo.
Nhưng có vài mẹo tiết kiệm tiền có thể gửi cho AI của bạn:
Sinh ở 720p, hậu kỳ mới phóng lên 1080p.
Không cần quay riêng bản thử, cứ quay thẳng ống chính thức đầu tiên, dùng được thì coi như lãi.
Cách làm mới thì lấy một hai ống khó nhất thử trước, ổn rồi mới nộp hết.
Cân nhắc có dùng Seedance 2.5 không. Giá của nó khoảng gấp 3 bản 2.0 mini, ngân sách chặt thì dùng 2.0 mini. (Mình thấy miễn không phải ống đặc biệt phức tạp, thử sức mô hình dữ, thì 2.0 mini là đủ dùng)
Âm thanh phải nghe rồi mới dùng. Effect có sẵn của 2.0 mini thường dùng được luôn. Bản 2.5 dù viết “không nhạc”, đôi khi vẫn lẫn nhạc vào, trường hợp đó thì đừng dùng, effect có thể thêm ở hậu kỳ.
Phát hiện vấn đề cũng đừng vội quay lại ngay, vì quay lại lại tốn tiền, có thể xem vài hướng xử lý sau:
Cắt được không? Nếu vấn đề chỉ ở vài khung đầu hoặc cuối, cắt đi là được.
Sửa bằng code được không? Để Claude thử viết code sửa, không được rồi hãy tính quay lại.
Nếu phải quay lại thì sửa prompt hoặc ảnh khung đầu-cuối trước, không thì quay nguyên như cũ khả năng cao vẫn sai. Quay xong cũng đừng xóa đoạn cũ. Đoạn mới chưa chắc hơn đoạn cũ, giữ hết, cuối cùng để cùng nhau mà chọn, đều là tiền quay ra, dùng được thì dùng hết.

7. Ghép, chuyển cảnh, chỉnh màu, phóng to
Vì video được sinh từng đoạn, xong rồi phải ghép các đoạn thành video完整, rồi thêm chuyển cảnh, chỉnh màu, phóng to.
Khuyên làm hết bằng code, để Claude làm là được.
Những việc này mình cũng gom thành prompt, gửi cho AI:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

8. Duyệt cả phim và bàn giao
Bước này là mở thêm một agent duyệt, chỉ đưa thành phẩm, không nói bất kỳ kết luận nào, để nó xem từ đầu như khán giả.
Rồi để AI viết một bản tổng kết, lưu phong cách vẽ, prompt, các lỗi đã mắc, tức lắng đọng kinh nghiệm mỗi lần làm video.
Prompt duyệt cả phim, mở agent mới rồi gửi:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

Cuối cùng chia sẻ thêm mô hình làm việc bốn luồng của mình
Cái này chủ yếu cho Claude hoặc Codex, tức đạo diễn.
Nói đơn giản là mở bốn agent phối hợp để Claude làm tốt việc đạo diễn.

Lần lượt là 4 cái sau:

*(Trong bản plain_text gốc, mô tả bốn luồng bị trống.)*

Ba agent còn lại đều do Claude tự mở agent con, bạn chỉ cần gửi đoạn prompt dưới.
Prompt bốn luồng:

*(Trong bản plain_text gốc, khối prompt bị trống.)*

Cuối cùng, mình thấy làm video là việc rất thú vị,
nhưng làm cho một bộ thật sự tốt thì thực ra rất khó,
mình cũng vẫn đang học, mong bài này có ích với bạn.
Mình là Eian, cảm ơn đã ủng hộ!

## Media

- `image_01.jpg` (ảnh): https://pbs.twimg.com/media/HWW7pKDbAAAVuuR.jpg?name=orig
- `image_02.jpg` (ảnh): https://pbs.twimg.com/media/HWXFAdZagAAo9yK.jpg?name=orig
- `image_03.jpg` (ảnh): https://pbs.twimg.com/media/HWXFYdDbYAACfNO.jpg?name=orig
- `image_04.jpg` (ảnh): https://pbs.twimg.com/media/HWXEh3SaEAAnKYl.jpg?name=orig
- `image_05.jpg` (ảnh): https://pbs.twimg.com/media/HWXELV2aUAEyvsc.jpg?name=orig
- `image_06.jpg` (ảnh): https://pbs.twimg.com/media/HWXFLPLbkAAguJL.jpg?name=orig
- `image_07.jpg` (ảnh): https://pbs.twimg.com/media/HWXE2wXbMAEphP7.jpg?name=orig
