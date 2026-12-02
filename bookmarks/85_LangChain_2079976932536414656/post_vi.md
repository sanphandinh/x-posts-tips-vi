# Ra mắt Eval Engineering Skill — giúp coding agent xây eval từ repo và trace

- **Tác giả:** LangChain (@LangChain)
- **Thời gian:** 2026-07-23 00:08:39 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/LangChain/status/2079976932536414656
- **ID:** 2079976932536414656
- **Tương tác (lúc tải):** likes: 370, reposts: 35, replies: 18, quotes: 2, bookmarks: 555, impressions: 57,245
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 85/99
- **Ngôn ngữ gốc:** en
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Bài quote là cùng X Article với bookmark #86 (`86_Vtrivedy10_2079976006644072796`); bản dịch article khớp với bản đã có ở đó. Trong bản gốc, sau câu “bắt đầu bằng một prompt đơn giản:” API không trả nội dung prompt trong `plain_text`, chỉ có khối cấu trúc thư mục Harbor trong `article.entities.code`.


## Nội dung bài (bản dịch đầy đủ)

Chúng tôi đang ra mắt Eval Engineering Skill, một skill giúp coding agent xây eval bằng ngữ cảnh từ một repository + các agent trace.

Mọi điều bạn cần biết từ @vtrivedy10 ⤵️ https://t.co/ymrh6sa8SG

## Bài được quote

- **Tác giả:** Viv (@Vtrivedy10)
- **Thời gian:** 2026-07-23 00:04:58 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/Vtrivedy10/status/2079976006644072796
- **ID:** 2079976006644072796
- **Loại:** X Article
- **Tiêu đề gốc:** Towards Automating Eval Engineering
- **Tiêu đề dịch:** Hướng tới tự động hóa eval engineering

### Nội dung X Article được quote (bản dịch đầy đủ)

Hôm nay chúng tôi phát hành Eval Engineering Skill, một skill giúp coding agent xây eval bằng ngữ cảnh từ repository và các agent trace.

Skill kiểm tra cách một agent được cấu trúc, khai thác pattern từ trace nếu có, và đề xuất những năng lực cần kiểm tra.

Skill được thiết kế để phỏng vấn người dùng, người đó có thể góp ý cho các đề xuất và lần lượt duyệt từng eval. Sản phẩm cuối là một tập eval chạy được ở định dạng Harbor.

Xây môi trường và task

Skill trước hết đọc repository và lập bản đồ bề mặt của agent, gồm prompt, model, tool, skill, hook, v.v. Nó cũng xác định dữ liệu và dịch vụ đứng sau những hành vi đó, ví dụ các lời gọi API.

Người dùng cũng có thể chỉ cho agent tới các trace, có thể lấy bằng các công cụ như langsmith-cli. Trace cho thấy tool vận hành thực tế ra sao, gồm đối số, kết quả và lỗi. Những “hợp đồng” quan sát được này giúp skill tái hiện hành vi production liên quan trong một môi trường được kiểm soát.

Quét repo và trace giúp agent biết những năng lực nào là quan trọng với agent khi nó đề xuất các eval task. Chúng tôi thấy rằng phỏng vấn người dùng cho tỷ lệ chấp nhận eval tốt hơn nhiều so với sinh một phát là xong. Người dùng chọn trong các hướng eval được đề xuất, và đưa chỉ dẫn cho những câu hỏi như tool và dependency nào nên chạy live, cái nào cần mô phỏng. Ví dụ, các lời gọi tool phát sinh chi phí hoặc cần ghi lên production có thể được mô phỏng thay vì chạy mỗi lần gọi eval.

Chúng tôi đã thử luồng này trên agent hỏi-đáp tài liệu của mình, chat-langchain. Với agent này, môi trường cần một corpus dữ liệu được mở ra qua các tool tìm kiếm của agent, mô phỏng theo agent production. Các task gồm câu hỏi tài liệu thực tế lấy từ trace thật, và một verifier kiểm tra câu trả lời bằng một chuỗi đáp án vàng cùng các tài liệu được trích dẫn.

Thiết kế eval là quá trình lặp

Chúng tôi thấy rằng dù đôi khi agent sinh được eval trong một lần, những eval tốt nhất đến từ việc người dùng góp ý và chỉ rõ năng lực nào đáng đo trên agent. Coding agent và skill tạo một giao diện tự nhiên, nơi tri thức chuyên môn về cách xây một eval tốt được mã hóa, và người dùng có thể lặp trên chúng theo thời gian.

Ví dụ, khi xây verifier, chúng tôi thấy verifier đầu tiên ít khi là bản cuối. Một cách hữu ích để cải thiện là chạy eval rồi xem cả hai phía của kết quả:
quỹ đạo của agent, gồm tin nhắn, lời gọi tool và hành động.
quỹ đạo của verifier, bằng chứng, lập luận, và điểm số cuối.

