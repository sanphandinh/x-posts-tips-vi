# Tự do tài chính từ ứng dụng di động.

- **Tác giả:** Frederick James (@frederickjames)
- **Thời gian:** 2026-08-23 19:30:02 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/frederickjames/status/2091503229146194334
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Tôi đã scale app iOS của mình lên $10k/tháng.
• Tôi mất chưa tới ~2 tháng.
• Tôi đang kiếm ~$1k mỗi ngày.
• Đang trên đà đạt $30k/tháng.

![](image_02.jpg)

Có 3 điều bạn nên biết trước khi chúng ta bắt đầu.

1. Chiến lược này có thể tốn từ $50 đến vài nghìn $.

2. Thành công không được đảm bảo, nhưng đây là cách gần với đảm bảo nhất có thể.

> Chúng ta không dựa vào may mắn, thuốc tiên hay viral. Đây thực ra không phải hướng dẫn về app di động. Đây là hướng dẫn về cách tận dụng những thuật toán mạnh nhất từng được tạo ra.

3. Bạn có thể sẽ thấy biên lợi nhuận ~30% (nếu chỉ dùng quảng cáo trả phí).

---

### Phần Một: App.

Nếu bạn là appmaxxer, hãy bỏ qua phần này: bạn sẽ biết hầu hết những điều này rồi.
Nhưng nếu bạn mới vào lĩnh vực app, đây là kiến thức cực kỳ quan trọng.

> App không có gì đặc biệt, nhưng nó quan trọng.

1. Bán cho một khao khát cốt lõi của con người.
• Nếu bạn không nhớ gì khác, hãy nhớ điều này.
• App của bạn nên là thuốc giảm đau, phục vụ một nhu cầu sâu xa của con người.
• Địa vị, giàu có, tiền bạc, tôn giáo/ý nghĩa, sắc đẹp, sự thân mật, nghiện ngập.
• Đây là chỗ hầu hết founder làm sai.
• Định vị app là cực kỳ quan trọng để marketing của chúng ta phát huy tác dụng.
• Mọi thứ đều cộng sinh với nhau.

2. Lúc đầu: chỉ build cho iOS.
• 70% lượt mua app diễn ra trên iOS.
• Mỹ chiếm ~35% trong số đó.
• Chiến lược marketing này được tối ưu cho iOS.
• Nếu app làm tốt, thì chắc chắn hãy build thêm cho Android, đó là tiền miễn phí $$$.
• Nhưng mới bắt đầu? Hãy tăng bề mặt đón may mắn và tập trung vào iOS.
• Build native bằng SwiftUI.

> Hệ sinh thái thiết kế của Apple là cách dễ nhất để có thiết kế cao cấp & đẹp một cách nhanh chóng. Liquid glass có sẵn mặc định, và các model của OpenAI nói riêng hoạt động cực kỳ tốt với iOS.

![](image_03.jpg)

3. Đi theo mô hình đã được chứng minh, nhưng đừng copy 1:1.
• Bạn sẽ chỉ khiến app bị gỡ, và trông cũng rất tệ.
• Dù bạn làm gì, hãy làm cho nó đẹp.
• Nếu bạn quan tâm đến việc tồn tại lâu dài, hãy mang lại UX tốt.

> Lặp lại và cải thiện. Tôi nhận ra một app lớn đang thiếu một tính năng rất lớn và hiển nhiên. Tôi làm thiết kế của mình độc đáo hơn, tốt hơn, và xoay app quanh tính năng này. Bạn sẽ bất ngờ vì việc này dễ đến thế nào!

4. Ship MVP rồi lặp lại cải thiện.
• Review của iOS có thể mất vài tuần.
• Hãy submit bản build đầu tiên từ sớm, đúng bản MVP tối thiểu.
• Sau đó, tiếp tục lặp lại và cải thiện.
• Đừng làm bất cứ điều rủi ro nào trong bản build đầu tiên.

