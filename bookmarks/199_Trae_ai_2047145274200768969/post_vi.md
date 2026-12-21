# Cẩm nang đầy đủ về Harness Engineering

- **Tác giả:** TRAE (@Trae_ai)
- **Thời gian:** 2026-04-23 09:47:22 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Trae_ai/status/2047145274200768969
- **Loại:** article

![Ảnh bìa](image_01.jpg)

> Harness Engineering đơn giản là một cách gọi gợi hình hơn, trực quan hơn để tóm tắt và đặt tên một cách có hệ thống cho những thực hành AI hiện có này.

![](image_02.jpg)

## 1. Harness Engineering là gì?

Năm 2026 đánh dấu sự trỗi dậy của một trụ cột mới trong kỹ thuật phần mềm: Harness Engineering. Tiếp nối Prompt Engineering và Context Engineering, cái tên này được Mitchell Hashimoto, đồng sáng lập HashiCorp, giới thiệu và lan rộng sau một báo cáo quan trọng của OpenAI.

Cốt lõi của nó là phép ẩn dụ "Ngựa và Dây cương". Hãy nghĩ về một agent AI, hay bất kỳ hệ thống phần mềm phức tạp nào, như một "con ngựa hoang" mạnh mẽ nhưng không có phương hướng. "Harness" (bộ dây cương) tượng trưng cho dây cương dùng để kiềm chế, dẫn dắt và sửa hành vi của nó, bảo đảm nó đi đúng đường một cách ổn định và đáng tin cậy.

![](image_03.jpg)

Đưa vào một phương trình đơn giản:

> Agent AI = Model SOTA (Ngựa hoang) + Harness (Hệ thống kiểm soát) = Một người thực thi xuất sắc

Một agent AI là một "con ngựa hoang" với tiềm năng vô hạn, và Harness Engineering là hệ thống hoàn chỉnh thuần hóa nó. Bạn không thay đổi DNA của con ngựa (chính model), bạn thiết kế bộ trang bị chuyên nghiệp và quy trình huấn luyện cần thiết để khiến nó làm việc cho bạn.

> 💬 Harness về bản chất là mọi phần hạ tầng ngoài LLM giúp một agent thực sự tạo ra kết quả. Nó không phải về "prompt tốt hơn" hay "model mạnh hơn". Nó là về tối ưu môi trường và cơ chế mà model vận hành trong đó. Nó là một triết lý và khung kỹ thuật được thiết kế để biến trí tuệ AI thô thành năng suất đáng tin cậy, kiểm soát được và mở rộng được.

Hãy nói rõ: Harness Engineering không phải một món đồ chơi bóng bẩy mới để kích hoạt FOMO của bạn. Nó giống một khung "thuần hóa" cho kỹ thuật AI hơn, được thiết kế để xử lý một vấn đề cốt lõi.

Vấn đề cốt lõi nó giải quyết rất đơn giản: giờ AI đã tham gia quy trình làm việc của bạn, chúng ta thực sự quản lý "thực tập sinh siêu cấp" này như thế nào?

## 2. Vì sao chúng ta cần Harness Engineering?

Khi AI tiến hóa từ những "máy trả lời" đơn giản thành các agent tự chủ có khả năng lập kế hoạch và thực thi nhiệm vụ phức tạp, vai trò của kỹ sư đang trải qua một sự thay đổi mô hình căn bản.

Harness Engineering ra đời chính để xử lý những thách thức mới do sự tiến hóa này mang lại.

### 2.1 Xây dựng một hệ thống Agent đáng tin cậy hơn

Để đưa agent vượt qua giai đoạn đồ chơi và vào lĩnh vực kỹ thuật sẵn sàng cho production, chúng phải neo vào bốn mục tiêu cốt lõi: khung R.E.S.T.

2.1.1 Reliability (Độ tin cậy)

Định nghĩa

Khả năng của hệ thống trong việc cung cấp dịch vụ ổn định, liên tục và hoàn thành các nhiệm vụ được giao khi đối mặt với đầu vào dự kiến hoặc không dự kiến, thay đổi môi trường và lỗi nội bộ.

Yêu cầu chính

- Khôi phục lỗi: Khả năng tự động tiếp tục từ các checkpoint sau khi một nhiệm vụ bị gián đoạn

