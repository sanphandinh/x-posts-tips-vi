# Cách tạo nội dung AI Influencer với số lượng lớn ở quy mô lớn (Hướng dẫn từng bước & Case Study)

- **Tác giả:** Alex Nguyen (@alexcooldev)
- **Thời gian:** 2026-05-18 00:14:09 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/alexcooldev/status/2056060717942677643
- **Loại:** quote-article

> Bài viết được @alexcooldev chia sẻ (quote) ngày 2026-05-24 20:28:27 (Asia/Saigon): https://x.com/alexcooldev/status/2058540633242128653

![Ảnh bìa](image_01.jpg)

Hiện nay, có rất nhiều ứng dụng self-improvement (phát triển bản thân) đang dùng AI influencer để quảng bá ứng dụng của họ trên TikTok, và chúng đang viral cực mạnh. Bạn có thể xem các tài khoản AI influencer này.

![](image_02.jpg)

![](image_03.jpg)

![](image_04.jpg)

Và đúng vậy, tất cả các tài khoản TikTok này đều đang quảng bá một ứng dụng tên là Her 75. Hoàn toàn organic (tự nhiên), không có quảng cáo trả phí, và ứng dụng đang kiếm hơn 40k USD/tháng. (Như mình đã nhắc trước đây, các nền tảng phân tích đó thường đánh giá thấp doanh thu thật khoảng 50–150%, nghĩa là doanh thu thực tế có thể gần mức 60k–70k USD/tháng với biên lợi nhuận cực kỳ cao.)

![](image_05.jpg)