5. Cơ chế app: Paywall.
• Tôi chỉ ship app với hard paywall.
• Việc kiếm lượt tải đã đủ khó rồi.
• Tôi sẽ không lãng phí sự chú ý vào bản dùng thử.
• Nhưng cách đó hoàn toàn có thể hiệu quả.
• Hãy dùng remote paywall. Mọi nhà cung cấp thanh toán hiện nay đều có tính năng này.
• Điều này cho phép bạn chạy AB test, và cập nhật nó từ xa.
• Hãy đảm bảo bạn tuân thủ quy định của Apple.

Đây là cấu trúc của một paywall chuyển đổi cao 👇

TLDR:
1. Bằng chứng xã hội.
2. Bán tác động, không bán sản phẩm.
3. Giải thích các tính năng chính.
4. Giá rõ ràng, tuân thủ quy định.
5. CTA tạo động lực.

> Bài đăng được nhúng: https://x.com/i/status/2085709435498807593

6. Cơ chế app: Định giá.
• Lúc đầu, hãy đặt giá theo đối thủ của bạn.
• Sau đó, chạy AB test bằng nhà cung cấp thanh toán.
• Lúc đầu sẽ thấy kỳ lạ, nhưng hãy thu giá "cao".
• Thông thường: 7.99/tuần, 14.99/tháng và 49.99/năm.
• Thông thường: đừng đẩy gói năm lên trên $50.
• Có dữ liệu tốt cho thấy điều này làm tăng hoàn tiền.

7. Cơ chế app: Onboarding.
• Hãy dành kha khá thời gian cho onboarding.
• Mục tiêu ở đây có hai phần:
      1. Nhắc người dùng rằng họ có một vấn đề.
      2. Giải thích rằng app của bạn có thể giải quyết nó.
• Cơ chế phụ thuộc rất nhiều vào ngách.
• Vậy nên hãy nghiên cứu một chút, và xem người khác làm gì.
• Lấy các ý tưởng cốt lõi, đừng copy 1:1.
• Khoảng 12 màn hình là con số định hướng tốt.
• Onboarding dài hơn có thể:
      1. Tăng tỷ lệ bỏ dở.
      2. Tăng tỷ lệ chuyển đổi.
• Hãy cố giảm ma sát ở mọi chỗ có thể.
• Dùng bằng chứng xã hội, số liệu khoa học, v.v.
• Dùng hình ảnh thay cho chữ: mọi người thích vậy hơn.
• Quiz có thể tốt: tối đa 4 lựa chọn.
• Khám phá việc xin quyền truy cập bên trong app.
• Hãy đảm bảo bạn đo lường được funnel.
• Mixpanel, PostHog, cái nào cũng được.

> Trong onboarding, mỗi màn hình phải đấu tranh để giành vị trí của nó. Phải có lý do cho nó ở đó. Luôn là kết quả chứ không phải sản phẩm.

Một số onboarding xuất sắc để học:
1. CalAI: Thiết lập dựa trên dữ liệu.
2. Feeld & Hinge: Ma sát cần thiết được làm tốt.
3. Trading212 & Monzo: Những app rất phức tạp.

8. Cơ chế app: Chuyển đổi bổ sung.
Thứ nhất: Thử ưu đãi khi bỏ dở thanh toán.
- Chúng được phép, nhưng tùy thuộc vào người review.
- Nó phải RẤT RÕ RÀNG và được phê duyệt một cách rõ ràng.
- Thông thường: nếu app của bạn tinh tế và cao cấp.
- Tôi sẽ tránh thêm nó vào lần submit đầu tiên.

Thứ hai: Dùng ưu đãi giữ chân trên App Store.
- Apple sẽ cho chúng ta hiển thị ưu đãi cho người dùng trong App Store.
- Hiện nó đang ở beta, bạn có thể yêu cầu quyền truy cập.

Thứ ba: Dùng ưu đãi khi thoát.
- Đây là một flow bên trong app của bạn.
- Người dùng chạm nút hủy đăng ký.
- Bạn hiển thị cho họ một ưu đãi trước khi đưa tới App Store.
- Thông thường là ưu đãi giảm giá mạnh.
- Bạn có thể dùng remote paywall cho việc này.
- Một lần nữa, hãy giữ điều này tuân thủ quy định của Apple!

![](image_04.jpg)

