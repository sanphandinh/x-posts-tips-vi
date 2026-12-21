# Cẩm nang Graph Engineering hoàn chỉnh cho Claude Code

- **Tác giả:** Gyomei (@Gyome1_)
- **Thời gian:** 2026-07-23 15:53:02 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Gyome1_/status/2080214593301774344
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Hầu hết mọi người vẫn đang dùng Claude Code như một thực tập sinh cực kỳ đắt đỏ.

Họ giao cho nó một nhiệm vụ, chờ một câu trả lời, rồi tự quyết định thủ công việc gì sẽ xảy ra tiếp theo.

Nhưng những đội nhóm khai thác được nhiều đòn bẩy nhất từ AI đang xây dựng thứ gì đó gần giống một hệ thống phân tán nhỏ hơn.

[![Video](image_11.jpg)](https://x.com/Gyome1_/status/2080214593301774344)

*Video — bấm vào ảnh để xem trên X.*

Một agent xác định phạm vi vấn đề.
Năm agent rẻ hơn tìm kiếm song song.
Một script xác định (deterministic) loại bỏ các bản trùng lặp.
Ba agent hoài nghi cố phá vỡ các phát hiện.
Một model hàng đầu đưa ra phán quyết cuối cùng.

Đó là graph engineering.

---

### Trước khi bạn đọc tiếp:

Hãy bookmark hướng dẫn này để bạn có thể quay lại các mẫu graph khi bắt đầu xây dựng workflow Claude của riêng mình.

> Và hãy follow @Gyome1_ - tôi phân tích Claude Code, các AI agent, và những hệ thống biến một model thành một workflow kỹ thuật đáng tin cậy.

Tôi đã dành nhiều tuần mổ xẻ các kiến trúc agent thực tế, sơ đồ workflow và các mẫu production để dựng lại Graph Engineering thành một cẩm nang thực tế duy nhất.

---

Thay vì viết một prompt dài hơn, bạn thiết kế con đường mà thông tin đi qua hệ thống:

linear → fan-out → reduce → verify → synthesize

Mỗi agent trở thành một node với một công việc có giới hạn rõ ràng. Mỗi edge mang dữ liệu có cấu trúc. Router quyết định nhánh nào chạy. Verifier loại bỏ các đầu ra yếu. Loop tiếp tục cho đến khi graph không còn tìm thấy điều gì mới.

Sự thay đổi quan trọng là Claude Code không còn phải hành xử như một trí tuệ duy nhất xử lý một checklist khổng lồ nữa.

Nó có thể tạo ra code điều phối (orchestration), sinh ra một đội subagent chuyên biệt, định tuyến đầu ra của chúng qua các model khác nhau, và chỉ lắp ráp kết quả cuối cùng sau khi bằng chứng sống sót qua bước kiểm chứng.

![](image_02.jpg)

Các mẫu cơ bản không hề mới. Các kỹ sư phần mềm đã dùng DAG, pipeline, barrier, MapReduce và worker phân tán trong nhiều thập kỷ.

Điều thay đổi là thứ giờ đây nằm bên trong mỗi node.

Một node có thể tìm kiếm một repository, kiểm toán một cuộc migration, thách thức một quyết định kiến trúc, kiểm tra các test thất bại, hoặc tổng hợp năm mươi phát hiện độc lập thành một báo cáo có trích dẫn.

Hướng dẫn này phân tích toàn bộ hệ thống từ agent tuyến tính đơn giản nhất đến các graph hình kim cương, node router, hội đồng verifier đối kháng, loop hội tụ, phân tầng model, và các workflow động được tạo trực tiếp bên trong Claude Code.

Đến cuối bài, bạn sẽ có thể nhìn vào một nhiệm vụ lớn và ngừng hỏi: 
"Tôi nên viết prompt nào?"

---

### 1. GRAPH ENGINEERING BẮT ĐẦU TỪ HÓA ĐƠN

Graph engineering thường được giới thiệu như một cách để chạy nhiều agent hơn.

Cách đóng khung đó bỏ sót phần đắt đỏ.

Bạn có thể khởi chạy hai mươi agent Claude trên cùng một repository và nhận về hai mươi báo cáo chồng chéo, context lặp lại, các kết luận mâu thuẫn, và một hóa đơn API lớn hơn nhiều.

Một graph hữu ích kiểm soát nơi việc tính toán diễn ra, model nào xử lý mỗi quyết định, và các phát hiện chưa chắc chắn di chuyển qua workflow như thế nào.

Hãy tưởng tượng bạn yêu cầu Claude Code chuẩn bị một cuộc migration production:

![](image_03.jpg)

> Kiểm tra repository, tìm mọi dependency, đề xuất cuộc migration, xác định rủi ro, kiểm chứng kế hoạch, và viết bản brief cuối cùng.

Bên trong một prompt, việc này trở thành một quá trình dài và mờ đục. Claude tìm kiếm codebase, lưu các phát hiện trong context, thiết kế cuộc migration, tự review kế hoạch của mình, và tạo ra báo cáo cuối cùng.

Khi báo cáo thất bại, nguồn gốc của thất bại rất khó xác định. Claude có thể đã bỏ sót một file, hiểu sai một dependency, làm mất một chi tiết trước đó, hoặc chấp nhận một giả định yếu trong lúc kiểm chứng.

Mỗi giai đoạn cũng có thể chạy trên cùng một model đắt đỏ, ngay cả khi một phần nhiệm vụ chỉ liên quan đến việc trích xuất hoặc sắp xếp đơn giản.

Graph engineering mở workflow đó ra và cho mỗi quyết định một vị trí có thể nhìn thấy được.

Các nhánh kiểm tra chạy cùng lúc vì chúng dùng cùng một nhiệm vụ đã xác định phạm vi và không phụ thuộc vào đầu ra của nhau.

Các phát hiện của chúng gặp nhau tại một giai đoạn reduce, nơi các bản trùng lặp biến mất và bằng chứng được nén thành một tập dữ liệu nhỏ hơn.

Sau đó một router đọc mức độ nghiêm trọng. Các thay đổi thường quy đi qua một bước review nhẹ. Các phát hiện rủi ro cao nhận được phân tích sâu hơn từ nhiều reviewer độc lập trước khi đến model cuối cùng.

Kết quả là một workflow trong đó độ trễ, chi phí model, kích thước context và độ sâu kiểm chứng được kiểm soát thông qua cấu trúc của graph.

### Một node nên đưa ra một quyết định

Một node hữu ích có trách nhiệm có giới hạn rõ ràng.

> Tìm mọi lời gọi đến API đã bị deprecated.
> Phân loại mỗi rủi ro migration là thấp, trung bình hoặc cao.
> Kiểm tra kế hoạch rollback với các trường hợp thất bại.

Mỗi node cần một đầu vào rõ ràng, một đầu ra được định nghĩa, và một bề mặt quyết định giới hạn.

Một node vừa tìm kiếm repository, ước tính tác động kinh doanh, thiết kế bản sửa, vừa viết khuyến nghị thì vẫn chứa nhiều giai đoạn ẩn. Việc debug vẫn khó vì lý luận trung gian bị chôn bên trong một lần gọi model duy nhất.

Các ranh giới nhỏ hơn cho thấy bằng chứng đã đi vào hệ thống ở đâu và ý nghĩa của nó đã thay đổi ở đâu.

### Một edge nên mang bằng chứng

Một edge đại diện cho dữ liệu mà node tiếp theo cần.

Scanner có thể trả về một object có thể dự đoán được:

![](image_04.jpg)

```
{
  "file": "src/auth/session.ts",
  "lines": [84, 119],
  "dependency": "legacySessionClient",
  "confidence": 0.94,
  "evidence": "Both call sites depend on the deprecated refresh method."
}
```

> **Bản dịch:**
> {
>   "file": "src/auth/session.ts",
>   "lines": [84, 119],
>   "dependency": "legacySessionClient",
>   "confidence": 0.94,
>   "evidence": "Cả hai vị trí gọi đều phụ thuộc vào phương thức refresh đã bị deprecated."
> }

Risk classifier giờ nhận được cùng các trường cho mọi phát hiện. Nó có thể loại bỏ các kết quả không đầy đủ, nhóm các file liên quan, và định tuyến bằng chứng chưa chắc chắn vào một vòng review khác.

Schema làm giảm sự trôi dạt trong diễn giải giữa các node. Các đoạn văn tự do buộc mọi agent ở phía sau phải tái dựng ý nghĩa của agent trước. Qua nhiều giai đoạn, những mơ hồ nhỏ có thể làm thay đổi kết luận cuối cùng.

Đầu ra có cấu trúc giữ cho bằng chứng ổn định trong khi nó di chuyển qua graph.

---

### Một số node là code thông thường

Giả sử tám agent tìm kiếm trả về tám mươi phát hiện.

Workflow cần kết hợp các mảng, loại bỏ các phản hồi rỗng, xóa các bản trùng lặp, và sắp xếp các mục còn lại.

Các thao tác này có đáp án xác định:

```
const uniqueFindings = [
  ...new Map(
    results
      .flatMap(batch => batch ?? [])
      .map(item => [`${item.file}:${item.lines.join("-")}`, item])
  ).values()
];
```

> **Bản dịch:** Tạo danh sách các phát hiện duy nhất bằng cách làm phẳng các batch kết quả, dùng file và các dòng của mỗi mục làm khóa để loại bỏ trùng lặp, rồi lấy các giá trị còn lại.

Một phép biến đổi JavaScript xử lý việc này ngay lập tức và tạo ra cùng một đầu ra ở mọi lần chạy. Gửi cùng nhiệm vụ đó cho một model khác làm tăng chi phí token và tạo thêm một nơi mà bằng chứng có thể biến mất.

Các node model thuộc về tìm kiếm, phân loại, so sánh, review và tổng hợp. Code có thể xử lý validation, loại bỏ trùng lặp, sắp xếp, các quy tắc định tuyến rõ ràng, và các phép biến đổi có thể dự đoán khác.

Sự phân chia này trở thành nền tảng của graph.

Mỗi lần gọi model nên tương ứng với một quyết định thực sự cần đến phán đoán.

### 2. HÌNH KIM CƯƠNG: CÁCH CÁC GRAPH AGENT THỰC TẾ DI CHUYỂN CÔNG VIỆC

Hầu hết các graph agent nghiêm túc cuối cùng đều có cùng một hình dạng.

Một nhiệm vụ bắt đầu với một phạm vi dùng chung, tách ra cho nhiều worker độc lập, chờ đầu ra của chúng, nén bằng chứng, và chuyển kết quả vào một quyết định cuối cùng.

Hình dạng đó là hình kim cương.

![](image_05.jpg)

Phía bên trái là fan-out.

Điểm ở giữa nơi mọi nhánh gặp nhau là barrier.

Phía bên phải là fan-in.

Mẫu này xuất hiện ở khắp nơi một khi một nhiệm vụ trở nên quá lớn đối với một context window.

Một cuộc kiểm toán repository có thể tách theo hệ thống con. Một báo cáo thị trường có thể tách theo nguồn. Một nhiệm vụ nghiên cứu có thể tách theo giả thuyết. Một cuộc review migration có thể tách theo việc sử dụng API, thay đổi cơ sở dữ liệu, rủi ro triển khai và độ bao phủ test.

Mỗi worker nhận cùng một phạm vi với một nhiệm vụ hẹp hơn.

Sau đó graph chờ cho đến khi đủ bằng chứng hữu ích quay về.

### Fan-out nên tạo ra công việc độc lập

Một nhánh thuộc về fan-out khi nó có thể bắt đầu từ đầu vào dùng chung và tạo ra một kết quả hữu ích mà không cần đọc đầu ra của một nhánh khác.

Đối với một cuộc kiểm toán bảo mật, việc tách có thể trông như thế này:

![](image_06.jpg)

Claude Code có thể khởi chạy các lời gọi này đồng thời bằng một nguyên thủy barrier như parallel()

```
const findings = await parallel(
  checks.map(check => async () => {
    return agent({
      task: check.task,
      context: auditScope,
      schema: FINDING_SCHEMA
    });
  })
);
```

> **Bản dịch:** Chạy song song mọi kiểm tra; mỗi kiểm tra khởi chạy một agent với nhiệm vụ của nó, phạm vi kiểm toán dùng chung và schema phát hiện, rồi chờ tất cả các phát hiện.

Việc điều phối vẫn nằm trong JavaScript thông thường. Mỗi nhánh nhận một nhiệm vụ có giới hạn và trả về một object đã được validate.

Kết quả đến dưới dạng một tập hợp các đầu ra có thể được lọc, kiểm tra và chuyển sang giai đoạn tiếp theo.

Một fan-out lớn vẫn cần một lý do đằng sau mỗi nhánh.

Tách một nhiệm vụ mơ hồ thành mười hai agent gần như giống hệt nhau thường tạo ra các phát hiện lặp lại với cách diễn đạt hơi khác nhau. Tính song song hữu ích đến từ các nguồn, góc nhìn, vùng code hoặc giả thuyết khác biệt.

### Barrier tạo ra một điểm quyết định

Một barrier tạm dừng giai đoạn tiếp theo cho đến khi các nhánh yêu cầu đã hoàn thành.

Sự tạm dừng đó quan trọng vì một số quyết định phụ thuộc vào toàn bộ tập hợp.

Một node xếp hạng không thể xác định lỗ hổng quan trọng nhất trong khi một nửa repository vẫn đang được kiểm tra. Một model tổng hợp không thể viết một kế hoạch migration hoàn chỉnh trong khi cuộc review triển khai vẫn đang chạy.

Tại barrier, graph có cơ hội kiểm tra trạng thái của lần chạy:

```
const completed = findings.filter(Boolean);

if (completed.length < MIN_REQUIRED_RESULTS) {
  throw new Error("Insufficient audit coverage");
}
```

> **Bản dịch:**
> const completed = findings.filter(Boolean);
>
> if (completed.length < MIN_REQUIRED_RESULTS) {
>   throw new Error("Độ bao phủ kiểm toán không đủ");
> }

Đây là nơi các thất bại một phần trở nên nhìn thấy được.

Một worker có thể hết thời gian chờ, trả về dữ liệu sai định dạng, hoặc không tạo ra phát hiện nào. Lọc các giá trị null giữ cho lần chạy tiếp tục, nhưng các workflow production thường cần một chính sách rõ ràng hơn:

- cần bao nhiêu nhánh thành công;

- nhánh nào là bắt buộc;

- một node thất bại có nên thử lại hay không;

- kết quả cuối cùng có nên được đánh dấu là không đầy đủ hay không.

Do đó barrier là một phần của mô hình độ tin cậy, không chỉ là một cơ chế đồng bộ hóa.

### Reduce trước khi bạn tổng hợp

Sau fan-out, graph có thể nắm giữ hàng chục phát hiện chồng chéo.

Gửi tất cả chúng trực tiếp vào một model hàng đầu tạo ra một context lớn, lặp lại cùng một bằng chứng, và khiến các chi tiết quan trọng khó phân biệt hơn.

Giai đoạn reduce chuẩn bị bằng chứng.

Một phần việc giảm thiểu có thể diễn ra trong code:

```
const unique = deduplicateByKey(
  completed.flatMap(result => result.findings),
  finding => `${finding.file}:${finding.line}:${finding.type}`
);
```

> **Bản dịch:** Làm phẳng các phát hiện từ mọi kết quả đã hoàn thành và loại bỏ trùng lặp theo khóa gồm file, dòng và loại của mỗi phát hiện.

Lớp tiếp theo có thể cần đến phán đoán:

```
const curated = await agent({
  task: `
    Group related findings.
    Preserve all file and line references.
    Rank each group by operational impact.
    Return the strongest evidence for every conclusion.
  `,
  input: unique,
  schema: CURATED_FINDINGS_SCHEMA
});
```

> **Bản dịch:**
> const curated = await agent({
>   task: `
>     Nhóm các phát hiện liên quan.
>     Giữ lại mọi tham chiếu file và dòng.
>     Xếp hạng mỗi nhóm theo tác động vận hành.
>     Trả về bằng chứng mạnh nhất cho mỗi kết luận.
>   `,
>   input: unique,
>   schema: CURATED_FINDINGS_SCHEMA
> });

Việc reduce kiểm soát thứ gì đến được model cuối cùng.

Một reducer tốt loại bỏ sự lặp lại trong khi vẫn giữ lại bằng chứng. Một reducer quá mạnh tay có thể nén nhiều rủi ro khác biệt thành một bản tóm tắt mơ hồ và xóa mất các chi tiết cần thiết cho việc kiểm chứng.

Mẫu an toàn nhất giữ một liên kết giữa mỗi khẳng định đã reduce và các mục nguồn của nó.

```
{
  "risk": "Session refresh may fail after migration",
  "severity": "high",
  "sourceFindingIds": ["AUTH-04", "API-11", "TEST-07"],
  "evidence": [
    "Three services call the deprecated refresh method",
    "No fallback path exists",
    "Integration coverage is missing"
  ]
}
```

> **Bản dịch:**
> {
>   "risk": "Việc refresh session có thể thất bại sau migration",
>   "severity": "high",
>   "sourceFindingIds": ["AUTH-04", "API-11", "TEST-07"],
>   "evidence": [
>     "Ba service gọi phương thức refresh đã bị deprecated",
>     "Không tồn tại đường dự phòng nào",
>     "Thiếu độ bao phủ integration"
>   ]
> }

Giờ node tổng hợp nhận được một tập dữ liệu nhỏ hơn mà không mất khả năng truy vết.

### 3. ĐỘ TIN CẬY LÀ MỘT PHẦN CỦA GRAPH

Một graph có thể hoàn thành nhanh mà vẫn tạo ra một câu trả lời tệ.

Một khi nhiều agent bắt đầu tìm kiếm, phân loại và review cùng một nhiệm vụ, vấn đề chính trở thành việc kiểm soát.

Hệ thống cần các quy tắc để quyết định phát hiện nào xứng đáng với công việc sâu hơn, đầu ra nào nên bị loại bỏ, và khi nào workflow đã tìm kiếm đủ.

### Định tuyến theo rủi ro

Một node router đọc đầu ra có cấu trúc và chọn nhánh tiếp theo.

![](image_07.jpg)

Việc phân loại có thể đến từ một model, trong khi bản thân nhánh vẫn rõ ràng trong code.

```
const route =
  finding.severity === "high"
    ? runFullAudit(finding)
    : runQuickReview(finding);
```

> **Bản dịch:** Nếu mức độ nghiêm trọng của phát hiện là "high" thì chạy kiểm toán đầy đủ, ngược lại chạy review nhanh.

Điều này giữ cho việc review đắt đỏ tập trung quanh các phát hiện có tác động đáng kể.

Một router hữu ích dựa vào các trường mà graph có thể kiểm tra: mức độ nghiêm trọng, độ tin cậy, các hệ thống bị ảnh hưởng, mức phơi nhiễm tài chính, hoặc sự hiện diện của bằng chứng còn thiếu.

### Thêm kiểm chứng độc lập

Một agent tự review kết luận của chính mình mang cùng những giả định vào cả hai giai đoạn.

Một graph mạnh hơn gửi các phát hiện quan trọng đến nhiều reviewer với các nhiệm vụ khác nhau.

![](image_08.jpg)

Các reviewer không nên nhận chỉ thị cải thiện câu trả lời gốc. Nhiệm vụ của họ là tìm kiếm lý do vì sao nó có thể không đầy đủ hoặc sai.

Graph có thể yêu cầu sự đồng thuận trước khi một phát hiện được đi tiếp:

```
const accepted = votes.filter(vote => vote.approve).length >= 2;
```

> **Bản dịch:** Một phát hiện được chấp nhận khi có ít nhất hai phiếu phê duyệt.

### Cách ly các agent thay đổi code

Các agent viết code song song có thể can thiệp lẫn nhau khi chúng chỉnh sửa cùng một thư mục làm việc.

Một agent có thể ghi đè một file trong khi một agent khác vẫn đang đọc nó. Test có thể chạy trên một hỗn hợp các thay đổi không liên quan.

Git worktree cho mỗi nhánh một bản sao repository riêng của nó.

```
main repository
      │
      ├→ worktree/auth-fix
      ├→ worktree/db-migration
      └→ worktree/test-repair
```

> **Bản dịch:**
> repository chính
>       │
>       ├→ worktree/auth-fix
>       ├→ worktree/db-migration
>       └→ worktree/test-repair

Mỗi agent có thể sửa file và chạy test bên trong môi trường riêng của mình. Một node về sau so sánh các patch, kiểm tra xung đột, và chọn thứ nên được merge.

Điều này biến việc cách ly thành một phần của graph thay vì một bước dọn dẹp thủ công.

### Để việc khám phá hội tụ

Một số nhiệm vụ không thể hoàn thành trong một lượt.

Một cuộc kiểm toán repository có thể phát hiện một dependency trỏ tới một package khác. Package đó có thể tiết lộ một vị trí gọi khác. Graph cần một cách có kiểm soát để tiếp tục tìm kiếm mà không lặp lại mọi thứ nó đã thấy.

```
const seen = new Set();
let dryRounds = 0;

while (dryRounds < 2) {
  const findings = await discoverNext([...seen]);
  const fresh = findings.filter(item => !seen.has(item.id));

  fresh.forEach(item => seen.add(item.id));
  dryRounds = fresh.length === 0 ? dryRounds + 1 : 0;
}
```

> **Bản dịch:** Tiếp tục khám phá trong khi số vòng khô (không có phát hiện mới) vẫn dưới hai; mỗi vòng, chỉ giữ các phát hiện chưa từng thấy, thêm chúng vào tập đã thấy, và tăng số vòng khô khi không có gì mới, ngược lại đặt lại về 0.

Chi tiết quan trọng là loại bỏ trùng lặp so với mọi mục đã từng thấy trước đó.

Chỉ loại bỏ trùng lặp so với các phát hiện đã được xác nhận cho phép các mục bị loại bỏ hoặc chưa chắc chắn quay lại ở lượt tiếp theo và tiêu tốn cùng một công việc một lần nữa.

Loop dừng sau vài vòng khô, một ngân sách cố định, hoặc một số vòng lặp tối đa. Các graph production thường cần cả ba.

### Ghép model với node

Mỗi node không cần model mạnh nhất hiện có.

Trích xuất, phân loại cơ bản và các tìm kiếm hẹp thường có thể chạy trên một tầng nhanh hơn. Review kiến trúc, kiểm chứng đối kháng và tổng hợp cuối cùng có thể biện minh cho một model mạnh hơn.

![](image_09.jpg)

Phân tầng model trở thành một thuộc tính khác của graph.

Ngân sách được quyết định bởi số node chạy, tần suất loop lặp lại, lượng context đi qua mỗi edge, và model nào xử lý mỗi giai đoạn.

Một graph với hai mươi lời gọi tìm kiếm rẻ vẫn có thể tốn kém hơn một lời gọi mạnh duy nhất. Kiến trúc cần một ngân sách token trước khi nó cần thêm một nhánh.

### Biết khi nào ngừng vẽ

Các nhiệm vụ nhỏ hiếm khi cần router, hội đồng bỏ phiếu, worktree và loop hội tụ.

Chi phí phụ trội của graph bao gồm code điều phối, schema, các lần thử lại, logging, lưu trữ trung gian, và nhiều trạng thái thất bại hơn để debug.

Một workflow tuyến tính thường là đủ khi một model có thể nắm giữ context liên quan, nhiệm vụ có ít nhánh độc lập, và chi phí của một câu trả lời sai là thấp.

Graph engineering trở nên hữu ích khi nhiệm vụ có thêm công việc song song, các quyết định đắt đỏ, các tập bằng chứng lớn, hoặc các yêu cầu kiểm chứng đáng kể.

Workflow hoàn chỉnh cuối cùng có thể trông như thế này:

![](image_10.jpg)

Giá trị đến từ việc làm cho sự di chuyển của công việc trở nên nhìn thấy được.

Mỗi node có một trách nhiệm giới hạn. Mỗi edge mang bằng chứng có cấu trúc. Mỗi nhánh có một lý do để tồn tại. Mỗi loop có một điều kiện dừng.

Tại điểm đó, Claude Code không còn xử lý một chỉ thị dài duy nhất nữa.

Nó đang thực thi một hệ thống đã được thiết kế kỹ thuật.
