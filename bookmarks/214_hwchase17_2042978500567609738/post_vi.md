# Harness của bạn, bộ nhớ của bạn

- **Tác giả:** Harrison Chase (@hwchase17)
- **Thời gian:** 2026-04-11 21:50:05 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/hwchase17/status/2042978500567609738
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Agent harness đang trở thành cách chủ đạo để xây dựng agent, và chúng sẽ không biến mất. Những harness này gắn chặt với bộ nhớ của agent. Nếu bạn dùng một harness đóng — đặc biệt nếu nó nằm sau một API độc quyền — bạn đang chọn trao quyền kiểm soát bộ nhớ của agent cho một bên thứ ba. Bộ nhớ cực kỳ quan trọng để tạo ra trải nghiệm agentic tốt và giữ chân người dùng. Điều này tạo ra sự khóa chặt (lock-in) rất lớn. Bộ nhớ — và do đó harness — nên mở, để bạn sở hữu bộ nhớ của chính mình.

### Agent harness là cách bạn xây dựng agent, và chúng sẽ không biến mất

Cách "tốt nhất" để xây dựng hệ thống agentic đã thay đổi mạnh mẽ trong ba năm qua. Khi ChatGPT ra mắt, tất cả những gì bạn có thể làm là các chuỗi RAG đơn giản ([LangChain](https://github.com/langchain-ai/langchain)). Sau đó các mô hình trở nên [tốt hơn một chút, v](https://github.com/langchain-ai/langgraph)à có thể tạo ra các luồng phức tạp hơn ([LangGraph). Sau đ](https://blog.langchain.com/the-anatomy-of-an-agent-harness/)ó chúng trở nên tốt hơn rất nhiều, và điều đó làm nảy sinh một loại khung đỡ (scaffolding) mới — agent harness.

Ví dụ về agent harness gồm [Claude Code][(https://co][(h](https:[//github](https://do[cs.op][(https://o](https://www.letta.com/blog/letta-code)penai.com/codex/)enclaw.ai/).com/badlogic/pi-mono)ttps://github.com/langchain-ai/deepagents)de.claude.com/docs/en/overview), Deep Agents, Pi (cung cấp sức mạnh cho OpenClaw), OpenCode, Codex, Letta Code, và nhiều nữa.

![](image_02.jpg)

💡Agent harness sẽ không biến mất.

Đôi khi có quan điểm rằng các mô hình sẽ hấp thụ ngày càng nhiều phần khung đỡ. Điều này không đúng. Điều đã xảy ra (và sẽ tiếp tục xảy ra) là rất nhiều phần khung đỡ cần thiết vào năm 2023 giờ không còn cần nữa. Nhưng nó đã được thay thế bằng các loại khung đỡ khác. Một agent, theo định nghĩa, là một LLM tương tác với các công cụ và các nguồn dữ liệu khác. Sẽ luôn có một hệ thống bao quanh LLM để tạo điều kiện cho kiểu tương tác đó. Cần bằng chứng? Khi mã nguồn của Claude Code bị rò rỉ, có tới [512k dòng code](https://www.reddit.com/r/technology/comments/1scyuod/anthropic_leaked_512k_lines_of_claude_codebut/). Đoạn code đó chính là harness. Ngay cả những người tạo ra mô hình tốt nhất thế giới cũng đang đầu tư mạnh vào harness.

Khi những thứ như tìm kiếm web được tích hợp vào API của OpenAI và Anthropic — chúng không phải là "một phần của mô hình". Thay vào đó, chúng là một phần của một harness nhẹ nằm phía sau API của họ và điều phối mô hình với các API tìm kiếm web đó (chẳng qua là qua tool calling).

### Harness gắn liền với bộ nhớ

Sarah Wooders đã viết một [bài blog hay](https://x.com/sarahwooders/status/2040121230473457921) về lý do vì sao "bộ nhớ không phải là một plugin (nó chính là harness)", và tôi hoàn toàn đồng ý.

> Bài đăng được nhúng: https://x.com/i/status/2040121230473457921

Đôi khi có quan điểm rằng bộ nhớ là một dịch vụ độc lập, tách rời khỏi bất kỳ harness cụ thể nào. Ở thời điểm hiện tại, điều đó không đúng.

Một trách nhiệm lớn của harness là tương tác với ngữ cảnh (context). Như Sarah nói:

> Yêu cầu cắm bộ nhớ vào một agent harness giống như yêu cầu cắm việc lái xe vào một chiếc ô tô. Quản lý ngữ cảnh, và do đó bộ nhớ, là một năng lực và trách nhiệm cốt lõi của agent harness.

Bộ nhớ chỉ là một dạng ngữ cảnh. Bộ nhớ ngắn hạn (các tin nhắn trong cuộc trò chuyện, kết quả gọi công cụ lớn) do harness xử lý. Bộ nhớ dài hạn (bộ nhớ xuyên phiên) cần được harness cập nhật và đọc. Sarah liệt kê nhiều cách khác mà harness gắn liền với bộ nhớ:

> File [AGENTS.md](h[ttp://age](http://claude.md/)nts.md/) hoặc CLAUDE.md được nạp vào ngữ cảnh như thế nào?
> Siêu dữ liệu (metadata) của skill được hiển thị cho agent như thế nào? (trong system prompt? trong system message?)
> Agent có thể sửa đổi chỉ dẫn hệ thống của chính nó không?
> Điều gì còn lại sau compaction, và điều gì bị mất?
> Các tương tác có được lưu trữ và cho phép truy vấn không?
> Siêu dữ liệu của bộ nhớ được trình bày cho agent như thế nào?
> Thư mục làm việc hiện tại được thể hiện như thế nào? Bao nhiêu thông tin về hệ thống file được phơi bày?

Hiện tại, bộ nhớ với tư cách một khái niệm vẫn còn ở giai đoạn sơ khai. Còn quá sớm đối với bộ nhớ. Nói thẳng ra, chúng ta thấy bộ nhớ dài hạn thường không phải là một phần của MVP. Trước tiên bạn cần làm cho một agent hoạt động được nói chung, rồi mới có thể lo đến cá nhân hóa. Điều này có nghĩa là chúng ta (với tư cách một ngành) vẫn đang tìm hiểu bộ nhớ. Điều này có nghĩa là chưa có những trừu tượng hóa (abstraction) phổ biến hay được biết đến rộng rãi cho bộ nhớ. Nếu bộ nhớ trở nên quen thuộc hơn, và khi chúng ta khám phá ra các thực hành tốt nhất, có thể các hệ thống bộ nhớ tách riêng sẽ bắt đầu có ý nghĩa. Nhưng không phải ở thời điểm này. Hiện tại, như Sarah đã nói, "cuối cùng, cách harness quản lý ngữ cảnh và trạng thái nói chung là nền tảng cho bộ nhớ của agent."

### Nếu bạn không sở hữu harness của mình, bạn không sở hữu bộ nhớ của mình

Harness gắn chặt với bộ nhớ.

![](image_03.jpg)

💡Nếu bạn dùng một harness đóng, đặc biệt nếu nó nằm sau một API, bạn không sở hữu bộ nhớ của mình.

Điều này biểu hiện theo nhiều cách.

Hơi tệ: Nếu bạn dùng một API có trạng thái (như Responses API của OpenAI, hoặc compaction phía máy chủ của Anthropic), bạn đang lưu trữ trạng thái trên máy chủ của họ. Nếu bạn muốn đổi mô hình và tiếp tục các thread trước đó — điều đó không còn làm được nữa.

![](image_04.jpg)

Tệ: Nếu bạn dùng một harness đóng (như Claude Agent SDK, vốn dùng Claude Code bên dưới, thứ không phải mã nguồn mở), harness này tương tác với bộ nhớ theo cách bạn không biết. Có thể nó tạo ra một số artifact ở phía client — nhưng hình dạng của chúng là gì, và một harness nên dùng chúng như thế nào? Điều đó không ai biết, và do đó không thể chuyển từ harness này sang harness khác.

![](image_05.jpg)

💡Nhưng điều tệ nhất là một thứ khác — khi toàn bộ harness, bao gồm cả bộ nhớ dài hạn, nằm sau một API.

Trong tình huống này, bạn không có chút quyền sở hữu hay khả năng nhìn thấy nào đối với bộ nhớ, kể cả bộ nhớ dài hạn. Bạn không biết harness (điều đó có nghĩa là bạn không biết cách dùng bộ nhớ). Nhưng tệ hơn nữa — bạn thậm chí còn không sở hữu bộ nhớ! Có thể một số phần được phơi bày qua API, có thể không phần nào được phơi bày — bạn không có quyền kiểm soát việc đó.

![](image_06.jpg)

Khi mọi người nói rằng "các mô hình sẽ hấp thụ ngày càng nhiều harness" — đây chính là điều họ thực sự muốn nói. Họ muốn nói rằng những phần liên quan đến bộ nhớ này sẽ nằm sau các API mà nhà cung cấp mô hình đưa ra.

💡Điều này cực kỳ đáng báo động — nó có nghĩa là bộ nhớ sẽ bị khóa vào một nền tảng duy nhất, một mô hình duy nhất.

Các nhà cung cấp mô hình có động cơ rất lớn để làm điều này. Và họ đang bắt đầu làm. Anthropic đã ra mắt [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview). Điều này đưa đúng nghĩa mọi thứ ra sau một API, bị khóa vào nền tảng của họ.

Ngay cả khi toàn bộ harness không nằm sau API, các nhà cung cấp mô hình vẫn có động cơ đưa ngày càng nhiều thứ ra sau API — và đã đang làm như vậy. Ví dụ: mặc dù Codex là mã nguồn mở, nó tạo ra một bản tóm tắt compaction đã mã hóa (thứ không dùng được bên ngoài hệ sinh thái OpenAI).

Vì sao họ làm điều này? Vì bộ nhớ quan trọng, và nó tạo ra sự khóa chặt mà họ không có được chỉ từ mô hình.

### Bộ nhớ quan trọng, và nó tạo ra sự khóa chặt

Mặc dù bộ nhớ còn ở giai đoạn đầu, rõ ràng với mọi người là nó quan trọng. Nó là thứ cho phép agent trở nên tốt hơn khi người dùng tương tác với chúng, và cho phép bạn xây dựng một vòng quay dữ liệu (data flywheel). Nó là thứ cho phép agent của bạn được cá nhân hóa cho từng người dùng, và xây dựng một trải nghiệm agentic uốn theo mong muốn và thói quen sử dụng của họ.

💡Không có bộ nhớ, agent của bạn dễ dàng bị bất kỳ ai có quyền truy cập vào cùng các công cụ sao chép lại.

Với bộ nhớ, bạn xây dựng một tập dữ liệu độc quyền — một tập dữ liệu về tương tác và sở thích của người dùng. Tập dữ liệu độc quyền này cho phép bạn cung cấp một trải nghiệm khác biệt và ngày càng thông minh.

Cho đến nay, việc chuyển đổi nhà cung cấp mô hình tương đối dễ. Họ có API tương tự, nếu không muốn nói là giống hệt nhau. Chắc chắn, bạn phải thay đổi prompt một chút, nhưng điều đó không khó lắm.

Nhưng tất cả là vì họ không có trạng thái (stateless).

Ngay khi có bất kỳ trạng thái nào đi kèm, việc chuyển đổi khó hơn nhiều. Vì bộ nhớ này quan trọng. Và nếu bạn chuyển đổi, bạn mất quyền truy cập vào nó.

Để tôi kể một câu chuyện. Tôi có một trợ lý email nội bộ. Nó được xây dựng trên một template trong [Fleet](https://www.langchain.com/langsmith/fleet), nền tảng no-code của chúng tôi để xây dựng các OpenClaw sẵn sàng cho doanh nghiệp. Nền tảng này có bộ nhớ tích hợp sẵn, vì vậy khi tôi tương tác với trợ lý email của mình trong vài tháng qua, nó đã xây dựng được bộ nhớ. Vài tuần trước, agent của tôi bị xóa do tai nạn. Tôi rất bực! Tôi đã thử tạo một agent từ cùng template đó — nhưng trải nghiệm tệ hơn rất nhiều. Tôi phải dạy lại cho nó mọi sở thích của mình, giọng điệu của mình, mọi thứ.

Mặt tích cực của việc agent email của tôi bị xóa — nó khiến tôi nhận ra bộ nhớ có thể mạnh mẽ và giữ chân người dùng đến mức nào.

### Bộ nhớ mở, harness mở

Bộ nhớ cần được mở, thuộc sở hữu của bất kỳ ai đang phát triển trải nghiệm agentic. Nó cho phép bạn xây dựng một tập dữ liệu độc quyền mà bạn thực sự kiểm soát.

Bộ nhớ (và do đó harness) nên tách rời khỏi các nhà cung cấp mô hình. Bạn nên muốn có sự linh hoạt để thử bất kỳ mô hình nào tốt nhất cho trường hợp sử dụng của mình. Các nhà cung cấp mô hình có động cơ tạo ra sự khóa chặt thông qua bộ nhớ.

Đây là lý do chúng tôi đang xây dựng [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview). Deep Agents:

- Là mã nguồn mở

- Không phụ thuộc vào mô hình (model agnostic)

- Dùng các chuẩn mở như agents.md và skills

- Có plugin tới [Mongo](https://www.mongodb.com/docs/atlas/ai-integrations/langgraph/), Postgres, Redis và các hệ khác để lưu trữ bộ nhớ

- Có thể triển khai: (1) qua [LangSmith Deployment](https://docs.langchain.com/langsmith/deployment) (có thể tự host, có thể triển khai trên bất kỳ cloud nào, có thể mang cơ sở dữ liệu của riêng bạn để làm kho lưu trữ bộ nhớ); (2) phía sau bất kỳ framework lưu trữ web chuẩn nào


Để sở hữu bộ nhớ của mình, bạn cần dùng một harness mở.

Hãy thử [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview) ngay hôm nay.

Cảm ơn một vài người đã xem lại và góp ý:

- [Sydney Runkle](https://x.com/sydneyrunkle), người đang làm rất nhiều việc hay về Deep Agents và bộ nhớ

- [Viv Trivedy](https://x.com/Vtrivedy10), người là một tiếng nói hàng đầu về agent harness

- [Nuno Campos](https://x.com/nfcampos), người có một số bài viết hay về context engineering cho agent tài chính

- [Sarah Wooders](https://x.com/sarahwooders), người là CTO của Letta, một công ty luôn đi đầu về agent có trạng thái

