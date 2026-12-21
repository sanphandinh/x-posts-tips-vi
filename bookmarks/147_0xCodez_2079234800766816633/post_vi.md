# Kỹ thuật đồ thị (Graph Engineering) với Claude: Lộ trình 14 bước từ số 0 đến kiến trúc sư đồ thị (Khóa học đầy đủ)

- **Tác giả:** Codez (@0xCodez)
- **Thời gian:** 2026-07-20 18:23:31 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/0xCodez/status/2079165300625330317
- **Loại:** quote-article

> Bài viết được @0xCodez chia sẻ lại (quote) ngày 2026-07-20 22:59:41 (Asia/Saigon): https://x.com/0xCodez/status/2079234800766816633

![Ảnh bìa](image_01.jpg)

Hầu hết những người thử xây một agent nhiều bước cuối cùng đều có một đường thẳng. Bước một, bước hai, bước ba — mỗi bước lịch sự chờ bước trước xong rồi mới bắt đầu.

9/10 người nhận ra rằng một nửa số bước đó chẳng cần phải chờ gì cả. [Người dịch: câu gốc có lẽ thiếu chữ "don't" — ý muốn nói 9/10 người không nhận ra điều này.]

Họ không định tuyến (route). Họ không rẽ nhánh. Họ không chạy song song. Họ chỉ xếp hàng — một cái đầu, một ngữ cảnh, một việc tại một thời điểm, cho đến khi cửa sổ ngữ cảnh đầy lên và agent quên mất mình đang làm gì.

> Theo dõi Substack của tôi để nhận thông tin AI mới nhất (alpha): movez.substack.com

Đây là lộ trình 14 bước biến đường thẳng một hàng đó thành một đồ thị: một đồ thị tỏa ra khắp một đội agent, tự kiểm chứng các phát hiện của chính nó, và hội tụ về một kết quả mà một agent đơn lẻ không bao giờ nắm giữ nổi.

![](image_02.jpg)

Đây là sự chuyển dịch mà không ai nói rõ. Một prompt là một câu. Một vòng lặp (loop) là một chu trình. Một harness là nền sàn mà agent đứng trên đó.

Nhưng hình dạng của chính công việc — cái gì chạy trước cái gì, cái gì có thể chạy cùng lúc, cái gì phải chờ mọi thứ khác — hình dạng đó là một đồ thị. Các nút (node) làm phần suy nghĩ. Các cạnh (edge) mang theo kết quả.

Claude Code đã ra mắt công cụ để xây trực tiếp những đồ thị này: dynamic workflows (quy trình động).

Claude viết một đoạn script điều phối JavaScript thuần, rồi sinh ra một đội subagent phối hợp với nhau để thực thi nó — và bản thân việc phối hợp tốn đúng 0 token của mô hình, vì nó là code, không phải một cuộc hội thoại.

---

### 01. Nút là công việc. Cạnh là thứ chảy qua.

Một đồ thị có đúng hai thứ, và phân biệt rõ chúng sẽ gỡ được phần lớn sự rối rắm. Một nút là một đơn vị công việc — một agent, một việc có giới hạn rõ ràng, một đầu vào và một đầu ra.

Một cạnh là một sự phụ thuộc: nó nói rằng đầu ra của nút này cấp cho đầu vào của nút kia. Không hơn.

![](image_03.jpg)

Sai lầm là coi "rồi sau đó" (and then) như một cạnh. "Tóm tắt file rồi sau đó cho tôi biết thời tiết" không có cạnh nào giữa hai việc — thời tiết không tiêu thụ bản tóm tắt.

Đó là hai nút rời nhau mà một script tuyến tính nối chuỗi lại một cách không cần thiết. Cạnh chỉ tồn tại khi dữ liệu thật sự di chuyển qua nó.

Hãy học cách hỏi, với mỗi "rồi sau đó" trong agent của bạn: bước tiếp theo có đọc đầu ra của bước trước không? Nếu không, thì không có cạnh, và việc chờ đợi là lãng phí.

```python
Draw it as boxes and arrows. A box is an agent() call. 
An arrow is a variable passed from one call’s return into another’s 
prompt. If you can’t draw the arrow - if no variable crosses - the two 
boxes are independent, and independence is the thing you’ll exploit 
for the rest of this course.

```

