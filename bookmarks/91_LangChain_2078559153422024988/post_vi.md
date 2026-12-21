# Nhà máy phần mềm mã nguồn mở của LangChain

- **Tác giả:** Brace (@BraceSproul)
- **Thời gian:** 2026-07-19 02:13:42 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/BraceSproul/status/2078558852921094253
- **Loại:** quote-article

> Bài viết được @LangChain chia sẻ (quote) ngày 2026-07-19 02:14:54 (Asia/Saigon): https://x.com/LangChain/status/2078559153422024988

![Ảnh bìa](image_01.jpg)

Ở LangChain, chúng tôi làm việc với các agent kỹ thuật phần mềm từ terminal, Slack, Linear, GitHub và CI.

Workflow khác nhau cần agent khác nhau. Viết code ở máy local thì nên có cảm giác tương tác trực tiếp. Viết code trên cloud thì nên chạy nền và mở PR. Review code thì nên cẩn thận và gắn chặt với GitHub. Tài liệu của repo nên nằm gần code và cung cấp ngữ cảnh hữu ích cho agent.

Chúng tôi đã xây hệ thống đó thành một bộ công cụ mã nguồn mở:

- [dcode](https://docs.langchain.com/oss/python/deepagents/code/overview) cho việc viết code ở máy local

- [OpenSWE](https://github.com/langchain-ai/open-swe) cho các agent viết code trên cloud

- [OpenSWE Review](https://github.com/langchain-ai/open-swe/blob/main/agent/reviewer.py) cho việc review code tự động

- [OpenWiki](https://github.com/langchain-ai/openwiki) cho tài liệu repo và bộ nhớ của agent

Gộp lại, chúng tạo thành nhà máy agent kỹ thuật phần mềm của chúng tôi. Đây là hình dạng chúng tôi dùng nội bộ: agent local, agent cloud, agent review, bộ nhớ repo, các model mở, và trace của LangSmith xuyên suốt hệ thống.

### Vì sao mã nguồn mở quan trọng

Các agent kỹ thuật phần mềm đọc code, sửa code, review PR và tham gia vào các workflow kỹ thuật. Các đội cần hiểu và kiểm soát cách những agent đó hoạt động.

Điều đó rất khó nếu agent là một hệ thống đóng. Bạn bị giới hạn trong các model, hành vi review, tích hợp và khả năng quan sát mà nhà cung cấp hỗ trợ.

Chúng tôi muốn những agent mà các đội có thể kiểm tra, chỉnh sửa và thích ứng với workflow của chính họ, bao gồm tiêu chuẩn review riêng, quy ước repo, lựa chọn model và các công cụ nội bộ. Đó là lý do các dự án này là mã nguồn mở.

### Các mảnh ghép

dcode

[dcode](https://docs.langchain.com/oss/python/deepagents/code/overview) là agent viết code local mà chúng tôi dùng từ terminal.

![](image_02.jpg)

CLI và runtime của agent chạy local trên máy của bạn, trong khi model vẫn có thể được host ở nơi khác. Điều đó cho phép lập trình viên làm việc trực tiếp trên một repo local trong khi vẫn dùng các model viết code lớn mà laptop có thể không chạy nổi.

Chúng tôi dùng dcode cho công việc viết code tương tác: khám phá một repo, thực hiện các chỉnh sửa, và chạy các tác vụ triển khai từ terminal.

OpenSWE

[OpenSWE](https://github.com/langchain-ai/open-swe) là agent viết code trên cloud mà chúng tôi dùng khi công việc nên diễn ra ở chế độ nền.

Rất nhiều công việc kỹ thuật bắt đầu ngoài terminal. Một bug xuất hiện trong Slack. Một yêu cầu tính năng nằm trong Linear. Một tác vụ bảo trì repo cần chạy theo lịch.

OpenSWE có thể được kích hoạt từ Slack, Linear, GitHub hoặc giao diện web. Nó chạy trên cloud, làm việc trên code, và có thể mở một pull request khi hoàn thành.

Nội bộ, đây đã trở thành một trong những workflow agent được dùng nhiều nhất của chúng tôi. Chỉ trong tuần vừa qua, chúng tôi đã kích hoạt OpenSWE gần 1,000 lần chỉ riêng từ Slack, chưa tính việc dùng qua Linear hay giao diện.

Vì OpenSWE chạy trong một sandbox trên cloud, chúng tôi có thể chạy nhiều agent viết code song song mà không chiếm dụng môi trường local của bất kỳ ai.

OpenSWE cũng có một giao diện để kiểm tra công việc của agent, trò chuyện với agent viết code trên cloud, cấu hình model và prompt, xem số liệu phân tích, và thiết lập các tự động hoá theo lịch.

![](image_03.jpg)

OpenSWE Review

OpenSWE Review kết nối với GitHub và tự động review các pull request. Nó phát hiện bug và regression trước khi code được merge.

![](image_04.jpg)

Nó cũng thể hiện cực kỳ tốt trên các benchmark bên ngoài. Trên [Offline Code Review Benchmark](https://codereview.withmartian.com/?mode=offline), OpenSWE Review đạt 47% khi chạy GPT-5.5 với mức reasoning medium. Điều đó xếp nó ở vị trí #6 toàn cục và #1 trong số các agent review code mã nguồn mở.

Review code mang tính đặc thù tổ chức rất cao. Các đội khác nhau ở chỗ họ quan tâm vấn đề gì, họ diễn đạt comment thế nào, và khi nào họ muốn agent chặn, gợi ý, hay im lặng.

OpenSWE Review cho chúng tôi một mặc định mạnh mà chúng tôi có thể thích ứng bằng cách thay đổi prompt, workflow, lựa chọn model và hành vi riêng cho từng repo.

OpenWiki

[OpenWiki](https://github.com/langchain-ai/openwiki) tạo và duy trì [tài liệu codebase](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md) bằng Open Knowledge Format của Google.

Tài liệu nằm cùng với code và được giữ cập nhật tự động thông qua một GitHub action. Điều đó cho cả con người lẫn agent một lớp tri thức được bảo trì cho repo, mà không cần lo về việc duy trì tài liệu (OpenWiki làm việc đó cho bạn!).

![](image_05.jpg)

Nếu một agent phải khám phá lại kiến trúc của một repo mỗi lần nó chạy, nó lãng phí token và bỏ lỡ các quy ước quan trọng. OpenWiki cho các agent viết code và review một điểm khởi đầu tốt hơn, đồng thời hỗ trợ một luồng tự động cập nhật để bạn không bao giờ cần nghĩ đến việc duy trì tài liệu agent của mình nữa.

### Ngăn xếp công nghệ

Deep Agents

dcode, OpenSWE, OpenSWE Review và OpenWiki đều được xây trên Deep Agents.

Các workflow khác nhau, nhưng chúng chia sẻ cùng một nền tảng agent bên dưới. Điều đó cho chúng tôi một cách nhất quán để xây dựng, tuỳ chỉnh và cải thiện agent xuyên suốt viết code local, viết code cloud, review và tài liệu. Việc chia sẻ code, tài nguyên và kinh nghiệm kỹ thuật càng dễ dàng hơn khi tất cả đều được xây trong cùng một framework.

Các model mở

Chúng tôi đã tối ưu ngăn xếp này cho các model mở.

Các agent SWE nhanh chóng trở nên đắt đỏ khi chúng chạy khắp một tổ chức. Viết code local, viết code cloud, review code, tài liệu, bảo trì theo lịch và phân tích repo lặp đi lặp lại đều dùng token.

Các model mở cho chúng tôi nhiều quyền kiểm soát hơn về chi phí (lý do chính), độ trễ và lựa chọn triển khai. Chúng cũng cho phép các đội định tuyến các tác vụ khác nhau tới các model khác nhau, thử nghiệm với các model viết code mở, hoặc thậm chí fine-tune model cho repo và workflow của chính họ.

LangSmith

Chúng tôi trace các agent này bằng [LangSmith](https://langsmith.com/).

Khi một agent mở một PR, để lại một comment review, hoặc thất bại ở một tác vụ, trace cho thấy các file nó đã kiểm tra, ngữ cảnh nó đã nạp, các lần gọi công cụ nó đã thực hiện, và chỗ nó bị kẹt.

Những trace đó giúp chúng tôi debug từng lần chạy riêng lẻ và cải thiện hệ thống theo thời gian. Chúng tôi dùng chúng để xác định các kiểu thất bại, cải thiện prompt, so sánh model, và đưa các ví dụ chất lượng cao hơn vào các workflow cải thiện liên tục với [LangSmith Engine](https://www.langchain.com/langsmith/engine).

Engine cho các agent viết code là một workflow mới mà chúng tôi đang thử nghiệm, trong đó chúng tôi cho Engine chạy qua các trace của agent viết code, xác định những thiếu sót, và đề xuất các tối ưu hoá. Vì mọi lần chạy agent viết code của mọi nhân viên tại LangChain đều được trace, Engine có thể xác định và thực hiện các tối ưu hoá này từ góc nhìn toàn cảnh, thay vì riêng lẻ trên trace của từng kỹ sư cụ thể.

### Xây nhà máy agent kỹ thuật phần mềm của riêng bạn

Ngăn xếp này phản ánh cách chúng tôi dùng các agent kỹ thuật phần mềm tại LangChain, nhưng các mảnh ghép là mã nguồn mở để các đội khác có thể thích ứng chúng, và giữ toàn quyền kiểm soát nhà máy phần mềm của chính mình.

Bạn có thể bắt đầu nhỏ:

1. Dùng [dcode](https://docs.langchain.com/oss/python/deepagents/code/overview) cho việc viết code local.

1. Thêm [OpenSWE](https://github.com/langchain-ai/open-swe) để chạy các agent viết code từ Slack, Linear, GitHub hoặc giao diện web.

1. Bật OpenSWE Review để review PR tự động.

1. Dùng [OpenWiki](https://github.com/langchain-ai/openwiki) để duy trì tri thức repo cho con người và agent.

1. Kết nối trace tới LangSmith nếu bạn muốn khả năng quan sát và các vòng lặp cải thiện xuyên suốt hệ thống.

Mục tiêu không phải là chuyển mọi workflow kỹ thuật vào một giao diện agent duy nhất. Mà là đặt đúng agent vào những nơi công việc kỹ thuật vốn đã diễn ra, với đủ quyền kiểm soát để làm cho chúng phù hợp với repo, model và quy ước đội của bạn.
