# Các bạn lập trình viên UI, những người làm ML, và những người yêu ngôn ngữ lập trình thân mến của tôi:

- **Tác giả:** Cheng Lou (@_chenglou)
- **Thời gian:** 2026-07-21 08:11:58 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/_chenglou/status/2079373785824932297
- **Loại:** thread (11 bài)

## Bài 1/11

Các bạn lập trình viên UI, những người làm ML, và những người yêu ngôn ngữ lập trình thân mến của tôi:

Sau nhiều tháng và hàng tỷ token, tôi tự hào giới thiệu với các bạn bước đầu tiên trong hành trình chung dài, rất dài của chúng ta để biến vibe coding thành proof engineering (kỹ thuật chứng minh), bắt đầu bằng: làm cho giao diện người dùng có thể kiểm chứng được.

Xin giới thiệu: Freerange, một công cụ zero-API tự động suy ra các khoảng giá trị số trong code của bạn. Nhờ đó, Freerange có thể chứng minh chẳng hạn rằng:
- các layout TS của bạn tuân thủ kích thước bạn đã chỉ định
- chúng không chứa NaN và Infinity
- các chỉ số mảng của bạn luôn nằm trong giới hạn

Tất cả những điều đó, được làm một cách tĩnh (statically). Không cần trình duyệt, không cần chạy code, có thể thả vào bất kỳ codebase nào, và dành cho dân ML: thân thiện với RL

![](image_01.jpg)

## Bài 2/11

Ứng dụng của bạn có rất nhiều con số. Nếu bạn hỏi “chúng ta biết gì về những con số này”, hầu hết các ngôn ngữ lập trình sẽ nói với bạn “không chắc” hoặc giỏi lắm là “đây là các số nguyên”. Điều này không giúp được gì cho bạn lẫn các AI agent

## Bài 3/11

Hãy xét logic thanh tiến trình này. Chúng ta biết gì về start và end ở đây? À, chúng không nên bằng nhau. Nếu không, bạn đang chia cho 0 và BÙM, bạn sẽ mang theo một giá trị Infinity làm ô nhiễm mọi thứ ở phía sau. Freerange audit bắt được điều này https://x.com/_chenglou/status/2079374007724544448/photo/1

![](image_02.jpg)

## Bài 4/11

Một ví dụ nữa, nơi chúng tôi phát hiện sự xung đột giữa kích thước thanh điều hướng của bạn và chiều rộng của trang web trên di động. Không còn những trang web di động xấu xí với kích thước cột tồi nữa! “number -> number” là “string -> string” mới https://x.com/_chenglou/status/2079374193171603778/photo/1

![](image_03.jpg)

![](image_04.jpg)

## Bài 5/11

Ý tưởng của Freerange không hề mới; những công cụ chứng minh mạnh mẽ đã tồn tại ngoài kia rồi. AlphaProof của Google càng thông minh hơn khi họ ném càng nhiều kiểm chứng vào nó. Nhưng trước thời AI, thật không thực tế khi yêu cầu một lập trình viên:
- kiểm chứng tĩnh một số script bẩn khi đang lặp nhanh trên sản phẩm
- đặc biệt là trong các ngôn ngữ thực dụng (dù thiếu nguyên tắc)
- và đặc biệt là khi nó đòi hỏi viết lại từng đoạn code để phục vụ tính thân thiện với chứng minh theo cách kém tiện dụng hơn

## Bài 6/11

Nhưng AI không quan tâm; nó sẽ xuyên qua những lớp dày được làm cho con người và viết lại code nhanh và tốt như cần thiết

Điểm ngọt của cái gọi là “code tốt” đang dần dịch chuyển trong thời đại AI; chúng ta đã phản ứng chậm chạp

## Bài 7/11

Ngày đầu tiên chúng tôi đưa Freerange vào codebase Midjourney của mình, chúng tôi đã bắt được 12 lỗi layout đã lọt qua những agent giỏi nhất. Thật khó trách các LLM vì không bắt được những lỗi đó giữa hàng nghìn file và những phép tính số thực (floating point) chao đảo.

## Bài 8/11

Như một hiệu ứng bậc hai, chúng ta càng dùng những công cụ như Freerange nhiều, các mô hình AI càng trở nên tốt hơn, vì chúng ta sẽ cho nó ăn dữ liệu code đúng hơn và học tăng cường tốt hơn. Còn gì tốt hơn để dạy cho AI, nếu không phải là toán học thực dụng hơn?

## Bài 9/11

Khi lượng code bùng nổ trong vài năm tới, tôi hy vọng những người lo lắng về chất lượng có thể yên tâm rằng có bằng chứng cho thấy khả năng kiểm chứng ngay cả đoạn vibe code tùy tiện nhất của chúng ta có thể theo kịp lượng slop (code rác) đó

Hóa ra toán học là bản đặc tả (spec) tối thượng

## Bài 10/11

Tôi mời bạn xem xét lại lĩnh vực của chính mình một cách cẩn thận và xem liệu một điểm bùng phát đã đến với bạn chưa: bao nhiêu phần trong những gì chúng ta làm, trong các pattern “best practice” hiện có của chúng ta, nên được viết lại để tận dụng một lập trình viên đủ thông minh? Hãy hỏi agent của bạn; bạn có thể sẽ ngạc nhiên!

## Bài 11/11

https://github.com/chenglou/freerange
Hãy chạy nó qua các codebase của bạn và cho một ít phản hồi!

🔗 [GitHub - chenglou/freerange: Kiểm chứng tĩnh code layout của bạn](https://t.co/2meoiB2nFj)

> Kiểm chứng tĩnh code layout của bạn. Đóng góp cho quá trình phát triển chenglou/freerange bằng cách tạo một tài khoản trên GitHub.