- Tính lũy đẳng của thao tác (Operation Idempotency): Bảo đảm các thao tác ghi quan trọng có thể thử lại an toàn mà không làm hỏng trạng thái hệ thống

- Tính nhất quán hành vi: Bảo đảm hành vi vẫn dự đoán được với cùng một tập đầu vào

2.1.2 Efficiency (Hiệu quả)

Định nghĩa

Việc sử dụng hiệu quả tài nguyên tính toán, lưu trữ và mạng trong khi đáp ứng nhu cầu chức năng và độ tin cậy. Điều này ảnh hưởng trực tiếp đến chi phí dịch vụ và khả năng mở rộng.

Yêu cầu chính

- Kiểm soát tài nguyên: Quản lý ngân sách chính xác cho lượng token tiêu thụ, lệnh gọi API và thời gian tính toán

- Phản hồi độ trễ thấp: Cung cấp phản hồi có ý nghĩa nhanh chóng trong các tình huống tương tác

- Thông lượng cao: Khả năng xử lý nhiều nhiệm vụ hơn trên mỗi đơn vị thời gian trong các tình huống xử lý theo lô

2.1.3 Security (Bảo mật)

Định nghĩa

Bảo vệ hệ thống và dữ liệu của nó khỏi truy cập, sử dụng hoặc phá hủy trái phép. Đối với agent tự chủ, bảo mật là một lằn ranh đỏ không thể thương lượng.

Yêu cầu chính

- Đặc quyền tối thiểu: Chỉ cấp quyền tối thiểu cần thiết để hoàn thành một nhiệm vụ con cụ thể

- Thực thi trong sandbox: Thực thi mọi mã hoặc chỉ thị không tin cậy trong một môi trường sandbox cách ly nghiêm ngặt

- Lọc đầu vào/đầu ra: Ngăn chặn prompt injection, rò rỉ dữ liệu nhạy cảm và việc tạo nội dung có hại

2.1.4 Traceability (Khả năng truy vết)

Định nghĩa

Cung cấp đủ dữ liệu (log, metric và trace) để nhà phát triển và người vận hành có thể hiểu trạng thái nội bộ, quá trình ra quyết định và lịch sử hành vi của agent.

Yêu cầu chính

- Truy vết đầu-cuối: Duy trì một chuỗi gọi rõ ràng, truy vết được cho mọi bước từ yêu cầu ban đầu đến kết quả cuối cùng

- Quyết định giải thích được: Bảo đảm mọi quyết định quan trọng đều có bản ghi quy trách nhiệm rõ ràng

- Trạng thái kiểm toán được: Bảo đảm trạng thái đầy đủ của hệ thống tại bất kỳ thời điểm nào trong lịch sử đều có thể truy vấn và kiểm toán

### 2.2 Yêu cầu kỹ thuật trong kỷ nguyên Agent-First

2.2.1 Độ phức tạp kỹ thuật đang chạm tới tầm cao mới

Khi khả năng của AI mở rộng, kỳ vọng của chúng ta về những gì có thể xây dựng cũng vậy. Chúng ta đã đi xa hơn nhiều so với "Vibe Coding" (các bản demo nhanh của game Snake hay Tetris) và chuyển sang lĩnh vực kỹ thuật nghiêm túc, cấp production.

2.2.2 Từ "Người thực thi" đến "Kiến trúc sư"

Khi AI đảm nhận phần việc nặng nhọc viết từng dòng mã cụ thể, giá trị cốt lõi của một kỹ sư con người dịch chuyển lên tầng cao hơn, tới thiết kế hệ thống. Chúng ta không còn là lao động xây từng viên gạch từng dòng nữa, chúng ta là kiến trúc sư vẽ bản thiết kế, định nghĩa quy tắc và ký duyệt đầu ra cuối cùng: một khái niệm chúng tôi gọi là Spec Coding.

![](image_04.jpg)

Thực hành này là một bằng chứng khái niệm mạnh mẽ: khi AI trở thành động cơ năng suất chính, các mô hình quản lý kỹ thuật truyền thống không còn hiệu quả. Chỉ thị AI qua prompt là một "ràng buộc mềm", và nó đơn giản là không đủ để bảo đảm chất lượng, độ tin cậy hay khả năng bảo trì.

Chúng ta cần một hệ thống "ràng buộc cứng", một khung kỹ thuật vững chắc để neo hiệu năng của agent. Đây chính là nơi Harness Engineering xuất hiện.