Bản dịch: Hãy vẽ nó thành các hộp và mũi tên. Một hộp là một lần gọi agent(). Một mũi tên là một biến được truyền từ giá trị trả về của lần gọi này vào prompt của lần gọi kia. Nếu bạn không vẽ được mũi tên — nếu không có biến nào đi qua — thì hai hộp độc lập với nhau, và sự độc lập chính là thứ bạn sẽ khai thác trong phần còn lại của khóa học này.

---

### 02. Script tuyến tính của bạn là một đồ thị suy biến

Khi bạn viết một agent theo kiểu "làm A, rồi B, rồi C, rồi D", bạn đã vẽ một đồ thị — một chuỗi duy nhất không rẽ nhánh. Mỗi nút có đúng một cạnh đi vào và một cạnh đi ra.

Nó chạy đúng. Nó cũng chạy chậm và mong manh, vì một chuỗi không có dự phòng: nếu C bị kẹt, D sẽ không bao giờ xảy ra, và công việc của A bị mắc kẹt ở thượng nguồn, không có đường đi đâu cả.

![](image_04.jpg)

Kỹ năng thật sự đầu tiên của kỹ thuật đồ thị là vẽ lại chuỗi đó. Lấy agent tuyến tính của bạn và, với mỗi mũi tên, hãy hỏi câu hỏi ở Bước 1.

Hầu hết các chuỗi có hai hoặc ba mũi tên không mang dữ liệu — chúng chỉ là thứ tự bạn tình cờ gõ ra. 

Cắt những mũi tên đó đi và chuỗi sụp xuống thành thứ gì đó rộng hơn: vài nút độc lập có thể chạy cùng lúc, cùng cấp dữ liệu cho một nút duy nhất cần tất cả chúng.

---

### 03. Cho mỗi nút một hợp đồng

Một nút mà bạn không suy luận được là một nút bạn không thể chạy song song. Cách sửa là một hợp đồng: đầu vào có giới hạn, đầu ra có giới hạn, đúng một công việc.

Đầu vào là bất cứ thứ gì nút đó đọc — được truyền vào tường minh, không bao giờ giả định từ một cửa sổ dùng chung. Đầu ra là một hình dạng đã định nghĩa, lý tưởng nhất là được kiểm chứng (validate), để nút tiếp theo có thể tiêu thụ nó mà không phải đoán.

![](image_05.jpg)

Trong một workflow, hợp đồng này được thực thi bằng một schema. Khi bạn đưa cho Claude một lần gọi agent() kèm JSON schema, subagent mà Claude sinh ra buộc phải trả về dữ liệu có cấu trúc đã được kiểm chứng — việc kiểm chứng diễn ra ở tầng gọi công cụ (tool-call layer), nên Claude sẽ thử lại khi không khớp, thay vì đưa cho bạn văn bản tự do mà bạn phải tự phân tích và cầu nguyện.

Đây là khác biệt giữa một nút mà Claude có thể nối vào đồ thị và một nút chỉ hoạt động khi có con người đọc đầu ra của nó.

```python
// A node with a real contract: bounded in, validated out, one job.
const ITEM = {
  type: 'object', additionalProperties: false,
  properties: {
    title:   { type: 'string' },
    url:     { type: 'string' },
    impact:  { type: 'string', enum: ['high', 'medium', 'low'] },
  },
  required: ['title', 'url', 'impact'],
};

const result = await agent(source.prompt, {
  label:  `research:${source.key}`,
  schema: ITEM,           // forces validated structured output
  agentType: 'general-purpose',
});
// result is now a shape the next node can trust — not free text.
```

Bản dịch các chú thích trong code: "Một nút có hợp đồng thật: đầu vào có giới hạn, đầu ra được kiểm chứng, một công việc duy nhất." / "buộc đầu ra có cấu trúc đã được kiểm chứng" / "result giờ là một hình dạng mà nút tiếp theo có thể tin tưởng — không phải văn bản tự do."

---

### 04. Coi cạnh như một hợp đồng dữ liệu

