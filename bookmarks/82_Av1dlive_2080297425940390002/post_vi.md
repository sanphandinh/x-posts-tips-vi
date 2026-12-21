# Cách dùng Graph Engineering để xây dựng mô hình alpha đa yếu tố

- **Tác giả:** Roan (@RohOnChain)
- **Thời gian:** 2026-07-23 21:17:33 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/RohOnChain/status/2080296261576687751
- **Loại:** quote-article

> Bài viết được @Av1dlive chia sẻ (quote) ngày 2026-07-23 21:22:11 (Asia/Saigon): https://x.com/Av1dlive/status/2080297425940390002

![Ảnh bìa](image_01.jpg)

Tôi sẽ phân tích chính xác cách xây dựng một mô hình alpha đa yếu tố (multi-factor alpha model) cấp độ hedge fund bằng graph engineering.

Đi thẳng vào việc luôn.

> Hãy bookmark bài này -  
> Tôi là Roan, một backend developer làm về thiết kế hệ thống, execution kiểu HFT, và các hệ thống giao dịch định lượng. Công việc của tôi tập trung vào cách các thị trường dự đoán thực sự vận hành dưới tải. Nếu có gợi ý, hợp tác có chiều sâu, hay đối tác, cứ DM cho tôi, hộp thư luôn mở.

Trong bài trước, tôi đã nói tôi sẽ đích thân xem qua 20 setup đầu tiên của bất kỳ ai đang xây dựng một hệ thống quant bằng AI, và tôi nói thật.

Một vài builder đã đang đi sâu vào quá trình này cùng tôi. Lời đề nghị vẫn còn mở.

Nếu bạn đang xây dựng một hệ thống graph engineering, hoặc sắp bắt đầu, hoặc thậm chí chỉ đang nghĩ về nó, hãy trả lời dưới bài viết này hoặc DM cho tôi setup hiện tại của bạn. Tôi sẽ đích thân xem qua kiến trúc của bạn và chỉ cho bạn khoảng cách giữa những gì bạn đang có và một swarm tự săn alpha. 

Nếu tôi không trả lời, bạn không nằm trong 20 người đầu tiên. Nhanh tay lên.

Đầu tư đa yếu tố là cách mọi hedge fund nghiêm túc trên phố Wall tạo ra lợi nhuận. Họ không giao dịch những ý tưởng đơn lẻ. Họ xếp chồng các yếu tố.

Đây là cùng một quy trình mà AQR vận hành. Cùng quy trình Two Sigma vận hành. Cùng quy trình Bridgewater vận hành. Và đây là lần đầu tiên một builder đơn độc có thể thực thi được nó.

Vấn đề từ trước đến nay là xây dựng thứ này cần cả một đội nghiên cứu. Kỹ sư yếu tố. Nhà thống kê. Chuyên gia xây dựng danh mục. Chuyên viên phân tích rủi ro. Kỹ sư execution. Bạn cần ít nhất mười người cho mỗi họ yếu tố, và không quant đơn độc nào xây nổi đội đó.

Đó là lý do các quant nhỏ lẻ bám vào chiến lược đơn lẻ, còn hedge fund thì in alpha.

Cho đến bây giờ.

> Bài đăng được nhúng: https://x.com/i/status/2074134246784921977

Trong hai bài trước, tôi đã trình bày loop engineering và cách xây dựng một swarm các AI agent săn alpha 24/7. 

Khi bạn đã có loop và swarm, lớp giữ chúng lại với nhau thành một hệ thống hoạt động thống nhất chính là một graph.

> Graph engineering là thực hành thiết kế lớp đó. Bạn định nghĩa các node. Bạn định nghĩa các edge. Graph tự vận hành.

Đến cuối bài này, bạn sẽ không chỉ hiểu graph engineering. 

Bạn sẽ có một mô hình alpha đa yếu tố tự vận hành, kích hoạt mỗi 24 giờ trên laptop của bạn.

---

### Phần 1: Graph Engineering thực sự là gì

Mọi quant làm việc với AI đều đang ở đâu đó trên cùng một lộ trình tiến triển. Gọi tên vị trí của bạn sẽ làm rõ bước tiếp theo cần đi.

![](image_02.jpg)

> Giai đoạn 1: Prompt. Bạn gõ một prompt. Bạn chờ. Bạn đọc kết quả. Bạn gõ prompt tiếp theo. Bạn chính là loop. Không gì tồn tại khi bạn đóng laptop.