Triết lý cốt lõi của Harness Engineering là khi một model đâm vào tường, chúng ta triển khai một cơ chế kỹ thuật để bảo đảm cùng một loại thất bại không bao giờ xảy ra nữa.

Nó là một hệ thống sống. Khi model tiếp tục lặp cải tiến, nhiều khả năng nền tảng cuối cùng sẽ được chính model nội tại hóa, cho phép một số thực hành Harness nghỉ hưu. Đồng thời, khi các tình huống ứng dụng mới xuất hiện, chúng tất yếu sẽ sinh ra những đổi mới Harness mới.

Vậy hãy đi sâu vào Harness Engineering thực sự trông như thế nào.

## 3. Mổ xẻ Harness Engineering

Bên dưới các kiến trúc LLM dựa trên Transformer và tự hồi quy hiện nay, đầu ra thô vốn mang tính ngẫu nhiên và hỗn loạn.

Harness Engineering là thực hành áp đặt các ràng buộc tất định lên lượng tính toán thô đó để cho phép các quy trình kỹ thuật phức tạp.

Để hiểu "cái gì", chúng ta phải xem một agent thực sự hoạt động ra sao. Một agent sẵn sàng cho production vận hành trên một vòng lặp liên tục bốn giai đoạn: Perception (Nhận thức), Planning (Lập kế hoạch), Action (Hành động) và Feedback/Reflection (Phản hồi/Phản tư) (PPAF).

![](image_05.jpg)

Chúng tôi mổ xẻ chồng agent thành bốn chiều cốt lõi, mỗi chiều ánh xạ trực tiếp tới chu trình PPAF. Hãy nghĩ về chúng như 'bộ dây cương' — cấu trúc cần thiết để dẫn dắt, kiềm chế và giải phóng tiềm năng thực sự của model.

![](image_06.jpg)

Để ánh xạ ranh giới khả năng và rào cản kỹ thuật của các agent khác nhau, chúng tôi dùng một ma trận hai chiều dựa trên Vòng lặp Nhận thức và Hiệu quả Ngữ cảnh.

Trục ngang: Vòng lặp Nhận thức AI

- React (Phản ứng thụ động): Hành vi được điều khiển bởi các kích hoạt bên ngoài đơn lẻ. Agent thực thi các nhiệm vụ tất định được định sẵn nhưng thiếu lập kế hoạch tự chủ hay phản tư.

- Proactive Plan & Reflect (Chủ động lập kế hoạch & phản tư): Agent theo đuổi các mục tiêu dài hạn, tự chủ quản lý việc lập kế hoạch nhiều bước, thực thi và điều chỉnh động dựa trên kết quả.

Trục dọc: Hiệu quả Ngữ cảnh

- Inefficient (Không hiệu quả) (Thủ công/Cho ăn từng điểm): Hầu hết ngữ cảnh được con người cung cấp thủ công hoặc kéo qua các giao diện hạn chế, hiệu quả thấp.

- Efficient (Hiệu quả) (Sandbox/Tiêm tự động): Agent vận hành trong một môi trường tích hợp cao, nơi ngữ cảnh được tự động thu thập và tiêm qua các giao diện cấp hệ thống như hệ thống tệp, cổng API hoặc động cơ trạng thái.

![](image_07.jpg)

Ma trận này tiết lộ giá trị cốt lõi của Harness Engineering: độ trưởng thành của bộ dây cương của bạn trực tiếp quyết định khả năng của một agent nhảy từ các góc phần tư dưới thụ động, không hiệu quả lên các tầng trên chủ động, hiệu quả cao.

## 4. Kiến trúc của một Hệ thống Harness

Với khung đã thiết lập, đã đến lúc đi từ khái niệm tới hành động. Hãy mở ra cách xây dựng một hệ thống Harness vững chắc từng lớp một.

### 4.1 Trừu tượng hóa cấp cao: Harness như một Container REPL được quản lý

Ở cấp kiến trúc, một Harness về bản chất là một container REPL (Read-Eval-Print Loop — Vòng lặp Đọc-Đánh giá-In) được trang bị kiểm soát ranh giới, định tuyến công cụ và phản hồi tất định.