9. Cơ chế app: Các con số.
1. Nhắm tới tỷ lệ hoàn thành onboarding 75%+
2. Từ tải xuống đến trả tiền: 4% là khởi đầu, hãy nhắm 8%+.
3. Tôi không nhìn vào tỷ lệ chuyển đổi paywall: D2P.

Phê duyệt trên App Store [Mẹo bổ sung].
1. Thêm video demo khi submit.
2. Nếu mất một lúc, hãy yêu cầu Apple gọi điện.
3. Hãy rất rõ ràng, mạnh dạn về việc app làm gì.
4. Tuyệt đối không đánh lừa người dùng.
5. Đừng tranh cãi hay bất đồng, trừ khi điều đó chính đáng.
6. Yêu cầu review cấp tốc nếu điều đó chính đáng.

Tôi có hướng dẫn đầy đủ về cách để app được phê duyệt 👇

> Bài đăng được nhúng: https://x.com/i/status/2086419927548809285

> Apple chỉ muốn người dùng vui vẻ.
> Nếu app lừa họ, nó sẽ bị từ chối.
> Mọi điều khoản đều xoay quanh điều đó; đơn giản vậy thôi.

10. Trang App Store
• Tiêu đề nên chứa từ khóa tốt.
• Astro là cách tốt để tìm những từ khóa này.
• Đừng lặp lại từ giữa:
- Tiêu đề, phụ đề & từ khóa.
• Review không quan trọng, trừ khi chúng tệ.
• Nếu bạn có điểm đánh giá thấp, hãy reset trong một bản cập nhật.
• Điều này chỉ áp dụng cho điểm đánh giá dạng số.
• Review dạng chữ vẫn giữ nguyên giữa các bản cập nhật.
• Nếu bạn có một review không công bằng, hãy báo cáo cho Apple.
• Hãy nhờ agent của bạn viết một đơn khiếu nại chính thức, dùng ví dụ bằng dữ liệu khi có thể.

Tôi có hướng dẫn đầy đủ về cách tạo screenshot tốt 👇

> Bài đăng được nhúng: https://x.com/i/status/2073727713928446362

Đây là một số screenshot tôi đã tạo cho app lookmaxxing của Clavicular.

![](image_05.jpg)

---

### Phần Hai: Các thuật toán

Năm 2007, Facebook Ads ra đời.

Điều này đã thay đổi marketing mãi mãi (và, có thể nói, cả nền kinh tế toàn cầu).

> Các doanh nghiệp giờ đây có thể hiển thị quảng cáo của họ cho: những người đàn ông độc thân 34 tuổi ở London kiếm hơn £68,000, quan tâm đến xe máy và công nghệ.
> 
> Không chỉ: bất cứ ai nhìn thấy quảng cáo trên báo.

Bạn cần hiểu rằng đây là cách mọi nền tảng mạng xã hội kiếm phần lớn doanh thu. Mỗi giây, hàng đống đô la được chi cho không gian quảng cáo trên timeline, đấu giá để giành sự chú ý của chúng ta.

![](image_06.jpg)

Các nền tảng có hàng nghìn tỷ terabyte dữ liệu hành vi người tiêu dùng. Họ trả tiền cho hàng nghìn người cực kỳ thông minh để xây dựng các hệ thống ML vượt xa trí tưởng tượng hoang dại nhất của chúng ta.

Tất cả những gì chúng ta cần làm là cắm app của mình vào hệ thống. Và xem nó in ra $$$.

Phương pháp tôi dùng là quảng cáo TikT0k. Nhưng các nguyên tắc có thể (và nên) được khái quát hóa trên các nền tảng, ví dụ Meta, Snapchat, v.v.

> Meta là OG trong lĩnh vực này, nhưng tôi cho rằng, ngày nay, thuật toán TikT0k là tinh vi nhất. Nếu người dùng mục tiêu của bạn ở trên TikT0k, tôi sẽ thử cách này trước.

---

1: Thiết lập kỹ thuật.
Bạn sẽ cần kết nối một MMP với app của mình.
Hãy nghĩ về nó như một trung gian.
Nằm giữa app của bạn và nền tảng quảng cáo.

![](image_07.jpg)

