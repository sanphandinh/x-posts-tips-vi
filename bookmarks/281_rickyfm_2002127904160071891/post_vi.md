# Cùng phân tích sâu vì sao React có INP tốt hơn ở đây:

- **Tác giả:** Ricky (@rickyfm)
- **Thời gian:** 2025-12-20 04:24:24 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rickyfm/status/2002127904160071891
- **Loại:** thread (24 bài)

## Bài 1/24

Cùng phân tích sâu vì sao React có INP tốt hơn ở đây:

## Bài 2/24

Trong bản demo này, có một nút hiển thị số đếm, và một bảng hiển thị kết quả (chúng ta sẽ chạy với cài đặt 10.000 hàng):

https://solid-react-demo.vercel.app/ https://x.com/rickyfm/status/2002128141163413818/photo/1

![](image_01.jpg)

## Bài 3/24

Để có thêm ngữ cảnh, Interaction to Next Paint (INP) đo thời gian từ lúc bắt đầu một cú nhấp chuột đến khi hiển thị bất cứ điều gì cho người dùng:

https://web.dev/articles/inp https://x.com/rickyfm/status/2002128368108777917/photo/1

![](image_02.jpg)

## Bài 4/24

Nếu bạn có điểm INP kém, bạn có thể cải thiện bằng cách giới hạn các cập nhật trong một sự kiện chỉ còn phần phản hồi cần thiết để cho người dùng thấy hành động của họ đã được áp dụng:

https://web.dev/articles/optimize-inp#yield_to_allow_rendering_work_to_occur_sooner https://x.com/rickyfm/status/2002128485058552260/photo/1

![](image_03.jpg)

## Bài 5/24

Với bản demo, điều này có nghĩa là INP chỉ bao gồm việc cập nhật số đếm trên nút. INP không bao gồm toàn bộ kết quả của cú nhấp chuột được cập nhật, như tweet này đang đo:

https://x.com/ryanflorence/status/2001385390058750329?s=20

## Bài 6/24

Để có phép đo đáng tin cậy, hãy dùng chế độ ẩn danh để loại bỏ mọi tiện ích mở rộng có thể đang lắng nghe các sự kiện như 1Password.

Sau đó chúng ta sẽ theo dõi một tương tác bằng tab Lighthouse của DevTools: https://x.com/rickyfm/status/2002129099855470947/photo/1

![](image_04.jpg)

## Bài 7/24

Với React, INP là 80ms, chia ra thành:
- 20ms độ trễ đầu vào
- 1ms xử lý sự kiện
- 60ms độ trễ trình bày https://x.com/rickyfm/status/2002129341753561187/photo/1

![](image_05.jpg)

## Bài 8/24

Chúng ta có thể nhấp vào "view trace" rồi "INP breakdown" ở thanh bên trái để xem một lớp phủ trên bản theo dõi về cách INP được tính: https://x.com/rickyfm/status/2002129455876354057/photo/1

![](image_06.jpg)

## Bài 9/24

Điều này cho thấy độ trễ trước khi React nhận được sự kiện, và độ trễ khi trình bày kết quả, nhưng sự kiện và cập nhật được xử lý nhanh.

Nhìn vào một bản theo dõi ở chế độ dev, chúng ta có thể thấy React đã render một bản cập nhật Blocking nhanh cho số đếm, rồi lên lịch một Transition cho phần còn lại: https://x.com/rickyfm/status/2002129617684214207/photo/1

![](image_07.jpg)

## Bài 10/24

Và nếu bạn chỉ nhìn vào thời gian từ khi React nhận được sự kiện đến lần vẽ đầu tiên, chúng ta có thể thấy thời gian đó chỉ khoảng ~24ms https://x.com/rickyfm/status/2002129768335225000/photo/1

![](image_08.jpg)

## Bài 11/24

Vậy còn các độ trễ trước và sau sự kiện thì sao?

Chúng ta có thể tìm hiểu bằng cách di chuột qua "Input Delay" để xem các phần chậm: https://x.com/rickyfm/status/2002129880595726455/photo/1

![](image_09.jpg)

## Bài 12/24

Tương tự với việc di chuột qua "Presentation Delay": https://x.com/rickyfm/status/2002129967728181389/photo/1

![](image_10.jpg)

## Bài 13/24

Đầu vào bị trễ vì các khung hình hoạt ảnh tốn kém để render Clock trên trang, được nêu là một vấn đề ở đây:

https://web.dev/articles/optimize-input-delay#be_mindful_of_interaction_overlap https://x.com/rickyfm/status/2002130121298489566/photo/1

![](image_11.jpg)

## Bài 14/24

Độ trễ trình bày là vì kích thước khổng lồ của DOM, được nêu là một vấn đề ở đây:

https://web.dev/articles/optimize-inp#minimize_presentation_delay https://x.com/rickyfm/status/2002130236427939979/photo/1