Hãy nghĩ về nó như một lớp vỏ tất định bọc lấy "bộ não" bất định của LLM. Công việc của nó là quản lý toàn bộ vòng đời từ nhận thức tới hành động tới phản tư, thực sự cắm suy luận của LLM vào thế giới dự đoán được của kỹ thuật phần mềm.

> 💬 Logic cốt lõi của REPL Harness

> Read (Đọc): Harness dùng một Context Manager (Trình quản lý Ngữ cảnh) để dịch thế giới bên ngoài (như đầu vào người dùng hay trạng thái API) và bộ nhớ nội bộ thành các prompt có cấu trúc cao mà LLM thực sự có thể tiêu hóa. Đây là cách chúng ta mang sự nghiêm ngặt kỹ thuật vào giai đoạn "nhận thức".

> Eval (Đánh giá): Khi LLM tạo ra một kế hoạch (ví dụ một Function Call), Call Interceptor (Bộ chặn Lệnh gọi) bắt lấy ý định đó và định tuyến nó tới trình thực thi công cụ phù hợp. Mọi lần thực thi đều được giám sát nghiêm ngặt về thời gian chờ, hạn ngạch tài nguyên và xử lý lỗi.

> Print (In): Đầu ra của công cụ (dù là dữ liệu thành công hay một ngoại lệ) được Feedback Assembler (Bộ lắp ráp Phản hồi) thu thập. Sau đó nó được đóng gói lại thành một "quan sát" có cấu trúc và tiêm lại vào ngữ cảnh, cung cấp cho LLM nguyên liệu thô cho vòng phản tư và lập kế hoạch tiếp theo.

> Loop (Vòng lặp): Chu trình "Read-Eval-Print" này lặp lại liên tục cho tới khi agent đạt mục tiêu hoặc kích hoạt một điều kiện kết thúc. Vòng lặp này là động cơ nền tảng điều khiển quá trình PPAF.

### 4.2 Cơ chế biến đổi nền tảng: Bắc cầu giữa Trạng thái Vô hạn và Token Hữu hạn

Trí tuệ nảy sinh của một agent dựa vào khả năng tiêu hóa lượng thông tin trạng thái khổng lồ. Tuy nhiên, kiến trúc Transformer nền tảng vận hành trên một chuỗi token tuyến tính, hữu hạn về căn bản.

Do đó, một thách thức trung tâm của một Harness là thiết lập một ánh xạ hai chiều hiệu quả, đáng tin cậy giữa trạng thái "vô hạn" của thế giới bên ngoài và ngữ cảnh token "hữu hạn" của LLM.

4.2.1 Quản lý Ngữ cảnh: Từ "Trạng thái Vô hạn" tới "Token Hữu hạn"

Ngữ cảnh của một agent là sự thật nền cho nhận thức của nó, bao gồm mọi thứ từ mục tiêu nhiệm vụ và lịch sử tương tác tới định nghĩa công cụ và trạng thái thời gian thực. Khả năng chưng cất luồng dữ liệu khổng lồ này thành một cửa sổ token hữu hạn là nút thắt cổ chai tối thượng cho chất lượng lập kế hoạch.

![](image_08.jpg)

> 💬 Quyết định Kỹ thuật: Quy tắc Giảm thiểu và Ranh giới Tiêm

> Ở cốt lõi, quản lý ngữ cảnh là một tập hợp Quy tắc Giảm thiểu (Reduction Rules).

> Harness phải định nghĩa các quy tắc rõ ràng để quyết định thông tin nào ưu tiên và thông tin nào cắt bỏ khi ngân sách token eo hẹp. Hơn nữa, Ranh giới Tiêm (Injection Boundary) là thiết yếu. Nó quy định chính xác dữ liệu bên ngoài (như kết quả RAG) được chèn vào đâu trong prompt để tối đa hóa hiệu năng và tránh hiện tượng "Lost in the Middle" (Lạc ở giữa).

4.2.2 Function Calling: Từ "Dự đoán Văn bản" tới "Thực thi Vật lý"

Function Calling (FC) đóng vai trò cầu nối giữa lập kế hoạch của LLM và hành động trong thế giới thực. Dù có vẻ đơn giản, nó liên quan tới một vòng đời nghiêm ngặt, và thường mong manh:

- Tuần tự hóa Schema: Harness tuần tự hóa các công cụ khả dụng và tham số của chúng (JSON Schema) thành một định dạng văn bản cụ thể và tiêm vào prompt. Đây là cách duy nhất LLM hiểu "ranh giới khả năng" của nó.

- Tạo kích hoạt: Qua khớp mẫu trên không gian tham số khổng lồ, LLM tạo văn bản theo một cú pháp cụ thể (bao gồm tên công cụ và giá trị đối số) khi nó xác định cần một công cụ cho kế hoạch.

- Giải tuần tự hóa tất định: Harness chặn văn bản này và cố giải tuần tự hóa nó thành một yêu cầu có cấu trúc. Đây là giai đoạn dễ vỡ nhất, vì đầu ra của LLM có thể vi phạm quy tắc cú pháp, như JSON hỏng hoặc không khớp kiểu.

- Tiêm quan sát: Harness thực thi lệnh gọi và bọc kết quả (thành công hay thất bại) thành một khối văn bản "quan sát", được tiêm lại vào prompt để khép vòng lặp.

a) Bề mặt Thất bại và Đường dự phòng

Với bản chất bất định của đầu ra LLM, mọi bước của Function Calling đều là một điểm thất bại tiềm tàng. Một Harness vững chắc phải triển khai các đường dự phòng mạnh mẽ:

Thất bại Giải tuần tự hóa

- Thử lại: Cung cấp cho LLM lỗi cụ thể (ví dụ "Invalid JSON format")
  [Bản dịch: "Định dạng JSON không hợp lệ"]
  để kích hoạt việc tạo lại.

- Dự phòng sang Văn bản: Yêu cầu chỉ thị bằng ngôn ngữ tự nhiên cho một trình phân tích truyền thống thay thế.

Thất bại Thực thi

- Làm rõ tương tác: Yêu cầu trực tiếp các tham số còn thiếu từ người dùng.

- Phản tư và Lập lại kế hoạch: Tiêm log lỗi chi tiết vào ngữ cảnh để dẫn agent tới một đường thay thế trong vòng tiếp theo.

b) Quyết định Kiến trúc Cốt lõi: Nguyên tắc Tách Trạng thái

- Bạn phải đối xử với LLM nghiêm ngặt như một đơn vị tính toán không trạng thái (một "CPU"). Mọi trạng thái cần tính nhất quán xuyên lượt như phiên người dùng hay tiến độ nhiệm vụ phải được chuyển ra một Context State Manager (Trình quản lý Trạng thái Ngữ cảnh) bên ngoài hoặc động cơ lưu trữ bền vững (Memory/Disk) do Harness kiểm soát.

- Mẫu phản-pattern: Cố ép LLM duy trì trạng thái phức tạp qua prompt engineering dẫn tới hành vi hệ thống hỗn loạn, không dự đoán được và không truy vết được.

4.2.3 Ràng buộc Cốt lõi và Nguyên tắc Thiết kế

Khi xây dựng một Harness, chúng ta phải đối mặt ba ràng buộc nền tảng và xử lý chúng qua sáu nguyên tắc thiết kế cốt lõi.

Ba Ràng buộc Cốt lõi

![](image_09.jpg)

Sáu Nguyên tắc Thiết kế

1. Design for Failure (Thiết kế cho Thất bại): Đối xử ngoại lệ và thất bại như chuẩn mực, không phải ngoại lệ hiếm. Mọi thành phần phải hỗ trợ chịu lỗi, thử lại và suy giảm nhẹ nhàng.

1. Contract-First (Hợp đồng trước): Định nghĩa mọi tương tác qua các hợp đồng rõ ràng, máy đọc được (Schema, API, Event). Đây là nền tảng cho tính mô-đun và tiến hóa hệ thống.

1. Secure by Default (Bảo mật theo mặc định): Bảo mật không phải thứ gắn thêm. Nó nên là điểm khởi đầu. Chúng ta tuân theo các nguyên tắc đặc quyền tối thiểu, zero trust và phòng thủ theo chiều sâu.

1. Separation of Concerns (Tách mối quan tâm) (Quyết định vs. Thực thi): Tách "quyết định làm gì" (lập kế hoạch) khỏi "làm thế nào" (thực thi) cả về logic lẫn vật lý để tăng tính linh hoạt của hệ thống.

1. Everything is Measurable (Mọi thứ đều đo được): Mọi hành vi, quyết định và tài nguyên dùng đều phải định lượng được. Không đo lường, không có đường tới tối ưu.

