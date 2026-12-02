# Cẩm nang thực địa về Fable: Tìm những ẩn số của bạn

- **Tác giả:** Thariq (@trq212)
- **Thời gian:** 2026-07-04 00:43:35 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/trq212/status/2073100352921215386
- **ID:** 2073100352921215386
- **Tương tác (lúc tải):** likes: 9,644, reposts: 1,224, replies: 266, quotes: 447, bookmarks: 21,530, impressions: 3,820,307
- **Loại:** X Article
- **Tiêu đề gốc:** A Field Guide to Fable: Finding Your Unknowns
- **Tiêu đề dịch:** Cẩm nang thực địa về Fable: Tìm những ẩn số của bạn
- **Bookmark #:** 98/99
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh. Giữ nguyên tên riêng (Claude, Fable, Claude Code, Claude Design, Whisper, ffmpeg, Remotion, Boris, Jarred) và các prompt gốc, kèm bản dịch tiếng Việt ngay dưới mỗi prompt. Bản gốc có vài chỗ viết không chuẩn (câu 'are good have', 'treal app', dấu ngoặc kép mở không đóng, câu dở 'is usually important for'); dịch bám sát, ghi chú chỗ 'treal app' nhiều khả năng là typo của 'real app'. Các hình minh họa trong bài không có trong `plain_text`.


## Text đi kèm bài post

https://t.co/hPiZr1kG7r

## Nội dung bài (bản dịch đầy đủ)

Làm việc với Claude Fable 5 cứ dạy lại tôi một bài học cũ: bản đồ không phải lãnh thổ.
Bản đồ, tức sự biểu diễn công việc phải làm, là các prompt, skill và ngữ cảnh của tôi, đó là thứ tôi đưa cho Claude. Lãnh thổ là nơi công việc cần xảy ra, codebase, thế giới thật, và các ràng buộc thực của nó.

Khác biệt giữa bản đồ và lãnh thổ là thứ tôi gọi là các ẩn số (unknowns). Khi Claude đụng một ẩn số, nó cần ra quyết định dựa trên phỏng đoán tốt nhất về điều tôi muốn. Càng nhiều việc được làm, càng nhiều ẩn số Claude có thể gặp
Fable là model đầu tiên mà tôi thấy chất lượng công việc bị nghẽn bởi khả năng làm rõ các ẩn số của tôi.
Điều quan trọng là, chỉ lên kế hoạch trước không phải lúc nào cũng đủ. Bạn có thể tìm thấy ẩn số sâu trong lúc triển khai, hoặc các ẩn số có thể chỉ ra rằng lẽ ra bạn nên giải bài toán theo một cách hoàn toàn khác.
Tôi thấy làm việc với Fable là một quá trình lặp: phát hiện các ẩn số của mình trước, trong, và sau khi triển khai.
Tôi đã làm một số artifact mẫu để tìm ẩn số ở đây, nhưng hãy nhớ quay lại để xây trực giác về lúc nào nên dùng chúng.
Biết các ẩn số của bạn
Ẩn số của bạn là gì? Khi tôi tới với Claude cùng một bài toán, tôi thường tách nó theo 4 cách:
Known Knowns (đã biết mình biết): Về cơ bản đây là những gì nằm trong prompt của tôi. Tôi bảo agent rằng tôi muốn gì?
Known Unknowns (đã biết mình chưa biết): Điều gì tôi chưa tìm ra, nhưng tôi ý thức rằng mình chưa tìm ra?
Unknown Knowns (chưa biết là mình đã biết): Điều gì quá hiển nhiên đến mức tôi chẳng bao giờ viết ra, nhưng sẽ nhận ra nếu nhìn thấy?
Unknown Unknowns (chưa biết là mình chưa biết): Điều gì tôi chưa cân nhắc chút nào? Kiến thức nào tôi không ý thức rằng mình thiếu? Tôi có biết một thứ có thể tốt đến mức nào không?

