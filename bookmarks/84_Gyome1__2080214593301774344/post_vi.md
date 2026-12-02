# Cẩm nang Graph Engineering đầy đủ cho Claude Code

- **Tác giả:** Gyomei (@Gyome1_)
- **Thời gian:** 2026-07-23 15:53:02 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/Gyome1_/status/2080214593301774344
- **ID:** 2080214593301774344
- **Tương tác (lúc tải):** likes: 567, reposts: 73, replies: 7, quotes: 33, bookmarks: 1,490, impressions: 320,301
- **Loại:** X Article
- **Tiêu đề gốc:** The complete Graph Engineering playbook for Claude Code
- **Tiêu đề dịch:** Cẩm nang Graph Engineering đầy đủ cho Claude Code
- **Bookmark #:** 84/99
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc tiếng Anh. Giữ nguyên thuật ngữ kỹ thuật (fan-out, fan-in, barrier, reduce, router, worktree, DAG, MapReduce). 11 khối mã do API trả trong `article.entities.code` (không nằm trong `plain_text`) được chép nguyên theo thứ tự API, không suy diễn vị trí trong bài — giống `post.md`. Bài có video đi kèm (dưới 50MB, đã lưu).


## Text đi kèm bài post

https://t.co/XZPxfRnaCv

## Nội dung bài (bản dịch đầy đủ)

Hầu hết người ta vẫn đang dùng Claude Code như một thực tập sinh rất đắt.
Họ giao nó một task, đợi một câu trả lời, rồi tự quyết điều gì xảy ra tiếp.
Nhưng những đội đang lấy được nhiều đòn bẩy nhất từ AI đang xây thứ gì đó gần với một hệ phân tán nhỏ.

Một agent khoanh phạm vi vấn đề.
Năm agent rẻ hơn tìm kiếm song song.
Một script tất định gỡ các bản trùng.
Ba agent hoài nghi cố phá các phát hiện.
Một model hạng cao đưa ra phán quyết cuối.
Đó là graph engineering.

Trước khi bạn đọc tiếp:
Hãy bookmark hướng dẫn này để bạn có thể quay lại các mô hình graph khi bắt đầu xây các workflow Claude của riêng mình.
Và follow @Gyome1_ — tôi tách Claude Code, AI agent, và các hệ thống biến một model thành một workflow kỹ thuật tin cậy.
Tôi đã dành nhiều tuần mổ xẻ các kiến trúc agent thật, sơ đồ workflow, và các mô hình production để dựng lại Graph Engineering thành một cẩm nang thực hành.

Thay vì viết một prompt dài hơn, bạn thiết kế con đường thông tin đi xuyên hệ thống:
tuyến tính → tỏa ra (fan-out) → thu giảm (reduce) → xác minh → tổng hợp
Mỗi agent trở thành một nút với một việc bị giới hạn. Mỗi cạnh mang dữ liệu có cấu trúc. Router quyết định nhánh nào chạy. Verifier từ chối đầu ra yếu. Vòng lặp tiếp tục cho tới khi graph không còn tìm thấy gì mới.
Sự chuyển mình quan trọng là Claude Code không còn phải hành xử như một trí tuệ duy nhất đi hết một danh sách kiểm khổng lồ.
Nó có thể sinh mã điều phối, đẻ ra một đội subagent chuyên biệt, định tuyến đầu ra của chúng qua các model khác nhau, và lắp kết quả cuối chỉ sau khi bằng chứng sống sót qua xác minh.

Các mô hình cơ bản không mới. Kỹ sư phần mềm đã dùng DAG, pipeline, barrier, MapReduce, và worker phân tán suốt nhiều thập kỷ.
Điều đổi là thứ giờ ngồi bên trong mỗi nút.
Một nút có thể tìm trong một repository, kiểm một lần migration, thách thức một quyết định kiến trúc, soi các thất bại của test, hoặc tổng hợp năm mươi phát hiện độc lập thành một báo cáo có trích dẫn.
Hướng dẫn này tách toàn bộ hệ thống từ agent tuyến tính giản nhất tới graph kim cương, nút router, hội đồng verifier đối nghịch, vòng lặp hội tụ, phân tầng model, và các workflow động được sinh trực tiếp bên trong Claude Code.
Tới cuối bài, bạn sẽ nhìn một task lớn và thôi hỏi:
“Tôi nên viết prompt nào?”