Điều này giúp lộ ra liệu thiết kế task hay verifier có đang đo đúng thứ ta quan tâm, hay có thể bị “reward hack” — tức agent đi đường tắt. Những đường tắt đó có thể gồm trích dẫn quá nhiều nguồn không liên quan để lấy đủ điểm trên eval, nhận đã làm một hành động mà nó không làm, khai thác tài liệu đáp án bị lộ, hoặc thỏa một chỉ số ủy nhiệm mà không hoàn thành task. Quan sát trace về cách agent giải quyết vấn đề thường chỉ ra nguồn của những thất bại này. Sau đó có thể sửa lại task, môi trường và verifier rồi chạy lại.

Eval ở định dạng Harbor

Skill xây eval dưới dạng Harbor task:
Một Instruction: thông điệp đưa cho agent lúc bắt đầu, mô tả task
Một environment: đưa dưới dạng Dockerfile chứa phần thiết lập cho task, ví dụ tool nào cần cài hoặc dữ liệu nào cần điền vào filesystem
Một verifier chấm xem agent đã hoàn thành task đúng chưa.

Skill xây các thành phần này cùng nhau thành một Harbor task:

Harbor chạy agent trong môi trường và ghi lại quỹ đạo, artifact, phần thưởng và lỗi. Cùng một eval sau đó có thể chạy trên các model, prompt, tool và phiên bản agent khác nhau.

Vì sao việc này quan trọng

Học liên tục có thể được nghĩ như một bài toán khai thác dữ liệu liên tục, trong đó dữ liệu production được dùng để xây eval giúp cải thiện agent theo thời gian. Các team khai thác trace để tìm yêu cầu người dùng lặp lại, lỗi, lời gọi tool thất bại, và thay đổi trạng thái sai — những thứ này trở thành eval để cùng một hành vi có thể được đo và ngăn về sau.

Eval là dữ liệu huấn luyện cho agent. Các team có thể khớp hành vi agent vào chúng thông qua harness engineering, ví dụ đổi prompt và tool hoặc fine-tune. Eval cung cấp một mục tiêu cố định để quyết định liệu những thay đổi đó có cải thiện đúng năng lực định nhắm hay không.

Eval đóng trong container làm quá trình này nhanh hơn. Task và môi trường giữ ổn định trong khi cấu hình agent thay đổi, nên người xây có thể đổi model, tool, prompt, hoặc cả phiên bản agent rồi so sánh kết quả trực tiếp. Nhiều cấu hình có thể chạy song song.

Môi trường tái lập được là then chốt cho tín hiệu đó. Khi một eval phản ánh đúng các tool, dữ liệu, quyền, trạng thái và kiểu lỗi liên quan từ production, người xây có một bệ thử ổn định nhưng vẫn đại diện cho cách agent vận hành. Họ có thể thử nghiệm nhanh mà không phụ thuộc vào hệ thống production đang đổi, cũng không ghi lên trạng thái production.

Vòng lặp tạo thành là:
khai thác trace -> xác định một thất bại -> xây eval -> cải thiện agent -> chạy lại

Thử ngay hôm nay

Eval Engineering Skill nằm trong repository langchain-ai/langchain-skills.

Cài skill trong Codex hoặc Claude Code, mở repository chứa agent bạn muốn đánh giá, chỉ agent tới một tập trace nếu có, rồi bắt đầu bằng một prompt đơn giản:

Chúng tôi mong sẽ mở rộng skill này và xây thêm công cụ để việc tự động xây eval và khớp agent vào chúng một cách tự chủ trở nên dễ hơn.

## Khối code / prompt (API trả về trong `article.entities.code`, không nằm trong `plain_text`)

Các khối dưới đây do API trả riêng; chúng không xuất hiện trong `plain_text`, nên được chép nguyên văn theo thứ tự API trả về, không suy diễn vị trí trong bài.

Trong bản gốc, sau câu “bắt đầu bằng một prompt đơn giản:” không có sẵn nội dung prompt trong `plain_text`. API chỉ trả về khối cấu trúc thư mục Harbor sau đây.

### Khối 1 (language: markdown)

```markdown
evals/<task-id>/
├── task.toml
├── instruction.md
├── environment/
└── tests/
```

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 2200x880, nguồn: https://pbs.twimg.com/media/HN2FFdaWUAANmDF?format=jpg&name=orig
- `quoted_image_02.png` — 2400x880, nguồn: https://pbs.twimg.com/media/HNztw2oWUAAsqbP?format=png&name=orig
