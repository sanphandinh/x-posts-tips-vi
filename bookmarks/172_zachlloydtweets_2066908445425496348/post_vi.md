# Cách xây dựng một vòng lặp tự cải thiện cho các Skill của bạn

- **Tác giả:** Zach Lloyd (@zachlloydtweets)
- **Thời gian:** 2026-06-16 22:39:09 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/zachlloydtweets/status/2066908445425496348
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Gần đây đã có nhiều bàn tán về việc sử dụng các “vòng lặp” (loop) để điều khiển các agent, và tôi nghĩ điều này đi kèm với một chút thắc mắc “một vòng lặp thực sự là gì”?

Tôi không thể nói thay cho mọi người khác đang sử dụng thuật ngữ này, nhưng tôi muốn cho thấy một cách tiếp cận thực tế sử dụng các Skill và các agent trên đám mây cho một loại vòng lặp đặc biệt mạnh mẽ: một vòng lặp tự cải thiện.

Đây là ý tưởng rằng một agent có thể cải thiện chất lượng của chính các Skill của nó theo thời gian từ phản hồi bên ngoài. Ví dụ của tôi là một vòng lặp có một bước phản hồi của con người, nhưng nếu bạn có một mục tiêu rõ ràng không cần con người, bạn có thể sử dụng cùng một phương pháp với một bộ chấm điểm tự động.

Để làm cho vấn đề cụ thể, giả sử Skill này thực hiện phân loại issue, tách các issue đến thành một vài nhóm: sẵn sàng triển khai (ready-to-implement), trùng lặp (duplicate), cần thêm thông tin (needs-info). Điều này cũng sẽ hiệu quả cho một Skill review mã, một Skill sửa lỗi, một Skill ứng phó sự cố, v.v.

Đây là hình dung một bản nháp đầu tiên của Skill có thể trông như thế nào:

![](image_02.jpg)

[Skill triage-issue đầy đủ](https://github.com/warpdotdev-demos/issue-triage-loop/blob/main/.agents/skills/triage-issue/SKILL.md)

Điều bạn cần làm là thiết lập các vòng lặp sau:

1. Một vòng lặp agent bên trong: đây là nơi bạn thực sự áp dụng Skill. Đối với phân loại issue, bạn có thể chạy nó thủ công, hoặc, nhiều khả năng hơn, bạn có một tích hợp với trình theo dõi nhiệm vụ của mình chạy Skill mỗi khi một issue mới được tạo. Các tương tác với Skill được ghi lại ở đâu đó: trong một tệp, một dấu vết agent (agent trace), hoặc một tương tác trong một hệ thống bên ngoài như Slack hoặc Github.

1. Một vòng lặp agent bên ngoài: đây là một agent chạy theo lịch trình và quan sát việc sử dụng Skill của vòng lặp bên trong. Đối với trình phân loại issue, đây nhiều khả năng sẽ là một agent trên đám mây kéo các hồ sơ của mỗi lần agent Triage chạy. Công việc của nó là xem xét tất cả các lần chạy của agent bên trong và điều chỉnh Skill của nó dựa trên hiệu năng của những lần chạy đó. Vì các Skill chỉ là các tệp, điều này có nghĩa là nó nên tạo một diff để cải thiện Skill dựa trên phản hồi của người dùng từ các lần chạy trước.

Tôi sẽ cho bạn thấy cách làm điều này trong thực tế sử dụng Warp và [Oz](http://oz.dev/), nền tảng agent trên đám mây của chúng tôi, nhưng có nhiều cách để bạn thực hiện nó. Chúng ta sẽ sử dụng Github Issues làm trình theo dõi issue.

[Đây là một repo mẫu](https://github.com/warpdotdev-demos/issue-triage-loop) với các Skill và các workflow GitHub để làm theo.

### Bước 1: thiết lập vòng lặp agent bên trong

Vòng lặp agent bên trong sử dụng một Github action chạy trên mỗi issue mới được tạo.

![](image_03.jpg)

[GitHub Action đầy đủ](https://github.com/warpdotdev-demos/issue-triage-loop/blob/main/.github/workflows/triage-new-issues.yml)

Github action gọi một agent trên đám mây thông qua [Oz](https://oz.dev), nền tảng agent trên đám mây của Warp. Agent trên đám mây này đồng bộ repo, kéo nội dung issue từ github, và cố gắng phân loại nó. Mã về cách thiết lập điều này nằm trong repo được liên kết bên dưới.

Bây giờ khi một issue mới đến, một agent trên đám mây chạy skill phân loại của vòng lặp bên trong, và áp dụng một nhãn cho biết một yêu cầu tính năng mới đã sẵn sàng để triển khai.

![](image_04.jpg)

### Bước 2: thiết lập vòng lặp bên ngoài để tự cải thiện

Tuy nhiên, giả sử một người xem xét là con người không đồng ý với việc gán của agent. Là một người đang xem các nhãn được agent gán, tôi chuyển issue từ “ready to implement” sang “needs info” và thêm một bình luận trên thread về lý do nó bị phân loại sai, ví dụ vì có sự mơ hồ về việc liệu chúng ta có nên thêm một cài đặt cho tính năng mới hay không.

![](image_05.jpg)

Đây là nơi vòng lặp bên ngoài trở nên thú vị. Agent vòng lặp bên ngoài chạy mỗi ngày một lần và xem xét tất cả các issue đã được phân loại, và khi nó chạy, nó sẽ thấy rằng tôi đã điều chỉnh nhãn thủ công và đưa ra một lý do tại sao.

![](image_06.jpg)

[Skill improve-triage-issue đầy đủ](https://github.com/warpdotdev-demos/issue-triage-loop/blob/main/.agents/skills/improve-triage-skill/SKILL.md)

Vì Skill của agent vòng lặp bên ngoài được chạy thông qua một agent lập trình, nó sẽ lấy phản hồi tôi đã cung cấp và tạo một diff để cập nhật Skill phân loại.

![](image_07.jpg)

Một khi diff đó được hợp nhất, nó sẽ quay trở lại Skill điều khiển agent vòng lặp bên trong, và lần tiếp theo agent chạy, Skill nên hoạt động tốt hơn.

![](image_08.jpg)

Rất muốn biết liệu điều này có hữu ích cho mọi người không. Chúng tôi sử dụng các vòng lặp tự cải thiện để quản lý repo mã nguồn mở Warp, và chúng tôi đã trích xuất khung (framework) đằng sau nó để người khác áp dụng. [Phiên bản đầu ở đây](https://github.com/warpdotdev/oz-for-oss).