> Giai đoạn 2: Loop. Bạn viết một script bao quanh prompt và kích hoạt theo lịch. Loop giữ trạng thái. Nó vẫn sống sau khi bạn đóng laptop. Đây là điều bài loop engineering của tôi đã dạy. Một agent, một công việc, chạy mãi mãi.

> Giai đoạn 3: Swarm. Bạn mở rộng loop thành nhiều agent với vai trò chuyên biệt. Một agent tạo tín hiệu. Một agent kiểm chứng chúng. Một agent thực thi. Đây là điều bài swarm of AI agents đã dạy. Nhiều agent chạy song song, phối hợp thủ công bằng code Python dán nối.

> Giai đoạn 4: Graph. Bạn mô tả cấu trúc phối hợp một lần duy nhất. Node là agent. Edge là việc bàn giao dữ liệu. Graph biết khi nào chạy song song, khi nào chờ, khi nào thử lại, khi nào báo lên cấp trên. Bạn không phải động vào code dán nối nữa.

Graph engineering là thực hành thiết kế cấu trúc phối hợp đó.

Một graph không phải là một script. Sự phân biệt đó quan trọng hơn bất cứ ai nói với bạn.

Một script sẽ vỡ ngay khi một agent phải chờ agent khác. Một script sẽ vỡ ngay khi trạng thái phải tồn tại qua nhiều chu kỳ. Một script sẽ vỡ ngay khi bạn muốn sáu loop chạy song song trên các model khác nhau. Mọi quant nhỏ lẻ từng thử xây hệ thống đa agent đều đã đâm vào ba bức tường này.

Bức tường thất bại đã đánh gục tôi. Khi agent lợi nhuận của tôi bị chặn vì phải phân tích 500 bảng cân đối kế toán và chạm giới hạn rate limit, toàn bộ pipeline chết.

Sáng hôm sau tôi quay lại thấy một process đã dừng, không tín hiệu, và không biết lỗi bắt nguồn từ đâu. Debug nghĩa là đọc stack trace và đoán agent nào nằm phía trên điểm sập.

Đến tháng thứ hai, tôi đã dành nhiều thời gian debug việc phối hợp hơn là làm nghiên cứu. Tôi đã ở bờ vực gác lại toàn bộ dự án.

Đó là trạng thái thất bại mà mọi quant đa agent đều gặp. Nó cũng là lý do graph tồn tại.

> Một graph không có những kiểu thất bại đó. Song song là bản chất sẵn có. Trạng thái bền vững. Lỗi được khoanh vùng ở node, không phải ở pipeline. Khi một node hỏng, phần còn lại của graph vẫn chạy, và bạn vá node hỏng bằng cách mô tả lỗi bằng tiếng Anh đơn giản.

Đó là lời hứa của graph engineering. Giờ câu hỏi là cái gì vận hành graph.

---

### Phần 2: Công cụ vận hành Graph

Graph là sơ đồ kiến trúc. Chúng không tự chạy. Chúng cần một runtime.

Runtime là thứ mà hầu hết người xây hệ thống đa agent làm sai.

Họ cho rằng phần khó là thiết kế graph. Không phải. Phần khó là tìm hạ tầng thực sự thực thi được nó.

Tôi đã dành nhiều tuần thử các runtime khác nhau trước khi tìm được một cái chạy được graph đa yếu tố từ đầu đến cuối.

![](image_03.jpg)