Một cạnh không chỉ là "B đến sau A". Nó là một lời hứa về thứ đi qua: A tạo ra hình dạng này, và B được xây để tiêu thụ hình dạng này. Khi bạn đặt tên cạnh theo dữ liệu của nó — chứ không theo thứ tự của nó — hai việc trở nên dễ hơn.

![](image_06.jpg)

Bạn thấy ngay cạnh đó có thật hay không (dữ liệu có thật sự di chuyển không?), và bạn có thể thay nút ở bất kỳ đầu nào mà không phá vỡ đồ thị, miễn là hình dạng vẫn giữ nguyên.

Trong thực tế, cạnh sống trong JavaScript thuần. Bước reduce giữa fan-out (tỏa ra) và synthesis (tổng hợp) — làm phẳng (flatten), khử trùng lặp (dedupe), lọc (filter) — chỉ là code thao tác trên các hình dạng mà các nút của bạn trả về.

Không cần agent. Một trong những thắng lợi thầm lặng của tư duy đồ thị: một lượng lớn thứ mà mọi người đốt token mô hình vào thực ra là một cạnh, và các cạnh thì miễn phí.

```python
The temptation is to spawn an agent to “combine the results.” Resist 
it. If combining means flatten-and-dedupe, that’s results.flatMap(...) 
and a Set — deterministic, instant, zero tokens. Save agents for 
judgment, not for plumbing. A graph where every edge is an agent is a 
graph paying rent on its own wiring.

```

Bản dịch: Cám dỗ là sinh ra một agent để "kết hợp các kết quả". Hãy cưỡng lại. Nếu kết hợp nghĩa là làm phẳng-và-khử-trùng-lặp, thì đó là results.flatMap(...) và một Set — tất định, tức thì, 0 token. Hãy để dành agent cho việc phán đoán, không phải cho việc nối ống. Một đồ thị mà mỗi cạnh là một agent là một đồ thị đang trả tiền thuê cho chính hệ thống dây của mình.

---

### 05. Tỏa ra (fan out) với parallel()

Đây là nước đi chi trả cho mọi thứ. Khi bạn có N nút độc lập — N nguồn cần kiểm tra, N file cần rà soát, N tuyến đường (route) cần kiểm toán — bạn không nối chuỗi chúng.

Bạn bảo Claude tỏa chúng ra và chạy tất cả cùng lúc. Trong một workflow, đó là parallel(): Claude nhận một mảng các thunk và sinh một subagent cho mỗi thunk, tất cả thực thi đồng thời, rồi trả lại cho bạn mảng kết quả.

![](image_07.jpg)

Hai chi tiết làm cho nó vững chắc. Thứ nhất, parallel() là một rào chắn (barrier) — nó chờ mọi thunk trước khi trả về, nên giai đoạn tiếp theo thấy toàn bộ tập hợp. Thứ hai, một thunk ném lỗi sẽ giải quyết thành null thay vì từ chối (reject) toàn bộ lô, nên một agent chập chờn không thể đánh chìm cả lần chạy.

Luôn .filter(Boolean) các kết quả. Mức đồng thời được giới hạn quanh số lõi của bạn và phần thừa sẽ xếp hàng, nên bạn có thể truyền vào một trăm thunk và tất cả sẽ hoàn thành — chỉ là vài cái một lúc.

```python
phase('Research');

// Nine sources, nine agents, all at once.
const raw = await parallel(
  SOURCES.map((s) => () =>
    agent(s.prompt, {
      label: `research:${s.key}`,
      phase: 'Research',
      schema: ITEM_SCHEMA,     // each node returns validated JSON
      agentType: 'general-purpose',
    }),
  ),
);

const collected = raw.filter(Boolean);  // drop the nulls from failed agents
```

Bản dịch các chú thích trong code: "Chín nguồn, chín agent, tất cả cùng lúc." / "mỗi nút trả về JSON đã được kiểm chứng" / "loại bỏ các giá trị null từ những agent thất bại".

Việc tỏa ra sống trong code Claude đã viết, không phải trong một cuộc hội thoại của mô hình. Ngữ cảnh của chính Claude không bao giờ chứa chín nguồn cùng lúc — mỗi subagent mang ngữ cảnh của riêng nó, và chỉ câu trả lời cuối cùng quay trở lại.