1. Data-Driven Evolution (Tiến hóa dựa trên dữ liệu): Đối xử mỗi lần chạy agent như một cơ hội học. Xây dựng một vòng khép kín thu thập dữ liệu, gán nhãn và phản hồi là cách duy nhất đạt tăng trưởng thông minh dài hạn.

4.2.4 Các Mốc Kỹ thuật Quan trọng

Để điều khiển vòng lặp REPL và neo các nguyên tắc thiết kế này, một Harness cần vài thành phần quan trọng hay "Mốc Kỹ thuật" được triển khai khắp kiến trúc.

![](image_10.jpg)

Harness Engineering chỉ là tên gọi chung cho cách chúng ta điều phối LLM. Dù là một SDK, một agent hay một plugin tùy chỉnh, sứ mệnh luôn như nhau: ngăn model mắc cùng một lỗi hai lần.

Những 'bộ dây cương' này không tĩnh. Khi model tiến hóa, các rào chắn bên ngoài hôm nay cuối cùng sẽ được tích hợp trực tiếp vào chính model.

## 5. Triển khai Harness Engineering

Khung khái niệm là điểm khởi đầu tuyệt vời, nhưng đối với các kỹ sư xây dựng nền tảng và hạ tầng, một Harness phải được xem như một hệ thống sống, vận hành được. Để thực sự hiểu nó hoạt động ra sao, chúng ta cần xem xét nó qua bốn lăng kính quan trọng: phân lớp kiến trúc, cơ chế cốt lõi, quản trị vận hành và tiến hóa dựa trên dữ liệu.

### 5.1 Tổng quan Kiến trúc: Mặt phẳng Kiểm soát và Mặt phẳng Dữ liệu

Một Harness cấp production thường được tách thành Mặt phẳng Kiểm soát (Control Plane) và Mặt phẳng Dữ liệu (Data Plane):

- Control Plane (Mặt phẳng Kiểm soát) ("Cái gì"): Quản lý logic cấp cao, bao gồm lập lịch nhiệm vụ, hạn ngạch tài nguyên, lập kế hoạch hành vi và thực thi chính sách.

- Data Plane (Mặt phẳng Dữ liệu) ("Như thế nào"): Xử lý phần việc nặng, như các thể hiện runtime agent thực tế, lưu trữ trạng thái và bộ nhớ, và môi trường thực thi sandbox.

Chúng tôi trừu tượng hóa thêm thành bốn lớp chức năng:

![](image_11.jpg)

Trong thực tế, hãy nghĩ về Harness như "keo thông minh". Nó nằm giữa API Gateway của model của bạn và các dịch vụ của bạn, dùng sự nghiêm ngặt kỹ thuật để khâu hạ tầng rời rạc thành một hệ thống gắn kết.

### 5.2 Cơ chế Cốt lõi: Vòng lặp, Bộ nhớ và Đường ống Token

5.2.1 Vòng lặp Cốt lõi của Agent

Chúng tôi trừu tượng hóa hành vi agent thành một chu trình liên tục Observe → Think → Act (Quan sát → Suy nghĩ → Hành động):

- Observe (Quan sát): Nhận thức trạng thái hiện tại của thế giới, bao gồm đầu vào người dùng, đầu ra công cụ, lịch sử tương tác và tiến độ nhiệm vụ.

- Think (Suy nghĩ): Dùng nhận thức đó để cập nhật mục tiêu, phân rã nhiệm vụ và quyết định nước đi tiếp theo.

- Act (Hành động): Thực thi các thao tác dù nội bộ (cập nhật bộ nhớ) hay bên ngoài (gọi một công cụ hoặc trả lời), kết quả của chúng phản hồi vào lần quan sát tiếp theo.

> 💬 Ghi chú Kỹ thuật: Nó không phải một vòng lặp `while (true)` đơn giản
>
> [Bản dịch: `while (true)` = vòng lặp "trong khi (đúng)", tức lặp vô hạn]

> Trong production, vòng lặp này phải tích hợp với động cơ workflow hoặc khung máy trạng thái. Nó cần hỗ trợ chức năng tạm dừng/tiếp tục, thử lại lũy đẳng và xử lý sự kiện đồng thời để giải quyết "lo âu ngữ cảnh" trong các nhiệm vụ chạy dài.