![](image_12.jpg)

## Bài 15/24

Vậy ứng dụng React được tối ưu để ưu tiên INP bằng cách render số đếm của nút trước, trong dưới 1ms. Phần còn lại của độ trễ INP do những thứ ngoài tầm kiểm soát của React gây ra.

## Bài 16/24

Sau tương tác, React lập tức bắt đầu render kết quả. Việc này có tính nhường (yieldy), nên các khung hình hoạt ảnh từ đồng hồ làm kết quả bị trễ nhiều hơn các phiên bản không phải React, nhưng chính việc nhường này cho phép Clock giữ được sự mượt mà và các cú nhấp chuột tiếp theo được xử lý: https://x.com/rickyfm/status/2002130818232430861/photo/1

![](image_13.jpg)

## Bài 17/24

Giờ hãy xem phiên bản của Solid (không có ý chê bai, bạn cũng có thể làm điều này trong React, tôi chỉ giải thích sự khác biệt trong bản demo).

INP của Solid là 210ms, chia ra thành:
- 10ms độ trễ đầu vào
- 30ms xử lý sự kiện
- 180ms độ trễ trình bày https://x.com/rickyfm/status/2002131166938472546/photo/1

![](image_14.jpg)

## Bài 18/24

Nhìn vào bản theo dõi giống như trước, chúng ta có thể thấy thời gian được dùng ở đâu.

Có một độ trễ đầu vào vì cùng lý do như React, nhưng bản cập nhật mất lâu hơn (30ms) và độ trễ xử lý từ layout/paint mất lâu hơn (180ms): https://x.com/rickyfm/status/2002131345791988109/photo/1

![](image_15.jpg)

## Bài 19/24

Điều này là vì trong mã ứng dụng Solid, không có sự tách biệt giữa việc cập nhật số đếm trên nút và việc cập nhật bảng kết quả.

Vì vậy Solid phải cập nhật mọi thứ để hiển thị bất cứ điều gì cho người dùng. Điều đó có nghĩa là phải trả chi phí trong việc xử lý sự kiện, và trong độ trễ trình bày.

## Bài 20/24

Sự đánh đổi là ứng dụng Solid cập nhật bảng nhanh hơn nhiều so với ứng dụng React (như @ryanflorence đã nhắc trong thread ở trên) nhưng phải bỏ khung hình để làm điều đó.

Trong Solid, mất 212ms để cập nhật bảng: https://x.com/rickyfm/status/2002131649853817180/photo/1

![](image_16.jpg)

## Bài 21/24

@ryanflorence Trong React, mất 850ms, nhưng ít khung hình bị bỏ hơn, giữ cho Clock và các tương tác mượt mà.

Đây là cái giá của việc giữ đồng hồ chạy hoạt ảnh và các cú nhấp chuột vẫn tương tác được trong khi bảng đang cập nhật: https://x.com/rickyfm/status/2002131812852904161/photo/1

![](image_17.jpg)

## Bài 22/24

@ryanflorence Điều đó có thể nghe tệ, nhưng đây là một ví dụ hoàn toàn bịa ra. Trong thực tế, cả React và Solid đều bị giới hạn bởi kích thước khổng lồ của DOM và trong cả hai trường hợp cách khắc phục là giảm kích thước DOM bằng các kỹ thuật như virtualization. Khi bạn làm vậy, cả hai đều nhanh.

## Bài 23/24

@ryanflorence tl;dr: trong bản demo bịa ra này, ứng dụng React có INP tốt hơn ứng dụng Solid và giữ cho các khung hình hoạt ảnh cùng tương tác liên tục, nhưng ứng dụng Solid hiển thị kết quả nhanh hơn về tổng thể vì nó chặn luồng để xử lý mọi thứ cùng một lúc. Đó là một sự đánh đổi.

## Bài 24/24

@ryanflorence Phòng khi chưa rõ, đây không phải là một so sánh Solid với React. Bạn có thể xây cả hai phiên bản trong bất kỳ thư viện nào. Ví dụ, bạn có thể trì hoãn kết quả trong Solid như thế này:

---

## Bài được quote — Sergei Garin 🇷🇺 (@MrFlashAccount)

https://x.com/MrFlashAccount/status/2001380927923278144

> @ryanflorence @RyanCarniato @en_JS May mắn là tôi đã có sẵn: https://solid-react-demo.vercel.app/
>
> React chạy ở chế độ concurrent, trong khi solid (rõ ràng) thì không
>
> Chậm hơn 6 lần, 10k phần tử, INP 29ms với react so với 145ms với solidjs.
>
> Tuy nhiên hãy coi đó chỉ để tham khảo, luôn tự kiểm tra https://x.com/MrFlashAccount/status/2001380927923278144/photo/1

![](image_18.jpg)

![](image_19.jpg)