Một số MMP tốt: Appsflyer & Singular.
Tôi đã dùng Appsflyer và nó hiệu quả với tôi.
Những app nhỏ dùng nó: TikT0k, Netflix, Pepsi, Barclays.
Nó miễn phí năm đầu tiên & sau đó 7 cent cho mỗi chuyển đổi.

Thiết lập Appsflyer:

1. Nhờ agent của bạn cài SDK với tài liệu mới nhất. Dùng bài kiểm tra tích hợp SDK để xem các sự kiện đến trực tiếp. Bạn sẽ muốn sự kiện mở app và đăng ký. Bạn có thể dùng server to server: tức là app của bạn gửi dữ liệu tới nhà cung cấp thanh toán rồi postback tới MMP. Tôi không làm vậy, nhưng sau này nó có thể tốt cho việc ghi nhận trực tiếp.

1. Khi bạn đã thấy các sự kiện đăng ký trong MMP, hãy kết nối MMP với nền tảng quảng cáo. Bạn sẽ muốn đảm bảo các sự kiện được ánh xạ đúng.

1. Bây giờ, hãy kiểm tra tích hợp bằng cách gửi sự kiện tới TikT0k. Khi bạn thấy một sự kiện đăng ký hoặc cài đặt app trong tab "Events Manager", chúng ta đã sẵn sàng.

1. Điều này cụ thể cho TT, nhưng mọi nền tảng đều hoạt động tương tự.

![](image_08.jpg)

---

2: Cài đặt chiến dịch.

1. App Promotion -> App install -> chiến dịch dành riêng cho iOS.

1. Ngân sách chiến dịch -> ít nhất $50/ngày. Tôi bắt đầu ở $70/ngày.

1. Goal Based Budget Increase.
Cài đặt này là thứ đã cho tôi tự do tài chính. Tất cả những gì nó làm là tăng ngân sách hàng ngày của bạn, nếu nền tảng nhận được chuyển đổi ở CPA mục tiêu của bạn. Hãy nghĩ về điều này như hiệu ứng quả cầu tuyết. Nếu chiến dịch đang làm tuyệt vời, bạn không muốn nó dừng lại đúng không?

Tôi đặt nó tăng 20% lên tới 20 lần. Với mức chi $70, điều này scale lên $350/ngày. Tôi khuyên nên giữ nó quanh 20% đến 30%.

1. Mục tiêu tối ưu hóa: Sự kiện trong app -> Đăng ký HOẶC Cài đặt.

1. Loại chiến dịch: Có hai lựa chọn ở đây.
Kết quả tối đa: Sẽ cố chi hết tiền của bạn, bất kể CPA mục tiêu (Cost Per Acquisition - Chi phí cho mỗi khách hàng). Tốt cho cách tiếp cận dùng sức mạnh brute force.

Chi phí mục tiêu cho mỗi kết quả: Sẽ chi chậm hơn và có thể không chi chút nào, nhưng sẽ cố gắng nhiều hơn để mang lại chuyển đổi ở CPA bạn đặt.

1. Nhắm mục tiêu đối tượng: Chuyển sang "Manual Targeting". Đây là điều lớn mà mọi người bỏ lỡ. Nếu bạn dùng tự động, các đề xuất của bạn chỉ là vậy: đề xuất.

Chỉ Mỹ: Mỹ chi nhiều nhất trên iOS, và bạn không phải trả VAT. Nhiều người không nhận ra một lượt đăng ký ở châu Âu chỉ bằng khoảng 35% chi phí thực tế: nếu người dùng trả $10 bạn chỉ nhận $6.5.

Thêm nhân khẩu học giới tính nếu điều đó quan trọng, rồi chọn nói tiếng Anh: có xu hướng thu nhập cao hơn. Cũng đặt độ tuổi ít nhất là tuổi trưởng thành. Chuyển đổi có thể cao hơn nhưng hoàn tiền cũng vậy, cá nhân tôi sẽ không nghịch ngợm với điều này. Bạn có thể thử nhắm mục tiêu chặt hơn: thu nhập, loại điện thoại, nghề nghiệp. Thông thường tôi thấy tốt nhất là để thuật toán quyết định.

1. Vị trí hiển thị: Thủ công -> chỉ TikT0k.

