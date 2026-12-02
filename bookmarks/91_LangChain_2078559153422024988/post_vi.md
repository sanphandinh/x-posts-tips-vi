# Chúng tôi đã xây một nhà máy agent kỹ thuật phần mềm đầy đủ trong nhà và open-source từng phần

- **Tác giả:** LangChain (@LangChain)
- **Thời gian:** 2026-07-19 02:14:54 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/LangChain/status/2078559153422024988
- **ID:** 2078559153422024988
- **Tương tác (lúc tải):** likes: 515, reposts: 50, replies: 17, quotes: 1, bookmarks: 762, impressions: 111,346
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 91/99
- **Ngôn ngữ gốc:** en
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh, gồm cả X Article được quote. Số liệu (gần 1.000 lần kích OpenSWE từ Slack trong một tuần; 47%, #6 overall, #1 open-source trên Offline Code Review Benchmark) là lời của bài gốc, dịch nguyên, không xác minh. Trong bản gốc có chỗ viết 'preform'; bản dịch hiểu là 'thực hiện'.


## Nội dung bài (bản dịch đầy đủ)

Chúng tôi đã xây một nhà máy agent kỹ thuật phần mềm đầy đủ trong nhà, và đã open-source từng phần của nó. Blog của @BraceSproul đi vào từng thành phần đó, chúng dùng để làm gì, và vì sao việc chúng là OSS lại quan trọng https://t.co/rBDiKPPLF9

## Bài được quote

- **Tác giả:** Brace (@BraceSproul)
- **Thời gian:** 2026-07-19 02:13:42 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/BraceSproul/status/2078558852921094253
- **ID:** 2078558852921094253
- **Loại:** X Article
- **Tiêu đề gốc:** LangChain’s Open-Source Software Factory
- **Tiêu đề dịch:** Nhà máy phần mềm open-source của LangChain

### Nội dung X Article được quote (bản dịch đầy đủ)

Ở LangChain, chúng tôi tương tác với các agent kỹ thuật phần mềm từ terminal, Slack, Linear, GitHub, và CI.
Các luồng việc khác nhau cần các agent khác nhau. Coding local phải thấy tương tác. Coding trên mây phải chạy nền và mở PR. Review code phải cẩn thận và gắn vào GitHub. Tài liệu repo phải ở sát code và cho agent ngữ cảnh hữu ích.
Chúng tôi đã xây hệ thống đó như một bộ công cụ open-source:
dcode cho coding local
OpenSWE cho các coding agent trên mây
OpenSWE Review cho review code tự động
OpenWiki cho tài liệu repo và bộ nhớ của agent
Cùng nhau, chúng tạo thành nhà máy agent kỹ thuật phần mềm của chúng tôi. Đây là hình dạng chúng tôi dùng nội bộ: agent local, agent mây, agent review, bộ nhớ repo, model mở, và các LangSmith trace xuyên cả hệ thống.
Vì sao open source quan trọng
Các agent kỹ thuật phần mềm đọc code, sửa code, review PR, và tham gia các luồng việc kỹ thuật. Team cần hiểu và kiểm soát cách những agent đó hành xử.
Điều đó khó nếu agent là một hệ đóng. Bạn bị giới hạn ở các model được nhà cung cấp hỗ trợ, hành vi review, tích hợp, và khả năng quan sát.
Chúng tôi muốn những agent mà team có thể kiểm, sửa, và thích nghi với luồng việc của chính họ, gồm cả tiêu chuẩn review, quy ước repo, lựa chọn model, và công cụ nội bộ của họ. Đó là lý do những dự án này là open source.
Các mảnh
dcode
dcode là coding agent local chúng tôi dùng từ terminal.
 
CLI và runtime của agent chạy local trên máy bạn, trong khi model vẫn có thể được host. Điều đó cho phép developer làm việc trực tiếp trên một repo local trong khi dùng các model coding lớn có thể không chạy được trên laptop.
Chúng tôi dùng dcode cho việc coding tương tác: khám một repo, sửa, và chạy các tác vụ triển khai từ terminal.
OpenSWE
OpenSWE là coding agent trên mây chúng tôi dùng khi việc nên xảy ra ở nền.
Rất nhiều việc kỹ thuật bắt đầu ngoài terminal. Một bug nổi lên trên Slack. Một yêu cầu tính năng nằm trong Linear. Một tác vụ bảo trì repo cần chạy theo lịch.
OpenSWE có thể được kích từ Slack, Linear, GitHub, hoặc UI web. Nó chạy trên mây, làm việc trên code, và có thể mở một pull request khi xong.
Nội bộ, đây đã trở thành một trong những luồng agent chúng tôi dùng nhiều nhất. Chỉ trong tuần vừa rồi, chúng tôi đã kích OpenSWE gần 1.000 lần chỉ từ Slack, chưa kể Linear hay UI.
Vì OpenSWE chạy trong một sandbox trên mây, chúng tôi có thể chạy nhiều coding agent song song mà không chiếm môi trường local của ai.
OpenSWE cũng có một UI để kiểm việc của agent, chat với coding agent trên mây, cấu hình model và prompt, xem phân tích, và thiết lập tự động hóa theo lịch.
 
OpenSWE Review
OpenSWE Review nối với GitHub và tự động review pull request. Nó nhận ra bug và hồi quy trước khi code được merge.
 
Nó cũng chạy cực tốt trên các benchmark bên ngoài. Trên Offline Code Review Benchmark, OpenSWE Review đạt 47% khi chạy GPT-5.5 với reasoning mức medium. Điều đó đặt nó #6 overall và #1 trong các agent review code open-source.
Review code rất đặc thù theo tổ chức. Các team khác nhau ở những vấn đề họ quan tâm, cách họ diễn đạt comment, và khi nào họ muốn agent chặn, gợi ý, hoặc im.
OpenSWE Review cho chúng tôi một mặc định mạnh mà chúng tôi có thể thích nghi bằng cách đổi prompt, luồng việc, lựa chọn model, và hành vi riêng theo repo.
OpenWiki
OpenWiki sinh và duy trì tài liệu codebase bằng Open Knowledge Format của Google.
Tài liệu nằm cùng code và được giữ cập nhật tự động qua một GitHub action. Điều đó cho cả người và agent một tầng kiến thức được duy trì cho repo, mà không cần lo việc giữ tài liệu (OpenWiki làm hộ bạn!).
 
Nếu một agent phải khám lại kiến trúc của một repo mỗi lần chạy, nó lãng phí token và bỏ sót các quy ước quan trọng. OpenWiki cho các agent coding và review một điểm xuất phát tốt hơn, đồng thời hỗ trợ một luồng tự cập nhật để bạn không bao giờ phải nghĩ tới việc giữ tài liệu agent nữa.
Stack
Deep Agents
dcode, OpenSWE, OpenSWE Review, và OpenWiki đều được xây trên Deep Agents.
Các luồng việc khác nhau, nhưng chúng chia cùng một nền tảng agent bên dưới. Điều đó cho chúng tôi một cách nhất quán để xây, tùy biến, và cải thiện agent xuyên coding local, coding mây, review, và tài liệu. Việc chia sẻ code, tài nguyên và kinh nghiệm kỹ thuật còn dễ hơn khi tất cả được xây trong cùng một framework.
Model mở
Chúng tôi đã tối ưu stack cho các model mở.
Agent SWE nhanh chóng trở nên đắt khi chạy xuyên một tổ chức. Coding local, coding mây, review code, tài liệu, bảo trì theo lịch, và phân tích repo lặp lại đều dùng token.
Model mở cho chúng tôi kiểm soát nhiều hơn về chi phí (lý do chính), độ trễ, và lựa chọn triển khai. Chúng cũng cho team định tuyến tác vụ khác nhau tới model khác nhau, thử nghiệm các model coding mở, hoặc thậm chí tinh chỉnh model cho repo và luồng việc của chính họ.
LangSmith
Chúng tôi trace các agent này bằng LangSmith.
Khi một agent mở một PR, để lại một comment review, hoặc thất bại trên một tác vụ, trace cho thấy các file nó đã kiểm, ngữ cảnh nó đã nạp, các lời gọi tool nó đã thực hiện, và chỗ nó bị kẹt.
Những trace đó giúp chúng tôi debug từng lần chạy và cải thiện hệ thống theo thời gian. Chúng tôi dùng chúng để nhận ra các kiểu thất bại, cải thiện prompt, so sánh model, và đưa các ví dụ chất lượng cao hơn vào các luồng cải thiện liên tục với LangSmith Engine.
Engine cho coding agent là một luồng việc mới chúng tôi đang thử, trong đó chúng tôi để Engine chạy trên các trace của coding agent, nhận ra thiếu sót, và đề xuất tối ưu. Vì mọi lần chạy coding agent của mọi nhân viên tại LangChain đều được trace, Engine có thể nhận ra và thực hiện những tối ưu đó từ góc nhìn toàn cảnh, thay vì từng cái một trên trace của từng kỹ sư cụ thể.
Hãy xây nhà máy agent kỹ thuật phần mềm của riêng bạn
Stack này phản ánh cách chúng tôi dùng các agent kỹ thuật phần mềm tại LangChain, nhưng các mảnh là open source để các team khác có thể thích nghi chúng, và giữ toàn quyền kiểm soát nhà máy phần mềm của chính bạn.
Bạn có thể bắt đầu nhỏ:
Dùng dcode cho coding local.
Thêm OpenSWE để chạy coding agent từ Slack, Linear, GitHub, hoặc UI web.
Bật OpenSWE Review cho review PR tự động.
Dùng OpenWiki để duy trì kiến thức repo cho người và agent.
Nối trace vào LangSmith nếu bạn muốn quan sát và các vòng cải thiện xuyên hệ thống.
Mục tiêu không phải chuyển mọi luồng việc kỹ thuật vào một giao diện agent. Mà là đặt đúng agent vào những nơi công việc kỹ thuật đã xảy ra, với đủ quyền kiểm soát để chúng khớp repo, model, và quy ước team của bạn.

## Ảnh của bài được quote

- `quoted_image_01.jpg` — 2472x989, nguồn: https://pbs.twimg.com/media/HNiF6CFbAAAB3Ua?format=jpg&name=orig
- `quoted_image_02.jpg` — 2346x1096, nguồn: https://pbs.twimg.com/media/HNiF_OLawAEXGzE?format=jpg&name=orig
- `quoted_image_03.jpg` — 3018x2038, nguồn: https://pbs.twimg.com/media/HNiGBbAakAAv1rp?format=jpg&name=orig
- `quoted_image_04.jpg` — 3332x2080, nguồn: https://pbs.twimg.com/media/HNiGC9hb0AAXW9M?format=jpg&name=orig
- `quoted_image_05.jpg` — 1302x930, nguồn: https://pbs.twimg.com/media/HNiGFO0bsAAi7hW?format=jpg&name=orig