Đó là điều cho phép Claude mở rộng một workflow lên hàng chục hay hàng trăm subagent mà không làm ngập phiên làm việc. Tầng điều phối tốn 0 token vì nó không phải là một lượt suy nghĩ nữa của Claude.

---

### 06. Hội tụ (fan in) tại một rào chắn

Một lần tỏa ra chỉ hữu ích nếu có thứ gì đó gom nó lại. Điểm hội tụ là nút nơi các cạnh hợp lại — nơi một agent (hoặc một đoạn code) nhìn thấy mọi kết quả ở thượng nguồn cùng lúc và làm điều gì đó đòi hỏi toàn bộ tập hợp: khử trùng lặp giữa các nguồn, xếp hạng theo tác động, thoát sớm nếu tổng số trả về trống rỗng. Đây là nơi duy nhất một rào chắn xứng đáng với chi phí thời gian thực (wall-clock) của nó.

![](image_08.jpg)

Quy tắc giữ cho đồ thị nhanh: chỉ dùng rào chắn khi một giai đoạn thật sự cần mọi kết quả trước đó cùng nhau. Khử trùng lặp giữa mọi nguồn? Rào chắn — đúng.

```python
// The edge: plain JS, no agent, zero tokens.
const flat = collected.flatMap((c) => c.items);
log(`Collected ${flat.length} items`);

phase('Curate');
// The barrier node: needs the WHOLE set to dedupe + rank.
const curated = await agent(
  `Dedupe and rank these by impact:\n${JSON.stringify(flat)}`,
  { phase: 'Curate', schema: CURATED_SCHEMA },
);
```

Bản dịch các chú thích và prompt trong code: "Cạnh: JS thuần, không agent, 0 token." / "Đã thu thập ${flat.length} mục" / "Nút rào chắn: cần TOÀN BỘ tập hợp để khử trùng lặp + xếp hạng." / Prompt: "Khử trùng lặp và xếp hạng những mục này theo tác động:\n${JSON.stringify(flat)}".

Chỉ làm phẳng một danh sách thôi? Đó là một cạnh, làm ngay tại chỗ (inline). Bài kiểm tra "ngửi mùi" vừa tàn nhẫn vừa đơn giản: nếu bạn viết parallel → transform → parallel, và phép biến đổi ở giữa đó không có sự phụ thuộc chéo giữa các mục, bạn lẽ ra nên dùng pipeline và bỏ qua rào chắn hoàn toàn.

---

### 07. Hình kim cương: tách ra → làm việc → hợp nhất

Ghép tỏa ra và hội tụ lại với nhau, bạn có cấu trúc liên kết (topology) chủ lực của mọi đồ thị agent nghiêm túc: hình kim cương.

Một nút tách công việc ra, nhiều nút làm việc song song, một nút hợp nhất. Đó là hình dạng đằng sau một lần quét thị trường, một cuộc kiểm toán phụ thuộc (dependency audit), một lần rà soát code, một báo cáo nghiên cứu — thay các nguồn và prompt đi, cùng một bộ khung đó vẫn thích ứng được.

![](image_09.jpg)

Dạng chuẩn tắc có một cái tên đáng ghi nhớ: fan out → reduce → synthesize (tỏa ra → rút gọn → tổng hợp). Tỏa ra để gom chiều rộng, rút gọn bằng code thuần để nén nó lại, tổng hợp bằng một agent cuối để viết câu trả lời.

Một khi đã thấy hình kim cương, bạn ngừng hỏi "làm sao để agent của tôi làm thêm nhiều bước" và bắt đầu hỏi "điểm tách ở đâu, điểm hợp nhất ở đâu" — đó mới là câu hỏi thật sự mở rộng được quy mô.

---

### 08. Định tuyến cạnh lúc chạy bằng một điều kiện

