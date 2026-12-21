# Nếu bạn là kỹ sư đang cảm thấy e dè hoặc choáng ngợp trước tốc độ đổi mới của AI c

- **Tác giả:** Cline (@cline)
- **Thời gian:** 2025-05-15 09:47:17 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/cline/status/1922846215894597996
- **Loại:** thread (20 bài)

## Bài 1/20

Nếu bạn là kỹ sư đang cảm thấy e dè hoặc choáng ngợp trước tốc độ đổi mới của việc code bằng AI, thread này dành cho bạn.

Đây là 10% kiến thức nền tảng sẽ đưa bạn vào nhóm dẫn đầu ở phân vị 90 của các kỹ sư AI.

🧵/many

## Bài 2/20

Trước hết, một thay đổi tư duy quan trọng: ngừng coi AI như một máy bán hàng tự động cho code. Kỹ thuật AI hiệu quả là sự cộng tác ngay trong IDE. Đó là một quan hệ đối tác chiến lược, kết hợp hiểu biết của bạn với khả năng của AI.

Hãy nghĩ về AI như một lập trình viên cặp rất giỏi (nhưng hay quên).

## Bài 3/20

Đòn bẩy lớn nhất duy nhất để có code do AI tạo ra tốt hơn? Lên kế hoạch trước khi AI viết bất kỳ code nào. Đưa trước mọi ngữ cảnh liên quan -- file, các pattern hiện có, mục tiêu tổng thể. Rồi cùng AI xây dựng một chiến lược.

(đây là lý do Cline có chế độ Plan/Act) https://x.com/cline/status/1922846244185178189/photo/1

![](image_01.jpg)

## Bài 4/20

Vì sao lên kế hoạch hiệu quả đến vậy?

Nó đảm bảo một hiểu biết chung, để AI thực sự nắm được điều bạn đang cố đạt được và các ràng buộc của nó.

## Bài 5/20

Điều này cải thiện đáng kể độ chính xác và dẫn đến code liên quan hơn, giảm mạnh việc làm lại bằng cách bắt được hiểu lầm từ sớm.

Đầu tư thời gian ở đây; tiết kiệm gấp 10 lần ở phía sau.

## Bài 6/20

Tiếp theo, bạn cần làm chủ "cửa sổ ngữ cảnh" của AI. Đây là bộ nhớ ngắn hạn của nó, chứa chỉ dẫn, code, lịch sử chat của bạn, v.v.

Nó hữu hạn. Khi nó quá đầy (thường >50% với nhiều model), hiệu năng của AI có thể giảm. Nó có thể bắt đầu "quên" các phần trước của cuộc thảo luận.

![](image_02.jpg)

## Bài 7/20

Quản lý ngữ cảnh chủ động là chìa khóa để tránh điều này.

Hãy ý thức cửa sổ đầy đến đâu. Với các chat dài, hãy dùng kỹ thuật tóm tắt lịch sử (/newtask). https://x.com/cline/status/1922846376783905171/video/1

[![Video](image_03.jpg)](https://x.com/cline/status/1922846376783905171)

*Video (28s) — bấm vào ảnh để xem trên X.*

## Bài 8/20

Với các task kéo dài, hãy chia nhỏ chúng (/smol). Bắt đầu "task mới" hoặc phiên mới, chỉ mang theo ngữ cảnh thiết yếu đã được tóm tắt để giữ AI tập trung. https://x.com/cline/status/1922846460489629825/video/1

[![Video](image_04.jpg)](https://x.com/cline/status/1922846460489629825)

*Video (22s) — bấm vào ảnh để xem trên X.*

## Bài 9/20

Khi chọn một model AI, hãy đơn giản hóa cách tiếp cận bằng cách ưu tiên các model có khả năng suy luận, tuân theo chỉ dẫn và code mạnh.

## Bài 10/20

Các model hàng đầu như Gemini 2.5 Pro hoặc Claude 3.7 Sonnet là điểm khởi đầu tuyệt vời. Dù đắt so với các model kém hiệu năng hơn, hầu hết lập trình viên thấy ROI đáng giá.

Đừng tiếc tiền cho chất lượng model ở đây. https://x.com/cline/status/1922846489199718527/photo/1

![](image_05.jpg)

## Bài 11/20

Trong khi các model rẻ hơn hoặc nhỏ hơn có thể ổn cho các task đơn giản, độc lập, đối với kỹ thuật AI phức tạp, nhiều bước, dựa vào việc dùng công cụ đáng tin cậy, đầu tư vào một model có năng lực hơn thường mang lại lợi ích đáng kể về tốc độ, chất lượng và giảm bực bội.

## Bài 12/20

Giờ hãy nói về việc hướng dẫn AI để bạn ngừng giải thích lại cùng một thứ mỗi phiên. Hãy dùng "Rules Files" -- về cơ bản là chỉ dẫn tùy chỉnh -- để hướng dẫn hành vi của AI một cách bền vững.

Đây là vài cái yêu thích của chúng tôi: https://github.com/cline/prompts

🔗 [GitHub - cline/prompts: Thư viện prompt từ cộng đồng Cline](https://t.co/2XmtYqyRLG)

> Thư viện prompt từ cộng đồng Cline. Đóng góp cho việc phát triển cline/prompts bằng cách tạo một tài khoản trên GitHub.

## Bài 13/20

Những thứ này có thể thực thi tiêu chuẩn code của bạn, định nghĩa ngữ cảnh dự án như tech stack hoặc kiến trúc, hoặc tự động hóa các quy trình phổ biến.

## Bài 14/20

Bổ sung cho Rules Files bằng "Memory Banks". Đây là một pattern tạo tài liệu dự án có cấu trúc (ví dụ trong thư mục `memory-bank/` với các file như `project_brief.md`, `tech_context.md`) mà AI của bạn đọc vào đầu các phiên.

https://docs.cline.bot/improving-your-prompting-skills/cline-memory-bank

## Bài 15/20

Điều này cho phép AI "ghi nhớ" các chi tiết, pattern và quyết định quan trọng của dự án theo thời gian.

## Bài 16/20

Lợi ích của việc triển khai các hệ thống "bộ nhớ" này là rất lớn:

Bạn có hành vi AI nhất quán, phù hợp với dự án của mình, giảm nhu cầu giải thích lặp lại, và onboarding thành viên mới nhanh hơn.

Đó là một cách có khả năng mở rộng để quản lý kiến thức khi dự án lớn lên.

## Bài 17/20

Vậy, để tóm tắt các kiến thức nền tảng mang lại tác động vượt trội trong kỹ thuật AI:

## Bài 18/20

1.  Cộng tác chiến lược với AI của bạn; đừng chỉ prompt.
2. Luôn lên kế hoạch CÙNG AI của bạn trước khi nó code.
3. Quản lý chủ động cửa sổ ngữ cảnh của AI.
4. Dùng các model có năng lực cho công việc phức tạp, mang tính agent.
5. Cho AI của bạn kiến thức bền vững qua Rules Files & Memory Banks.

## Bài 19/20

Tập trung vào các kiến thức nền tảng này, và bạn sẽ hiểu 10% điều quan trọng trong việc code bằng AI.

Mục tiêu là xây phần mềm tốt hơn, nhanh hơn.

## Bài 20/20

Thử Cline hôm nay 👇

http://cline.bot/install?utm_source=twitter&utm_medium=tweet

https://x.com/cline/status/1899871046377103713
