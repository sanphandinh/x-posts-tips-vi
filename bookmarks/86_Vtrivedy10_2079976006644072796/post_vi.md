# Hướng tới tự động hóa việc xây dựng eval

- **Tác giả:** Viv (@Vtrivedy10)
- **Thời gian:** 2026-07-23 00:04:58 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Vtrivedy10/status/2079976006644072796
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Hôm nay chúng tôi ra mắt Eval Engineering Skill, một skill giúp các coding agent xây dựng eval dựa trên ngữ cảnh từ một repository và các trace của agent.

Skill này kiểm tra cách một agent được cấu trúc, khai thác các pattern từ trace nếu có, và đề xuất những năng lực cần kiểm thử.

Skill được thiết kế để phỏng vấn người dùng, người có thể góp ý cho các đề xuất và phê duyệt từng eval theo từng vòng lặp. Sản phẩm cuối cùng là một tập hợp các eval có thể chạy được, ở định dạng [Harbor](https://github.com/harbor-framework/harbor).

### Xây dựng môi trường & task

Trước tiên, skill đọc repository và lập bản đồ bề mặt của agent, bao gồm prompt, model, tool, skill, hook, v.v. Nó cũng xác định dữ liệu và các dịch vụ đứng sau những hành vi đó, chẳng hạn như các lời gọi API.

Người dùng cũng có thể chỉ cho agent tới các trace, vốn có thể lấy được bằng những công cụ như langsmith-cli. Trace cho thấy tool hoạt động trong thực tế ra sao, như tham số, kết quả và lỗi của chúng. Những hợp đồng quan sát được này giúp skill tái tạo hành vi production liên quan trong một môi trường có kiểm soát.

Việc crawl repo và trace giúp agent biết năng lực nào là quan trọng đối với agent khi nó đề xuất các task eval. Chúng tôi nhận thấy việc phỏng vấn người dùng cho tỷ lệ chấp nhận eval tốt hơn nhiều so với việc sinh một lần duy nhất. Người dùng chọn từ các hướng eval được đề xuất, và đưa ra hướng dẫn cho những câu hỏi như tool & dependency nào nên chạy thật (live) hay cần được mô phỏng. Ví dụ, những lời gọi tool phát sinh chi phí hoặc yêu cầu ghi vào production có thể được mô phỏng thay vì chạy thật ở mỗi lần gọi eval.

Chúng tôi đã thử quy trình này trên agent hỏi đáp tài liệu của mình, chat-langchain. Với agent này, môi trường cần một kho dữ liệu được phơi ra thông qua các tool tìm kiếm của agent, mô phỏng theo agent production. Các task bao gồm câu hỏi tài liệu thực tế lấy từ trace thật và một verifier kiểm tra câu trả lời bằng một chuỗi đáp án chuẩn (golden answer) cùng các tài liệu được trích dẫn.

![](image_02.jpg)

### Thiết kế eval là quá trình lặp

Chúng tôi nhận thấy dù đôi khi agent có thể làm eval trong một lần duy nhất, những eval tốt nhất đến từ việc người dùng góp ý và chỉ rõ năng lực nào đáng đo lường ở agent. Coding agent & skill tạo ra một giao diện tự nhiên, nơi kiến thức chuyên môn về cách xây dựng một eval tốt được mã hóa và người dùng có thể lặp đi lặp lại cải tiến chúng theo thời gian.

Ví dụ, chúng tôi nhận thấy khi xây dựng verifier, verifier đầu tiên hiếm khi là bản cuối cùng. Một cách hữu ích để cải thiện nó là chạy eval và kiểm tra cả hai phía của kết quả:

- trajectory của agent, bao gồm tin nhắn, lời gọi tool và hành động của nó.

- trajectory của verifier, bằng chứng, lập luận và điểm số cuối cùng.

Điều này giúp lộ ra liệu thiết kế task hay verifier có đang đo đúng điều chúng ta quan tâm hay không, hoặc liệu nó có thể bị reward hack, nơi agent có thể đi đường tắt. Những đường tắt này có thể bao gồm trích dẫn quá nhiều nguồn không liên quan để nhận đủ điểm eval, tuyên bố đã làm một hành động mà nó chưa từng làm, khai thác tài liệu đáp án bị lộ, hoặc thỏa mãn một chỉ số thay thế (proxy) mà không hoàn thành task. Quan sát trace về cách agent giải quyết vấn đề thường làm lộ nguồn gốc của những thất bại này. Sau đó task, môi trường và verifier có thể được sửa lại và chạy lại.

### Eval ở định dạng Harbor

Skill xây dựng eval dưới dạng [Harbor task](https://www.harborframework.com/docs/tasks):

1. Một Instruction: tin nhắn đưa cho agent lúc bắt đầu, mô tả task

1. Một môi trường: được cho dưới dạng một Dockerfile chứa phần thiết lập cho task, như tool nào cần cài hoặc dữ liệu nào cần nạp vào filesystem

1. Một verifier chấm điểm xem agent có hoàn thành task đúng hay không.

Skill xây dựng các thành phần này cùng nhau thành một Harbor task:

```markdown
evals/<task-id>/
├── task.toml
├── instruction.md
├── environment/
└── tests/
```

Harbor chạy agent trong môi trường và ghi lại trajectory, artifact, reward và lỗi của nó. Cùng một eval sau đó có thể chạy với các model, prompt, tool và phiên bản agent khác nhau.

### Vì sao điều này quan trọng

[Continual learning có thể được xem như một bài toán khai thác dữ liệu liên tục](https://www.langchain.com/blog/improving-agents-is-a-data-mining-problem), trong đó dữ liệu production được dùng để xây dựng eval giúp cải thiện agent theo thời gian. Các đội khai thác trace để tìm những yêu cầu lặp lại của người dùng, lỗi, lời gọi tool thất bại và những thay đổi trạng thái không đúng, những thứ này trở thành eval để cùng một hành vi đó có thể được đo lường và ngăn chặn trong tương lai.

Eval là dữ liệu huấn luyện cho agent. Các đội có thể uốn hành vi của agent theo chúng thông qua harness engineering, như thay đổi prompt & tool hoặc fine-tuning. Eval cung cấp một mục tiêu cố định để quyết định xem những thay đổi đó có cải thiện năng lực mong muốn hay không.

Eval dạng container giúp quá trình này nhanh hơn. Task và môi trường giữ ổn định trong khi cấu hình agent thay đổi, nên người xây dựng có thể hoán đổi model, tool, prompt hoặc toàn bộ phiên bản agent và so sánh kết quả trực tiếp. Nhiều cấu hình có thể chạy song song.

Môi trường có thể tái lập là yếu tố then chốt cho tín hiệu đó. Khi một eval phản chiếu đúng các tool, dữ liệu, quyền, trạng thái và kiểu lỗi liên quan từ production, người xây dựng có một bàn thử nghiệm ổn định mà vẫn đại diện được cho cách agent vận hành. Họ có thể thử nghiệm nhanh mà không phụ thuộc vào các hệ thống production đang thay đổi hoặc ghi vào trạng thái production.

Vòng lặp thu được là:

mine traces -> identify a failure -> build an eval -> improve the agent -> rerun

### Thử ngay hôm nay

Eval Engineering Skill có sẵn trong [repository langchain-ai/langchain-skills.](https://github.com/langchain-ai/langchain-skills/tree/main/config/skills/eval-engineering)

Cài skill vào Codex hoặc Claude Code, mở repository chứa agent bạn muốn đánh giá, chỉ cho agent tới một tập trace nếu có, và bắt đầu bằng một prompt đơn giản:

Chúng tôi mong muốn mở rộng skill này và xây dựng công cụ để việc tự động xây dựng eval và uốn agent theo chúng một cách tự chủ trở nên dễ dàng hơn.
