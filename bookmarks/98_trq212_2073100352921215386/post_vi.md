# Cẩm nang thực địa về Fable: Tìm ra những điều mình chưa biết

- **Tác giả:** Thariq (@trq212)
- **Thời gian:** 2026-07-04 00:43:35 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/trq212/status/2073100352921215386
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Làm việc với Claude Fable 5 cứ dạy lại cho tôi một bài học cũ: bản đồ không phải là lãnh thổ.

Bản đồ, tức hình ảnh đại diện cho công việc cần làm, là các prompt, skill và ngữ cảnh của tôi, là thứ tôi đưa cho Claude. Lãnh thổ là nơi công việc thực sự cần diễn ra: codebase, thế giới thật, và những ràng buộc thực tế của nó.

![](image_02.jpg)

Sự khác biệt giữa bản đồ và lãnh thổ là thứ tôi gọi là những điều chưa biết (unknowns). Khi Claude gặp một điều chưa biết, nó phải ra quyết định dựa trên phỏng đoán tốt nhất về điều tôi muốn. Càng làm nhiều việc, Claude càng có thể gặp nhiều điều chưa biết.

Fable là model đầu tiên mà tôi thấy chất lượng công việc bị giới hạn bởi khả năng của tôi trong việc làm rõ những điều chưa biết của nó.

Quan trọng là, chỉ lên kế hoạch trước thôi không phải lúc nào cũng đủ. Bạn có thể phát hiện những điều chưa biết ở sâu trong quá trình triển khai, hoặc những điều chưa biết đó có thể chỉ ra rằng thực ra bạn nên giải quyết vấn đề theo một cách hoàn toàn khác.

Tôi nhận thấy làm việc với Fable là một quá trình lặp đi lặp lại để khám phá những điều mình chưa biết trước, trong và sau khi triển khai.