Những người code agentic giỏi nhất thường có tương đối ít ẩn số. Nhìn ai đó như Boris hoặc Jarred prompt, với tôi là rõ ràng rằng họ biết mình muốn gì tới từng chi tiết. Họ đồng bộ sâu cả với codebase lẫn hành vi của model.
Nhưng họ cũng giả định rằng sẽ có ẩn số. Ở nhiều khía cạnh, giảm và lên kế hoạch cho các ẩn số chính là kỹ năng của agentic coding. May là đây là kỹ năng bạn có thể cải thiện, bằng cách làm việc với Claude.
Giúp Claude giúp bạn

Ra lệnh cho Claude là một sự cân bằng mong manh. Nếu bạn quá cụ thể, Claude sẽ tuân theo chỉ dẫn của bạn ngay cả khi một cú rẽ hướng có thể phù hợp hơn. Nếu bạn quá mơ hồ, Claude thường sẽ đưa ra lựa chọn và giả định dựa trên các best practice của ngành, vốn có thể không khớp với task của bạn.
Khi bạn không tính tới các ẩn số, bạn thất bại theo cả hai hướng. Bạn không biết khi nào con đường sẽ đầy chướng ngại và bạn không biết khi nào con đường sẽ thông, nhưng bạn vẫn muốn Claude rẽ.
Claude có thể giúp bạn phát hiện ẩn số nhanh hơn. Nó có thể tìm trong codebase và trên internet cực nhanh và nó biết về một chủ đề trung bình nhiều hơn bạn. Nó cũng có thể lặp từ thất bại nhanh hơn.
Phần quan trọng nhất của quá trình này là cho Claude ngữ cảnh về điểm xuất phát của bạn. Ví dụ, nói cho nó biết bạn đang ở đâu trong dòng suy nghĩ; tiết lộ kinh nghiệm của bạn với bài toán và codebase; và để nó làm việc với bạn như một đối tác tư duy.
Tôi từng viết về việc dùng HTML với Claude; gần như trong mọi trường hợp này, một artifact HTML là cách tốt nhất để hình dung và biểu diễn nó.
Trong bài này tôi nêu một số mô hình tôi dùng để lật ra các ẩn số ấy. Tôi không dùng mọi kỹ thuật mỗi lần, nhưng đó là một bộ kỹ thuật hữu ích nên có.

Trước khi triển khai
Lượt điểm mù (Blind Spot Pass)
Khi bắt đầu công việc, một trong những việc hữu ích nhất bạn có thể làm là hiểu các điểm mù của mình. Ví dụ, nếu bạn đang viết một tính năng ở một phần mới của codebase hoặc dùng Claude để giúp việc bạn chưa quen như lặp trên một thiết kế, bạn rất có thể có nhiều unknown unknowns.
Bạn có thể không biết nên hỏi câu gì, “tốt” trông như thế nào, công việc lịch sử nào đã được làm, hay những ổ gà nào cần tránh.
Để làm việc này, bạn có thể nhờ Claude giúp tìm các unknown unknowns và giải thích chúng cho bạn. Tôi thích dùng đúng các cụm “blindspot pass” và “unknown unknowns”. Việc cho nó ngữ cảnh về bạn là ai và bạn biết gì thường rất quan trọng.
Prompt mẫu:

```
I'm working on adding a new auth provider but I know nothing about the auth modules in this codebase. Can you do a blindspot pass to help me figure out my relevant unknown unknowns and help me prompt you better.
```

Bản dịch tiếng Việt:

```
Tôi đang thêm một nhà cung cấp xác thực mới nhưng tôi không biết gì về các module auth trong codebase này. Bạn có thể làm một lượt điểm mù (blindspot pass) để giúp tôi tìm ra các unknown unknowns liên quan và giúp tôi prompt bạn tốt hơn không.
```

```
I don’t know what color grading is but I need to grade this video. Can you teach me to understand my unknown unknowns about color grading, so that I can prompt better?
```

Bản dịch tiếng Việt:

```
Tôi không biết color grading là gì nhưng tôi cần chỉnh màu video này. Bạn có thể dạy tôi hiểu các unknown unknowns về color grading, để tôi prompt tốt hơn không?
```