5.2.2 Bộ nhớ Phân tầng & Đường ống Token

Để nhồi tín hiệu tối đa vào một cửa sổ ngữ cảnh hữu hạn, hầu hết agent dựa vào bộ nhớ bên ngoài.

![](image_12.jpg)

Trên nền đó, Harness chạy một Đường ống Biến đổi Token (Token Transformation Pipeline) để chưng cất thông tin đa nguồn thành một prompt được kiểm soát trước mỗi lệnh gọi:

1. Collection (Thu thập): Tổng hợp yêu cầu người dùng, bộ nhớ ngắn hạn và truy xuất tri thức dài hạn.

1. Ranking (Xếp hạng): Chấm điểm thông tin dựa trên độ mới và độ liên quan ngữ nghĩa.

1. Compression (Nén): Tóm tắt hoặc tinh chỉnh có cấu trúc nội dung khối lượng lớn, mật độ thấp.

1. Budgeting (Lập ngân sách): Phân bổ giới hạn token cho các loại thông tin khác nhau.

1. Assembly (Lắp ráp): Ghép prompt cuối cùng bằng các mẫu có cấu trúc (ví dụ các khối rõ ràng `[user_request]` hoặc `[tool_output]`).
   [Bản dịch: `[user_request]` = [yêu_cầu_người_dùng]; `[tool_output]` = [đầu_ra_công_cụ]]

> 💬 Điểm mấu chốt: Chuyển việc quản lý sự chú ý cho kỹ thuật

> Thay vì hy vọng model "tự hiểu ra" cần tập trung vào đâu, hãy dùng Đường ống Biến đổi Token để chủ động xây dựng ngữ cảnh. Dành cửa sổ quý giá đó cho thông tin thực sự quan trọng.

5.2.3 Mô hình Lập kế hoạch và Chiến lược Thực thi

Ở lớp Planner (Bộ lập kế hoạch), chúng tôi thường phân loại các mẫu dựa trên độ phức tạp của nhiệm vụ:

> 💬 Khuyến nghị

> Mặc định dùng Plan-and-Execute (Lập kế hoạch-rồi-Thực thi), và chỉ xếp lớp thêm việc lập lại kế hoạch hoặc điều phối đa agent khi cần.

> Đối với hầu hết tình huống doanh nghiệp, một kế hoạch có cấu trúc kết hợp với "lập lại kế hoạch kích hoạt bởi ngoại lệ" là đủ vững chắc.

![](image_13.jpg)

5.2.4 Runtime và Quản trị: Sandbox, Bảo mật và Chi phí

Khung Thực thi Sandbox

Để cho agent "làm xong việc" mà không phá hỏng hệ thống của bạn, bạn phải cung cấp một runtime an toàn, cách ly.

- Level 1: Cách ly cấp tiến trình: Dùng chroot, Linux namespaces hoặc seccomp-bpf. Nó nhanh nhưng chia sẻ kernel; tốt nhất cho công cụ nội bộ tin cậy.

- Level 2: Cách ly container: Docker hoặc containerd. Đây là lựa chọn trưởng thành, tiêu chuẩn ngành cho hầu hết việc thực thi công cụ.

- Level 3: MicroVM: Firecracker. Cung cấp kernel ảo độc lập, khiến nó lý tưởng cho môi trường đa khách thuê hoặc thực thi mã không tin cậy.

- Level 4: VM đầy đủ: KVM/QEMU. Bảo mật tối đa với chi phí cao nhất; dành cho các nhiệm vụ nhạy cảm nhất.

> 💬 Chiến lược

> Mặc định dùng Level 2 (Container) kết hợp với kernel được tăng cường và hệ thống tệp gốc chỉ đọc. Giới thiệu Level 3 (MicroVM) như một sandbox tăng cường cho mã không tin cậy hoặc dữ liệu nhạy cảm cao.

Quản lý Tài nguyên và Khả năng Phục hồi

Kiểm soát chi phí và bảo đảm ổn định cần vài rào chắn kỹ thuật quan trọng:

- Ngân sách và Hạn ngạch: Đặt giới hạn cho token, lệnh gọi API và thời gian CPU trên các nền tảng, khách thuê hoặc nhiệm vụ riêng lẻ.