Tôi đã làm một số [artifact ví dụ để tìm ra những điều chưa biết ở đây,](https://thariqs.github.io/html-effectiveness/unknowns/) nhưng hãy nhớ quay lại để xây dựng trực giác về khi nào nên dùng chúng.

### Hiểu những điều mình chưa biết

Những điều bạn chưa biết là gì? Khi mang một vấn đề đến cho Claude, tôi thường chia nó thành 4 loại:

- Known Knowns (Điều đã biết mà mình biết là mình biết): Về cơ bản, đây là những gì có trong prompt của tôi. Tôi bảo agent rằng tôi muốn gì?

- Known Unknowns (Điều chưa biết mà mình biết là mình chưa biết): Điều gì tôi chưa tìm ra, nhưng tôi ý thức được là mình chưa tìm ra?

- Unknown Knowns (Điều đã biết mà mình không biết là mình biết): Điều gì hiển nhiên đến mức tôi sẽ không bao giờ viết ra, nhưng sẽ nhận ra ngay khi nhìn thấy?

- Unknown Unknowns (Điều chưa biết mà mình không biết là mình chưa biết): Điều gì tôi chưa hề cân nhắc? Kiến thức nào tôi không ý thức được là mình thiếu? Tôi có biết một thứ có thể tốt đến mức nào không?

![](image_03.jpg)

Những người viết code bằng agent giỏi nhất có tương đối ít điều chưa biết. Nhìn ai đó như [Boris](https://www.google.com/url?q=https://www.linkedin.com/in/bcherny&sa=D&source=editors&ust=1783101769343560&usg=AOvVaw0NSN4RLOEaJ_k7bIWfat2t) hay Jarred viết prompt, tôi thấy rõ là họ biết chi tiết mình muốn gì. Họ đồng bộ sâu sắc với cả codebase lẫn hành vi của model.

Nhưng họ cũng giả định là sẽ có những điều chưa biết. Theo nhiều cách, giảm thiểu và lên kế hoạch cho những điều chưa biết chính là kỹ năng của việc viết code bằng agent. Nhưng may mắn là, đây là kỹ năng bạn có thể cải thiện bằng cách làm việc với Claude.

### Hãy giúp Claude giúp bạn

![](image_04.jpg)

Chỉ dẫn cho Claude là một sự cân bằng tinh tế. Nếu bạn quá cụ thể, Claude sẽ làm theo chỉ dẫn của bạn ngay cả khi chuyển hướng có thể phù hợp hơn. Nếu bạn quá mơ hồ, Claude thường sẽ đưa ra các lựa chọn và giả định dựa trên các thông lệ tốt nhất trong ngành, mà những thứ đó có thể không phù hợp với công việc của bạn.

Khi bạn không tính đến những điều mình chưa biết, bạn sẽ thất bại theo cả hai cách. Bạn không biết khi nào con đường sẽ đầy chướng ngại vật và bạn không biết khi nào con đường sẽ thông thoáng, nhưng bạn vẫn muốn Claude rẽ hướng.

Claude có thể giúp bạn khám phá những điều mình chưa biết nhanh hơn. Nó có thể tìm kiếm trong codebase của bạn và trên internet cực kỳ nhanh, và nó biết nhiều hơn bạn về hầu hết các chủ đề thông thường. Nó cũng có thể lặp lại từ thất bại nhanh hơn.

Phần quan trọng nhất của quá trình này là cung cấp cho Claude ngữ cảnh về điểm khởi đầu của bạn. Ví dụ, hãy nói cho nó biết bạn đang ở đâu trong quá trình suy nghĩ của mình; chia sẻ kinh nghiệm của bạn với vấn đề và codebase; và để nó làm việc với bạn như một đối tác tư duy.

Trước đây tôi đã viết về việc sử dụng [HTML với Claude](https://x.com/trq212/status/2052809885763747935), trong hầu hết các trường hợp này, một artifact HTML là cách tốt nhất để hình dung và thể hiện nó.

Trong bài viết này, tôi trình bày chi tiết một số mẫu hình tôi dùng để khám phá những điều chưa biết này. Tôi không dùng mọi kỹ thuật mỗi lần, nhưng đây là một bộ sưu tập kỹ thuật hữu ích để có trong tay.

![](image_05.jpg)

## Trước khi triển khai

### Lượt rà soát điểm mù (Blind Spot Pass)

Khi bắt đầu công việc, một trong những điều hữu ích nhất bạn có thể làm là hiểu các điểm mù của mình. Ví dụ, nếu bạn đang viết một tính năng ở một phần mới của codebase hoặc dùng Claude để giúp bạn với công việc không quen thuộc như lặp lại cải tiến một thiết kế, bạn có khả năng có rất nhiều unknown unknowns.

Bạn có thể không biết nên hỏi câu hỏi gì, thế nào là tốt, công việc lịch sử nào đã được làm, hoặc những cái hố nào cần tránh.

Để làm điều này, bạn có thể yêu cầu Claude giúp bạn tìm ra các unknown unknowns của mình và giải thích chúng cho bạn. Tôi thích dùng đúng các cụm từ “blindspot pass” và “unknown unknowns”. Cung cấp cho nó ngữ cảnh về bạn là ai và bạn biết gì thường rất quan trọng cho việc này [ghi chú dịch: câu gốc bị cụt ở cuối].

Ví dụ prompt:

- “Tôi đang thêm một nhà cung cấp xác thực (auth provider) mới nhưng tôi không biết gì về các module auth trong codebase này. Bạn có thể làm một lượt blindspot pass để giúp tôi tìm ra các unknown unknowns liên quan và giúp tôi viết prompt cho bạn tốt hơn không.”

- “Tôi không biết color grading là gì nhưng tôi cần chỉnh màu cho video này. Bạn có thể dạy tôi hiểu các unknown unknowns của tôi về color grading, để tôi có thể viết prompt tốt hơn không?”

### Động não và tạo nguyên mẫu

Khi tôi làm việc trong một lĩnh vực có nhiều unknown knowns, liên quan đến các tiêu chí mà tôi chỉ biết cách định nghĩa khi nhìn thấy chúng, tôi thích yêu cầu Claude động não và tạo nguyên mẫu cùng tôi.

Việc xác định và nói rõ các unknown knowns sớm trong quá trình tạo nguyên mẫu là cực kỳ giá trị, vì phát hiện chúng trong lúc triển khai có thể (tương đối) tốn kém. Những thay đổi nhỏ trong một tính năng hay đặc tả có thể dẫn đến các cách triển khai trong code khác biệt rất lớn, và agent của bạn có thể khó hoàn lại các thay đổi trước đó hơn.

Ví dụ, bạn có thể chỉ muốn xem một nút được thêm vào một khung trông như thế nào mà không cần nối một route backend hay duy trì thêm state ở frontend.

Thiết kế trực quan là thứ đối với tôi khó diễn đạt, nhưng tôi biết mình muốn gì khi nhìn thấy nó. Trong những trường hợp này, tôi sẽ yêu cầu vài hướng tiếp cận thiết kế cho một artifact.

Tôi cũng bắt đầu gần như mọi phiên viết code bằng một giai đoạn khám phá hoặc động não. Điều này giúp tôi bắt đầu với ý định xác định phạm vi của dự án. Claude thường tìm ra những cách tiếp cận giá trị cao mà tôi đã bỏ lỡ, và đôi khi lại không thấy được toàn cảnh vì quá tập trung vào chi tiết. Động não ngăn tôi đặt phạm vi quá hẹp hoặc quá rộng.

Ví dụ prompt:

- "Tôi muốn một dashboard cho dữ liệu này nhưng tôi không có gu thẩm mỹ trực quan và không biết điều gì là khả thi. Hãy làm cho tôi một trang HTML với 4 hướng thiết kế hoàn toàn khác nhau để tôi có thể phản hồi về chúng.”

- “Trước khi nối bất cứ thứ gì, hãy làm một file HTML duy nhất mô phỏng thanh công cụ của trình soạn thảo mới với dữ liệu giả. Tôi muốn phản hồi về bố cục trước khi bạn chạm vào ứng dụng thật."

- "Đây là vấn đề sơ lược của tôi: người dùng rời bỏ sau khi onboarding. Hãy tìm trong codebase và động não 10 nơi chúng ta có thể can thiệp, từ rẻ nhất đến tham vọng nhất. Tôi sẽ cho bạn biết cái nào gây ấn tượng với tôi."

### Phỏng vấn

Khi tôi đã động não đủ, có khả năng tôi vẫn còn những điều chưa biết.

Trong trường hợp này, tôi yêu cầu Claude phỏng vấn tôi về bất kỳ điều chưa biết hay sự mơ hồ nào. Khi yêu cầu Claude phỏng vấn bạn, hãy cố gắng cung cấp cho nó ngữ cảnh về vấn đề của bạn để định hướng các câu hỏi của nó. Dưới đây là một số ví dụ.

Ví dụ prompt:

- "Hãy phỏng vấn tôi từng câu hỏi một về bất cứ điều gì mơ hồ, ưu tiên những câu hỏi mà câu trả lời của tôi sẽ thay đổi kiến trúc."

### Tham chiếu

Đôi khi bạn không thể mô tả chi tiết điều mình muốn. Ví dụ, bạn có thể không có ngôn từ để diễn đạt, hoặc nó có thể phức tạp đến mức bạn sẽ mất khá nhiều thời gian.

Trong trường hợp này, câu trả lời tốt nhất là một tham chiếu. Mặc dù bạn có thể đưa vào sơ đồ, tài liệu hay hình ảnh, tham chiếu tốt nhất tuyệt đối là mã nguồn.

Nếu bạn có một thư viện triển khai một thứ gì đó theo một cách nhất định, hoặc một component thiết kế bạn thực sự thích, chỉ cần chỉ Fable tới thư mục đó và nói cho nó biết cần tìm gì, ngay cả khi nó ở một ngôn ngữ khác.

Đây cũng là cách Claude Design hoạt động. Bạn không cần phải đưa cho nó một file (mặc dù bạn cũng có thể làm vậy). Bạn có thể chỉ nó tới một module trên một trang web bạn thích, và nó đọc mã nguồn bên dưới, không chỉ ảnh chụp màn hình. Điều này cung cấp chi tiết phong phú hơn nhiều về markup, cấu trúc, và cách component thực sự được xây dựng.

Ví dụ prompt:

- Crate Rust này trong vendor/rate-limiter triển khai đúng hành vi backoff tôi muốn. Hãy đọc nó và triển khai lại cùng ngữ nghĩa đó trong API client TypeScript của chúng ta.

### Kế hoạch triển khai

Khi tôi nghĩ mình đã sẵn sàng triển khai, tôi thường yêu cầu Claude lập một kế hoạch triển khai để tôi xem xét, tập trung vào những phần có khả năng thay đổi nhất, ví dụ để xem xét các mô hình dữ liệu, interface kiểu, hoặc luồng UX. Điều này cho phép Claude nêu ra những thứ tôi thực sự có thể cần thay đổi.

Ví dụ prompt:

- Hãy viết một kế hoạch triển khai bằng HTML, nhưng hãy dẫn đầu bằng những quyết định tôi có khả năng điều chỉnh nhất: thay đổi mô hình dữ liệu, các interface kiểu mới, và bất cứ thứ gì hướng tới người dùng. Hãy chôn phần refactoring cơ học ở cuối, tôi tin tưởng bạn ở phần đó."

### Trong khi triển khai

### Ghi chú triển khai

Khi tôi đã hài lòng với kế hoạch của mình, tôi tạo một phiên mới và truyền bất kỳ artifact nào vào prompt. Ví dụ, tôi có thể truyền vào một file đặc tả và một nguyên mẫu, rồi yêu cầu một agent triển khai nó.

Nhưng sự thật là dù bạn lên kế hoạch bao nhiêu, luôn có những unknown unknowns rình rập. Agent có thể phát hiện trong lúc làm việc rằng nó cần đi một hướng khác do một trường hợp biên nó tìm thấy trong code.

Tôi yêu cầu Claude Code giữ một file tạm thời ‘implementation-notes.md’ (hoặc .html) nơi nó theo dõi các quyết định nó đưa ra để chúng ta có thể học từ lần thử tiếp theo.

Ví dụ prompt:

- "Hãy giữ một file implementation-notes.md. Nếu bạn gặp một trường hợp biên buộc bạn phải đi lệch khỏi kế hoạch, hãy chọn phương án thận trọng, ghi nó vào mục 'Deviations', và tiếp tục."

## Sau khi triển khai

### Bài thuyết trình và tài liệu giải thích

![](image_06.jpg)

Một trong những phần quan trọng nhất của việc ra mắt một thứ gì đó là giành được sự ủng hộ và phê duyệt. Xây dựng các artifact thuyết trình và giải thích trong tài liệu cuối cùng giúp:

- Tăng tốc độ hiểu khi người xem xét bắt đầu với cùng những điều chưa biết như bạn đã có

- Tăng tốc độ phê duyệt khi các chuyên gia muốn thấy bạn đã tính đến những điều chưa biết và các điểm thất bại phổ biến mà họ đã lường trước

Ví dụ prompt:

- "Hãy đóng gói nguyên mẫu, đặc tả, và ghi chú triển khai vào một tài liệu duy nhất tôi có thể thả vào Slack để giành sự ủng hộ. Hãy dẫn đầu bằng GIF demo."

### Bài kiểm tra

Sau một phiên làm việc dài, Claude có thể đã hoàn thành nhiều hơn tôi nhận ra. Đọc các diff code chỉ có thể cho tôi hiểu biết nhẹ nhàng về những gì đã xảy ra, vì phần lớn hành vi sẽ phụ thuộc vào các đường code hiện có.

Yêu cầu Claude kiểm tra tôi về thay đổi sau khi cung cấp cho tôi nhiều ngữ cảnh giúp tôi hiểu những gì xảy ra. Tôi chỉ merge sau khi vượt qua bài kiểm tra một cách hoàn hảo.

Ví dụ prompt:

- “Tôi muốn chắc chắn mình hiểu mọi thứ đã xảy ra trong thay đổi này. Hãy cho tôi một báo cáo HTML về các thay đổi để tôi đọc và hiểu với ngữ cảnh, trực giác, những gì đã được làm, v.v. và một bài kiểm tra ở cuối về các thay đổi mà tôi phải vượt qua.”

### Tất cả kết hợp lại như thế nào: ra mắt Fable

[Video ra mắt Fable](https://www.google.com/url?q=https://x.com/ClaudeDevs/status/2064399512664526853&sa=D&source=editors&ust=1783101769363678&usg=AOvVaw1MyZd5YMjjShztWHzo8N9u) được chỉnh sửa hoàn toàn bởi Claude Code. Đây là một lĩnh vực mới đối với tôi và tôi hoàn toàn không phải chuyên gia.

Vì vậy tôi bắt đầu với những gì mình biết. Tôi biết Claude có thể dùng code để chỉnh sửa video và phiên âm chúng, nhưng tôi không chắc liệu nó có đủ chính xác không. Sau đó tôi yêu cầu Claude giải thích cho tôi cách phiên âm như Whisper hoạt động, và liệu tôi có thể cắt bỏ chính xác những thứ như tiếng ừm hay những khoảng dừng dài bằng ffmpeg không.

Tôi muốn Claude tạo một giao diện được căn thời gian theo những lời tôi đang nói, nhưng không chắc liệu nó có thể làm được không nên tôi yêu cầu Claude tạo một video nguyên mẫu bằng Remotion và một bản phiên âm để xem liệu nó có hoạt động không.

Cuối cùng, bản thân video trông hơi nhạt, điều mà tôi biết là kết quả của color grading nhưng tôi thực sự không biết color grading là gì. Lần thử đầu tiên của tôi là cố gắng để Claude làm vài biến thể để chọn, nhưng tôi nhận ra mình không biết “tốt” trông như thế nào khi nói đến color grading. Vì vậy thay vào đó, tôi yêu cầu Claude dạy tôi về color grading để khám phá những điều mình chưa biết.

Bạn có thể xem phần giải thích sâu hơn về điều đó [ở đây](https://x.com/trq212/status/2064826394589442448/video/1).

### Làm cho bản đồ và lãnh thổ khớp nhau

Model càng tốt, bạn càng có thể đạt được nhiều với cách tiếp cận đúng. Khi một nhiệm vụ dài hạn quay lại sai, có khả năng bạn cần dành nhiều thời gian hơn để xác định những điều mình chưa biết hoặc tạo một kế hoạch triển khai cho phép Claude ứng biến qua chúng.

Mỗi tài liệu giải thích, buổi động não, cuộc phỏng vấn, nguyên mẫu, và tham chiếu đều là cách rẻ để tìm ra điều bạn không biết trước khi việc sửa chữa trở nên tốn kém.

Vì vậy hãy bắt đầu dự án tiếp theo của bạn bằng cách yêu cầu Claude giúp bạn tìm ra những điều mình chưa biết.
