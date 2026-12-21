# Hướng tới tự động hóa kỹ thuật eval

- **Tác giả:** Viv (@Vtrivedy10)
- **Thời gian:** 2026-07-23 00:04:58 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Vtrivedy10/status/2079976006644072796
- **Loại:** quote-article

> Bài viết được @LangChain chia sẻ (quote) ngày 2026-07-23 00:08:39 (Asia/Saigon): https://x.com/LangChain/status/2079976932536414656

![Ảnh bìa](image_01.jpg)

Hôm nay chúng tôi ra mắt Eval Engineering Skill của mình, một skill giúp các coding agent xây dựng eval bằng ngữ cảnh từ một repository và các trace của agent.

Skill này kiểm tra cách một agent được cấu trúc, khai thác các pattern từ trace nếu có, và đề xuất những khả năng cần kiểm thử.

Skill được thiết kế để phỏng vấn người dùng — người có thể phản hồi các đề xuất và phê duyệt từng eval theo từng vòng lặp. Sản phẩm cuối cùng là một bộ eval có thể thực thi được ở định dạng [Harbor](https://github.com/harbor-framework/harbor).

### Xây dựng môi trường & tác vụ

Đầu tiên, skill đọc repository và lập bản đồ bề mặt của agent, bao gồm prompt, model, tool, skill, hook, v.v. Nó cũng xác định dữ liệu và các dịch vụ đứng sau những hành vi đó, chẳng hạn như các lần gọi API.

Người dùng cũng có thể chỉ agent tới các trace, vốn có thể được lấy bằng những công cụ như langsmith-cli. Trace cho thấy tool hành xử ra sao trong thực tế, chẳng hạn như đối số, kết quả và lỗi của chúng. Những hợp đồng quan sát được này giúp skill tái tạo hành vi production liên quan trong một môi trường có kiểm soát.

Việc rà quét repo và trace cho agent biết khả năng nào là quan trọng đối với agent khi nó đề xuất các tác vụ eval. Chúng tôi thấy rằng phỏng vấn người dùng dẫn tới tỉ lệ chấp nhận eval tốt hơn nhiều so với tạo một lần là xong (one-shot). Người dùng chọn từ các hướng eval được đề xuất, và đưa ra hướng dẫn cho những câu hỏi như tool & dependency nào nên chạy thật (live) hoặc cần được mô phỏng. Ví dụ, các lần gọi tool phát sinh chi phí hoặc yêu cầu ghi vào production có thể được mô phỏng thay vì chạy ở mỗi lần gọi eval.

Chúng tôi đã thử luồng này trên agent hỏi đáp tài liệu của mình, chat-langchain. Với agent này, môi trường yêu cầu một kho dữ liệu được phơi ra qua các tool tìm kiếm của agent, được mô hình hóa theo agent production. Các tác vụ bao gồm câu hỏi tài liệu thực tế lấy từ trace thật và một verifier kiểm tra câu trả lời bằng một chuỗi đáp án chuẩn (golden answer) và các tài liệu được trích dẫn.

![](image_02.jpg)

### Thiết kế eval là việc lặp đi lặp lại

Chúng tôi thấy rằng tuy đôi khi agent có thể tạo eval một lần là xong, những eval tốt nhất đến từ việc người dùng đưa phản hồi và chỉ rõ khả năng nào đáng đo lường ở agent. Coding agent & skill tạo ra một giao diện tự nhiên, nơi kiến thức chuyên môn về cách xây dựng một eval tốt được mã hóa, và người dùng có thể lặp lại trên chúng theo thời gian.

Ví dụ, chúng tôi thấy rằng khi xây dựng verifier, verifier đầu tiên hiếm khi là verifier cuối cùng. Một cách hữu ích để cải thiện nó là chạy eval và kiểm tra cả hai phía của kết quả:

- quỹ đạo của agent, bao gồm tin nhắn, các lần gọi tool và hành động của nó.

- quỹ đạo của verifier, bằng chứng, lập luận và điểm cuối cùng.

Điều này giúp hé lộ liệu thiết kế tác vụ hay verifier có đang đo đúng thứ chúng ta quan tâm hay không, hoặc liệu nó có thể bị hack phần thưởng (reward hack) — nơi agent có thể đi đường tắt. Những đường tắt này có thể bao gồm trích dẫn quá mức các nguồn không liên quan để nhận trọn điểm eval, tuyên bố đã làm một hành động mà nó chưa từng làm, khai thác tài liệu đáp án bị lộ, hoặc thỏa mãn một chỉ số thay thế (proxy) mà không hoàn thành tác vụ. Quan sát trace về cách agent giải quyết vấn đề thường hé lộ nguồn gốc của những thất bại này. Sau đó tác vụ, môi trường và verifier có thể được sửa lại và chạy lại.

### Eval ở định dạng Harbor

Skill xây dựng eval dưới dạng [tác vụ Harbor](https://www.harborframework.com/docs/tasks):

1. Một instruction: tin nhắn được đưa cho agent lúc bắt đầu, mô tả tác vụ

1. Một môi trường: được cho dưới dạng một Dockerfile chứa phần thiết lập cho tác vụ, chẳng hạn như tool nào cần cài hoặc dữ liệu nào cần đưa vào hệ thống file

1. Một verifier chấm điểm xem agent có hoàn thành tác vụ đúng hay không.

Skill xây dựng các thành phần này cùng nhau thành một tác vụ Harbor:

```markdown
evals/<task-id>/
├── task.toml
├── instruction.md
├── environment/
└── tests/
```

Harbor chạy agent trong môi trường và ghi lại quỹ đạo, artifact, phần thưởng và lỗi của nó. Cùng một eval sau đó có thể chạy trên các model, prompt, tool và phiên bản agent khác nhau.

### Vì sao điều này quan trọng

[Học liên tục có thể được xem như một bài toán khai thác dữ liệu liên tục](https://www.langchain.com/blog/improving-agents-is-a-data-mining-problem), nơi dữ liệu production được dùng để xây dựng eval giúp cải thiện agent theo thời gian. Các đội khai thác trace để tìm các yêu cầu lặp lại của người dùng, lỗi, các lần gọi tool thất bại và những thay đổi trạng thái không đúng, vốn trở thành eval để cùng một hành vi đó có thể được đo lường và ngăn chặn trong tương lai.

Eval là dữ liệu huấn luyện cho agent. Các đội có thể khớp hành vi của agent với chúng thông qua kỹ thuật harness, chẳng hạn như thay đổi prompt & tool, hoặc fine-tuning. Eval tạo ra một mục tiêu cố định để quyết định xem những thay đổi đó có cải thiện khả năng dự định hay không.

Eval dạng container giúp quá trình này nhanh hơn. Tác vụ và môi trường giữ nguyên ổn định trong khi cấu hình agent thay đổi, nên người xây dựng có thể hoán đổi model, tool, prompt hoặc toàn bộ phiên bản agent và so sánh kết quả trực tiếp. Nhiều cấu hình có thể chạy song song.

Môi trường có thể tái tạo được là yếu tố then chốt cho tín hiệu đó. Khi một eval phản chiếu đúng các tool, dữ liệu, quyền, trạng thái và kiểu thất bại liên quan từ production, người xây dựng có một bàn thử nghiệm ổn định mà vẫn đại diện cho cách agent vận hành. Họ có thể thử nghiệm nhanh mà không phụ thuộc vào các hệ thống production đang thay đổi hoặc ghi vào trạng thái production.

Vòng lặp thu được là:

khai thác trace -> xác định một thất bại -> xây dựng một eval -> cải thiện agent -> chạy lại

### Thử ngay hôm nay

Eval Engineering Skill có sẵn trong [repository langchain-ai/langchain-skills.](https://github.com/langchain-ai/langchain-skills/tree/main/config/skills/eval-engineering)

Cài skill trong Codex hoặc Claude Code, mở repository chứa agent bạn muốn đánh giá, chỉ agent tới một bộ trace nếu có, và bắt đầu bằng một prompt đơn giản:

Chúng tôi mong được mở rộng skill này và xây dựng công cụ để việc tự động xây dựng eval và khớp agent với chúng một cách tự chủ trở nên dễ dàng hơn.