1. Tôi chỉ dùng một nhóm quảng cáo. Và sau đó có ~6 quảng cáo trong mỗi nhóm.

Đăng video lên trang của bạn trước, rồi chọn chúng trong bảng quản lý. Tắt các đề xuất tự động, chọn thủ công.

CTA: Install now, Download now v.v. - chỉ dùng những cái hợp lý.

Selling Points: Xóa hết những thứ này, trông kỳ lạ.

Automatic Enhancements: Tắt hết những thứ này ngoại trừ CTA.

Đích đến: Tôi đi thẳng tới App Store.

Chia sẻ: Tôi cho phép bình luận, chia sẻ v.v.

---

3: Nội dung quảng cáo.

1. Đừng suy nghĩ quá nhiều về chính nội dung quảng cáo.
Bạn cần suy nghĩ như người dùng lý tưởng, cách dễ nhất là đắm mình vào thế giới của họ, điều chỉnh feed của bạn theo feed của họ, lướt và học tiếng lóng cùng meme.

Lưu lại các bài đăng viral tự nhiên khi bạn lướt. Bạn có thể nhận biết viral tự nhiên vì tỷ lệ bình luận trên lượt xem sẽ khá cao. Một bài đăng có hàng triệu lượt xem mà chỉ có ~10 bình luận là đã được trả tiền.

1. Tạo lại các bài đăng.
Seedance dễ dàng là model mạnh nhất hiện có. Nhưng điều tôi thích làm là đơn giản quay video cùng bạn bè. Mất thêm chút công sức nhưng nhìn chung những video này chuyển đổi tốt hơn một chút, tôi nghĩ vậy. Ngoài ra, các nền tảng đang siết chặt AI UGC.

1. Lọc bình luận trên tài khoản TT của bạn.
Đây là điều cực kỳ quan trọng, bạn có thể lọc bình luận theo từ khóa: paid, cost, money, bad, fake, scam, v.v. Những bình luận này chắc chắn sẽ có tác động xấu đến ROAS của bạn. Vậy nên hãy lọc chúng trong cài đặt tài khoản TT của bạn. Tôi có lẽ có khoảng 50 từ bây giờ.

1. Tìm ít nhất 5 định dạng khác nhau.
Vậy nên, slideshow là một định dạng, hook UGC rồi demo app là một định dạng khác. Trong chiến dịch đầu tiên, bạn muốn thử ít nhất 5 định dạng khác nhau.

---

4: Chạy quảng cáo & Chi tiền $$$

1. Khi tôi bắt đầu, tôi chạy 5 định dạng, mỗi định dạng một bài đăng.
Tổng cộng năm video. Nhìn lại, tốt hơn là thử nghiệm với nhiều hơn, vì dù tôi có ý tưởng khá tốt về điều gì sẽ hiệu quả, bạn thực sự không bao giờ biết chắc được.

1. TT sẽ cố chi tiền ở nơi nó nghĩ sẽ nhận được lợi nhuận tốt nhất.

Hãy cho mỗi bài đăng ít nhất $50 chi tiêu, điều này nên đủ để kiểm tra nội dung quảng cáo. Lúc đầu, điều duy nhất quan trọng là CPA < LTV: Chi phí để có được người dùng thấp hơn giá trị vòng đời của họ.

Lúc đầu, có lẽ bạn sẽ không biết LTV của mình. Nếu bạn làm theo tất cả những điều trên, LTV của bạn có thể sẽ nằm trong khoảng $20-$30. Hãy đặt nó một cách thận trọng ở $20.

1. Giai đoạn học tập.
Nếu bạn lỗ một chút, hãy cứ chạy tiếp. Điều này cực kỳ quan trọng cho cái gọi là "Giai đoạn học tập". Có một quan niệm sai lầm phổ biến rằng điều này chỉ áp dụng ở cấp chiến dịch. Điều này không đúng. Tài khoản của bạn cũng có giai đoạn học tập.