Không phải đồ thị nào cũng cố định. Đôi khi cạnh cần đi phụ thuộc vào thứ một nút tìm thấy. Một nút định tuyến kiểm tra một kết quả và quyết định đường hạ nguồn nào sẽ kích hoạt — phân loại ticket, rồi rẽ nhánh tới trình xử lý đúng; kiểm tra kích thước diff, rồi hoặc rà soát nhanh hoặc dựng lên một cuộc kiểm toán đầy đủ.

Trong một workflow, đây chỉ là một câu if hoặc switch của JavaScript trên đầu ra đã được kiểm chứng của một nút, vì luồng điều khiển sống trong code.

![](image_10.jpg)

Đây là nơi tính tất định trở thành tính năng, không phải giới hạn. Quyết định của bộ định tuyến có thể do Claude đảm nhiệm (một subagent phân loại), nhưng việc định tuyến là code Claude đã viết — nên nó chạy theo cùng một cách mỗi lần với cùng một phân loại.

Bạn có được phán đoán của Claude ở nút và độ tin cậy của script ở cạnh. Không có bất ngờ kiểu "Claude tự quyết định bỏ qua cuộc kiểm toán" nảy sinh — vì việc bỏ qua đó sẽ phải được viết vào đồ thị, mà nó thì không có ở đó.

```python
// Router node: an agent classifies, code picks the edge.
const { severity } = await agent(
  `Classify this diff's risk:\n${diff}`,
  { schema: { type: 'object',
      properties: { severity: { enum: ['low', 'high'] } },
      required: ['severity'] } },
);

let review;
if (severity === 'high') {
  // heavy path: full parallel audit
  review = await parallel(FILES.map((f) => () => agent(`Audit ${f}`)));
} else {
  // light path: one quick pass
  review = await agent(`Quick review of ${diff}`);
}
```

Bản dịch các chú thích và prompt trong code: "Nút định tuyến: một agent phân loại, code chọn cạnh." / Prompt: "Phân loại rủi ro của diff này:\n${diff}" / "đường nặng: kiểm toán song song đầy đủ" / Prompt: "Kiểm toán ${f}" / "đường nhẹ: một lượt nhanh" / Prompt: "Rà soát nhanh ${diff}".

---

### 09. Đặt một bộ kiểm chứng trên cạnh

Đòn bẩy thật sự của một đồ thị không phải là thêm nhiều agent — mà là cấu trúc bạn có thể bọc quanh chúng để tạo ra sự tin cậy.

Một nút kiểm chứng (verifier) ngồi trên cạnh trước khi một kết quả được phép đi xuống hạ nguồn, và công việc duy nhất của nó là cố giết chết phát hiện đó. Nếu nó sống sót, nó đi qua. Nếu không, nó không bao giờ chạm tới câu trả lời.

![](image_11.jpg)

Ba mẫu đáng có trong tay.

- Kiểm chứng đối kháng (adversarial verify): với mỗi phát hiện, sinh ra N kẻ hoài nghi độc lập được prompt để bác bỏ nó; chỉ giữ lại nếu đa số sống sót.

- Kiểm chứng đa góc nhìn (perspective-diverse verify): cho mỗi bộ kiểm chứng một lăng kính riêng — tính đúng đắn, bảo mật, có tái hiện được không — vì sự đa dạng bắt được những kiểu thất bại mà N lần kiểm tra giống hệt nhau không bao giờ bắt được.

- Hội đồng giám khảo (judge panel): tạo ra N nỗ lực từ các góc khác nhau, chấm điểm chúng bằng các giám khảo song song, tổng hợp từ người thắng đồng thời ghép phần tốt nhất của những người về nhì vào.

Đây chính xác là mẫu đã cho phép một đội thật chuyển đổi (port) runtime Bun với việc rà soát code đối kháng được nướng sẵn vào vòng lặp.

---

### 10. Cô lập các nút để một thất bại không thể đầu độc đồ thị

Trong một chuỗi, một thất bại lan truyền — C chết, D không bao giờ chạy, toàn bộ mọi thứ dừng lại. Trong một đồ thị, thất bại nên bị giam trong nút của nó.

Điều đó đã đúng một phần: một thunk ném lỗi bên trong parallel() sẽ giải quyết thành null, nên tám agent tốt vẫn trả về trong khi một agent xấu bị loại ra. Câu .filter(Boolean) của bạn chính là sự giam giữ đó.

Hãy thiết kế mọi điểm hội tụ để chịu được đầu vào bị thiếu thay vì giả định một tập hợp đầy đủ.

![](image_12.jpg)

Thất bại tinh vi hơn là các nút giẫm chân lên nhau. Khi các agent ghi file song song, chúng có thể va chạm.

Cách sửa là cô lập: "worktree" — mỗi agent chạy trong git worktree của riêng nó, làm việc trong một sandbox, và hợp nhất sạch sẽ.

Chỉ dùng tới nó khi các nút thật sự ghi song song. Nó là dây an toàn cho cấu trúc liên kết duy nhất cần đến nó, không phải một khoản thuế mặc định trên mọi lần chạy.

---

### 11. Thêm một chu trình — nhưng làm cho nó hội tụ

Đôi khi bạn không biết công việc lớn cỡ nào cho đến khi bạn ở trong nó: khám phá với kích thước chưa biết, một đợt quét bug mà việc tìm thấy một bug làm lộ ra ba bug nữa. Điều đó cần một chu trình — một cạnh có kiểm soát quay lại một nút trước đó.

Nguy hiểm thì rõ ràng: một chu trình không hội tụ là một vòng lặp vô hạn sinh ra agent cho đến khi ngân sách của bạn cạn sạch.

![](image_13.jpg)

Mẫu hội tụ được là loop-until-dry (lặp cho đến khi cạn): cứ sinh ra các agent tìm kiếm cho đến khi K vòng liên tiếp không làm lộ ra gì mới, rồi dừng. Chi tiết duy nhất quyết định thành bại — và sai lầm gần như ai cũng mắc lần đầu — là bạn khử trùng lặp dựa trên cái gì.

Hãy khử trùng lặp dựa trên mọi thứ đã thấy, không chỉ dựa trên các kết quả đã xác nhận. Nếu không, các phát hiện bị từ chối sẽ xuất hiện lại mỗi vòng, vòng lặp không bao giờ cạn, và bạn đã xây một cỗ máy trả tiền để khám phá lại cùng những ngõ cụt đó mãi mãi.

```
const seen = new Set(); const confirmed = []; let dry = 0;