Và giờ mình sẽ hướng dẫn bạn từng bước cách tạo các AI influencer như thế này bằng [Arcads](https://www.arcads.ai/?utm_source=chatgpt.com). (Tại sao là Arcads? Vì Arcads đang hợp tác với mình và tài trợ credit không giới hạn để mình có thể tạo video AI influencer với số lượng lớn. Nhưng bạn hoàn toàn có thể dùng bất kỳ công cụ AI nào phù hợp với quy trình làm việc của mình.)

Giờ hãy bắt đầu thôi.

### Bước 1: Tạo các AI influencer cực kỳ chân thực bằng GPT Images 2 hoặc Nano Banano với prompt định dạng JSON.

Tại sao dùng định dạng JSON thay vì prompt thông thường? Vì JSON cho bạn một cấu trúc rõ ràng và giúp kết quả đầu ra nhất quán hơn nhiều. Thay vì mỗi lần viết một đoạn prompt ngẫu nhiên, bạn có thể định nghĩa khuôn mặt, kiểu tóc, trang phục, góc máy, ánh sáng, bối cảnh, biểu cảm và phong cách hình ảnh của influencer trong các trường riêng biệt. Điều này giúp tạo nhiều biến thể dễ dàng hơn trong khi vẫn giữ cùng một danh tính qua các video khác nhau. Nó cũng giúp các công cụ AI hiểu chính xác điều bạn muốn và giảm các kết quả ngẫu nhiên.

![](image_06.jpg)

Ảnh JSON (hoạt động rất tốt với GPT Image 2):

```json
{
  "scene": {
    "type": "fitness_transformation_video_frame",
    "setting": "bedroom",
    "lighting": "warm indoor lighting",
    "camera_angle": "front-facing",
    "aspect_ratio": "9:16"
  },
  "subject": {
    "gender": "female",
    "pose": "standing with arms extended sideways",
    "expression": "neutral",
    "clothing": {
      "top": "black sports bra",
      "bottom": "white shorts"
    },
    "appearance": {
      "wet_hair": true,
      "body_type": "average/curvy"
    }
  },
  "background": {
    "wall_color": "light pink",
    "furniture": [
      "white wardrobe",
      "curtains",
      "floor vase with dried plants"
    ],
    "decor": [
      "minimal face sketch wall art",
      "stacked towels"
    ]
  },
  "style": {
    "aesthetic": "minimal cozy lifestyle",
    "platform": "TikTok/Reels"
  }
}
```

Bản dịch tiếng Việt:

```json
{
  "scene": {
    "type": "khung hình video biến đổi thể hình",
    "setting": "phòng ngủ",
    "lighting": "ánh sáng trong nhà ấm áp",
    "camera_angle": "hướng thẳng về phía trước",
    "aspect_ratio": "9:16"
  },
  "subject": {
    "gender": "nữ",
    "pose": "đứng với hai tay dang sang hai bên",
    "expression": "trung tính",
    "clothing": {
      "top": "áo ngực thể thao màu đen",
      "bottom": "quần short màu trắng"
    },
    "appearance": {
      "wet_hair": true,
      "body_type": "trung bình/đầy đặn"
    }
  },
  "background": {
    "wall_color": "hồng nhạt",
    "furniture": [
      "tủ quần áo màu trắng",
      "rèm cửa",
      "bình hoa đặt trên sàn với cây khô"
    ],
    "decor": [
      "tranh treo tường phác họa khuôn mặt tối giản",
      "khăn xếp chồng"
    ]
  },
  "style": {
    "aesthetic": "phong cách sống tối giản, ấm cúng",
    "platform": "TikTok/Reels"
  }
}
```

### Bước 2: Xây dựng toàn bộ quy trình làm video AI bên trong Arcads

Sau khi tạo ảnh AI influencer, mình không muốn nhảy qua lại giữa 10 công cụ khác nhau.

Mình muốn một quy trình duy nhất, nơi mình có thể tạo, thử nghiệm, remix và mở rộng toàn bộ định dạng quảng cáo.

Đó là lý do mình dùng Arcads làm không gian làm việc sáng tạo chính.

Bên trong Arcads, mình có thể dùng các công cụ như GPT Image, Nano Banana, Kling, Seedance, Swap Actor, Camera Angle, Captions, Translate Video, Transcribe, Extract Frame, Extend Videos, Talking Actors, UGC Studio và Create Workflow.

Vì vậy, thay vì nghĩ:

“Để mình tạo một video AI ngẫu nhiên.”

Mình nghĩ:

“Làm sao để xây dựng một cỗ máy nội dung có thể lặp lại?”

Đối với case study này, mục tiêu là tái tạo một video biến đổi thể hình theo phong cách TikTok.

Định dạng rất đơn giản:

Cơ thể trước → cơ thể sau → cảm giác vẫn là cùng một người → chữ ngắn chồng lên video → ứng dụng là hệ thống đứng sau sự biến đổi.

Kiểu như:

“same person btw” (vẫn là cùng một người nhé)

Định dạng này hiệu quả vì hook (điểm thu hút) nằm ở hình ảnh.

Mọi người không cần đọc một caption dài.

Họ hiểu ngay câu chuyện chỉ trong 1 giây.

### Bước 3: Bắt đầu với một video tham chiếu đã được chứng minh hiệu quả

Điều tiếp theo mình cần là một video tham chiếu thật.

Điều này quan trọng vì mình không yêu cầu AI tự nghĩ ra chuyển động một cách ngẫu nhiên.

Mình muốn dùng một mẫu chuyển động TikTok thật và áp dụng nó cho nhân vật AI của mình.

Đối với loại video này, mình tìm một video tham chiếu có:

- một người

- định dạng dọc 9:16

- cơ thể hiện rõ

- chuyển động khoe cơ thể đơn giản

- khung hình camera điện thoại ổn định

- không nhảy múa

- không cắt cảnh nhanh

- không có chuyển động phức tạp

Các video tham chiếu tốt nhất thường rất đơn giản.

Một cô gái đứng trong phòng ngủ, dang tay ra, xoay nhẹ người và thể hiện một góc nhìn về tiến trình tập luyện.

Chỉ vậy thôi.

Video tham chiếu càng tự nhiên, video AI cuối cùng càng tốt.

### Bước 4: Dùng Kling Motion Control bên trong Arcads

Giờ mình tải video tham chiếu lên Kling Motion Control bên trong Arcads.

Đây là phần then chốt.

Video tham chiếu kiểm soát chuyển động.

Nhân vật AI kiểm soát danh tính.

Vì vậy quy trình trở thành:

Video tham chiếu + ảnh nhân vật AI = video AI influencer chân thực

Cách này tốt hơn nhiều so với image-to-video thông thường vì chuyển động đã đến từ một video thật.

Đối với định dạng biến đổi thể hình này, điều đó rất quan trọng.

Những chi tiết nhỏ như nhịp thở, chuyển động của tay, tư thế cơ thể và chuyển động của camera điện thoại là những thứ khiến video có cảm giác thật.

### Bước 5: Làm cho nhân vật AI khớp với video tham chiếu

Đây là chỗ hầu hết mọi người thất bại.

Họ tải lên một video tham chiếu với một tư thế, rồi tải lên một ảnh AI với tư thế hoàn toàn khác.

Rồi kết quả trông rất kỳ lạ.

Để có kết quả tốt hơn, mình cố gắng làm cho các yếu tố sau khớp nhau:

- cùng giới tính

- trang phục tương tự

- tư thế tương tự

- góc máy tương tự

- khung hình tương tự

- ánh sáng tương tự

- mức độ hiện rõ của cơ thể tương tự

Ví dụ, nếu video tham chiếu cho thấy một cô gái mặc đồ tập với hai tay dang ra, nhân vật AI của mình cũng nên mặc đồ tập với tư thế tương tự.

Ảnh AI càng gần với video tham chiếu, việc chuyển giao chuyển động càng sạch.

### Bước 6: Giữ prompt đơn giản

Vì chuyển động đã đến từ video tham chiếu, mình không cần một prompt phức tạp.

Mình chỉ dùng prompt để hướng dẫn tính chân thực và tránh các lỗi AI thường gặp.

Prompt ví dụ:

“Create a realistic vertical TikTok fitness transformation video using the uploaded reference video as the motion guide. Replace the original person with the uploaded AI character. Keep the same body-check pose, camera framing, and casual phone-camera style. Natural blinking, subtle breathing, realistic skin texture, stable body proportions, no face distortion, no body distortion, no extra fingers, no unnatural hands.”

Bản dịch tiếng Việt: “Tạo một video biến đổi thể hình TikTok dọc, chân thực, dùng video tham chiếu đã tải lên làm hướng dẫn chuyển động. Thay người gốc bằng nhân vật AI đã tải lên. Giữ nguyên tư thế khoe cơ thể, khung hình camera và phong cách camera điện thoại tự nhiên. Chớp mắt tự nhiên, thở nhẹ nhàng, kết cấu da chân thực, tỷ lệ cơ thể ổn định, không méo mặt, không méo cơ thể, không thừa ngón tay, không có bàn tay không tự nhiên.”

Prompt đơn giản thường hoạt động tốt hơn ở đây.

Mục tiêu không phải là sự hoàn hảo điện ảnh.

Mục tiêu là tính chân thực đúng chất TikTok.

### Bước 7: Tạo nhiều phiên bản, không chỉ một

Đừng bao giờ chỉ tạo một video duy nhất.

Video AI là một trò chơi số lượng.

Đôi khi kết quả đầu tiên có bàn tay kỳ lạ.

Đôi khi kết quả thứ hai có khuôn mặt không ổn định.

Đôi khi kết quả thứ ba trông giả tạo.

Rồi phiên bản thứ tư đột nhiên trông gần như hoàn hảo.

Đó là lý do mình tạo nhiều biến thể bên trong Arcads.

Cùng một video tham chiếu.

Cùng một nhân vật AI.

Cùng một prompt cơ bản.

Kết quả đầu ra khác nhau.

Rồi mình chọn cái chân thực nhất.

Đây là quy trình thật sự:

Tạo với số lượng lớn → xem xét → chọn cái tốt nhất → remix → mở rộng quy mô.

### Bước 8: Tạo cả phiên bản “trước” và “sau”

Đối với định dạng biến đổi này, mình cần hai tài nguyên nhân vật AI.

Phiên bản đầu tiên là phiên bản “trước”.

Phiên bản này nên trông giống một cơ thể tập luyện của người mới bắt đầu bình thường.

Dễ đồng cảm, chân thực và không quá hoàn hảo.

Phiên bản thứ hai là phiên bản “sau”.

Vẫn là cùng một người, nhưng thon gọn hơn, săn chắc hơn và tự tin hơn.

Điều quan trọng là tính nhất quán về danh tính.

Khuôn mặt, tóc, trang phục, tư thế, góc máy và ánh sáng nên có cảm giác tương tự.

Nếu phiên bản sau trông giống một người hoàn toàn khác, video sẽ mất đi sự tin tưởng.

Sự biến đổi nên có cảm giác đáng tin.

Không cực đoan.

Đáng tin.

Bước 9: Chạy cả hai phiên bản qua cùng một quy trình chuyển động

Giờ mình chạy cả hai ảnh qua Kling Motion Control.

Đầu tiên:

Chuyển động tham chiếu + nhân vật trước = clip trước

Sau đó:

Chuyển động tham chiếu + nhân vật sau = clip sau

Điều này cho mình hai clip có chuyển động tương tự.

Đó là điều khiến sự biến đổi có cảm giác mạnh mẽ hơn.

Người xem thấy cùng một tư thế, cùng một chuyển động, cùng cảm giác về một người, nhưng kết quả cơ thể khác nhau.

Điều đó tạo ra hiệu ứng “same person btw” (vẫn là cùng một người nhé).

### Bước 10: Dùng Arcads để tạo thêm nhiều biến thể

Một khi đã có video cốt lõi, mình có thể dùng các công cụ Arcads khác để tạo thêm nhiều biến thể.

Ví dụ:

Mình có thể dùng Captions để thêm phụ đề.

Mình có thể dùng Translate Video để bản địa hoá nội dung quảng cáo sang các thị trường khác.

Mình có thể dùng Swap Actor hoặc Replace Actor để thử một AI influencer khác.

Mình có thể dùng Camera Angle để tạo một phiên bản hình ảnh khác.

Mình có thể dùng Extract Frame để trích xuất các ảnh tĩnh đẹp từ video.

Mình có thể dùng Extend Videos nếu mình muốn một phiên bản dài hơn.

Mình có thể dùng UGC Studio hoặc Talking Actors nếu mình muốn biến cùng một ý tưởng thành một quảng cáo kiểu người sáng tạo đang nói chuyện.

Đây là lý do Arcads hữu ích.

Nó không chỉ là một công cụ video AI.

Nó trở thành hệ thống sản xuất sáng tạo.

Một ý tưởng có thể nhanh chóng trở thành nhiều biến thể quảng cáo.

### Bước 11: Tạo nhiều hook từ cùng một hình ảnh

Định dạng hình ảnh có thể giữ nguyên, nhưng hook thay đổi mọi thứ.

Ví dụ, mình có thể thử:

“same person btw” (vẫn là cùng một người nhé)

“75 days later…” (75 ngày sau…)

“this is what consistency did” (đây là điều sự kiên trì đã làm được)

“she didn’t need motivation, she needed a system” (cô ấy không cần động lực, cô ấy cần một hệ thống)

“I stopped restarting every Monday” (mình đã ngừng bắt đầu lại vào mỗi thứ Hai)

“POV: you finally stayed consistent” (POV: cuối cùng bạn đã kiên trì được)

“not a diet, just a system” (không phải chế độ ăn kiêng, chỉ là một hệ thống)

Cùng một phong cách video.

Hook khác nhau.

Tâm lý khán giả khác nhau.

Đây là cách mình tìm ra góc tiếp cận chiến thắng.

Hầu hết mọi người cố tạo một video hoàn toàn mới mỗi lần.

Nhưng cách tiếp cận tốt hơn là tìm một định dạng đang hiệu quả, rồi remix hook, nhân vật, CTA và góc tiếp cận của ứng dụng.

### Bước 12: Thêm ứng dụng như lý do đứng sau kết quả

Ứng dụng không nên có cảm giác như một quảng cáo ngẫu nhiên ở cuối.

Nó nên có cảm giác như hệ thống đứng sau sự biến đổi.

Ví dụ:

“Cô ấy không cần thêm động lực. Cô ấy cần một hệ thống.”

Rồi hiển thị ứng dụng:

- trình theo dõi tập luyện

- kế hoạch hằng ngày

- chuỗi ngày duy trì thói quen

- lịch tiến trình

- huấn luyện viên AI

- nhắc nhở bữa ăn

- thử thách 75 ngày

Điều này khiến ứng dụng có cảm giác tự nhiên.

Cấu trúc là:

Biến đổi hình ảnh → sự tò mò → ứng dụng là hệ thống → CTA

Cách đó mạnh hơn nhiều so với chỉ nói:

“Tải ứng dụng này ngay.”

### Bước 13: Xuất các phiên bản tốt nhất và chuẩn bị để đăng

Sau khi tạo và thử nghiệm đủ số biến thể bên trong Arcads, mình chỉ xuất các phiên bản mạnh nhất.

Không phải kết quả đầu ra nào cũng đáng đăng.

Mình chỉ giữ những cái trông:

- chân thực

- đúng chất TikTok

- dễ hiểu

- rõ ràng về cảm xúc

- đáng tin như một sự biến đổi

- đủ mạnh để khiến người xem dừng cuộn

Tại thời điểm này, phần sản xuất cốt lõi đã xong.

Arcads đã giúp mình tạo quy trình nhân vật AI, áp dụng chuyển động thật bằng Kling Motion Control, tạo nhiều biến thể, thử nghiệm các hook khác nhau và chuẩn bị các tài nguyên sáng tạo cuối cùng.

Sau đó mình có thể chuyển sang giai đoạn chỉnh sửa / đăng bài cuối cùng.

Quy trình cuối cùng:

1. Tạo ảnh AI influencer

1. Xây dựng quy trình bên trong Arcads

1. Tìm một video TikTok tham chiếu đã được chứng minh hiệu quả

1. Dùng Kling Motion Control để chuyển giao chuyển động

1. Làm cho nhân vật AI khớp với video tham chiếu

1. Tạo nhiều phiên bản

1. Tạo cả clip nhân vật trước và sau

1. Remix các hook và góc tiếp cận sáng tạo

1. Dùng các công cụ Arcads để tạo thêm nhiều biến thể

1. Xuất các phiên bản tốt nhất

1. Thêm ứng dụng một cách tự nhiên như hệ thống đứng sau sự biến đổi

1. Đăng bài và theo dõi phiên bản nào chuyển đổi tốt nhất

Đây là sức mạnh thật sự của nội dung AI influencer.

Nó không phải là việc tạo một video AI.

Nó là việc xây dựng một cỗ máy sáng tạo có thể lặp lại.

Một định dạng viral có thể trở thành 10, 20 hoặc 50 biến thể khác nhau.

Và khi bạn kết hợp nhân vật AI, chuyển động tham chiếu thật, Kling Motion Control và quy trình Arcads, bạn có thể tạo các video AI influencer đúng chất TikTok ở quy mô lớn mà không cần thuê người sáng tạo UGC cho mỗi lần thử nghiệm.

Bài viết này được tài trợ bởi Arcads AI, vì vậy bạn vẫn có thể tìm các công cụ tương tự phù hợp với nhu cầu của mình. 💪
