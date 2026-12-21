# 2 ứng dụng của tôi có 390K người dùng nhờ AI và tổng hóa đơn chỉ $1,679/tháng. Đây là toàn bộ playbook của tôi.

- **Tác giả:** Alex Nguyen (@alexcooldev)
- **Thời gian:** 2026-04-15 23:36:11 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/alexcooldev/status/2044454751556014113
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Tôi đã chia sẻ hóa đơn vận hành của mình: $1,679/tháng để chạy các ứng dụng phục vụ 390K người dùng và tạo ra doanh thu $30K/tháng.

> Bài đăng được nhúng: https://x.com/i/status/2044072432814960863

Mọi người phát điên.

"Sao chi phí AI của bạn thấp vậy?"

"Bạn chạy OpenAI + Claude + Llama với chưa tới $900?"

"Mẹo là gì?"

Không có một mẹo duy nhất nào cả. Đó là một hệ thống. Và tôi học được phần lớn trong số đó theo cách khó khăn nhất - bằng cách đốt tiền trước.

Đây là mọi thứ tôi biết về việc giữ chi phí AI thấp nhất có thể.

### Sai lầm mà ai cũng mắc phải

Khi lần đầu tích hợp AI vào ứng dụng, tôi làm điều mọi lập trình viên đều làm: tôi chọn model lớn nhất, mạnh nhất hiện có - GPT-5 - đưa mọi request qua nó, và nhìn hóa đơn của mình leo lên như tên lửa.

Để tôi cho bạn chút bối cảnh. GPT-5 có giá $1.25 cho mỗi triệu token đầu vào và $10.00 cho mỗi triệu token đầu ra. Nghe thì rẻ cho đến khi bạn nhân nó với hàng nghìn request mỗi ngày. Mọi tác vụ phân loại, mọi bản tóm tắt, mọi lần "trích xuất một trường này từ một JSON" - tất cả đều đi qua một model đầu ra $10/M.

$2,400 trong tháng đầu tiên. Cho khoảng 2,000 người dùng hoạt động hằng ngày.

Đó là $1.20 cho mỗi DAU mỗi tháng. Với tốc độ đó, mở rộng lên 14K DAU sẽ khiến tôi tốn $16,800/tháng chỉ cho AI. Hơn một nửa doanh thu của tôi - bay mất.

Tôi hoảng loạn. Bắt đầu nghĩ đến việc gỡ bỏ hoàn toàn các tính năng AI.

Rồi tôi lùi lại và thực sự nghiên cứu xem người dùng của mình đang làm gì.

### Bước 1: Không phải request nào cũng xứng đáng với một model lớn

Đây là thay đổi có tác động lớn nhất bạn có thể thực hiện. Và vào năm 2025/2026, OpenAI đã khiến việc này dễ đến xấu hổ với dòng model của họ.

Tôi kiểm tra mọi lần gọi AI trong ứng dụng của mình và phân loại chúng:

- Tác vụ đơn giản (60% request): Phân loại, trích xuất, định dạng, tóm tắt ngắn

- Tác vụ trung bình (30%): Phản hồi hội thoại, tạo nội dung, suy luận ở mức vừa phải

- Tác vụ phức tạp (10%): Phân tích dài, suy luận nhiều bước, viết sáng tạo

Tôi đã gửi 100% số này tới GPT-5.

Cách khắc phục đơn giản đến xấu hổ: chuyển các tác vụ đơn giản sang các model nhỏ hơn, rẻ hơn.

Để tôi phân tích dòng model hiện tại của OpenAI và chi phí thực tế của từng model, vì đây là nơi hầu hết lập trình viên bỏ tiền trên bàn:

GPT-5 - Model chủ lực. $1.25/M đầu vào, $10.00/M đầu ra. Đây là model thông minh nhất OpenAI cung cấp. Nó xử lý văn bản, hình ảnh, đầu ra có cấu trúc - mọi thứ. Nhưng nó cũng đắt nhất. Bạn KHÔNG cần thứ này cho việc "trích xuất tên người dùng từ câu này."

GPT-5 Mini - Điểm ngọt. $0.25/M đầu vào, $2.00/M đầu ra. Model này rẻ hơn GPT-5 đầy đủ 5 lần ở đầu vào và 5 lần ở đầu ra. Đối với hầu hết các tác vụ có độ phức tạp trung bình - phản hồi chatbot, tạo nội dung, tóm tắt - GPT-5 Mini không thể phân biệt được với model đầy đủ. Tôi chuyển khoảng 30% lưu lượng của mình tới đây.

GPT-4.1 Nano - Con ngựa thồ. $0.10/M đầu vào, $0.40/M đầu ra. Model nhỏ bé này rẻ đến vô lý. Đối với phân loại đơn giản, trích xuất thực thể, định dạng và bất cứ thứ gì không đòi hỏi suy luận sâu - Nano xử lý hoàn hảo. Tôi chuyển 50-60% mọi request AI của mình qua Nano. Ở mức $0.10/M token đầu vào, bạn phải xử lý 10 triệu token mới tiêu hết một đô la cho đầu vào.