Brainstorm và prototype
Khi tôi làm việc ở một lĩnh vực có nhiều unknown knowns, liên quan tới các tiêu chí tôi chỉ biết định nghĩa khi nhìn thấy chúng, tôi thích nhờ Claude brainstorm và làm prototype cùng tôi.
Việc nhận diện và nói ra các unknown knowns sớm trong lúc prototype cực kỳ quý, vì phát hiện chúng lúc triển khai có thể (tương đối) đắt. Những thay đổi nhỏ trong một tính năng hoặc spec có thể gây ra những cách triển khai trong code khác nhau rất xa, và agent của bạn sẽ khó hoàn tác các thay đổi trước đó hơn.
Ví dụ, bạn có thể chỉ muốn xem một nút thêm vào một khung trông thế nào mà không phải nối một route backend hay duy trì thêm state ở frontend.
Thiết kế thị giác với tôi là thứ khó diễn đạt, nhưng tôi biết mình muốn gì khi nhìn thấy. Trong những trường hợp đó, tôi sẽ xin vài hướng thiết kế cho một artifact.
Tôi cũng bắt đầu gần như mọi phiên coding bằng một pha khám phá hoặc brainstorm. Điều đó giúp tôi khởi đầu với ý định định rõ phạm vi dự án. Claude thường tìm ra những hướng có giá trị cao mà tôi đã bỏ sót, và đôi khi lại thấy cây mà không thấy rừng. Brainstorm ngăn tôi đặt phạm vi quá hẹp hoặc quá rộng.
Prompt mẫu:

```
I want a dashboard for this data but I have no visual taste and don't know what's possible. Make me an HTML page with 4 wildly different design directions so I can react to them.
```

Bản dịch tiếng Việt:

```
Tôi muốn một dashboard cho dữ liệu này nhưng tôi không có gu thị giác và không biết điều gì là khả thi. Làm cho tôi một trang HTML với 4 hướng thiết kế khác nhau hoàn toàn để tôi phản ứng với chúng.
```

```
Before wiring anything up, make a single HTML file mocking the new editor toolbar with fake data. I want to react to the layout before you touch the treal app.
```

Bản dịch tiếng Việt:

```
Trước khi nối bất cứ thứ gì, làm một file HTML duy nhất giả lập thanh công cụ editor mới với dữ liệu giả. Tôi muốn phản ứng với bố cục trước khi bạn đụng tới ứng dụng thật (treal app).
```

```
Here's my rough problem: users churn after onboarding. Search the codebase and brainstorm 10 places we could intervene, from cheapest to most ambitious. I'll tell you which ones resonate.
```

Bản dịch tiếng Việt:

```
Đây là bài toán thô của tôi: người dùng rời đi sau onboarding. Tìm trong codebase và brainstorm 10 chỗ ta có thể can thiệp, từ rẻ nhất tới tham vọng nhất. Tôi sẽ nói những cái nào cộng hưởng.
```

Phỏng vấn
Một khi tôi đã brainstorm đủ, tôi nhiều khả năng vẫn còn ẩn số.
Trong trường hợp đó, tôi nhờ Claude phỏng vấn tôi về mọi ẩn số hoặc chỗ mơ hồ. Khi nhờ Claude phỏng vấn bạn, hãy cố cho nó ngữ cảnh về bài toán để dẫn các câu hỏi. Đây là vài ví dụ.
Prompt mẫu:

```
Interview me one question at a time about anything ambiguous, prioritize questions where my answer would change the architecture.
```

Bản dịch tiếng Việt:

```
Phỏng vấn tôi từng câu một về bất cứ điều gì còn mơ hồ, ưu tiên những câu mà câu trả lời của tôi sẽ làm thay đổi kiến trúc.
```

Tài liệu tham chiếu (References)
Đôi khi bạn không mô tả được mình muốn gì một cách chi tiết. Ví dụ, bạn có thể không có ngôn ngữ, hoặc nó phức tạp tới mức sẽ mất khá nhiều thời gian.
Trong trường hợp đó, câu trả lời tốt nhất là một tham chiếu. Dù bạn có thể đưa sơ đồ, tài liệu hoặc ảnh, tham chiếu tuyệt đối tốt nhất là mã nguồn.
Nếu bạn có một thư viện triển khai điều gì đó theo một cách nhất định, hoặc một component thiết kế bạn thực sự thích, cứ chỉ Fable vào thư mục và bảo nó tìm gì, kể cả khi đó là ngôn ngữ khác.
Đây cũng là cách Claude Design hoạt động. Bạn không phải đưa cho nó một file (dù bạn cũng có thể làm vậy). Bạn có thể chỉ nó tới một module trên một website bạn thích, và nó đọc mã bên dưới, không chỉ ảnh chụp màn hình. Điều đó cung cấp chi tiết phong phú hơn nhiều về markup, cấu trúc, và cách component thực sự được xây.
Prompt mẫu:

```
This Rust crate in vendor/rate-limiter implements the exact backoff behavior I want. Read it and reimplement the same semantics in our TypeScript API client.
```

Bản dịch tiếng Việt:

```
Rust crate này trong vendor/rate-limiter triển khai đúng hành vi backoff tôi muốn. Đọc nó và tái triển khai cùng ngữ nghĩa đó trong API client TypeScript của chúng ta.
```

Kế hoạch triển khai
Khi tôi nghĩ mình đã sẵn sàng triển khai, tôi thường nhờ Claude soạn một kế hoạch triển khai để tôi duyệt, tập trung vào những phần có khả năng thay đổi nhất, ví dụ để duyệt mô hình dữ liệu, các interface kiểu, hoặc luồng UX. Điều này cho phép Claude lật ra những thứ tôi thực sự có thể cần chỉnh.
Prompt mẫu:

```
Write an implementation plan in HTML, but lead with the decisions I'm most likely to tweak with: data model changes, new type interfaces, and anything user-facing. Bury the mechanical refactoring at the bottom, I trust you on that part."
```

Bản dịch tiếng Việt:

```
Viết một kế hoạch triển khai bằng HTML, nhưng mở đầu bằng những quyết định tôi nhiều khả năng sẽ chỉnh nhất: thay đổi mô hình dữ liệu, các interface kiểu mới, và bất cứ gì hướng tới người dùng. Chôn phần refactor máy móc ở dưới cùng, phần đó tôi tin bạn."
```

Trong lúc triển khai
Ghi chú triển khai
Một khi tôi hài lòng với kế hoạch, tôi mở một session mới và đưa các artifact vào prompt. Ví dụ, tôi có thể đưa một file spec và một prototype rồi nhờ một agent triển khai.
Nhưng sự thật là dù bạn lên kế hoạch nhiều tới đâu, luôn có unknown unknowns đang rình. Agent có thể phát hiện trong lúc làm việc rằng nó cần đi theo hướng khác vì một trường hợp biên nó tìm thấy trong code.
Tôi nhờ Claude Code giữ một file tạm `implementation-notes.md` (hoặc .html) nơi nó theo dõi các quyết định nó đưa ra, để chúng tôi học được cho lần thử tiếp theo.
Prompt mẫu:

```
Keep an implementation-notes.md file. If you hit an edge case that forces you to deviate from the plan, pick the conservative option, log it under 'Deviations', and keep going.
```

Bản dịch tiếng Việt:

```
Giữ một file implementation-notes.md. Nếu bạn gặp một trường hợp biên buộc phải lệch khỏi kế hoạch, chọn phương án thận trọng, ghi nó dưới mục 'Deviations', và tiếp tục.
```

Sau khi triển khai
Pitch và bản giải thích

Một trong những phần quan trọng nhất của việc đưa thứ gì đó ra mắt là có được sự đồng thuận và phê duyệt. Việc xây các artifact pitch và explainer trong tài liệu cuối giúp:
Đẩy nhanh sự hiểu khi người duyệt bắt đầu với cùng những ẩn số bạn đã có
Đẩy nhanh phê duyệt khi chuyên gia muốn thấy bạn đã tính tới các ẩn số và những điểm thất bại phổ biến mà họ đã lường trước
Prompt mẫu:

```
Package the prototype, the spec, and the implementation notes into a single doc I can drop in Slack to get buy-in. Lead with the demo GIF.
```

Bản dịch tiếng Việt:

```
Đóng gói prototype, spec, và các ghi chú triển khai thành một tài liệu duy nhất tôi có thể thả vào Slack để xin đồng thuận. Mở đầu bằng GIF demo.
```