1. GRAPH ENGINEERING BẮT ĐẦU TỪ HÓA ĐƠN
Graph engineering thường được trình bày như một cách chạy nhiều agent hơn.
Cách đóng khung đó bỏ sót phần đắt.
Bạn có thể phóng hai mươi Claude agent vào cùng một repository và nhận hai mươi báo cáo chồng lên nhau, ngữ cảnh lặp, kết luận xung đột, và một hóa đơn API lớn hơn nhiều.
Một graph hữu ích kiểm soát việc tính toán xảy ra ở đâu, model nào xử lý mỗi quyết định, và các phát hiện chưa chắc chắn đi xuyên workflow thế nào.
Hãy tưởng tượng nhờ Claude Code chuẩn bị một lần migration production:

Kiểm repository, tìm mọi dependency, đề xuất migration, nhận diện rủi ro, xác minh kế hoạch, và viết bản brief cuối.
Bên trong một prompt, việc này trở thành một quá trình dài và mờ đục. Claude tìm trong codebase, lưu phát hiện trong ngữ cảnh, thiết kế migration, tự rà kế hoạch của mình, và sản xuất báo cáo cuối.
Khi báo cáo thất bại, nguồn của thất bại khó định vị. Claude có thể đã bỏ sót một file, hiểu sai một dependency, mất một chi tiết trước đó, hoặc chấp nhận một giả định yếu trong lúc xác minh.
Mỗi giai đoạn cũng có thể chạy trên cùng một model đắt, ngay cả khi các phần của task chỉ là trích xuất hoặc sắp xếp giản.
Graph engineering mở workflow đó ra và cho mọi quyết định một chỗ nhìn thấy được.
Các nhánh kiểm chạy cùng lúc vì chúng dùng cùng một task đã được khoanh và không phụ thuộc vào đầu ra của nhau.
Các phát hiện của chúng gặp nhau ở giai đoạn reduce, nơi các bản trùng biến mất và bằng chứng được nén thành một tập dữ liệu nhỏ hơn.
Một router rồi đọc mức nghiêm trọng. Các thay đổi thường được đi qua một lượt rà nhẹ. Các phát hiện rủi ro cao nhận phân tích sâu hơn từ vài reviewer độc lập trước khi tới model cuối.
Kết quả là một workflow nơi độ trễ, chi phí model, kích thước ngữ cảnh, và độ sâu xác minh được kiểm soát thông qua cấu trúc của graph.
Một nút nên đưa ra một quyết định
Một nút hữu ích có trách nhiệm bị giới hạn.
Tìm mọi lời gọi tới API đã bị deprecated.
Phân loại mỗi rủi ro migration thành thấp, trung bình, hoặc cao.
Thử kế hoạch rollback cho các trường hợp thất bại.
Mỗi nút cần một đầu vào rõ, một đầu ra được định nghĩa, và một bề mặt quyết định hạn chế.
Một nút vừa tìm trong repository, vừa ước lượng tác động kinh doanh, vừa thiết kế bản sửa, vừa viết khuyến nghị, vẫn chứa vài giai đoạn ẩn. Việc gỡ lỗi vẫn khó vì lập luận trung gian bị chôn bên trong một lời gọi model.
Các ranh giới nhỏ hơn tiết lộ bằng chứng đã vào hệ thống ở đâu và nghĩa của nó đã đổi ở đâu.
Một cạnh nên mang bằng chứng
Một cạnh biểu diễn dữ liệu mà nút tiếp theo cần.
Bộ quét có thể trả về một đối tượng đoán trước được:


Bộ phân loại rủi ro giờ nhận cùng các trường cho mọi phát hiện. Nó có thể từ chối kết quả thiếu, nhóm các file liên quan, và định tuyến bằng chứng chưa chắc vào một lượt rà khác.
Schema giảm trôi diễn giải giữa các nút. Các đoạn văn tự do buộc mọi agent phía sau phải dựng lại ý nghĩa của agent trước. Qua vài giai đoạn, những chỗ mơ hồ nhỏ có thể làm lệch kết luận cuối.
Đầu ra có cấu trúc giữ bằng chứng ổn định trong lúc nó đi xuyên graph.

Một số nút là mã thông thường
Giả sử tám agent tìm kiếm trả về tám mươi phát hiện.
Workflow cần gộp các mảng, bỏ các phản hồi trống, gỡ trùng, và sắp các mục còn lại.
Những thao tác này có câu trả lời tất định:

Một phép biến đổi JavaScript xử lý việc này tức thì và cho cùng đầu ra mỗi lần chạy. Gửi cùng task đó tới một model khác thêm chi phí token và tạo thêm một chỗ nơi bằng chứng có thể biến mất.
Các nút model thuộc về quanh tìm kiếm, phân loại, so sánh, rà soát, và tổng hợp. Mã có thể xử lý kiểm hợp lệ, gỡ trùng, sắp xếp, các quy tắc định tuyến tường minh, và các phép biến đổi đoán trước được khác.
Sự phân chia này trở thành nền tảng của graph.
Mọi lời gọi model nên tương ứng với một quyết định thực sự cần sự phán đoán.
2. KIM CƯƠNG: CÁCH CÁC GRAPH AGENT THẬT DI CHUYỂN CÔNG VIỆC
Hầu hết các graph agent nghiêm túc cuối cùng đều lấy cùng một hình.
Một task bắt đầu với một phạm vi dùng chung, tách ra trên vài worker độc lập, chờ đầu ra của chúng, nén bằng chứng, và đưa kết quả vào một quyết định cuối.
Hình đó là kim cương (diamond).

Phía trái là fan-out.
Điểm giữa nơi mọi nhánh gặp nhau là barrier.
Phía phải là fan-in.
Mô hình này xuất hiện ở khắp nơi một khi một task trở nên quá lớn cho một cửa sổ ngữ cảnh.
Một cuộc kiểm repository có thể tách theo hệ thống con. Một báo cáo thị trường có thể tách theo nguồn. Một task nghiên cứu có thể tách theo giả thuyết. Một lượt rà migration có thể tách trên việc dùng API, thay đổi cơ sở dữ liệu, rủi ro triển khai, và độ phủ test.
Mỗi worker nhận cùng phạm vi với một nhiệm vụ hẹp hơn.
Graph rồi chờ cho tới khi đủ bằng chứng hữu ích đã về.
Fan-out nên tạo công việc độc lập
Một nhánh thuộc về fan-out khi nó có thể bắt đầu từ đầu vào dùng chung và tạo ra một kết quả hữu ích mà không cần đọc đầu ra của một nhánh khác.
Với một cuộc kiểm bảo mật, sự tách có thể trông như thế này:

Claude Code có thể phóng các lời gọi này đồng thời với một primitive barrier như `parallel()`

Phần điều phối ở lại trong JavaScript thông thường. Mỗi nhánh nhận một task bị giới hạn và trả về một đối tượng đã được kiểm hợp lệ.
Kết quả tới như một tập hợp đầu ra có thể được lọc, soi, và đưa vào giai đoạn tiếp.
Một fan-out lớn vẫn cần một lý do đằng sau mỗi nhánh.
Tách một nhiệm vụ mơ hồ thành mười hai agent gần như giống hệt thường tạo ra các phát hiện lặp với cách diễn đạt hơi khác. Tính song song hữu ích tới từ các nguồn, góc nhìn, vùng mã, hoặc giả thuyết khác biệt.
Barrier tạo một điểm quyết định
Một barrier tạm dừng giai đoạn tiếp theo cho tới khi các nhánh bắt buộc đã hoàn tất.
Khoảng dừng đó quan trọng vì một số quyết định phụ thuộc vào cả tập hợp.
Một nút xếp hạng không thể nhận diện lỗ hổng quan trọng nhất trong lúc nửa repository vẫn đang được kiểm. Một model tổng hợp không thể viết một kế hoạch migration đầy đủ trong lúc lượt rà triển khai vẫn đang chạy.
Ở barrier, graph có cơ hội soi trạng thái của lần chạy:

Đây là nơi các thất bại từng phần trở nên nhìn thấy được.
Một worker có thể hết giờ, trả dữ liệu lệch dạng, hoặc không tạo ra phát hiện nào. Lọc các giá trị null giữ lần chạy tiếp tục, nhưng các workflow production thường cần một chính sách rõ hơn:
bao nhiêu nhánh thành công là bắt buộc;
nhánh nào là bắt buộc;
liệu một nút thất bại có nên thử lại;
liệu kết quả cuối có nên được đánh dấu là chưa đầy đủ.
Barrier vì vậy là một phần của mô hình độ tin cậy, không chỉ là một cơ chế đồng bộ.
Reduce trước khi bạn tổng hợp
Sau fan-out, graph có thể giữ hàng tá phát hiện chồng lên nhau.
Đưa tất cả chúng thẳng vào một model hạng cao tạo ra một ngữ cảnh lớn, lặp lại cùng bằng chứng, và làm các chi tiết quan trọng khó phân biệt hơn.
Giai đoạn reduce chuẩn bị bằng chứng.
Một phần việc reduce có thể xảy ra trong mã:

Lớp tiếp theo có thể cần sự phán đoán:

Việc reduce kiểm soát thứ gì tới được model cuối.
Một reducer tốt gỡ sự lặp trong khi giữ bằng chứng. Một reducer hung hãn có thể nén vài rủi ro khác biệt thành một tóm tắt mơ hồ và xóa các chi tiết cần cho xác minh.
Mô hình an toàn nhất giữ một liên kết giữa mỗi khẳng định đã được reduce và các mục nguồn của nó.

Giờ nút tổng hợp nhận một tập dữ liệu nhỏ hơn mà không mất khả năng truy vết.
3. ĐỘ TIN CẬY LÀ MỘT PHẦN CỦA GRAPH
Một graph có thể kết thúc nhanh và vẫn tạo ra một câu trả lời xấu.
Một khi vài agent bắt đầu tìm, phân loại, và rà cùng một task, vấn đề chính trở thành kiểm soát.
Hệ thống cần các quy tắc để quyết định phát hiện nào đáng được làm sâu hơn, đầu ra nào nên bị từ chối, và khi nào workflow đã tìm đủ.
Định tuyến theo rủi ro
Một nút router đọc đầu ra có cấu trúc và chọn nhánh tiếp theo.

Việc phân loại có thể tới từ một model, trong khi bản thân nhánh ở lại tường minh trong mã.

Điều này giữ việc rà đắt tập trung quanh các phát hiện có tác động có ý nghĩa.
Một router hữu ích dựa trên các trường mà graph có thể soi: mức nghiêm trọng, độ tin cậy, các hệ thống bị ảnh hưởng, mức lộ diện tài chính, hoặc sự hiện diện của bằng chứng bị thiếu.
Thêm xác minh độc lập
Một agent tự rà kết luận của chính nó mang cùng các giả định vào cả hai giai đoạn.
Một graph mạnh hơn gửi các phát hiện quan trọng tới vài reviewer với các nhiệm vụ khác nhau.

Các reviewer không nên nhận chỉ dẫn để cải thiện câu trả lời gốc. Nhiệm vụ của họ là tìm lý do nó có thể chưa đầy đủ hoặc sai.
Graph có thể yêu cầu sự đồng thuận trước khi một phát hiện đi tiếp:

Cách ly các agent thay đổi mã
Các agent coding song song có thể can thiệp vào nhau khi chúng sửa cùng một thư mục làm việc.
Một agent có thể ghi đè một file trong lúc agent khác vẫn đang đọc nó. Các test có thể chạy trên một hỗn hợp các thay đổi không liên quan.
Git worktree cho mỗi nhánh một bản sao riêng của repository.

Mỗi agent có thể sửa file và chạy test bên trong môi trường của riêng nó. Một nút sau đó so các bản vá, kiểm xung đột, và chọn thứ gì nên được merge.
Điều này biến sự cách ly thành một phần của graph chứ không phải một bước dọn dẹp thủ công.
Để khám phá hội tụ
Một số task không thể hoàn tất trong một lượt.
Một cuộc kiểm repository có thể lật ra một dependency chỉ tới một gói khác. Gói đó có thể tiết lộ một call site khác. Graph cần một cách có kiểm soát để tiếp tục tìm mà không lặp lại mọi thứ nó đã thấy.

Chi tiết quan trọng là gỡ trùng so với mọi mục đã thấy trước đó.
Chỉ gỡ trùng so với các phát hiện đã được xác nhận cho phép các mục bị từ chối hoặc chưa chắc quay lại ở lượt sau và tiêu thụ lại cùng một khối việc.
Vòng lặp dừng sau vài vòng khô, một ngân sách cố định, hoặc một số vòng lặp tối đa. Các graph production thường cần cả ba.
Khớp model với nút
Không phải mọi nút đều cần model mạnh nhất hiện có.
Trích xuất, phân loại cơ bản, và các tìm kiếm hẹp thường có thể chạy trên một tầng nhanh hơn. Rà kiến trúc, xác minh đối nghịch, và tổng hợp cuối có thể biện minh cho một model mạnh hơn.

Phân tầng model trở thành một thuộc tính khác của graph.
Ngân sách được quyết định bởi bao nhiêu nút chạy, vòng lặp lặp lại bao nhiêu lần, bao nhiêu ngữ cảnh đi qua mỗi cạnh, và model nào xử lý mỗi giai đoạn.
Một graph với hai mươi lời gọi tìm kiếm rẻ vẫn có thể đắt hơn một lời gọi mạnh. Kiến trúc cần một ngân sách token trước khi cần thêm một nhánh nữa.
Biết khi nào nên dừng vẽ
Các task nhỏ hiếm khi cần router, hội đồng bỏ phiếu, worktree, và vòng lặp hội tụ.
Phụ phí của graph gồm mã điều phối, schema, thử lại, ghi nhật ký, lưu trữ trung gian, và nhiều trạng thái thất bại hơn để gỡ lỗi.
Một workflow tuyến tính thường đủ khi một model có thể giữ ngữ cảnh liên quan, task có ít nhánh độc lập, và cái giá của một câu trả lời sai thì thấp.
Graph engineering trở nên hữu ích khi task có thêm công việc song song, các quyết định đắt, các tập bằng chứng lớn, hoặc các yêu cầu xác minh có ý nghĩa.
Workflow hoàn chỉnh cuối cùng có thể trông như thế này:

Giá trị tới từ việc làm sự di chuyển của công việc nhìn thấy được.
Mỗi nút có một trách nhiệm hạn chế. Mỗi cạnh mang bằng chứng có cấu trúc. Mỗi nhánh có một lý do để tồn tại. Mỗi vòng lặp có một điều kiện dừng.
Tới điểm đó, Claude Code không còn đang đi hết một chỉ dẫn dài.
Nó đang thực thi một hệ thống được thiết kế kỹ thuật.

## Khối code / prompt (API trả về trong `article.entities.code`, không nằm trong `plain_text`)

Các khối dưới đây do API trả riêng; chúng không xuất hiện trong `plain_text`, nên được chép nguyên văn theo thứ tự API trả về, không suy diễn vị trí trong bài. Mã giữ nguyên, không dịch.

### Khối 1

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

### Khối 2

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

### Khối 3

```
const uniqueFindings = [
  ...new Map(
    results
      .flatMap(batch => batch ?? [])
      .map(item => [`${item.file}:${item.lines.join("-")}`, item])
  ).values()
];
```

### Khối 4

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

### Khối 5

```
const completed = findings.filter(Boolean);

if (completed.length < MIN_REQUIRED_RESULTS) {
  throw new Error("Insufficient audit coverage");
}
```

### Khối 6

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

### Khối 7

```
main repository
      │
      ├→ worktree/auth-fix
      ├→ worktree/db-migration
      └→ worktree/test-repair
```

### Khối 8

```
const unique = deduplicateByKey(
  completed.flatMap(result => result.findings),
  finding => `${finding.file}:${finding.line}:${finding.type}`
);
```

### Khối 9

```
const accepted = votes.filter(vote => vote.approve).length >= 2;
```

### Khối 10

```
const route =
  finding.severity === "high"
    ? runFullAudit(finding)
    : runQuickReview(finding);
```

### Khối 11

```
{
  "file": "src/auth/session.ts",
  "lines": [84, 119],
  "dependency": "legacySessionClient",
  "confidence": 0.94,
  "evidence": "Both call sites depend on the deprecated refresh method."
}
```

## Ảnh

- `image_01.jpg` — cover, 1983x793, nguồn: https://pbs.twimg.com/media/HN5nN_JWgAADlpx?format=jpg&name=orig
- `image_02.png` — article media, 2072x900, nguồn: https://pbs.twimg.com/media/HN5nkeZXwAA5FIm?format=png&name=orig
- `image_03.jpg` — article media, 1448x1086, nguồn: https://pbs.twimg.com/media/HN5foK-WIAAL4kt?format=jpg&name=orig
- `image_04.jpg` — article media, 1681x936, nguồn: https://pbs.twimg.com/media/HN5nCGVWkAEFLPr?format=jpg&name=orig
- `image_05.jpg` — article media, 1690x931, nguồn: https://pbs.twimg.com/media/HN5k7tZXsAAH2_A?format=jpg&name=orig
- `image_06.jpg` — article media, 1690x931, nguồn: https://pbs.twimg.com/media/HN5jdl-X0AAizFy?format=jpg&name=orig
- `image_07.jpg` — article media, 1681x935, nguồn: https://pbs.twimg.com/media/HN5mVL1W8AAL0Qy?format=jpg&name=orig
- `image_08.jpg` — article media, 1681x936, nguồn: https://pbs.twimg.com/media/HN5npbZWAAArESq?format=jpg&name=orig
- `image_09.jpg` — article media, 1681x935, nguồn: https://pbs.twimg.com/media/HN5l49RXwAAZQqA?format=jpg&name=orig
- `image_10.jpg` — article media, 1690x931, nguồn: https://pbs.twimg.com/media/HN5kVHbWUAAqLRQ?format=jpg&name=orig

## Video

- `video_01.mp4` — video, 720x720, 32.0s, bitrate 1280000. Nguồn: https://video.twimg.com/amplify_video/2080213055313510400/vid/avc1/720x720/A8K6KRx8jrojKrRe.mp4