GPT-4.1 Mini - Mức trung gian. $0.40/M đầu vào, $1.60/M đầu ra. Nằm giữa Nano và GPT-5 Mini. Tốt cho các tác vụ cần thông minh hơn Nano một chút nhưng không đáng với giá của GPT-5 Mini.

Đây là đại khái cách định tuyến của tôi trông như thế nào trong thực tế:

![](image_02.jpg)

Chỉ một thay đổi này đã cắt hóa đơn AI của tôi khoảng 60%.

Và đây là điều mọi người bỏ lỡ: OpenAI giờ cũng cung cấp prompt caching. Nếu bạn gửi cùng một system prompt lặp đi lặp lại (mà bạn có làm - mọi request tới cùng một tính năng đều có cùng system prompt), token đầu vào được cache chỉ tốn 10% giá thông thường. Vậy nên $0.10/M đó cho Nano? Nó trở thành $0.01/M cho phần được cache. Về cơ bản là miễn phí.

Ngoài ra, tôi cũng dùng Claude Haiku ($0.25/M đầu vào, $1.25/M đầu ra) của Anthropic cho một số tác vụ nhất định mà tôi muốn một "cá tính" khác trong phản hồi, và Llama (tự host, $0/token) cho xử lý nền. Cách tiếp cận đa nhà cung cấp không chỉ là về dự phòng - mà là về việc khớp mỗi request với model rẻ nhất có thể xử lý tốt nó.

Ý tưởng cốt lõi: người dùng của bạn không thể nhận ra sự khác biệt ở các tác vụ đơn giản. Không ai nhận thấy văn bản của họ được tóm tắt bởi một model token $0.10/M thay vì một model token $10/M. Đầu ra giống hệt nhau đối với 90% trường hợp sử dụng.

Đây là một ví dụ thực tế. Tôi có một tính năng phân loại đầu vào của người dùng vào một trong 8 danh mục. Prompt rất đơn giản: "Classify this text into one of the following categories: [list]. Respond with only the category name."

(Bản dịch: "Phân loại văn bản này vào một trong các danh mục sau: [danh sách]. Chỉ trả lời bằng tên danh mục.")

- Chạy việc này trên GPT-5: tốn ~$10 cho mỗi triệu đầu ra

- Chạy việc này trên GPT-4.1 Nano: tốn ~$0.40 cho mỗi triệu đầu ra

- Khác biệt về độ chính xác: đúng nghĩa là 0%. Cả hai đều làm đúng hơn 99% thời gian.

Đó là mức giảm chi phí 25 lần trên một tính năng duy nhất. Nhân điều đó với mọi tác vụ đơn giản trong ứng dụng của bạn, và bạn bắt đầu hiểu vì sao định tuyến model là bước #1.

Một lời than thở tôi cần trút ra: Đừng dùng Opus cho mọi thứ nữa.

Tôi thấy điều này liên tục trong các cộng đồng lập trình viên độc lập. Ai đó xây một ứng dụng, cắm Claude Opus vào - model mạnh nhất (và đắt nhất) Anthropic cung cấp - và dùng nó cho mọi thứ. Tóm tắt một đoạn văn. Trích xuất một cái tên từ một chuỗi. Phân loại một ticket hỗ trợ. Định dạng một ngày tháng.

Điều đó giống như thuê một luật sư $500/giờ để hiệu đính danh sách đi chợ của bạn.

Claude Opus có giá $15/M đầu vào và $75/M đầu ra. GPT-5 là $1.25/$10. Đây là các model tiên phong được thiết kế cho những vấn đề khó nhất: nghiên cứu sâu, suy luận phức tạp nhiều bước, công việc sáng tạo tinh tế, các tác vụ mà sự khác biệt chất lượng giữa model hạng nhất và model hạng trung thực sự quan trọng.

Nhưng đây là sự thật khó chịu: đối với 80-90% tác vụ trong một ứng dụng điển hình, sự khác biệt chất lượng giữa Opus và Haiku là bằng không. Không phải nhỏ. Bằng không. Tác vụ phân loại của bạn không trở nên "được phân loại hơn" vì bạn dùng một model đầu ra $75/M thay vì một model $1.25/M.

Tôi đã mắc đúng sai lầm này. Lúc đầu, tôi để Claude Opus xử lý một số tính năng hội thoại vì tôi muốn "chất lượng tốt nhất." Tôi đã chi khoảng $400/tháng chỉ cho những lần gọi đó. Rồi tôi chạy một so sánh mù - tôi chuyển cùng 1,000 request qua Opus và qua Haiku, để người dùng đánh giá phản hồi, và điểm hài lòng về mặt thống kê là giống hệt nhau. Cùng mức độ hài lòng của người dùng. Khác biệt giá 60 lần.

Đây là quy tắc kinh nghiệm của tôi để chọn model:

Dùng các model tiên phong (Opus, GPT-5, o3) khi:

- Tác vụ đòi hỏi suy luận nhiều bước thực sự hoặc phân tích sâu

- Bạn đang xây một sản phẩm mà chất lượng AI LÀ sản phẩm (công cụ viết, trợ lý nghiên cứu)

- Lỗi rất đắt giá (bối cảnh y tế, pháp lý, tài chính)

- Bạn đang làm nguyên mẫu và cần tìm xem AI có thể giải quyết vấn đề hay không

Dùng các model hạng trung (Sonnet, GPT-5 Mini) khi:

- Phản hồi hội thoại cần nghe tự nhiên

- Tạo nội dung (bản nháp blog, bài đăng mạng xã hội, mô tả)

- Tác vụ suy luận vừa phải (so sánh, đề xuất)

Dùng các model rẻ (Haiku, Nano, Llama) khi:

- Phân loại, gắn thẻ, phân mục

- Trích xuất và định dạng dữ liệu

- Tóm tắt đơn giản

- Bất kỳ tác vụ nào có đáp án xác định hoặc gần xác định

- Xử lý nền mà người dùng không bao giờ thấy

Model bạn chọn nên khớp với độ phức tạp của tác vụ - không phải cái tôi của bạn, không phải nỗi lo của bạn về chất lượng, không phải giả định của bạn rằng "lớn hơn luôn tốt hơn." Dùng đúng công cụ cho đúng việc. Biên lợi nhuận của bạn sẽ cảm ơn bạn.

### Bước 2: Cache như thể ví tiền của bạn phụ thuộc vào nó

Bởi vì nó thực sự phụ thuộc vào nó.

Tôi phát hiện khoảng 25-30% request AI của mình gần như giống hệt nhau. Người dùng hỏi cùng loại câu hỏi, yêu cầu cùng các biến đổi, tạo nội dung tương tự.

Chiến lược cache của tôi:

Semantic caching - Tôi băm ý định cốt lõi của một request (không phải cách diễn đạt chính xác) và kiểm tra xem tôi đã thấy thứ gì tương tự trong 24 giờ qua chưa. Nếu điểm tương đồng trên 0.92, tôi phục vụ phản hồi đã cache.

Result caching - Đối với các tác vụ xác định (phân loại, trích xuất, định dạng), tôi cache đầu ra gắn với đầu vào. Cùng đầu vào = cùng đầu ra = không có lý do gì để gọi API lần nữa.

Template caching - Đối với các quy trình phổ biến, tôi tạo trước phản hồi trong giờ thấp điểm và phục vụ chúng ngay lập tức. Người dùng nghĩ AI nhanh. Nó nhanh thật - vì nó đã chạy 3 giờ trước rồi.

Điều này giúp tôi tiết kiệm thêm 20-25% chi phí API. Và nó khiến ứng dụng nhanh hơn, điều mà người dùng thực sự nhận thấy và yêu thích.

### Bước 3: Tự host ở nơi hợp lý

Đây là nơi Llama xuất hiện.

Tôi chạy Llama cho một tập hợp con cụ thể các tác vụ:

- Khối lượng cao

- Độ phức tạp thấp

- Chịu được độ trễ (người dùng không nhìn chằm chằm vào vòng quay tải)

Xử lý nền, tóm tắt hàng loạt, gắn thẻ nội dung - tất cả đều chạy trên Llama tự host. Chi phí biên cho mỗi request về cơ bản bằng không sau chi phí máy chủ.

Máy chủ Railway của tôi ($289/tháng) xử lý cả backend ứng dụng VÀ suy luận Llama cục bộ cho các tác vụ nhẹ. Đó là một chi phí cố định bất kể tôi xử lý bao nhiêu request.

So sánh điều đó với việc trả theo token cho mọi request. Ở mức 14K DAU, phép toán rất tàn khốc nếu bạn chỉ dùng các model dựa trên API.

Khi nào tự host so với dùng API:

- Tự host: Khối lượng cao, tác vụ đơn giản, xử lý nền, khi bạn cần quyền riêng tư dữ liệu

- Dùng API: Suy luận phức tạp, khối lượng thấp, khi bạn cần chất lượng tiên tiến nhất, khi bạn không đủ khả năng chi trả hạ tầng GPU

Đừng tự host mọi thứ. Đừng dùng API cho mọi thứ. Trộn và khớp dựa trên khối lượng công việc thực tế.

### Bước 4: Stack hạ tầng của bạn cũng là một quyết định chi phí

Mọi người ám ảnh về giá model AI nhưng hoàn toàn bỏ qua hạ tầng bên dưới. Để tôi phân tích stack hạ tầng thực tế của mình vì những con số này cũng quan trọng không kém.

Railway: $289/tháng

Railway là nơi toàn bộ backend của tôi sống. Máy chủ API NestJS, các worker nền, cron job, Redis cho hàng đợi, và suy luận Llama nhẹ. Tất cả trên một nền tảng.

