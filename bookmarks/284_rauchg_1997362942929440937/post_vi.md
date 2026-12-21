# React2Shell

- **Tác giả:** Guillermo Rauch (@rauchg)
- **Thời gian:** 2025-12-07 00:50:09 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rauchg/status/1997362942929440937
- **Loại:** article

![Ảnh bìa](image_01.jpg)

[Cấu trúc dữ liệu kỳ lạ này](https://github.com/lachlan2k/React2Shell-CVE-2025-55182-original-poc/blob/main/01-submitted-poc[.js#L1) là nguyên nhân gây](https://react2shell.com/) ra nhiều đêm mất ngủ trong tuần này trên khắp ngành. Đây là payload React2Shell giờ đã nổi tiếng theo cách không hay ho gì, do Lachlan Davidson phát hiện và hiện đang được lan truyền rộng rãi.

Tôi muốn chia sẻ góc nhìn của mình về vụ tấn công này, nó đã xảy ra như thế nào, chúng tôi đang làm gì, và những bài học rút ra.

Lỗ hổng này thật sự rất đáng gờm. Nó là sự kết hợp giữa một thiếu sót rõ ràng trong việc kiểm tra an toàn và một cơ chế khai thác khéo léo đến kinh ngạc. Cách giải giống như một câu đố hại não… một câu đố để thử kỹ năng hack của bạn, hay như người trong cộng đồng này gọi là bài tập “CTF” (capture the flag — cướp cờ).

### Bối cảnh: JS, React, Flight

Trước hết, một phần giới thiệu nhanh về JavaScript. JS nổi tiếng vì tính động rất cao. Kiểu dữ liệu là động, và ngay cả việc thực thi code cũng động. Vụ hack này khai thác hai đặc tính độc đáo đó của ngôn ngữ, bằng cách lạm dụng cơ chế duck typing và tính nguyên mẫu (prototypical) vốn có của nó để đánh lừa trình phân tích của React, cùng khả năng thực thi code động tùy ý lúc chạy (runtime) của JavaScript (hay 𝚎𝚟𝚊𝚕 nó), biến đây thành loại lỗ hổng nghiêm trọng nhất có thể. CVE-2025-55182 vì thế có điểm 10.0/10.0.

Hãy tìm hiểu thêm phía React. Lỗ hổng nằm trong giao thức React Flight, giao thức dùng để mã hóa đầu vào và đầu ra cho React Server Functions và Server Components (RSC). Vì sao React cần thứ này? Cách tốt nhất để hình dung RSC là như một framework “BFF” (Backend for the Frontend — backend cho frontend), không khác GraphQL là mấy. Để các giao diện phức tạp chạy thật nhanh, React truyền phát (stream) dữ liệu phức tạp có hình dạng khớp với cây render, chỉ trong một chặng.

Flight là giao thức cho phép truyền dữ liệu này qua lại. Nó rất mạnh và đầy đủ. Hãy tưởng tượng JSON có thể biểu diễn dữ liệu chưa sẵn sàng, như một 𝙿𝚛𝚘𝚖𝚒𝚜𝚎, để giao diện của bạn có thể render nhanh nhất có thể trong lúc một backend hay cơ sở dữ liệu nào đó chưa phản hồi. Sức mạnh đi kèm trách nhiệm, nên Lachlan đã ngửi thấy rắc rối.

### Cách khai thác

Để giải thích cách khai thác, tôi dùng POC của @maple3142 làm cơ sở, vì nó ngắn hơn của Lachlan. Maple là người đầu tiên khai thác được lỗ hổng này, 30 giờ sau khi bản vá ra mắt. Việc bản sửa công khai đã có trên GitHub cho mọi người xem, mà phải mất chừng đó thời gian mới bẻ được, là minh chứng cho phát hiện của Lachlan, thứ anh ấy đã bỏ ra 100 giờ làm việc. Phần thân request trông có vẻ vô hại đó đã tốn nhiều ngày nghiên cứu không ngừng nghỉ và thử-sai.

> Đáng chú ý: khó biết Maple có được “giúp đỡ” hay không. Trong lúc chúng tôi hợp tác với các đối tác trong ngành để bảo vệ internet, một [gợi ý then chốt đã bị lộ](https://aws.amazon.com/security/security-bulletins/rss/aws-2025-030/#:~:text=%C2%A0%20%C2%A0%20%C2%A0%20%C2%A0%20%C2%A0%20%C2%A0%20%22RegexString%22%3A%20%22(%3Fi)%5C%22status%5C%22%5C%5Cs*%3A%5C%5Cs*%5C%22resolved_model%5C%22%22%2C), điều này lát nữa sẽ rõ nghĩa 

Tôi đã rút gọn POC của Maple thêm nữa, và theo tôi biết thì đây là bản khai thác tối thiểu còn dùng được:

```javascript
{
  0: {
    status: "resolved_model",
    reason: 0,
    _response: {
      _prefix: "console.log('☠️')//",
      _formData: {
        get: "$1:then:constructor",
      },
    },
    then: "$1:then",
    value: '{"then":"$B"}',
  },
  1: "$@0",
}
```

*Bản dịch: đoạn code trên giữ nguyên; nó tạo một đối tượng có trạng thái “resolved_model”, chứa tiền tố `console.log('☠️')//`, một `_formData` với `get` trỏ tới `$1:then:constructor`, cùng các tham chiếu `then` và `value` như trong bản gốc.*

Nếu phần thân này được gửi tới bất kỳ máy chủ nào đang chạy code Flight dễ bị tấn công, như các ứng dụng Next.js hiện đại, chuỗi 𝚌𝚘𝚗𝚜𝚘𝚕𝚎.𝚕𝚘𝚐('☠️') sẽ được thực thi ở phía máy chủ. Chuỗi đó có thể làm gần như bất cứ điều gì. Chạy chương trình, lấy cắp bí mật, gọi mạng. Tệ đến mức không thể tệ hơn.

Hai thành phần then chốt của vụ khai thác, 𝟶 và 𝟷, được gọi là “Chunk” trong thuật ngữ của Flight. Điểm khởi đầu của vụ khai thác, như tôi đã gợi ý trước đó, là khả năng then chốt (và tuyệt vời!) của Flight trong việc truyền phát dữ liệu dạng 𝙿𝚛𝚘𝚖𝚒𝚜𝚎. Cú pháp cho việc đó là dấu @ trong [chunk 𝟷: "$@𝟶"](https://github.com/facebook/react/blob/6875c3eab48179f3c74a8a9f825c09554f683d7d/packages/react-server/src/ReactFlightReplyServer.js#L929-L933). Nó đang nói rằng: 𝟶 là một 𝙿𝚛𝚘𝚖𝚒𝚜𝚎.

Giờ thì: chuyện 𝚛𝚎𝚜𝚘𝚕𝚟𝚎𝚍_𝚖𝚘𝚍𝚎𝚕 này là gì? Đây là phần thiên tài của vụ khai thác. Trong khi Flight được thiết kế để vận chuyển “đối tượng của người dùng”, Lachlan đã tìm ra cách làm React rối trí. Về bản chất, anh ấy đang biểu diễn “trạng thái nội bộ”, một đối tượng đáng lẽ phải là riêng tư và chứa phần sổ sách nội bộ của React. Bất cứ khi nào React phải biểu diễn một đối tượng “đang bay” (in-flight), nó dùng một cấu trúc dữ liệu nội bộ để theo dõi trạng thái của đối tượng đó. 𝚛𝚎𝚜𝚘𝚕𝚟𝚎𝚍_𝚖𝚘𝚍𝚎𝚕 có nghĩa là 𝚟𝚊𝚕𝚞𝚎 của nó đã sẵn sàng để dùng.

Chìa khóa của vụ hack là phần 𝚝𝚑𝚎𝚗. Trong JS, nếu một đối tượng “kêu như một 𝙿𝚛𝚘𝚖𝚒𝚜𝚎”, nghĩa là nó có một 𝚝𝚑𝚎𝚗, thì nó là một 𝙿𝚛𝚘𝚖𝚒𝚜𝚎. Vì chúng ta đã dùng $@𝟶, cuối cùng React sẽ “𝚊𝚠𝚊𝚒𝚝” (.𝚝𝚑𝚎𝚗()) dữ liệu này. Để lạm dụng cơ chế đó, chúng ta đặt 𝚝𝚑𝚎𝚗: "$𝟷:𝚝𝚑𝚎𝚗", thứ sẽ được gọi đệ quy. Đây là chỗ thiếu sót rõ ràng của Flight xảy ra. Cú pháp dấu hai chấm này được thiết kế để tạo tham chiếu giữa các đối tượng do người dùng định nghĩa, chứ không phải để truy cập vào bộ máy nội bộ của runtime JS. (Bạn sẽ thấy nhiều bản khai thác đang lan truyền truy cập vào __𝚙𝚛𝚘𝚝𝚘__ hoặc 𝚙𝚛𝚘𝚝𝚘𝚝𝚢𝚙𝚎, không cần thiết nhưng vẫn thành công.) Việc có thể tự do truy cập những thứ này là dấu hiệu điển hình của loại lỗ hổng này.

[Bản vá CVE đưa vào các kiểm tra 𝚑𝚊𝚜𝙾𝚠𝚗𝙿𝚛𝚘𝚙𝚎𝚛𝚝𝚢](https://github.com/facebook/react/commit/bbed0b0ee64b89353a40d6313037bbc80221bc3d#diff-80176ba145466a6b4b583b8c2a66d815d792b3b50adb8acb39e75afa856daea1R921) để ngăn việc truy cập này. Đây là thiếu sót an toàn chính trong React và nó mang tính căn bản, tương tự như truy cập bộ nhớ ngoài giới hạn trong C hay use-after-free (dùng sau khi đã giải phóng).

Một khi chúng ta lừa được React giải quyết (resolve) chunk này, nó được khởi tạo với một _𝚛𝚎𝚜𝚙𝚘𝚗𝚜𝚎 giả, đã bị chiếm quyền. Chìa khóa tiếp theo của vụ tấn công là quyền truy cập vào một cơ chế thực thi code. Bạn sẽ để ý vụ tấn công dùng một giá trị tham chiếu tới $𝙱, viết tắt của 𝙱𝚕𝚘𝚋 (𝚟𝚊𝚕𝚞𝚎: '{"𝚝𝚑𝚎𝚗":"$𝙱"}').

Vì sao kẻ tấn công chọn biểu diễn một 𝙱𝚕𝚘𝚋? Trong codebase của React, [có vài dòng](https://github.com/facebook/react/blob/6875c3eab48179f3c74a8a9f825c09554f683d7d/packages/react-server/src/ReactFlightReplyServer.js#L1066) trông như thế này:

```javascript
const backingEntry: Blob = (response._formData.get(blobKey): any);
return backingEntry;
```

*Bản dịch: đoạn code trên giữ nguyên; nó lấy mục dữ liệu nền (backing entry) kiểu `Blob` bằng cách gọi `response._formData.get(blobKey)` rồi trả về mục đó.*

Giờ khi kẻ tấn công đã kiểm soát _𝚏𝚘𝚛𝚖𝙳𝚊𝚝𝚊 và 𝚙𝚛𝚎𝚏𝚒𝚡, việc còn lại chỉ là khiến .𝚐𝚎𝚝 thực thi code tùy ý và 𝚋𝚕𝚘𝚋𝙺𝚎𝚢 cung cấp code đó.

Và đó là mảnh ghép cuối cùng của câu đố. Trong JavaScript, có hai cơ chế cơ bản để thực thi code tùy ý: `𝚎𝚟𝚊𝚕` và `𝚗𝚎𝚠 𝙵𝚞𝚗𝚌𝚝𝚒𝚘𝚗`. Nhưng cả hai đều không có mặt ở đây, đúng không? Ngoại trừ phần bí ẩn 𝚐𝚎𝚝: "$𝟷:𝚝𝚑𝚎𝚗:𝚌𝚘𝚗𝚜𝚝𝚛𝚞𝚌𝚝𝚘𝚛" này. Bằng cách truy cập thuộc tính `𝚝𝚑𝚎𝚗`, chúng ta có quyền truy cập vào một instance của 𝙵𝚞𝚗𝚌𝚝𝚒𝚘𝚗, rồi JavaScript vui vẻ cho chúng ta truy cập 𝚌𝚘𝚗𝚜𝚝𝚛𝚞𝚌𝚝𝚘𝚛 của nó. Một lần nữa, đây là điều có thể ngăn được bằng một kiểm tra 𝚑𝚊𝚜𝙾𝚠𝚗𝙿𝚛𝚘𝚙𝚎𝚛𝚝𝚢. Về mặt ngữ nghĩa, bản khai thác cuối cùng trông như:

```javascript
// RCE
Function("console.log('☠️')//")(/* args */)
```

*Bản dịch: `// RCE` là “thực thi code từ xa”; dòng dưới gọi `Function` với chuỗi `console.log('☠️')//` và các đối số (`args`).*

> Bạn sẽ để ý các bản khai thác đang lan truyền thêm `//` vào cuối code (như bản gốc của Lachlan) hoặc `;`. Đó là vì 𝚐𝚎𝚝 luôn được gọi với 𝚙𝚛𝚎𝚏𝚒𝚡 + 𝚒𝚍, nên bản khai thác mới có _𝚙𝚛𝚎𝚏𝚒𝚡: "𝚌𝚘𝚗𝚜𝚘𝚕𝚎.𝚕𝚘𝚐('☠️')//". Nếu không, việc thực thi 𝚗𝚎𝚠 𝙵𝚞𝚗𝚌𝚝𝚒𝚘𝚗 sẽ thất bại với 𝚂𝚢𝚗𝚝𝚊𝚡𝙴𝚛𝚛𝚘𝚛 và RCE sẽ không thành công.

### Kết luận & cách khắc phục

Nhìn chung, chuyện này nhắc lại bài học muôn thuở “đừng tin đầu vào của người dùng”. Cụ thể hơn, đừng tin rằng đầu vào của người dùng sẽ không gây nhầm lẫn với các phần nội bộ của JavaScript (𝚝𝚑𝚎𝚗 và 𝚌𝚘𝚗𝚜𝚝𝚛𝚞𝚌𝚝𝚘𝚛), thứ sau đó dẫn tới việc chiếm quyền các phần nội bộ của React (_𝚛𝚎𝚜𝚙𝚘𝚗𝚜𝚎, 𝚜𝚝𝚊𝚝𝚞𝚜, v.v.).

Bên cạnh việc nhanh chóng tung ra các bản vá trong React và Next.js, chúng tôi đã hợp tác với các đối tác trong ngành để triển khai việc vá lỗi và các biện pháp giảm thiểu.

Vì vụ khai thác này dựa vào những từ khóa và mánh khóe rất cụ thể, tường lửa (firewall) có thể giúp ích rất nhiều (dù chưa đủ) trong việc ngăn chặn kiểu chèn mã này. Vercel Firewall, được bật cho mọi người trên nền tảng của chúng tôi, chứa các biện pháp giảm thiểu phổ biến đối với hình dạng của vụ khai thác này và các biến thể của nó, và một [chương trình tiền thưởng (bounty) đang mở](https://x.com/cramforce/status/1997152588253614425) để giúp làm nó cứng cáp hơn nữa.

> ⚠️ Trong bất kỳ hoàn cảnh nào, đừng bỏ qua việc nâng cấp React và Next.js. [Đây là tài nguyên chính thức của chúng tôi](https://vercel.com/blog/resources-for-protecting-against-react2shell) về việc vá lỗi. Làm ngay đi! 

Bảo mật là ưu tiên hàng đầu của công ty chúng tôi và các dự án mã nguồn mở của chúng tôi. Tôi muốn cảm ơn Lachlan Davidson vì nghiên cứu sâu sắc và việc công bố có trách nhiệm của anh ấy. Tài năng của anh ấy vươn tới nơi mà cho đến nay các LLM chưa thể tới. Tôi cũng biết ơn từng đối tác trong ngành của chúng tôi ở lĩnh vực bảo mật, các nhóm nghiên cứu mà chúng tôi hiện đang hợp tác như @S1r1u5_ & @hacktronai , @infosec_au & @assetnote, và đội ngũ Vercel của chính chúng tôi vì những nỗ lực không ngừng nghỉ của họ trong việc bảo vệ khách hàng của chúng tôi và internet nói chung.