Bỏ qua mọi chi tiết cụ thể, công việc duy nhất của bạn khi chạy quảng cáo trả phí là gửi cho nền tảng quảng cáo càng nhiều tín hiệu càng tốt; tín hiệu về loại người dùng nào có khả năng chi tiền trong app của bạn nhất. Điều này tạo ra một vòng lặp phản hồi cho nền tảng. Khi bạn chi nhiều tiền hơn, việc nhắm mục tiêu trở nên chính xác hơn. Cuối cùng, nền tảng có thể lọc hàng triệu người dùng đang lướt, và hiển thị app của bạn cho những người cực kỳ có khả năng mua.

1. Nếu bạn lỗ lớn, hãy dừng chạy quảng cáo.
Sau $50 mà không có chuyển đổi nào, hãy dừng quảng cáo và phân bổ lại chi tiêu. Nếu bạn không có chuyển đổi nào trên bất kỳ định dạng / bài đăng nào. Thì hãy thử lại từ đầu. Bạn đang đặt cược $50 mỗi lần. Khi bạn trúng một quảng cáo thắng, bạn có thể cưỡi nó trong vài tuần, và nếu may mắn, vài tháng.

1. Khi bạn đã có một quảng cáo thắng (ROAS có lãi), hãy scale nó.
Nếu bạn dùng GBBI, việc này sẽ được xử lý cho bạn. Nếu bạn dùng kết quả tối đa, chỉ tăng chi tiêu TỐI ĐA 30% mỗi vài ngày. Chính các nền tảng khuyến nghị điều này. Điều này là vì chiến dịch của bạn đã được thiết lập cụ thể để mang lại khách hàng cho bạn ở các biến số bạn đặt. Thay đổi một biến số một cách drastic có thể mất vài ngày để hồi phục.


---

### Phần Ba: Apple Admaxxing

Tôi đạt $1k/tháng trong 25 ngày chỉ dùng quảng cáo Apple.
Bạn nhận $100 credit MIỄN PHÍ từ Apple.
Vậy nên, không thử thì thật vô lý.

![](image_09.jpg)

Vài lời về Apple Ad Maxxing:
• Tôi thấy ROAS cao hơn nhiều trên Apple Ads so với TT.
• Apple Ads dựa (chủ yếu) vào ý định tìm kiếm.
• Vậy nên, có một trần cho việc scale.
• Nếu không ai tìm kiếm app của bạn, bạn không thể có người dùng.

Phương pháp này sẽ không hiệu quả cho các ngách mà:
1. Chi tiêu quảng cáo không khả thi cho indie (ví dụ tài chính).
2. Bão hòa, bạn có thể sẽ cần chịu lỗ để có khách hàng.

Tôi có hướng dẫn đầy đủ phân tích cách tiếp cận 👇

> Bài đăng được nhúng: https://x.com/i/status/2071187278286733629

TLDR:
• Cho attribution chạy
- Apple Ads & nhà cung cấp thanh toán.
• Đảm bảo bạn có trang App Store tuyệt vời (screenshot, v.v.).
• Chia chiến dịch thành các tầng:
- [US], [AU, UK, JP], [TH, DE...]
• Chiến lược đấu giá: Manage Bids.
• Search Match: TẮT.
• Từ khóa cụ thể trên [tên đối thủ].
• Dùng giá đấu được Apple đề xuất.
• Ngân sách không quan trọng: có thể bắt đầu $20/ngày.
• Ngân sách nhiều hơn = dữ liệu nhanh hơn.
• Nếu nó không chi sau 48 giờ, scale nó 20%.
• Xuất các tập dữ liệu, đưa cho agent của bạn.
• Xác định những cái thắng và thêm ngân sách.

---

### Phần Bốn: Các lưu ý miễn trừ

1. Tiền & lợi nhuận.
Quảng cáo trả phí cho app di động nhìn chung có biên lợi nhuận thấp vì chúng ta phải tính đến:
• ~20% VAT địa phương (nếu ngoài Mỹ).
• 15% phí App Store của Apple.
• 1% cho RC, Superwall, v.v.
• Đó là trước thuế doanh nghiệp của bạn!

Nếu bạn đạt biên lợi nhuận ~30%, tôi sẽ gọi đó là thành công. Nếu bạn thực sự giỏi, bạn có thể đẩy điều này lên 40%. Trần giới hạn ở khoảng 50%, và điều này thường dành cho các công ty lớn đã tinh chỉnh funnel của họ ở quy mô khổng lồ. Tôi sẽ rất hoài nghi bất cứ ai tuyên bố hơn mức này.