Vì sao Railway mà không phải AWS hay GCP? Vì tôi là một lập trình viên solo, không phải một đội DevOps. Railway cho tôi triển khai một cú nhấp từ GitHub, tự động mở rộng, ghi log tích hợp, và không phải quản lý hạ tầng. Tôi đẩy code, nó triển khai. Chỉ vậy thôi.

Tôi có thể chạy cùng thứ đó trên một VPS $50/tháng không? Về kỹ thuật thì có. Nhưng tôi sẽ dành 10-15 giờ mỗi tháng để quản lý máy chủ, gỡ lỗi Docker, xử lý chứng chỉ SSL, thiết lập giám sát, và đối phó với downtime lúc 2 giờ sáng. Thời gian của tôi đáng giá hơn $239/tháng. Railway cho phép tôi tập trung xây dựng sản phẩm thay vì trông trẻ máy chủ.

Nói vậy, đây là quan điểm trung thực của tôi về giá của Railway: nó không phải lựa chọn rẻ nhất. Nếu bạn đang chạy một khối lượng công việc rất nặng về tính toán hoặc bạn cần các instance GPU, Railway trở nên đắt nhanh chóng. Đối với những trường hợp đó, hãy xem các lựa chọn thay thế như Fly.io (tuyệt vời cho triển khai edge), Coolify trên Hetzner (PaaS tự host trên các máy chủ châu Âu rẻ, thấp tới $4-5/tháng cho một VPS khá), hoặc chỉ là một VPS thô từ DigitalOcean hoặc Hetzner nếu bạn thoải mái với việc quản lý máy chủ.

Quy tắc của tôi: nếu thời gian của bạn đắt và hóa đơn máy chủ của bạn dưới $500/tháng, hãy dùng một nền tảng được quản lý. Nếu hóa đơn máy chủ của bạn vượt $500/tháng, đã đến lúc cân nhắc tự host trên phần cứng rẻ hơn.

Supabase: $187/tháng

Supabase là cơ sở dữ liệu, xác thực và lưu trữ file của tôi. Tất cả trong một. PostgreSQL bên dưới, nghĩa là tôi có một cơ sở dữ liệu thực với SQL thực, không phải thứ NoSQL độc quyền nào đó mà sau này tôi sẽ hối tiếc.

Đây là lý do Supabase là một món hời ở mức $187/tháng cho những gì tôi nhận được:

- Cơ sở dữ liệu PostgreSQL xử lý 390K người dùng và 10-14K DAU mà không gặp vấn đề gì

- Xác thực tích hợp (email, OAuth, magic link) mà ở quy mô của tôi sẽ tốn hơn $100/tháng trên Auth0

- Lưu trữ file cho các file người dùng tải lên mà sẽ là thêm $20-30/tháng trên S3 + CloudFront

- Đăng ký realtime cho các tính năng trực tiếp

- Edge function cho logic serverless nhẹ

- Row Level Security tích hợp vào tầng cơ sở dữ liệu, không gắn thêm như middleware

Nếu tôi xây tất cả những thứ này riêng lẻ: PostgreSQL được quản lý trên AWS RDS ($100-200/tháng), Auth0 hoặc Clerk ($100+/tháng), S3 + CloudFront ($20-50/tháng), một dịch vụ realtime như Pusher ($50-100/tháng)... tôi sẽ dễ dàng phải trả $300-500/tháng cho cùng chức năng. Supabase gộp tất cả với giá $187.

Gói Pro ($25/tháng) bao phủ hầu hết các startup. Tôi đang ở một bậc cao hơn vì kích thước cơ sở dữ liệu và băng thông của mình, nhưng ngay cả ở mức $187, nó là một trong những món hời tốt nhất trong toàn bộ stack của tôi.

Lời khuyên hạ tầng của tôi cho các giai đoạn khác nhau:

Mới bắt đầu (0-1K người dùng, ngân sách $0-50/tháng):

- Gói miễn phí của Supabase (giới hạn hào phóng, cơ sở dữ liệu 500MB, lưu trữ 1GB)

- Gói miễn phí của Railway hoặc một gói khởi đầu $5/tháng

- Tổng: $0-30/tháng. Nghiêm túc đấy. Bạn có thể ra mắt một sản phẩm thực với chi phí bằng một gói đăng ký Netflix.

Đang phát triển (1K-10K người dùng, ngân sách $50-200/tháng):

- Supabase Pro ở mức $25/tháng

- Railway ở mức $50-100/tháng

- Bắt đầu tách các worker nền khỏi máy chủ API của bạn

- Tổng: $75-125/tháng. Vẫn cực kỳ tinh gọn cho hàng nghìn người dùng hoạt động.

Đang mở rộng (10K+ người dùng, ngân sách $200-500/tháng):

- Supabase Pro + mở rộng dựa trên mức sử dụng ($100-200/tháng)

- Railway với tài nguyên chuyên dụng ($200-300/tháng)

- Cân nhắc thêm một tầng cache (Redis trên Railway hoặc Upstash)

- Đây là nơi tôi đang ở. Tổng hạ tầng: $476/tháng phục vụ 14K DAU.

