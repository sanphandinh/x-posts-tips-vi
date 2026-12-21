# Mẹo: @cline là trợ lý lập trình AI miễn phí, thuộc hàng tốt nhất cho @code! Nó được thiết kế cho kỹ

- **Tác giả:** Addy Osmani (@addyosmani)
- **Thời gian:** 2025-07-22 13:25:33 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/addyosmani/status/1947543520421794035
- **Loại:** post

Mẹo: @cline là trợ lý lập trình AI miễn phí, thuộc hàng tốt nhất cho @code! Nó được thiết kế cho các kỹ sư coi trọng quyền truy cập không hạn chế vào các model AI tiên tiến và khả năng hiểu codebase một cách toàn diện.

Vào dịp kỷ niệm một năm của nó, đây vẫn là công cụ lập trình AI mà tôi lựa chọn, với nhiều người hâm mộ tại Google.

Không giống như các công cụ giới hạn ngữ cảnh một cách nhân tạo để duy trì giá đăng ký, Cline hoạt động với API key của riêng bạn trên nhiều nhà cung cấp - Google Gemini, Anthropic, OpenAI, Groq, Deepseek, Kimi, các model cục bộ (Ollama/LMStudio), và nhiều hơn nữa - mang đến cho bạn quyền truy cập đầy đủ vào toàn bộ khả năng agentic của các model mà không có những ràng buộc nhân tạo.

Kiến trúc của nó khác biệt một cách căn bản: thay vì các cửa sổ ngữ cảnh bị nén được tối ưu hoá cho việc quản lý chi phí, Cline phân tích toàn bộ cấu trúc file của bạn, chạy phân tích AST, thực hiện tìm kiếm bằng regex, và đọc tất cả các file liên quan để thực sự hiểu dự án của bạn trước khi đưa ra gợi ý.

Nhưng nơi Cline thực sự vượt trội là khả năng tự chủ của nó - nó có thể thực thi các lệnh terminal, theo dõi đầu ra của dev server, khởi chạy các ứng dụng trong trình duyệt headless với đầy đủ khả năng sử dụng máy tính để nhấp, cuộn, và chụp ảnh màn hình nhằm gỡ lỗi trực quan. Đây là những điều ban đầu đã thu hút sự chú ý của tôi. Chế độ plan/act cho phép bạn hướng dẫn các nhiệm vụ refactor phức tạp theo thời gian thực, trong khi hệ thống checkpoint tự động chụp lại workspace của bạn ở mỗi bước, cho phép khám phá các cách tiếp cận khác nhau một cách an toàn với khả năng quay lui dễ dàng.

Cline mở rộng khả năng của mình thông qua Model Context Protocol (MCP), cho phép bạn yêu cầu nó "add a tool that fetches Jira tickets" (thêm một công cụ lấy các ticket Jira) hoặc "add a tool that manages cloud infrastructure" (thêm một công cụ quản lý hạ tầng đám mây), và nó sẽ tạo, cài đặt, và tích hợp các công cụ tuỳ chỉnh này trực tiếp vào quy trình làm việc của nó.

Các tính năng ngữ cảnh như kéo vào một url để lấy tài liệu trực tiếp, hoặc các vấn đề (problems) để phân tích lỗi trong workspace, và các thư mục cho các thao tác file hàng loạt, kết hợp với việc theo dõi lỗi linter và compiler theo thời gian thực, tạo ra một môi trường phát triển nơi AI thực sự hiểu cả kiến trúc codebase lẫn ngữ cảnh vận hành của bạn.

Điểm cốt lõi về kiến trúc là khi bạn dùng API key của riêng mình (hiện tôi dùng Cline với Gemini nhiều nhất), bạn có quyền truy cập vào khả năng không bị lọc của các model tiên tiến - cửa sổ ngữ cảnh đầy đủ, chuỗi suy luận hoàn chỉnh, và khả năng duy trì sự hiểu biết về dự án qua các nhiệm vụ phức tạp, nhiều bước.

Cline có thể làm việc liền mạch trên toàn bộ stack phát triển của bạn: phân tích hệ thống phân cấp component React, hiểu các mối quan hệ trong schema cơ sở dữ liệu, thực thi các lệnh terminal để chạy test, khởi chạy trình duyệt để xác minh chức năng, và thậm chí tạo các công cụ tuỳ chỉnh để tích hợp với hạ tầng cụ thể của bạn.

Cline hiểu các mối quan hệ giữa các dịch vụ, hiểu các mẫu triển khai, có thể kiểm thử các thay đổi từ đầu đến cuối trong trình duyệt, và suy luận về các vấn đề xuyên suốt nhiều repository - tất cả trong khi vẫn duy trì đầy đủ khả năng suy luận của các model tiên tiến mà không có những giới hạn do các công cụ được tối ưu hoá cho kinh tế đăng ký thay vì sự xuất sắc trong kỹ thuật áp đặt.

Hãy cùng tôi chúc mừng @sdrzn @pashmerepat và đội ngũ nhân cột mốc một năm của họ! 🥳 @cline rất đáng để thử nếu bạn nghiêm túc với kỹ thuật có sự hỗ trợ của AI.

![Một bộ cờ vua Cline để kỷ niệm một năm thành lập của họ](image_01.jpg)