Cái tôi dùng tên là Slate. Được xây bởi [@wearerandomlabs](https://x.com/wearerandomlabs). Chạy trong terminal của bạn. Tận dụng các gói đăng ký model hiện có của bạn và phân bổ công việc ra khắp chúng.

Điều quan trọng với bài này là một khả năng họ mới ra mắt tên là Programs. Một Program là một graph viết bằng JavaScript mà Slate chạy liên tục cho bạn.

Một prompt chạy một lần rồi dừng. Một Program cứ tiếp tục cho đến khi nhiệm vụ hoàn thành.

Bạn không viết Program một mình. Bạn nói với Slate điều bạn muốn bằng tiếng Anh đơn giản. Slate phác thảo graph.

Sau đó Slate trình bày cho bạn một sơ đồ. Bạn đặt câu hỏi về sơ đồ. Bạn thay đổi node. Bạn điều chỉnh model. Chỉ khi hài lòng bạn mới bảo Slate lưu và chạy nó.

Nếu nó hỏng, bạn trò chuyện với Slate về lỗi. Slate vá graph.

Bạn có thể tìm Slate tại http://randomlabs.ai/rr. Nó đã có sẵn hôm nay.

Cách tốt nhất để cảm nhận graph engineering trước khi tự xây một cái là chạy hai Program mẫu đi kèm Slate.

> Chúng tên là /goal và /deepresearch.

/goal - Graph chạy cho đến khi hoàn thành có thể kiểm chứng

Gõ lệnh này trong Slate:

```plaintext
/goal implement a Newey-West adjusted t-statistic function in Python and verify it matches the statsmodels implementation on ten random return series
```

Bản dịch: /goal triển khai một hàm thống kê t điều chỉnh Newey-West bằng Python và kiểm chứng nó khớp với cách triển khai của statsmodels trên mười chuỗi lợi nhuận ngẫu nhiên.

Slate không bắn một prompt tới một model. Nó khởi tạo một graph.

![](image_04.jpg)

> Một node viết hàm. 
> Một node khác viết bài kiểm tra kiểm chứng. 
> Node thứ ba chạy cả hai. 
> Node thứ tư chấm xem kết quả có khớp nhau không.

Nếu chúng không khớp, graph quay vòng lại với điểm không khớp cụ thể làm phản hồi. Nó cứ tiếp tục cho đến khi một model chấm điểm nhỏ riêng biệt xác nhận mục tiêu đã hoàn thành.

Đây là mẫu maker-checker (người làm - người kiểm tra) trong một runtime. Người làm không bao giờ tự chấm công việc của mình.

/deepresearch - Graph song song hóa nghiên cứu

Thử lệnh này trong Slate:

```plaintext
/deepresearch what does the latest academic research say about the Fama-French five factor model out of sample performance in emerging markets from 2015 to 2026
```

Bản dịch: /deepresearch nghiên cứu học thuật mới nhất nói gì về hiệu quả ngoài mẫu (out of sample) của mô hình năm yếu tố Fama-French tại các thị trường mới nổi từ 2015 đến 2026.

Graph khởi tạo ở đây khác với /goal.

![](image_05.jpg)

Nó là một đợt phân bổ nghiên cứu song song.

Slate điều phối nhiều worker agent cùng lúc. Mỗi agent phụ trách một góc độ khác nhau của câu hỏi.

Một agent đọc các bài báo gần đây. Một agent khác kiểm tra arXiv q-fin. Một agent khác lấy dữ liệu từ thư viện Kenneth French. Một agent khác đối chiếu chéo các trích dẫn.

Tất cả báo cáo về một orchestrator trung tâm tổng hợp các phát hiện.

Lý do /deepresearch quan trọng với bản dựng này là nó minh họa chính xác mẫu bạn cần cho việc xây dựng yếu tố.

Bảy agent yếu tố. Mỗi agent phụ trách một yếu tố khác nhau. Tất cả chạy song song. Tất cả báo cáo về một orchestrator trung tâm.

Đó chính là graph đa yếu tố, trừ đi các nhiệm vụ chuyên biệt của quant.

Hãy dành 30 phút chạy /goal và /deepresearch trên những câu hỏi bạn thực sự quan tâm. Đó là cách trực giác graph engineering hình thành.

![](image_06.jpg)

---

### Phần 3: Graph Alpha Đa Yếu Tố

Đầu tư đa yếu tố phân rã lợi nhuận cổ phiếu thành các động lực hệ thống cộng với một phần dư. Phiên bản nền tảng là mô hình ba yếu tố Fama-French, công bố năm 1993:

![](image_07.jpg)

R_i là lợi nhuận của cổ phiếu i. R_f là lãi suất phi rủi ro. R_m là lợi nhuận thị trường. SMB là phần bù quy mô. HML là phần bù giá trị.

Alpha α là phần mô hình không giải thích được. Phần dư đó là thứ bạn đang săn.

Carhart bổ sung momentum năm 1997. Fama và French bổ sung lợi nhuận (RMW) và đầu tư (CMA) năm 2015.

Các hedge fund hiện đại vận hành một chồng bảy yếu tố. AQR, Two Sigma, Millennium, Bridgewater đều vận hành các biến thể. Đây là bảy yếu tố quan trọng trong năm 2026.

![](image_08.jpg)

Yếu tố 1: Beta thị trường. 
Hồi quy luân phiên 60 tháng của lợi nhuận vượt trội của cổ phiếu so với lợi nhuận vượt trội của thị trường.

Yếu tố 2: Quy mô (SMB). 
Cổ phiếu vốn hóa nhỏ vượt trội vốn hóa lớn trên cơ sở điều chỉnh rủi ro.

Yếu tố 3: Giá trị (HML). 
Tỷ lệ giá trị sổ sách trên giá trị thị trường cao vượt trội tỷ lệ thấp trong dài hạn.

Yếu tố 4: Momentum (MOM). 
Các cổ phiếu thắng trong 12 tháng gần đây tiếp tục thắng trong 3 đến 12 tháng.

Yếu tố 5: Lợi nhuận (RMW). 
Các doanh nghiệp vận hành mạnh vượt trội các doanh nghiệp yếu.

Yếu tố 6: Đầu tư (CMA). 
Tăng trưởng tài sản thận trọng vượt trội mở rộng hung hăng.

Yếu tố 7: Biến động thấp. 
Cổ phiếu biến động thấp kiếm lợi nhuận điều chỉnh rủi ro cao hơn lý thuyết dự đoán.

Mọi quỹ đều vận hành một phiên bản của điều này. Builder đơn độc không thể vì nó cần một đội nghiên cứu.

### Graph engineering giải quyết điều đó. Mỗi yếu tố trở thành một node.

Đây là graph đầy đủ. Tổng cộng mười một node.

Các node xây dựng yếu tố (chạy song song)

> Node 1: Agent Beta thị trường. 
> Chạy hồi quy luân phiên 60 tháng. Xuất ra một beta cho mỗi cổ phiếu.

> Node 2: Agent Quy mô. 
> Sắp xếp theo vốn hóa thị trường. Tính chênh lệch nhỏ-lớn.

> Node 3: Agent Giá trị. 
> Sắp xếp theo giá trị sổ sách trên giá trị thị trường. Tính chênh lệch cao-thấp.

> Node 4: Agent Momentum. 
> Tính momentum 12 trừ 1 tháng. Xây dựng MOM từ chênh lệch thập phân vị.

> Node 5: Agent Lợi nhuận. 
> Tính lợi nhuận gộp. Xây dựng RMW.

> Node 6: Agent Đầu tư. 
> Tính tăng trưởng tài sản hàng năm. Xây dựng CMA.

> Node 7: Agent Biến động thấp. 
> Tính biến động thực tế 60 ngày gần nhất. Xây dựng yếu tố biến động thấp từ chênh lệch thập phân vị.

Các node phối hợp (chạy tuần tự)

> Node 8: Validator (người kiểm chứng). 
> Chạy thống kê t điều chỉnh Newey-West trên mỗi yếu tố. Bootstrap lấy mẫu lại 10,000 vòng lặp. Loại bỏ bất kỳ yếu tố nào có suy giảm trong mẫu so với ngoài mẫu trên 30 phần trăm.

Chạy trên một model suy luận mạnh hơn. Người làm không bao giờ kiểm chứng công việc của chính mình.

> Node 9: Regime Auditor (người kiểm tra chế độ thị trường). 
> Phân đoạn lịch sử 20 năm thành ba chế độ bằng Mô hình Markov Ẩn (Hidden Markov Model) trên biến động và lợi nhuận. Loại bỏ bất cứ thứ gì chỉ hoạt động trong một chế độ.

> Node 10: Portfolio Constructor (người xây dựng danh mục). 
> Kết hợp các yếu tố còn sống thành danh mục long-short bằng trọng số cân bằng rủi ro (risk parity). Buộc tính trung lập về ngành, beta và đô la.

> Node 11: Risk Decomposer (người phân rã rủi ro). 
> Hồi quy danh mục theo bảy yếu tố cộng các yếu tố phong cách và vĩ mô. Báo cáo alpha dư và thống kê t.

Chỉ những tín hiệu mà alpha dư sống sót qua phân rã yếu tố mới là alpha mới đích thực. Mọi thứ còn lại là phong cách đóng gói lại với thêm bước.

Mười một node. Mỗi node phụ trách một công việc. Chúng chuyển kết quả xuống graph.

Toàn bộ mô hình chạy trên một Slate Program duy nhất kích hoạt mỗi 24 giờ.

---

### Phần 4: Cách xây dựng từng bước

Đây là bản dựng chính xác. Hãy làm theo trong terminal của bạn.

> Bước 1: Cài đặt Slate

Mở terminal và chạy:

```bash
npm i -g @randomlabs/slate
```

Slate là một package npm toàn cục. Cài đặt mất khoảng 30 giây.

Kiểm chứng bằng:

```bash
slate --version
```

![](image_09.jpg)

> Bước 2: Tạo thư mục dự án

Nghiên cứu đa yếu tố cần workspace riêng. File trạng thái, các bài kiểm tra yếu tố lịch sử, ảnh chụp danh mục đều nằm ở đây.

```bash
mkdir ~/projects/multifactor-alpha
cd ~/projects/multifactor-alpha
```

Đừng chạy các dự án Slate khác từ cùng thư mục. Việc phân vùng tên trạng thái là theo từng workspace.

> Bước 3: Khởi động Slate

Gõ:

```bash
slate
```

![](image_10.jpg)

> Bước 4: Kết nối các nhà cung cấp

Trong Slate, gõ:

```bash
/providers
```

Lệnh này mở màn hình cấu hình nhà cung cấp. Random Labs xác thực theo mặc định. Bạn cũng có thể kết nối trực tiếp OpenAI Codex và GitHub Copilot.

![](image_11.jpg)

Điều hướng tới Codex bằng phím mũi tên và nhấn enter để xác thực. Gói đăng ký hiện có của bạn dùng được.

> Bước 5: Kết nối các model

Trong Slate, gõ:

```bash
/models
```

Bạn thấy mọi model khả dụng trên mọi nhà cung cấp đã kết nối. Random Labs lưu trữ khoảng 90 model.

Bạn cần hai tầng model.

Một tầng nhanh cho bảy agent xây dựng yếu tố. Claude Sonnet dùng được.

Một tầng suy luận mạnh hơn cho validator, regime auditor và risk decomposer. Claude Opus dùng được.

> Bước 6: Khởi động với /goal và /deepresearch

Trước khi phác thảo Program của riêng bạn, hãy dành 30 phút với hai Program mẫu đi kèm.

Đây là cách graph engineering ngừng là một khái niệm và bắt đầu thành trực giác.

Thử lệnh /goal này trong Slate:

```plaintext
/goal write a Python function that computes Fama-MacBeth cross sectional regression coefficients and verify it matches the empiricalfin package on 20 years of monthly return data
```

Bản dịch: /goal viết một hàm Python tính các hệ số hồi quy cắt ngang Fama-MacBeth và kiểm chứng nó khớp với package empiricalfin trên 20 năm dữ liệu lợi nhuận hàng tháng.

Quan sát graph phân bổ ra sao. Quan sát model chấm điểm kiểm tra công việc của model viết. Quan sát điều gì xảy ra khi lần thử đầu tiên thất bại.

Sau đó thử lệnh /deepresearch này:

```plaintext
/deepresearch what does the academic literature say about the profitability factor RMW versus the quality factor as defined by MSCI and how do they differ empirically from 2015 to 2026
```

Bản dịch: /deepresearch tài liệu học thuật nói gì về yếu tố lợi nhuận RMW so với yếu tố chất lượng theo định nghĩa của MSCI và chúng khác nhau về mặt thực nghiệm ra sao từ 2015 đến 2026.

Quan sát đợt phân bổ worker song song. Quan sát orchestrator tổng hợp.

Hai lần chạy này cho bạn mô hình tư duy cần thiết trước khi viết Program của riêng bạn.

> Bước 7: Phác thảo Program Đa Yếu Tố

Đây là bước quan trọng nhất. Bạn mô tả graph bằng tiếng Anh đơn giản và Slate phác thảo nó cùng bạn.

Gõ prompt chính xác này vào Slate:

```plaintext
draft me a program that runs seven multi-factor research agents in parallel:
market beta, size, value, momentum, profitability, investment, and low-volatility.
After all seven complete, run a validator, a regime auditor, a portfolio
constructor, and a risk decomposer in sequence. Use Claude Sonnet for the seven
factor agents and Claude Opus for validator, regime auditor, and risk decomposer.
Run the whole pipeline every 24 hours. Use file system as memory. Set a budget
of $30 per run. Enforce Newey-West t-stat above 2.5, bootstrap 10,000 iterations,
and reject any factor with in-sample versus out-of-sample Sharpe degradation
above 30 percent.
```

Bản dịch: phác thảo cho tôi một program chạy bảy agent nghiên cứu đa yếu tố song song: beta thị trường, quy mô, giá trị, momentum, lợi nhuận, đầu tư và biến động thấp. Sau khi cả bảy hoàn thành, chạy tuần tự một validator, một regime auditor, một portfolio constructor và một risk decomposer. Dùng Claude Sonnet cho bảy agent yếu tố và Claude Opus cho validator, regime auditor và risk decomposer. Chạy toàn bộ pipeline mỗi 24 giờ. Dùng hệ thống file làm bộ nhớ. Đặt ngân sách $30 mỗi lần chạy. Buộc thống kê t Newey-West trên 2.5, bootstrap 10,000 vòng lặp, và loại bỏ bất kỳ yếu tố nào có suy giảm Sharpe trong mẫu so với ngoài mẫu trên 30 phần trăm.

Slate không chỉ bắt đầu viết code. Nó đọc kỹ và đặt câu hỏi làm rõ.

![](image_12.jpg)

Nguồn dữ liệu nào. Cửa sổ backtest nào. Vũ trụ cổ phiếu nào. Bộ phân loại chế độ nào. Có dùng mặc định có thể ghi đè hay không.

Bạn trả lời bằng tiếng Anh đơn giản. Slate viết JavaScript.

> Bước 8: Xem lại sơ đồ Graph

Khi Slate đã phác thảo Program, nó hiển thị một sơ đồ của graph.

Bạn không đọc code để hiểu cái gì sẽ chạy. Bạn đang nhìn cấu trúc phối hợp.

Bảy node yếu tố chạy song song từ orchestrator. Một điểm đồng bộ. Bốn node phối hợp tuần tự. Một bước lưu trữ bền vững. Một node ngủ. Một vòng quay lại đầu.

Hãy đặt câu hỏi cho Slate về sơ đồ trước khi chạy bất cứ thứ gì:

- Tại sao validator chạy trên Opus?

- Điều gì xảy ra nếu agent momentum hết thời gian chờ?

- Trạng thái nào được lưu giữa các chu kỳ?

- Điều gì kích hoạt regime auditor loại bỏ một yếu tố?

Nếu bất kỳ câu trả lời nào làm bạn bất ngờ, hãy bảo Slate thay đổi graph.

> Bước 9: Lưu và chạy

Khi sơ đồ khớp với điều bạn muốn, bảo Slate commit Program vào một file. Sau đó chạy:

```bash
slate run multifactor-alpha.js
```

Ngay khoảnh khắc bạn nhấn enter, Slate khởi tạo graph. Bảy agent yếu tố kích hoạt song song.

Kỹ thuật đặc trưng chạy song song. Kiểm chứng chạy trên model mạnh hơn.

Lần chạy đầu tiên mất 15 đến 25 phút. Các lần chạy hàng ngày sau đó nhanh hơn vì file trạng thái đã giữ lịch sử.

> Bước 10: Đặt ngân sách

Trong Slate, gõ:

```plaintext
/budget $30/run
```

Bản dịch: /budget $30 mỗi lần chạy.

![](image_13.jpg)

Lệnh này giới hạn tổng chi tiêu mỗi lần chạy. Nếu một lần chạy tiến gần giới hạn, Slate báo lên trước khi tiếp tục.

> Bước 11: Debug khi nó hỏng

Program thật sẽ hỏng. Của tôi hỏng ba lần trong hai tuần đầu.

Agent giá trị bị chặn vì không diễn giải được bảng cân đối kế toán ngoài Mỹ. Tôi nói với Slate. Slate vá agent giá trị để thêm bước chuẩn hóa tiền tệ.

Agent momentum thỉnh thoảng trả về không tín hiệu nào sống sót trong các chế độ thù địch với momentum. Tôi nói với Slate. Slate thêm một phương án dự phòng mở rộng cửa sổ nhìn lại của momentum trong những chế độ đó.

Portfolio constructor đôi khi vi phạm tính trung lập ngành. Tôi nói với Slate. Slate thêm một bước chiếu (projection) để buộc tính trung lập trước khi ghi danh mục.

Bạn không đuổi theo stack trace. Bạn mô tả vấn đề cho Slate. Slate vá node.

---

### Phần 5: Điều thực sự xảy ra khi tôi chạy nó

Đây là phần tôi không ngờ tới.

Tôi mô tả graph cho Slate trong một đoạn. Slate kiểm tra các định danh model khả dụng trước, kích hoạt skill models, và chọn claude-sonnet-4.6 cho các agent nhanh và claude-opus-4.5 cho các giai đoạn phối hợp.

Sau đó Slate phác thảo toàn bộ Program trong một lượt. Không phải bản nháp thô. Toàn bộ JavaScript. Mười một node nối với nhau. Xây dựng yếu tố song song. Kiểm chứng tuần tự. Bộ nhớ chia sẻ trên hệ thống file với các thư mục chạy có dấu thời gian. Phân bổ ngân sách. Toàn bộ mọi thứ.

![](image_14.jpg)

Slate không chỉ viết code rồi biến mất. Nó quay lại với ba quyết định cụ thể muốn tôi xác nhận trước khi chúng tôi chạy nó.

![](image_15.jpg)

Quyết định 1: Model của portfolio constructor. Prompt phác thảo của tôi chỉ định Opus cho validator, regime auditor và risk decomposer, nhưng tôi không nêu model cho portfolio constructor. Slate mặc định chọn Opus vì giai đoạn này là công việc phân tích nặng, nhưng gắn cờ là có thể đổi nếu tôi muốn Sonnet.

Quyết định 2: Phiên bản model. Slate dùng Sonnet và Opus ổn định hiện tại (4.6 và 4.5) và đề nghị nâng lên phiên bản mới hơn nếu tôi thích.

Quyết định 3: Thực thi ngân sách. Cái này làm tôi bất ngờ. Slate nói rõ với tôi rằng giới hạn $30 mỗi lần chạy chỉ mang tính tư vấn, không phải công tắc ngắt cứng. Không có primitive đo chi phí thời gian thực, nên ngân sách được thực thi dưới dạng giới hạn đã nêu cộng chi tiêu tự báo cáo được cộng dồn và gắn cờ. Nếu tôi muốn hủy cứng giữa chừng, Slate đề nghị thiết kế nó một cách rõ ràng.

Lời lưu ý thứ ba đó là lý do tôi tin công cụ này. Hầu hết framework agent sẽ lặng lẽ giả vờ ngân sách được thực thi. Slate nói chính xác lớp thực thi nào nó thực sự có thể cung cấp.

Tôi xác nhận cả ba mặc định, đổi tên Program thành multifactor-research-pipeline và bảo Slate commit nó.

Sau đó tôi nhấn chạy.

![](image_16.jpg)

Bảy agent yếu tố kích hoạt ngay lập tức. Mỗi agent xuất hiện trong terminal với ID subagent và đồng hồ trạng thái riêng.

Slate xác nhận lần chạy bằng tiếng Anh đơn giản:

> "Nó đang chạy ở chế độ nền với tên multifactor-pipeline, bắt đầu với bảy agent yếu tố song song trên Sonnet, sau đó là chuỗi validator → regime → portfolio → risk trên Opus, với các mặc định (./research-memory, ngân sách $30, ba cổng kiểm tra, vòng lặp 24 giờ vĩnh viễn)."

Dòng duy nhất đó nắm bắt lý do graph thắng script.

Tôi không viết code phối hợp. Tôi không đuổi theo stack trace. Tôi không dán các API lại với nhau. Tôi mô tả graph bằng tiếng Anh đơn giản, trả lời ba câu hỏi thiết kế, và Slate xây dựng nó.

Mọi thứ đều có thể ghi đè khi khởi chạy. Khoảng thời gian, ngân sách, ngưỡng cổng, model, vị trí bộ nhớ, và giới hạn maxRuns nếu bạn không muốn graph chạy mãi mãi.

Đây là Program đầy đủ mà Slate viết cho tôi. Hãy nghiên cứu nó, nhưng đừng sao chép nguyên văn. Của bạn sẽ hơi khác tùy thuộc vào câu trả lời bạn đưa cho các câu hỏi làm rõ của Slate.

---

### Phần 6: Điều gì xảy ra mỗi 24 giờ

Lúc 3 giờ sáng giờ của bạn, graph thức dậy.

Bảy agent yếu tố kích hoạt song song. Mỗi agent kéo dữ liệu giá và cơ bản 24 giờ mới nhất. Cập nhật chuỗi thời gian yếu tố của nó. Bàn giao cho validator.

Validator chạy các kiểm định t Newey-West. Bootstrap 10,000 mẫu. Loại bỏ bất cứ thứ gì thất bại ngoài mẫu.

Bước này một mình loại bỏ khoảng 80 phần trăm những gì trông hứa hẹn trong lần backtest đầu tiên.

Regime auditor lấy những gì còn sống. Phân đoạn lịch sử bằng HMM. Tính lại Sharpe theo từng chế độ.

Một yếu tố chỉ hoạt động trong một chế độ không phải alpha. Nó là beta đối với chế độ đó, khoác áo alpha.

Portfolio constructor lấy các yếu tố còn sống. Xây dựng danh mục long-short với các ràng buộc trung lập được buộc chặt.

Risk decomposer lấy danh mục. Hồi quy nó theo tập yếu tố phong cách và vĩ mô rộng.

Nếu thống kê t của alpha dư trên 2.5, tín hiệu sống sót. Nếu không, ngày hôm đó được ghi là không có tín hiệu và graph ngủ đến ngày mai.

Mỗi sáng bạn thức dậy với một tin nhắn Slack. Hoặc bạn có một tín hiệu có thể giao dịch. Hoặc bạn có bằng chứng được ghi lại rằng hôm nay là nhiễu.

Cả hai kết quả đều hữu ích. Không kết quả nào yêu cầu bạn ngồi trước bàn phím.

Đây là hình dạng của một mô hình alpha đa yếu tố tự vận hành trong năm 2026.

![](image_17.jpg)

---

### Bản thiết kế

Nếu bạn không nhớ gì khác, hãy nhớ bảy bước này theo thứ tự.

1. Hiểu lộ trình tiến triển. Prompt trở thành loop. Loop trở thành swarm. Swarm trở thành graph.

2. Biết các yếu tố của bạn. Thị trường, quy mô, giá trị, momentum, lợi nhuận, đầu tư, biến động thấp. Bảy yếu tố. Mỗi yếu tố trở thành một node.

3. Thiết kế mười một node. Bảy agent yếu tố song song. Bốn agent phối hợp tuần tự. Vẽ graph trước khi viết một dòng code.

4. Dùng model khác nhau cho node khác nhau. Sonnet cho xây dựng yếu tố. Opus cho kiểm chứng và phân rã. Người làm không bao giờ kiểm chứng người làm.

5. Buộc các quy tắc cứng. Thống kê t Newey-West trên 2.5. Bootstrap 10,000 vòng lặp. Tính bền vững theo chế độ qua ba trạng thái HMM. Thống kê t alpha dư trên 2.5.

6. Khởi động với /goal và /deepresearch. Trực giác graph engineering đến từ việc quan sát graph, không phải đọc về chúng.

7. Để nó tích lũy. Tháng một là tìm bug. Tháng hai là tinh chỉnh yếu tố. Đến tháng ba, graph của bạn tạo ra tín hiệu bạn thực sự có thể giao dịch.

---

### Giờ hãy xây dựng nó

Cài Slate tối nay. Khởi động nó. Chạy /goal trên một câu hỏi quant thật. Chạy /deepresearch trên một yếu tố bạn tò mò.

Sau đó phác thảo Program của riêng bạn bằng prompt chính xác từ Bước 6. Xem lại sơ đồ. Chạy nó. Đặt ngân sách $30.

Đến giờ này tuần sau bạn sẽ có graph đa yếu tố tự vận hành đầu tiên.

Đến giờ này tháng sau bạn sẽ có tín hiệu giao dịch được đầu tiên sống sót qua cả mười một node.

Đó là thỏa thuận. Một cuối tuần thiết lập đổi lấy một hệ thống nghiên cứu tích lũy không bao giờ ngủ.

Giờ hãy xây dựng nó.

Nếu bạn bị kẹt ở bất kỳ phần nào của bản dựng, DM cho tôi tại đây.

Bạn có thể tìm Slate tại http://randomlabs.ai/rr.

Theo dõi [@wearerandomlabs](https://x.com/wearerandomlabs) nếu bạn muốn xem mọi khả năng họ ra mắt. /goal và /deepresearch là hai Program đầu tiên. Chúng sẽ không phải là cuối cùng.