Cái bẫy cần tránh: Đừng thiết kế hạ tầng quá mức ngay từ ngày đầu. Tôi đã thấy các lập trình viên solo thiết lập các cụm Kubernetes, cơ sở dữ liệu đa vùng và bộ cân bằng tải cho các ứng dụng có 50 người dùng. Đó không phải kỹ thuật, đó là trì hoãn. Hãy bắt đầu đơn giản. Supabase + Railway. Hai dịch vụ. Một cơ sở dữ liệu. Một máy chủ. Ra mắt sản phẩm. Bạn luôn có thể di chuyển sau khi doanh thu biện minh cho điều đó.

Và đây là điều không ai nói với bạn: hầu hết chi phí hạ tầng mở rộng dưới tuyến tính theo người dùng. Đi từ 1K lên 10K người dùng không làm hóa đơn máy chủ của bạn tăng gấp 10. Chi phí Railway của tôi hầu như không thay đổi khi tôi đi từ 5K lên 14K DAU vì hầu hết tính toán là suy luận AI (thứ mở rộng theo các lần gọi API, không phải kích thước máy chủ). Cơ sở dữ liệu của bạn lớn hơn, băng thông của bạn tăng lên, nhưng chi phí hạ tầng cơ sở vẫn tương đối phẳng.

Đó là vẻ đẹp của việc xây dựng trên các nền tảng được quản lý. Bạn trả cho những gì bạn dùng, và giá mở rộng duyên dáng hơn nhiều so với "tôi cần một máy chủ lớn hơn."

### Bước 5: Kỹ thuật prompt là kỹ thuật chi phí

Không ai nói về điều này đủ nhiều.

Một prompt viết tệ không chỉ cho kết quả tệ hơn - nó còn tốn nhiều hơn. Prompt dài hơn = nhiều token đầu vào hơn = hóa đơn cao hơn. Đầu ra dài dòng bạn không cần = nhiều token đầu ra hơn = hóa đơn cao hơn.

Những điều tôi đã làm:

Cắt ngắn system prompt. Các system prompt gốc của tôi dài 800-1,200 token mỗi cái. Tôi giảm chúng xuống 200-400 mà không mất chất lượng. Đó là mức giảm 60% chi phí đầu vào trên mọi request.

Chỉ định định dạng đầu ra. Thay vì để model lan man, tôi nói cho nó chính xác định dạng tôi muốn. "Respond in JSON with these 3 fields." Không mở đầu, không giải thích, không thừa thãi. Đầu ra ngắn hơn = đầu ra rẻ hơn.

(Bản dịch prompt trên: "Trả lời bằng JSON với 3 trường này.")

Loại bỏ ngữ cảnh thừa. Tôi đã nhồi lịch sử hội thoại vào mọi request "phòng khi cần." Giờ tôi chỉ bao gồm những gì liên quan đến truy vấn hiện tại. Chỉ riêng điều này đã cắt token đầu vào 40%.

Dùng đầu ra có cấu trúc. Khi tôi cần JSON trả về, tôi dùng các tính năng đầu ra có cấu trúc (function calling, JSON mode). Model tạo ít rác hơn, nghĩa là ít lần thử lại hơn, nghĩa là ít lần gọi API hơn.

### Bước 6: Gom lô và debounce mọi thứ

AI thời gian thực thì đắt. AI không hẳn thời gian thực thì rẻ.

Nếu tính năng của bạn không cần phản hồi trong dưới 2 giây, hãy gom lô nó.

- Người dùng tải lên 5 hình ảnh? Đừng thực hiện 5 lần gọi API riêng. Gom chúng thành một.

- Người dùng đang gõ một tin nhắn? Đừng gọi AI ở mỗi lần gõ phím. Debounce và đợi đến khi họ ngừng gõ.

- Người dùng tạo nội dung rồi ngay lập tức tạo lại? Đưa request thứ hai vào hàng đợi và hủy request đầu tiên.

- Phân tích và gắn thẻ nền? Chạy chúng trong một job gom lô hằng đêm, không phải ở mỗi hành động của người dùng.

Batch API của OpenAI cho bạn giảm 50% đối với các khối lượng công việc không phải thời gian thực. Điều đó áp dụng cho mọi model - GPT-5, GPT-5 Mini, Nano, tất cả. Tôi chuyển toàn bộ xử lý nền của mình qua nó. Đó là mức giảm thẳng 50% cho đúng nghĩa là cùng một đầu ra, chỉ được giao trong vòng 24 giờ thay vì vài giây.

Để tôi làm phép toán cho bạn. GPT-5 Mini thông thường có giá $0.25/M đầu vào. Qua Batch API, nó giảm xuống $0.125/M. Kết hợp với prompt caching (cho bạn giảm 90% token đầu vào được cache), chi phí hiệu quả của bạn cho các thao tác gom lô lặp lại trở nên gần như không đáng kể. Tôi đang nói đến những phần nhỏ của một xu cho mỗi request.

