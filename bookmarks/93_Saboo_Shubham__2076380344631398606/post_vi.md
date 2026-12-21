# Loop là cái quái gì? Peter Steinberger vs. Boris Cherny

- **Tác giả:** Matt Van Horn (@mvanhorn)
- **Thời gian:** 2026-06-08 13:08:18 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/mvanhorn/status/2063865685558903149
- **Loại:** quote-article

> Bài viết được @Saboo_Shubham_ chia sẻ (quote) ngày 2026-07-13 01:57:06 (Asia/Saigon): https://x.com/Saboo_Shubham_/status/2076380344631398606

![Ảnh bìa](image_01.jpg)

Câu được lặp lại nhiều nhất trong giới AI coding tuần này chỉ dài sáu từ, và gần như không ai nói câu đó định nghĩa được nó. Một tweet đã siết chặt cả timeline tuần này, nên tôi đã chạy /last30days với từ mà mọi người đang tranh cãi. Câu trả lời là có thật, nó có một dòng dõi kéo dài năm năm, và điểm chốt là loop, chứ không phải model, giờ mới là phần đắt đỏ.

## Tweet đang siết chặt cả timeline

Một tweet đã khiến cả timeline AI-coding ám ảnh suốt tuần này. Peter [Steinberger](https://x.com/steipete) đăng nó vào ngày 7 tháng 6, nó vượt 2.2 triệu lượt xem, và phần trả lời biến thành một trận cãi nhau về việc nó thực sự có nghĩa là gì.

> “Đây là lời nhắc hằng tháng của bạn rằng bạn không nên prompt các coding agent nữa. Bạn nên thiết kế các loop để prompt các agent của mình.”

@steipete, ngày 7 tháng 6 năm 2026

Đó là câu mọi người đang trích dẫn. Phản hồi nói lên nhiều điều nhất đến từ Varadh Jain, người đã hỏi câu duy nhất quan trọng: trong thực tế thì việc này trông như thế nào? Và câu trả lời trở thành tâm trạng chung là của Matthew Berman.

> “không ai biết ngoài anh ấy và boris.”

@MatthewBerman, ngày 7 tháng 6 năm 2026

Đó mới là câu chuyện thật. Không phải loop là tương lai, mà là một cụm sáu từ đạt hai triệu lượt xem trong khi những người đang đẩy nó lên lại tranh cãi trong phần trả lời về ý nghĩa của nó. Tôi không đảo mắt, vì tôi chạy một loop mỗi đêm mở các pull request trên khoảng ba mươi repo mã nguồn mở trong lúc tôi ngủ. Chín mươi giây nghiên cứu trả về mười lăm thread Reddit, hai mươi mốt bài đăng X, và một khuôn mẫu khó chịu: ý tưởng ồn ào nhất trong AI coding là ý tưởng mà hầu hết những người lặp lại nó không giải thích được. Một phe hét lên rằng prompt engineering đã chết. Một phe khác, phe thực sự đặt tay lên bàn phím, thì cẩn thận hơn.

> “Không phải ralph/goal loop đâu, cái đó giờ là chuyện cũ rồi. Có lẽ là một kiểu vòng lặp điều phối liên tục nào đó giám sát các thread/agent khác.”

@trashpandaemoji, ngày 7 tháng 6 năm 2026

Phản hồi đó là thứ gần nhất với một câu trả lời đúng mà bất kỳ ai đã đăng. Hãy giữ nó trong đầu.

## Loop thực sự là gì

Boris Cherny tạo ra Claude Code như một dự án phụ vào tháng 9 năm 2024. Giờ nó được cho là đứng sau gần bốn phần trăm tổng số commit công khai trên GitHub. Trên sân khấu tại sự kiện Acquired Unplugged do WorkOS tổ chức vào ngày 2 tháng 6, anh đưa ra định nghĩa loop rõ ràng nhất mà bạn sẽ tìm thấy.

> “Giờ nó thực sự đã lên cấp, tôi nghĩ, một lần nữa, tới làn sóng trừu tượng hóa tiếp theo, nơi tôi không còn prompt Claude nữa. Tôi có các loop đang chạy. Chính chúng đang prompt Claude và tìm ra việc cần làm. Việc của tôi là viết các loop.”

Boris Cherny, WorkOS [Acquired](https://www.youtube.com/watch?v=RkQQ7WEor7w) Unplugged, ngày 2 tháng 6 năm 2026

Vậy đây là phiên bản dễ hiểu. Loop là một chương trình nhỏ bạn viết để prompt coding agent thay bạn, đọc những gì nó tạo ra, quyết định xem đã xong chưa, và nếu chưa, prompt nó lần nữa. Bạn ngừng là thứ nằm trong loop gõ prompt. Bạn trở thành tác giả của loop. Model trở thành một chương trình con.

Boris kể nó thành ba giai đoạn, và đặt mình lên chiếc thang của anh là cách nhanh nhất để hiểu. Một năm trước anh viết code bằng tay với autocomplete. Rồi anh chạy năm đến mười phiên Claude song song và prompt từng phiên. Giờ anh không prompt chút nào. Anh viết các loop prompt Claude, và vài trăm agent đọc GitHub, Slack và Twitter của anh rồi quyết định sẽ xây gì tiếp theo. Anh có bằng chứng.

> “Trong 30 ngày qua, 100% đóng góp của tôi cho Claude Code đều do Claude Code viết. Tôi đã merge 259 PR.”

Boris Cherny, qua Simon Willison, [ngày 27 tháng 12](https://simonwillison.net/2025/Dec/27/boris-cherny/) năm 2025

Anh đã xóa IDE của mình vào tháng 11 và chưa mở lại kể từ đó. Sắc thái mà đám đông hô hào prompt-engineering-đã-chết bỏ qua: anh không nói kỹ sư đã lỗi thời. Vẫn cần có người quyết định xây gì, nói chuyện với khách hàng, và điều phối các đội, và anh nói các kỹ sư giỏi quan trọng hơn bao giờ hết. Công việc không biến mất. Nó nâng lên một độ cao khác, từ viết code thành viết thứ viết code.

## Phổ: từ ReAct đến điều phối

Phần trả lời là một mớ hỗn độn vì loop che giấu ít nhất năm thứ khác nhau. Đây là chiếc thang, từ cũ nhất đến mới nhất, để bạn ngừng nói chuyện lệch nhau với mọi người.

Giai đoạn một là vòng lặp while học thuật. [Bài báo](https://arxiv.org/abs/2210.03629) ReAct năm 2022 đã chính thức hóa nó: model suy luận, gọi một tool, đọc kết quả, lặp lại cho đến khi xong. Một model, một loop, một con người theo dõi. Giai đoạn hai là AutoGPT năm 2023, thứ trao cho nó một mục tiêu và để nó tự prompt chính mình, và trở nên nổi tiếng vì quay vòng mãi mà không làm được gì. Thất bại đó gieo mầm cho nhiều năm quan niệm agent là đồ chơi.

Giai đoạn ba là thứ Trash Panda gọi là chuyện cũ: ralph loop, được Geoffrey [Huntley](https://ghuntley.com/ralph/) công bố vào tháng 7 năm 2025. Nó đơn giản đến mức gần như xúc phạm, một dòng lệnh bash đưa cùng một file prompt vào agent hết lần này đến lần khác. Đổi mới thật sự của nó là kỷ luật: mỗi vòng lặp đặt lại context về một tập cố định các file neo thay vì để cuộc trò chuyện phình ra. Huntley đã xây cả một ngôn ngữ lập trình bằng nó với khoảng 297 dollars. Giai đoạn bốn sản phẩm hóa điều đó: vào mùa xuân 2026 cả Codex và Claude Code đều ra mắt lệnh /goal chạy ralph loop cho đến khi một model validator nhỏ xác nhận nhiệm vụ đã xong.

Giai đoạn năm là điều Boris và Steinberger thực sự muốn nói, và nó thực sự mới, không chỉ là đổi tên. Bốn thứ đã thay đổi. Loop trở thành đơn vị công việc, chứ không phải nhiệm vụ. Các loop bắt đầu giám sát các loop khác, đồng thời và theo lịch. Việc lên lịch thay thế việc con người khởi động, nên loop chạy theo thời gian của hạ tầng thay vì sự chú ý của bạn. Và tính bền vững trở nên rõ ràng, với trạng thái được lưu bằng git và khả năng khôi phục sau sự cố, vì những thứ này phải sống sót qua một lần khởi động lại. Ralph giả định terminal của bạn vẫn mở. Phiên bản 2026 giả định nó không mở. Vậy Trash Panda đúng hai lần: ralph loop đơn agent là chuyện cũ, và loop điều phối đa agent ở trên nó mới là thứ mới.

## Nó chỉ là một cron job đội mũ

Câu hoài nghi hay nhất trong toàn bộ tập dữ liệu chỉ có bốn từ, được đăng dưới bài của ai đó đang xuýt xoa rằng loop là nơi mọi thứ sẽ đi tới.

> “Cronjob đang được đổi thương hiệu một cách hài hước lúc này.”

> Phản hồi trên X, cuộc thảo luận về loop, tháng 6 năm 2026

Điều này xứng đáng có một câu trả lời thẳng thắn, không né tránh, vì nó đúng một nửa. Đúng, lớp lên lịch là cron. Boris thực sự chạy loop của mình trên cron. Lệnh /loop trong Claude Code dùng cron bên dưới. Nếu toàn bộ định nghĩa của bạn về loop là một thứ chạy theo bộ hẹn giờ, thì đúng, chúng ta đã phát minh ra nó vào năm 1975 và bạn có thể về nhà.

Điều cron chưa bao giờ có là phần ở giữa. Một cron job chạy một script cố định. Một loop chạy một model nhìn vào trạng thái hiện tại, quyết định làm gì tiếp theo, làm việc đó, kiểm tra xem nó có hiệu quả không, và quyết định có tiếp tục hay không. Quyết định là của agent, không phải của bạn, và không phải một nhánh được hardcode. Xếp chồng chúng lên, để một loop điều phối và giám sát các loop khác, cho chúng trạng thái chung bền vững, và bạn có thứ mà cron không thể biểu diễn. Cách diễn đạt trung thực không phải là loop là phép màu mới và cũng không phải loop chỉ là cron. Mà là loop là cron cộng với một người ra quyết định trong thân, và phần kỹ thuật thú vị là mọi thứ bạn bọc quanh quyết định đó để nó không chạy lao xuống vực.

## Nó trông như thế nào khi bạn thực sự xây một cái

Đủ lý thuyết rồi. Đường vào chỉ là một dòng. Claude Code đã ra mắt /loop, và ví dụ của chính Boris là điểm khởi đầu kinh điển. Dán cái này vào và thay các danh từ.

/loop babysit all my PRs. Auto-fix build issues, and when comments come in, use a worktree agent to fix them.

> Dịch: /loop trông nom tất cả PR của tôi. Tự sửa các lỗi build, và khi có comment đến, dùng một worktree agent để sửa chúng.

Và đây là công thức đầy đủ hơn của anh. Vài ngày sau, Boris đăng năm mẹo để chạy Opus tự chủ trong nhiều giờ hoặc nhiều ngày.

> Năm mẹo, theo lời anh: dùng auto mode cho quyền để Claude không xin phê duyệt; dùng dynamic workflow để Claude điều phối hàng trăm hoặc hàng nghìn agent nhằm hoàn thành một nhiệm vụ; dùng /goal hoặc /loop để thúc Claude tiếp tục cho đến khi xong; dùng Claude Code trên cloud để bạn có thể đóng laptop; và đảm bảo Claude có cách tự kiểm chứng công việc của mình từ đầu đến cuối.

@bcherny, tháng 6 năm 2026

Mẹo thứ năm là mẹo mà sự thổi phồng bỏ qua còn những người thực hành thì ám ảnh: một loop chỉ đáng tin cậy đến mức khả năng nó kiểm tra công việc của chính mình.

Đó là toàn bộ ý tưởng thu nhỏ. Bạn không viết các bước. Bạn viết ý định và hành vi dừng, và loop prompt agent ở mỗi nhịp. Trên TikTok cách diễn đạt này chạm tới khán giả phổ thông một cách rõ ràng.

> “Loop mode là một trong những dấu hiệu rõ ràng nhất cho thấy AI coding đang chuyển từ các prompt dùng một lần sang các hoạt động chạy nền.”

@ai.native.founder trên TikTok, tháng 6 năm 2026

Phần sâu là Gas Town của Steve [Yegge](https://github.com/gastownhall/gastown), ra mắt vào tháng 1: hai mươi đến ba mươi instance Claude Code được điều phối bởi một Mayor agent, với các patrol agent chạy các loop liên tục và trạng thái được lưu trong git để công việc sống sót qua sự cố. Đó là loop điều phối liên tục giám sát các thread khác mà Trash Panda đang cố diễn đạt, đã được ra mắt và là mã nguồn mở.

Nhưng bài học thực tế nhất trong nghiên cứu là một loop chỉ tốt đến mức khả năng nó tự kiểm tra chính mình. Chủ đề phụ tăng trưởng nhanh nhất không phải là điều phối, mà là kiểm chứng.

> “Coding agent của bạn có thể di chuyển nhanh, nhưng các commit tệ cũng tích lũy nhanh không kém.”

@DanKornas, tháng 6 năm 2026

Kornas đang ra mắt roborev, một tool review mọi commit ở chế độ nền và đưa các phát hiện trở lại agent trong khi context vẫn còn tươi. Một loop mở viết code mà không có phản hồi là một cỗ máy tạo ra những sai lầm đầy tự tin. Một loop viết, chạy, đọc kết quả, và sửa chữa mới là thứ thực sự hoạt động. Loop không phải phép màu. Phản hồi bên trong nó mới là.

## Cú ngoặt: loop giờ là phần đắt đỏ

Đây là nơi nghiên cứu chuyển từ triết học thành một bài toán tài chính. Lời hạ nhiệt sắc bén nhất cho toàn bộ thần thoại agent đến từ một kỹ sư đang làm việc thực tế.

> “Mọi ai agent tôi ra mắt năm nay đều là một vòng for, một lần gọi llm, và một try/catch quanh việc parse json. Thứ duy nhất mang tính agentic ở nó là hóa đơn anthropic vào cuối tháng.”

@rohit_jsfreaky, tháng 6 năm 2026

Hóa đơn đó không phải chuyện đùa. Bằng chứng của tháng: Uber giới hạn các kỹ sư của mình ở mức 1,500 dollars mỗi người cho mỗi tool mỗi tháng đối với Claude Code và Cursor sau khi đốt hết ngân sách AI cả năm trong bốn tháng. Một khi model viết code gần như miễn phí, chi phí chuyển sang loop chạy nó.

> “Thứ tốn kém nhất trong AI coding không còn là viết code nữa, mà là quản lý agent loop.”

@runes_leo, tháng 6 năm 2026

Và kiểu thất bại mà mọi người trong production đều sợ là loop không dừng lại.

> “Không có guardrail, bạn sẽ có các loop vô hạn và những bất ngờ hóa đơn vượt ngân sách nhiều bậc độ lớn.”

@cv_usk, tháng 6 năm 2026

Đó là lý do mọi bài viết nghiêm túc năm 2026 về loop đều hội tụ về cùng ba điểm dừng cứng: số vòng lặp tối đa, phát hiện không có tiến triển, và trần ngân sách token hoặc dollar. Phiên bản lãng mạn của loop là bạn viết các loop và một nghìn agent xây công ty của bạn qua đêm. Phiên bản production là bạn viết các loop, và phần lớn công việc của bạn là đảm bảo chúng dừng lại. Gartner đặt agentic AI ở đỉnh kỳ vọng bị thổi phồng, với chỉ khoảng mười bảy phần trăm tổ chức thực sự triển khai agent. Khoảng cách giữa timeline và các bằng chứng thực tế mới là trạng thái thật của cuộc chơi.

## Không phải loop. Là skill.

Đây là quan điểm của riêng tôi, và là nơi tôi dừng lại sau một tuần theo dõi điều này. Loop là hệ thống ống nước. Tài sản là skill mà nó gọi.

Điểm lặp lại khác của Steinberger đi cặp với điểm về loop và là nửa bền vững hơn: nếu bạn làm việc gì hơn một lần, hãy biến nó thành một skill tự động, và nếu bạn làm việc gì khó, hãy biến nó thành skill sau đó để lần sau là miễn phí. Một loop không có skill tái sử dụng bên trong chỉ là một vòng while-true quanh một người lạ. Một loop gọi một thư viện các skill sắc bén, đã được kiểm tra, có tên gọi là một hệ thống tích lũy dần. Người thực hành trên Reddit đang thực sự chuyển đổi đã nói hay nhất.

> “Nhiều người đang đảo mắt trên Twitter, nhưng tai tôi thì vểnh lên.”

r/ChatGPTCoding, tháng 6 năm 2026

Vậy câu trả lời cho câu hỏi loop là cái quái gì không phải là một quan điểm nóng bỏng về việc prompt engineering đang chết. Mà là thế này: hãy ngừng là thứ nằm trong loop. Viết loop một lần, cho nó những skill đáng gọi và phản hồi để nó có thể tự kiểm tra, giới hạn nó để nó dừng lại, và để nó chạy trên cron trong khi bạn đi quyết định sẽ xây gì tiếp theo. Steinberger và Boris đang mô tả cùng một con vật từ hai phía. Những người duy nhất thực sự biết là những người đã xây một cái. Tin tốt là, tính đến tháng này, đường vào chỉ là một lệnh slash duy nhất.

## Các khuôn mẫu chính từ nghiên cứu

Loop là cron cộng với một người ra quyết định trong thân: model, chứ không phải một nhánh được hardcode, chọn hành động tiếp theo ở mỗi nhịp.

Dòng dõi là có thật: ReAct năm 2022, AutoGPT năm 2023, ralph năm 2025, /goal vào mùa xuân 2026, loop điều phối bây giờ. Ralph đơn agent là chuyện cũ; giám sát đa agent là lớp mới.

Loop chỉ tốt đến mức phản hồi của nó. Review liên tục và các cổng kiểm chứng là thứ khiến một loop đáng tin cậy.

Nguồn lực đắt đỏ đã chuyển từ token sang quản lý loop. Giới hạn số vòng lặp, phát hiện không có tiến triển, đặt ngân sách dollar.

Đơn vị tái sử dụng bên trong loop là một skill, không phải một prompt. Các loop gọi những skill sắc bén có tên gọi sẽ tích lũy; các loop suy diễn lại mọi thứ chỉ đốt tiền.

## Tất cả agent đã báo cáo lại

Reddit: 17 tiếng nói (r/ClaudeAI, r/AI_Agents, r/ExperiencedDevs), 47 thread, 34k upvote

X: 21 tiếng nói (steipete, bcherny, runes_leo), 56 bài đăng, 175 lượt repost

YouTube: 4 tiếng nói (WorkOS, Lenny's Podcast, Y Combinator), bản ghi các buổi nói chuyện

TikTok: 6 tiếng nói (ai.native.founder, nikpolale), 34 clip

Instagram: 4 tiếng nói (sequenzy_com, ai.builders), 14 reel

Hacker News: 12 tiếng nói, 54 câu chuyện, 1k comment

GitHub: 6 repo (gastownhall/gastown, NousResearch/hermes), steipete 259+ PR

Các tiếng nói hàng đầu: steipete, bcherny, runes_leo, rohit_jsfreaky, MatthewBerman

Tổng hợp từ các lần chạy /last30days vào ngày 2026-06-07. Các khía cạnh: thiết kế các loop prompt coding agent, ai loop, coding loop.

Đồng sáng lập một công ty lò nướng tự lái (được Weber mua lại) và công ty trở thành Lyft. Đang xây dựng lại, sớm có thêm. Tôi chạy các loop ra mắt các PR mã nguồn mở trong lúc tôi ngủ, và tôi viết chúng với nghiên cứu /last30days chạy ở chế độ nền.