while (dry < 2) {                       // stop after 2 empty rounds
  const found = (await parallel(
    FINDERS.map((f) => () => agent(f.prompt, { schema: BUGS }))
  )).filter(Boolean).flatMap((r) => r.bugs);

  const fresh = found.filter((b) => !seen.has(key(b)));
  if (!fresh.length) { dry++; continue; } // nothing new → toward dry
  dry = 0;
  fresh.forEach((b) => seen.add(key(b))); // dedupe vs SEEN, not confirmed

  // diverse-lens verify each fresh finding before it counts
  const judged = await parallel(fresh.map((b) => () =>
    parallel(['correctness', 'security', 'repro'].map((lens) => () =>
      agent(`Judge "${b.desc}" via ${lens} — real?`, { schema: VERDICT })))
    .then((v) => ({ b, real: v.filter(Boolean).filter((x) => x.real).length >= 2 }))));

  confirmed.push(...judged.filter((v) => v.real).map((v) => v.b));
}
```

Bản dịch các chú thích và prompt trong code: "dừng sau 2 vòng trống" / "không có gì mới → tiến tới cạn" / "khử trùng lặp dựa trên ĐÃ THẤY, không phải đã xác nhận" / "kiểm chứng mỗi phát hiện mới bằng nhiều lăng kính trước khi nó được tính" / Prompt: "Đánh giá \"${b.desc}\" qua ${lens} — có thật không?".

---

### 12. Phân tầng mô hình trên các nút

Không phải nút nào cũng cần mô hình tốt nhất của bạn. Một đồ thị làm điều này rõ ràng theo cách một agent đơn lẻ không bao giờ làm được: một số nút bị giới hạn và lặp đi lặp lại (trích xuất trường này, phân loại ticket này), và một số mang phán đoán thật sự (tổng hợp báo cáo, phân xử phát hiện).

Hãy chạy các nút nhàm chán trên một mô hình rẻ hơn và tiêu token đắt đỏ của bạn ở nơi phán đoán thật sự tồn tại.

![](image_14.jpg)

Trong một workflow, mọi subagent Claude sinh ra đều thừa hưởng mô hình của phiên làm việc của bạn trừ khi script ghi đè nó — nên theo mặc định, một lần chạy lớn sẽ tính tiền hoàn toàn ở tầng phiên của bạn. Tùy chọn model trên một lần gọi agent() duy nhất bảo Claude định tuyến chỉ nút đó đi nơi khác.

Hãy kiểm tra /model trước một lần chạy lớn, rồi để Claude định tuyến các nút lặp lại của phần tỏa ra xuống một mô hình rẻ hơn và giữ nút hợp nhất ở trên cao. Đây là đòn bẩy biến một đồ thị ngốn token từ đắt đỏ thành kinh tế mà không chạm vào hình dạng của nó.

---

### 13. Cấu trúc liên kết là chi phí và độ trễ của bạn

Hình dạng của đồ thị không phải là đồ trang trí — nó là đòn bẩy lớn nhất đối với thời gian thực (wall-clock time). Lựa chọn làm mọi người vấp ngã: parallel() so với pipeline(). Một rào chắn parallel() khiến mọi thứ chờ nút chậm nhất trước khi giai đoạn tiếp theo bắt đầu.

Một pipeline() cho mỗi mục chảy qua mọi giai đoạn một cách độc lập, không có rào chắn — mục A có thể ở giai đoạn 3 trong khi mục B vẫn ở giai đoạn 1. Các mục nhanh kết thúc sớm thay vì ngồi không sau các mục chậm.

![](image_15.jpg)

Mặc định hãy dùng pipeline(). Chỉ dùng tới rào chắn khi một giai đoạn thật sự cần mọi kết quả trước đó cùng lúc — một lần khử trùng lặp chéo tập hợp, một lần thoát sớm dựa trên tổng số, một prompt so sánh với "các phát hiện còn lại". "Code sạch hơn" và "các giai đoạn cảm thấy tách biệt" không phải là lý do; độ trễ của rào chắn là thời gian thật, đo được, bị lãng phí. Tách biệt không giống với đồng bộ hóa.

---

### 14. Để Claude vẽ đồ thị — tự định tuyến

Nước đi cuối cùng là ngừng vẽ đồ thị bằng tay cho những công việc bạn không thể lên kế hoạch trước.

Với dynamic workflows, bạn mô tả mục tiêu và Claude tự viết script điều phối — phân rã nhiệm vụ, chọn cách tỏa ra, sinh ra một đội subagent phối hợp, và tổng hợp kết quả. Bạn có một đồ thị được may đo cho lần chạy này thay vì một đồ thị cố định mà bạn hy vọng sẽ vừa.

![](image_16.jpg)

Có ba cách để vào. Nói từ "workflow" trong prompt của bạn và Claude sẽ viết một workflow cho nhiệm vụ. Chạy một workflow đã lưu hoặc đi kèm — /deep-research là một đồ thị thật đang chạy trong production: xác định phạm vi → tìm kiếm song song → lấy dữ liệu → kiểm chứng đối kháng → tổng hợp, đúng bộ khung từ khóa học này.

Hoặc bật ultracode và Claude sẽ lên kế hoạch một workflow cho mọi nhiệm vụ đáng kể trong phiên. Khi một lần chạy tốt, nhấn s để lưu script của nó vào .claude/workflows/ — được quản lý phiên bản, chạy lại được theo tên, một đồ thị mà bất kỳ ai clone repo cũng có thể khởi chạy.

```python
› Run a workflow to audit every route under src/routes/ for missing 
auth. Spawn one agent per route file, then verify each finding before 
reporting. ● Claude wrote an orchestration script · launching in 
background… /workflows — auth-audit · running ✓ Scope 1/1 2.1k tok · 
4s ✓ Fan-out 18/18 one agent per route file ◯ Verify 11/18 3-vote 
skeptics per finding… ○ Synthesize 0/1 waiting on verify session stays 
responsive — keep working while the fleet runs
```

Bản dịch: › Chạy một workflow để kiểm toán mọi route dưới src/routes/ xem có thiếu xác thực (auth) không. Sinh một agent cho mỗi file route, rồi kiểm chứng mỗi phát hiện trước khi báo cáo. ● Claude đã viết một script điều phối · đang khởi chạy ở nền… /workflows — auth-audit · đang chạy ✓ Xác định phạm vi 1/1 2.1k tok · 4s ✓ Tỏa ra 18/18 một agent cho mỗi file route ◯ Kiểm chứng 11/18 các kẻ hoài nghi bỏ 3 phiếu cho mỗi phát hiện… ○ Tổng hợp 0/1 đang chờ kiểm chứng, phiên vẫn phản hồi — cứ tiếp tục làm việc trong khi đội agent chạy.

---

### Sáu đồ thị để xây với Claude trong tuần này

![](image_17.jpg)

- Quét bảo mật trên mọi route. Claude sinh một subagent cho mỗi file route, mỗi agent săn tìm các kiểm tra xác thực bị thiếu, rồi một lượt kiểm chứng xác nhận mọi phát hiện trước khi nó đến báo cáo. Chiều rộng mà không một ngữ cảnh đơn lẻ nào nắm giữ nổi.

- Báo cáo có trích dẫn với /deep-research. Một đồ thị đã đi kèm sẵn trong Claude Code. Claude phân rã câu hỏi của bạn thành các góc riêng biệt, chạy tìm kiếm song song, khử trùng lặp các nguồn, rồi kiểm chứng đối kháng mọi tuyên bố bằng các kẻ hoài nghi bỏ ba phiếu trước khi viết.

- Chuyển đổi (port) một module, từng file một. Trần nhà Bun, thu nhỏ theo repo của bạn. Claude tỏa việc dịch thuật ra khắp các file, chạy bộ kiểm thử làm cổng kiểm soát trên mỗi file, và đưa các thất bại quay lại vòng lặp — rà soát đối kháng bắt được thứ mà một lượt duy nhất sẽ cho ra sản phẩm hỏng.

- Rà soát đối kháng một diff. Claude định tuyến theo kích thước diff: một thay đổi nhỏ nhận một lượt nhanh, một thay đổi lớn kích hoạt một cuộc kiểm toán song song đầy đủ với các người rà soát trên các lăng kính riêng — tính đúng đắn, bảo mật, hiệu năng — rồi một hội đồng giám khảo tổng hợp.

- Quét hệ sinh thái theo lịch. Lưu nó một lần, chạy lại mãi mãi. Claude kiểm tra nhiều nguồn song song — các bản phát hành [bản gốc viết "eleases", có lẽ là "releases"], blog, thảo luận — xếp hạng theo tác động tại một rào chắn, và viết bản tóm tắt. Được quản lý phiên bản trong .claude/workflows/, khởi chạy được theo tên.

- Khám phá với kích thước chưa biết. Bạn không biết có bao nhiêu bug ở đó. Claude chạy các agent tìm kiếm song song, khử trùng lặp mỗi phát hiện mới dựa trên mọi thứ đã thấy, kiểm chứng những kẻ sống sót, và cứ lặp cho đến khi hai vòng không cho ra gì mới — rồi dừng.

---

### Kết luận:

Một người viết prompt đặt một câu hỏi. Một kiến trúc sư vẽ một đồ thị.

Agent tuyến tính chưa bao giờ là trần nhà — nó chỉ là hình dạng đầu tiên, hình dạng mọi người với tới vì nó khớp với cách chúng ta gõ phím. Một hàng, một cái đầu, một việc tại một thời điểm.

Một khi bạn có thể nhìn thấy các nút và các cạnh, bạn ngừng bảo agent làm nhiều hơn và bắt đầu bảo đồ thị làm rộng hơn: tỏa ra ở nơi công việc độc lập, đặt cổng ở các cạnh nơi sự tin cậy quan trọng, phân tầng mô hình ở nơi phán đoán không quan trọng.

Hầu hết mọi người sẽ tiếp tục xếp các bước thành một hàng. Những người học cách vẽ đồ thị sẽ điều hành một đội — và không bao giờ nhận ra trần nhà mà phần còn lại đang mắc kẹt bên dưới.