Tôi gom lô mọi thứ tôi có thể: gắn thẻ nội dung hằng đêm, phân tích hành vi người dùng, tóm tắt hàng loạt nội dung do người dùng tạo, kiểm duyệt tự động. Không thứ nào trong số này cần phản hồi thời gian thực. Người dùng thậm chí không biết các quy trình này chạy. Nhưng chúng làm sản phẩm tốt hơn - và chúng tốn gần như không gì qua xử lý gom lô.

### Bước 7: Chuyển sang DeepInfra cho các model giọng nói - Đây là khoảnh khắc "Sao mình không làm điều này sớm hơn" lớn nhất của tôi

Để tôi kể cho bạn về khoản mục $190/tháng trên hóa đơn của tôi: Chuyển giọng nói thành văn bản.

Tôi đã dùng kết hợp ElevenLabs và Whisper API của OpenAI cho việc phiên âm và chuyển văn bản thành giọng nói. Cả hai đều là sản phẩm tuyệt vời. Cả hai cũng đắt khi bạn xử lý hàng nghìn phút âm thanh mỗi tháng.

Whisper API của OpenAI có giá khoảng $0.006 mỗi phút. ElevenLabs tính phí dựa trên ký tự với các bậc đăng ký - và một khi bạn vượt giới hạn gói của mình, các khoản vượt mức cộng dồn nhanh chóng. Chỉ riêng chi phí TTS của tôi đã leo tới $300/tháng.

Rồi tôi khám phá DeepInfra.

Vấn đề là thế này - tôi dùng Whisper v3 cho toàn bộ việc chuyển giọng nói thành văn bản của mình. Đó là cùng một model dù tôi gọi nó qua API của OpenAI hay qua DeepInfra. Đúng nghĩa là cùng một model Whisper Large v3 mã nguồn mở, cùng trọng số, cùng độ chính xác, cùng mọi thứ. Khác biệt duy nhất? OpenAI tính $0.006 mỗi phút. DeepInfra tính $0.00045 mỗi phút. Rẻ hơn 13 lần. Cho đúng cùng một model. Cùng chất lượng phiên âm. Tôi chuyển đổi và không một người dùng nào nhận thấy - vì không có gì thay đổi ngoại trừ hóa đơn.

DeepInfra cũng host nhiều model TTS tuyệt vời - Kokoro TTS, Qwen3-TTS, Inworld TTS, và nhiều hơn nữa. Thay vì trả mức giá theo ký tự của ElevenLabs, tôi chuyển sang các model TTS mã nguồn mở trên DeepInfra như Kokoro (82M tham số, chất lượng tốt đáng ngạc nhiên) và Inworld TTS cho nhu cầu đa ngôn ngữ. Chi phí giảm từ hàng đô la xuống hàng xu cho mỗi nghìn ký tự.

Đây là cách việc di chuyển trông như thế nào:

![](image_03.jpg)

Phần tốt nhất? API của DeepInfra tương thích với OpenAI. Đúng nghĩa là thay đổi base URL và API key trong code của bạn. Chỉ vậy thôi. Một cuộc di chuyển 5 phút giúp tôi tiết kiệm hơn $150/tháng.

```javascript
// Before: OpenAI
const client = new OpenAI({ apiKey: OPENAI_KEY });

// After: DeepInfra (same SDK, same interface)
const client = new OpenAI({
  apiKey: DEEPINFRA_KEY,
  baseURL: "https://api.deepinfra.com/v1"
});
```