Bài kiểm tra (Quizzes)
Sau một phiên làm việc dài, Claude có thể đã hoàn thành nhiều hơn tôi nhận ra. Đọc các diff code chỉ cho tôi một sự hiểu nông về những gì đã xảy ra, vì nhiều hành vi sẽ phụ thuộc vào các đường code sẵn có.
Nhờ Claude kiểm tra tôi về thay đổi sau khi đã cho tôi nhiều ngữ cảnh giúp tôi hiểu chuyện gì xảy ra. Tôi chỉ merge sau khi vượt bài kiểm một cách hoàn hảo.
Prompt mẫu:

```
I want to make sure I understand everything that's happened in this change. Give me a HTML report on the changes for me to read and understand with context, intuition, what was done, etc. and a quiz at the bottom on the changes that I must pass.
```

Bản dịch tiếng Việt:

```
Tôi muốn chắc mình hiểu mọi thứ đã xảy ra trong thay đổi này. Cho tôi một báo cáo HTML về các thay đổi để tôi đọc và hiểu, kèm ngữ cảnh, trực giác, những gì đã làm, v.v., và một bài kiểm ở cuối về các thay đổi mà tôi phải vượt.
```

Cách tất cả ghép lại: ra mắt Fable
Video ra mắt Fable được dựng hoàn toàn bởi Claude Code. Đây là một lĩnh vực mới với tôi và tôi chẳng phải chuyên gia chút nào.
Vậy tôi bắt đầu từ những gì tôi đã biết. Tôi biết Claude có thể dùng code để dựng video và chép lời, nhưng tôi không chắc nó có đủ chính xác không. Tôi rồi nhờ Claude giải thích cho tôi cách chép lời như Whisper hoạt động, và liệu tôi có thể cắt chính xác những chỗ như “ừm” hoặc khoảng dừng dài bằng ffmpeg hay không.
Tôi muốn Claude tạo một UI khớp nhịp với những lời tôi đang nói, nhưng không chắc nó làm được, nên tôi nhờ Claude tạo một video prototype bằng Remotion và một bản chép lời để xem có được không.
Cuối cùng, bản thân video trông hơi tối/tắt màu, tôi biết đó là hệ quả của color grading nhưng tôi thực sự không biết color grading là gì. Lần thử đầu tiên của tôi là cố để Claude làm vài biến thể để chọn, nhưng tôi nhận ra mình không biết “tốt” trông như thế nào khi nói về color grading. Vậy thay vào đó, tôi nhờ Claude dạy tôi về color grading để phát hiện các ẩn số của mình.
Bạn có thể xem một giải thích sâu hơn về việc đó ở đây.
Khớp bản đồ và lãnh thổ
Model càng tốt, bạn càng làm được nhiều với cách tiếp cận đúng. Khi một task tầm xa quay về sai, rất có thể bạn cần dành thêm thời gian định nghĩa các ẩn số hoặc tạo một kế hoạch triển khai cho phép Claude improvisation đi xuyên qua chúng.
Mọi explainer, buổi brainstorm, buổi phỏng vấn, prototype, và tham chiếu đều là cách rẻ để tìm ra điều bạn chưa biết, trước khi việc sửa trở nên đắt.
Vậy hãy bắt đầu dự án tiếp theo bằng cách nhờ Claude giúp bạn tìm các ẩn số của mình.

## Ảnh

- `image_01.jpg` — cover, 2400x960, nguồn: https://pbs.twimg.com/media/HMUY_HnbcAAa51I?format=jpg&name=orig
- `image_02.jpg` — article media, 1000x720, nguồn: https://pbs.twimg.com/media/HMUa_3jbcAAJeRy?format=jpg&name=orig
- `image_03.jpg` — article media, 2000x1120, nguồn: https://pbs.twimg.com/media/HMUce7UaEAAegM5?format=jpg&name=orig
- `image_04.jpg` — article media, 1000x560, nguồn: https://pbs.twimg.com/media/HMUY0Dpa4AA__qj?format=jpg&name=orig
- `image_05.jpg` — article media, 2000x2480, nguồn: https://pbs.twimg.com/media/HMUbXPhaoAIKuhv?format=jpg&name=orig
- `image_06.jpg` — article media, 1000x460, nguồn: https://pbs.twimg.com/media/HMUZ8FWacAAK4eL?format=jpg&name=orig