- Kiểm soát thời gian chờ: Thực thi thời gian chờ nghiêm ngặt trên mọi yêu cầu mạng và thực thi công cụ để ngăn một dịch vụ hạ nguồn bị treo kéo sập toàn bộ Agent.

- Chiến lược thử lại: Dùng thử lại với backoff cho lỗi thoáng qua, khôi phục được, nhưng thất bại nhanh với lỗi vĩnh viễn.

- Bộ ngắt mạch (Circuit Breaker): Tạm thời ngắt mạch nếu một phụ thuộc thất bại lặp lại để ngăn thất bại dây chuyền.

- Suy giảm nhẹ nhàng: Nếu khả năng quan trọng ngừng hoạt động, tự động hạ xuống chế độ "yếu nhưng an toàn" (ví dụ chuyển từ "mã thực thi được" sang "gợi ý chỉ đọc").

Bảo mật và Tuân thủ: Cổng Chính sách (Policy Gateway)

Ngoài sandbox, bạn cần một Cổng Chính sách nằm giữa lớp Planner và lớp Thực thi để xác thực mọi hành động:

- Quyền: Kiểm tra RBAC/ABAC để xác minh một Agent có được phép truy cập một tài nguyên cụ thể hay không.

- Lọc dữ liệu: Phát hiện PII và bí mật cho cả tham số đầu vào lẫn giá trị trả về.

- Phòng thủ tiêm nhiễm: Nhận diện các mẫu prompt độc hại hoặc nối lệnh trước khi chúng chạm tới lớp thực thi.

- Ghi log kiểm toán: Ghi lại "ai làm gì, khi nào, và kết quả" cho việc mổ xẻ sau sự cố và kiểm toán tuân thủ.

Metric và Tiến hóa: Trưởng thành qua Dữ liệu

Cuối cùng, bạn cần một bộ đánh giá vững chắc để bảo đảm hệ thống Agent của bạn đi đúng đường:

- Hiệu quả nhiệm vụ: Tỷ lệ thành công, tỷ lệ tuân theo chỉ thị và hiệu quả dùng công cụ.

- Chất lượng Dịch vụ (QoS): Độ trễ đầu-cuối, thời gian tới hành động đầu tiên và tỷ lệ lỗi tổng thể.

- Hiệu quả tài nguyên: Lượng token tiêu thụ trung bình và số lệnh gọi công cụ trung bình.

- Bảo mật và tuân thủ: Tỷ lệ từ chối chính sách và số sự cố bảo mật.

Những metric này không chỉ là metric phù phiếm hay thứ lấp đầy bảng điều khiển; chúng là vòng phản hồi điều khiển sự tiến hóa của Harness của bạn. Khi tỷ lệ thành công chạm trần, đó là tín hiệu xem lại bộ lập kế hoạch hoặc chiến lược ngữ cảnh của bạn. Nếu tỷ lệ lỗi hoặc chi phí tăng vọt, bạn có thể cần khắc phục sự cố sandbox, hạn ngạch tài nguyên hoặc logic bộ ngắt mạch.

## 6. Lời cuối

Harness Engineering không phải một "viên đạn bạc" để đặt lên bệ thờ. Nó là một triết lý kỹ thuật được rèn trong và xây cho thế giới thực.

Trong khi ngành công nghiệp ám ảnh với sự "phá vỡ" và "thay thế" nhà phát triển bởi AI tạo sinh, phương pháp luận này đóng vai trò một lời nhắc neo giữ: vai trò của kỹ sư không biến mất. Nó đang tiến hóa. Chúng ta đang chuyển từ người tạo mã thành người bảo vệ quá trình sáng tạo.

Kiến trúc một Harness đáng tin cậy cuối cùng là một bài tập cân bằng hỗn loạn và trật tự. Chúng ta không kỳ vọng AI hoàn hảo hơn kỳ vọng con người không bao giờ sai. Trí tuệ kỹ thuật thực sự nằm ở việc xây dựng hệ thống có thể học từ thất bại và điều hướng bất định với khả năng phục hồi.

Mục tiêu tối thượng của những "dây cương" này chưa bao giờ là hạn chế, mà là cho phép giải phóng tiềm năng an toàn hơn, đầy đủ hơn. Và có lẽ, trong tương lai gần, model sẽ bắt đầu vượt qua hoàn toàn những ràng buộc nền tảng này.