(Bản dịch code trên: // Trước: OpenAI — tạo client với OPENAI_KEY. // Sau: DeepInfra (cùng SDK, cùng giao diện) — tạo client với DEEPINFRA_KEY và baseURL của DeepInfra.)

Đánh đổi chất lượng? Đối với chuyển giọng nói thành văn bản, không có đánh đổi nào - đó đúng nghĩa là cùng một model Whisper. Đối với TTS, các model mã nguồn mở có lẽ tự nhiên bằng khoảng 90% giọng cao cấp của ElevenLabs. Nhưng đối với trường hợp sử dụng của tôi - phản hồi âm thanh trong ứng dụng và thuyết minh nội dung - 90% đó là quá đủ. Người dùng của tôi không bao giờ nhận thấy sự chuyển đổi.

Nếu bạn đang chi $100+/tháng cho các API giọng nói qua các nhà cung cấp cao cấp, hãy kiểm tra DeepInfra (hoặc các nền tảng suy luận tương tự như Groq, Fireworks, Together.ai). Hệ sinh thái model giọng nói mã nguồn mở đã trở nên cực kỳ tốt, và các nền tảng này cho phép bạn dùng chúng mà không cần quản lý hạ tầng GPU của riêng mình.

Chỉ riêng sự chuyển đổi này đã đưa chi phí liên quan đến giọng nói của tôi từ $190/tháng xuống khoảng $30/tháng. Đó là $160/tháng được tiết kiệm bằng cách thay đổi hai dòng code.

(Ghi chú nhanh: Tôi không được DeepInfra tài trợ. Không ai trả tiền cho tôi để nói điều này. Tôi chia sẻ vì tôi thực sự đang dùng nó và giá rẻ đến vô lý. Chỉ vậy thôi.)

### Bước 8: Giám sát, đo lường và tiêu diệt lãng phí

Bạn không thể tối ưu những gì bạn không đo lường.

Tôi theo dõi:

- Chi phí cho mỗi tính năng: Tính năng AI nào tốn nhiều nhất? Người dùng có thực sự dùng chúng không?

- Chi phí cho mỗi người dùng: Chi phí AI trung bình của tôi cho mỗi DAU là bao nhiêu? (Hiện khoảng $0.06/ngày)

- Tỷ lệ cache hit: Tôi có đang cache hiệu quả không? (Mục tiêu: >30%)

- Tỷ lệ lỗi/thử lại: Các request thất bại được thử lại là lãng phí thuần túy

Tôi phát hiện một tính năng tốn $180/tháng và được 12 người dùng. Tôi đã tiêu diệt nó. Không ai phàn nàn.

Tôi phát hiện một tính năng khác có tỷ lệ thử lại 15% vì thiết kế prompt tệ. Tôi sửa prompt, tiết kiệm $80/tháng trong các lần gọi lãng phí.

Những rò rỉ nhỏ đánh chìm những con tàu lớn. Hãy kiểm tra chi phí của bạn hằng tháng.

### Bước 9: Thương lượng và dùng credit

Điều này đơn giản nhưng mọi người quên:

- Credit startup: Anthropic, OpenAI, Google - tất cả đều có chương trình startup. Hãy nộp đơn. Tôi đã nhận hàng nghìn credit miễn phí.

- Giảm giá cam kết sử dụng: Nếu bạn đang chi $500+/tháng cho một API, hãy liên hệ và yêu cầu giá theo khối lượng. Điều tệ nhất họ có thể nói là không.

- Chiến lược đa nhà cung cấp: Tôi dùng OpenAI, Claude VÀ Llama. Không phải vì tôi thích sự phức tạp - mà vì tôi có thể chuyển mỗi request tới nhà cung cấp nào đưa ra tỷ lệ giá trên chất lượng tốt nhất cho tác vụ cụ thể đó.

Để tôi nói thật về bối cảnh 2026 - đó là thị trường của người mua và bạn nên tận dụng:

OpenAI có GPT-5 ở mức $1.25/$10, nhưng Nano ở mức $0.10/$0.40 cho công việc hàng loạt. Anthropic có Claude Haiku ở mức $0.25/$1.25, tuyệt vời cho các tác vụ nhẹ. Google có Gemini Flash ở mức $0.30/M, cạnh tranh cho việc sử dụng khối lượng cao. Và rồi có DeepSeek V3 ở mức $0.14/$0.28 cho mỗi triệu token - rẻ đến vô lý cho các tác vụ không cần trí thông minh tiên phong.

Vấn đề không phải là dùng mọi nhà cung cấp. Vấn đề là biết những gì có sẵn để bạn có thể đưa ra quyết định định tuyến sáng suốt. Cá nhân tôi gắn bó với OpenAI (GPT-5 Mini + Nano) cho hầu hết các tác vụ, Claude Sonnet cho công việc sáng tạo/phân tích phức tạp, Llama cho các job nền tự host, và DeepInfra cho giọng nói. Bốn nhà cung cấp, không trung thành, tiết kiệm tối đa.

Sự cạnh tranh giữa các nhà cung cấp là đòn bẩy của bạn. Hãy dùng nó.

### Bức tranh toàn cảnh

Đây là cách tối ưu chi phí AI của tôi trông như thế nào dưới dạng một hệ thống:

1. Định tuyến theo độ phức tạp → Đúng model cho đúng tác vụ

1. Cache mạnh tay → Không bao giờ trả hai lần cho cùng một câu trả lời

1. Tự host các tác vụ hàng hóa → Chi phí cố định thắng chi phí theo token ở quy mô lớn

1. Chọn đúng stack hạ tầng → Railway + Supabase, tinh gọn và được quản lý

1. Thiết kế prompt tinh gọn → Mỗi token đều tốn tiền

1. Gom lô công việc không khẩn cấp → Giảm 50% cho sự kiên nhẫn

1. Dùng các nền tảng suy luận cho giọng nói → Cùng model, rẻ hơn 10 lần

1. Giám sát và tiêu diệt lãng phí → Kiểm tra hằng tháng, cắt không thương tiếc

1. Thương lượng và đa dạng hóa → Dùng credit, giá theo khối lượng, đa nhà cung cấp

Kết quả: $703/tháng chi phí AI (OpenAI + Claude + Llama + giọng nói DeepInfra) phục vụ 14K người dùng hoạt động hằng ngày.

Đó là khoảng $0.05 cho mỗi DAU mỗi tháng. Giảm từ $1.20 khi tôi bắt đầu.

Mức giảm 96%.

### Bài học thực sự

Đây là điều tôi muốn bạn rút ra từ điều này:

Đừng tối ưu quá sớm.

Khi tôi có 200 người dùng, tôi lẽ ra nên tập trung vào việc đạt 2,000 người dùng - không phải cắt $50 khỏi hóa đơn AI của mình. Thời gian tôi dành để tối ưu ở quy mô nhỏ là thời gian tôi có thể dành cho marketing và sản phẩm.

Bài đăng gốc của tôi đã nói: Marketing + xây dựng trước, tối ưu chi phí sau.

Điều đó vẫn đúng. Nhưng "sau" cuối cùng cũng đến. Và khi nó đến - khi bạn ở mức 10K+ DAU và hóa đơn AI đang ăn vào biên lợi nhuận của bạn - playbook này là cách bạn sửa nó.

Xây dựng trước. Phát triển trước. Rồi tối ưu như thể khả năng sinh lời của bạn phụ thuộc vào nó.

Bởi vì nó thực sự phụ thuộc vào nó.

### Một ghi chú cho indie hacker, nhà sáng lập solo và các đội nhỏ

Phần này dành riêng cho bạn - vì tôi đã là bạn không lâu trước đây.

Khi bạn là một nhà sáng lập solo hoặc điều hành một đội 2-3 người với ngân sách eo hẹp, bạn không có sự xa xỉ của một đường băng được VC tài trợ để đốt qua. Mỗi đô la đều quan trọng. Bạn không tối ưu cho hiệu quả "có thì tốt" - bạn đang tối ưu cho sự sống còn.

Và đây là điều tôi mất quá lâu để hiểu: khi ngân sách của bạn nhỏ, cắt chi phí LÀ tăng lợi nhuận. Chúng là cùng một thứ.

Hãy nghĩ về điều đó. Nếu ứng dụng của bạn kiếm $5,000/tháng và chi phí AI của bạn là $1,200/tháng, đó là 24% doanh thu của bạn biến mất trước cả khi bạn trả cho hosting, tên miền và tiền thuê nhà của chính mình. Cắt hóa đơn AI đó xuống $300/tháng bằng các chiến lược trong bài viết này, và bạn vừa tự cho mình một khoản tăng lương $900/tháng. Đó là $10,800/năm trở lại túi bạn - mà không cần thu hút một người dùng mới nào.

Các công ty lớn có thể đủ khả năng lãng phí. Họ có cả đội tài chính để tìm cách xử lý sau. Bạn thì không. Đối với indie hacker, tối ưu chi phí vận hành là đòn bẩy tăng trưởng bị đánh giá thấp nhất. Nó không hào nhoáng. Không ai đăng trên X về việc "Tôi chuyển từ Opus sang Haiku và tiết kiệm $400/tháng." Nhưng $400 đó có thể tài trợ ngân sách marketing của bạn cho tháng đó. Hoặc mua cho bạn thêm một tháng đường băng. Hoặc cho phép bạn thuê một nhà thầu bán thời gian để xây tính năng bạn đã trì hoãn.

Đây là điều tôi sẽ nói với bản thân trong quá khứ:

Tháng 1-3: Dùng bất kỳ model nào hoạt động. Ra mắt nhanh. Xác thực ý tưởng. Đừng nghĩ về chi phí nữa - bạn có những vấn đề lớn hơn (như tìm người dùng).

Tháng 3-6: Giờ bạn có người dùng. Hãy xem hóa đơn AI của bạn lần đầu tiên. Triển khai định tuyến model (Bước 1). Chuyển các tác vụ đơn giản sang Nano hoặc Haiku. Chỉ riêng điều này sẽ cắt hóa đơn của bạn 50-60% trong một buổi chiều.

Tháng 6-12: Triển khai cache, chuyển sang DeepInfra cho giọng nói, thiết lập Batch API cho các job nền. Đến lúc này, chi phí cho mỗi người dùng của bạn nên đủ thấp để việc mở rộng không còn làm bạn sợ nữa.

Tháng 12+: Bạn đang in tiền. Chi phí vận hành của bạn tinh gọn. Mỗi người dùng mới gần như là lợi nhuận thuần ở phía AI. Giờ bạn có thể tái đầu tư những khoản tiết kiệm đó vào marketing, tính năng mới, hoặc - ý tưởng điên rồ - trả cho chính mình nhiều hơn.

Những indie hacker chiến thắng không phải là những người có ngân sách lớn nhất. Họ là những người vắt kiệt giá trị nhất từ mỗi đô la. Tối ưu chi phí AI không phải công việc backend nhàm chán - đó là một lợi thế cạnh tranh. Đó là sự khác biệt giữa việc hết tiền vào tháng 8 và có lãi vào tháng 6.

Mỗi đô la bạn tiết kiệm được trên hạ tầng là một đô la đi thẳng vào kết quả cuối cùng của bạn. Đối với một nhà sáng lập solo, đó không chỉ là một con số trên bảng tính. Đó là tiền thuê nhà. Đó là tự do. Đó là thêm một tháng bạn được tiếp tục xây dựng.

Đừng ngủ quên trên điều này.

Chúc may mắn các bạn 🫡