Có ít thứ trong đời đáng tin cậy tạo ra lợi nhuận 30%. Và hãy nhớ, chúng ta đang làm việc 10 giờ một tuần. Chúng ta bỏ tiền vào máy và nó tạo ra nhiều tiền hơn. Hãy nghĩ về toàn bộ chiến lược này ít như một sản phẩm, và nhiều hơn như một khoản đầu tư. Nếu có một cổ phiếu gần như đảm bảo lợi nhuận 30%, bạn sẽ mua đúng không?

> Cá nhân tôi, ~$11k/tháng của tôi, mang lại cho tôi khoảng $3,300 lợi nhuận mỗi tháng. Dù không phải số tiền thay đổi cuộc đời, đây là tự do tài chính ở nhiều nơi trên thế giới. Bao gồm cả SEA nơi tôi sắp đến!
> 
> Tôi cũng đang trên đà đạt $9,000/tháng lợi nhuận khi tôi scale. CPA nhìn chung tăng với ngân sách cao hơn, vậy nên chúng ta sẽ xem bước tiếp theo này diễn ra thế nào. Điều đáng chú ý là tôi đã hết tiền, nên quảng cáo của tôi đang tạm dừng. Tôi sắp được Apple trả tiền, và điều đó sẽ làm mọi thứ chuyển động trở lại! Điều này quan trọng vì bạn cần dự trữ tiền mặt để làm cho việc này hiệu quả.

2. Bán app
Nếu bạn từng muốn bán app của mình, việc chỉ dựa vào thu hút người dùng trả phí gần như luôn sẽ làm giảm hệ số định giá của bạn trừ khi bạn có nhiều tháng / năm lợi nhuận đáng tin cậy. Nếu bạn nhắm tới một thương vụ thoái vốn vài trăm nghìn đô, bạn sẽ muốn giảm mức độ phụ thuộc vào marketing trả phí.

3. Cách tiếp cận thành công của tôi.
Nhiều điều tôi nói là ở cấp cao và bao gồm nhiều điều kiện kèm theo. Ví dụ, chỉ build trên iOS. Rõ ràng, có những ví dụ về người thành công chỉ build Android. Nhưng tôi không quan tâm đến những trường hợp ngoại lệ. Thời gian của tôi (và, có thể nói, của bạn) nên được dành cho cơ hội ROI cao nhất tại bất kỳ thời điểm nào.

> Nếu bạn mới bắt đầu, tôi khuyên bạn nên áp dụng tư duy này. Nếu có dữ liệu tốt cho thấy x hiệu quả, hãy thử điều đó trước, trước khi chuyển sang y.

4. Tuyên bố tuyệt đối.
Đây là điều đã hiệu quả với tôi (và nhiều appmaxxer thành công khác). Dù tôi đã đùa trên timeline về việc quảng cáo trả phí giống như day trading, nó là một phương pháp tăng trưởng khá đáng tin cậy. Nhưng rõ ràng điều này vẫn mang tính giai thoại đối với cá nhân tôi. Tôi tin mạnh mẽ rằng mô hình này có thể tái tạo được, và sẽ tự thử lại với một app khác. Nói vậy, có vô số cách để thắng. Bạn nên luôn thử bất cứ thứ gì và mọi thứ. Hãy coi lời khuyên là định hướng, và tự kiểm chứng. Chỉ thông qua thử nghiệm với GBBI tôi mới tìm thấy thành công bùng nổ.

---

Đây là hướng dẫn về $10k/tháng. Có nhiều cấp độ trong trò chơi này. $10k/tháng là một thành tựu đáng kinh ngạc, nhưng tôi chắc rằng khi nhìn lại ở mức $100k/tháng tôi sẽ thay đổi nhiều quan điểm này. Hãy thử bất cứ thứ gì và mọi thứ.

Bạn sẽ thấy nhiều năm im lặng, và những ngày ồn ào
Hãy tạo ra điều gì đó đẹp đẽ.
