# Mở nguồn Skill nhân vật pixel 2D thuần túy Nano Banana 3: 12 bộ mẫu mẹ + mô hình trắng CC0 tám hướng/bốn hướng

- **Tác giả:** Cayden 凯登 (@Cayden970207)
- **Thời gian:** 2026-12-13 12:58:02 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Cayden970207/status/2131992017899303320
- **Loại:** quote-article

> Bài viết được @Cayden970207 chia sẻ (quote) ngày 2026-12-14 00:22:49 (Asia/Saigon): https://x.com/Cayden970207/status/2132164349829738788

![Ảnh bìa](image_01.jpg)

Các nhà phát triển từng làm game indie phong cách pixel hoài cổ (kiểu 《Witchbrook》《Stardew Valley》《Sea of Stars》《Octopath Traveler》), phần lớn đều đã dùng công cụ tạo ảnh AI để thử làm bảng sprite nhân vật (Sprite Sheet) —— và 99% đều dính cùng một loạt hố:

• Sinh pixel trực tiếp ở kích thước nhỏ, đầy màn hình là viền mờ và pixel hỗn hợp (Mixels), đưa vào engine bẩn đến không nhìn nổi;

• Một tấm hình đứng riêng lẻ thì còn được, cứ gắn hoạt ảnh đi bộ 8 hướng là bắt đầu "đổi đầu", chân trái chân phải đi cùng nhịp [ghi chú dịch: chỉ hai chân/hai tay vung cùng phía, dáng đi sai], giữa các khung hình rung loạn;

• Muốn NPC ngồi xuống uống trà, trò chuyện, gảy đàn, AI lại vẽ chết bàn ghế vào trong hình nhân vật, đưa vào game là xuyên mô hình ngay;

• Thử "mô hình 3D chuyển pixel", kết quả đường viền răng cưa nhấp nháy loạn, mất sạch linh khí của pixel vẽ tay 2D thuần túy.

Gần đây khi tôi làm RPG tiên hiệp đẳng cự 2D thuần túy 《Thanh Vân Tiên Trấn》, tôi dẫm xuyên từng cái hố này, cứng rắn mài ra một đường ống sản xuất nhân vật Nano Banana 3 thuần 2D, 100% không dùng tư liệu trả phí của bên thứ ba, sản xuất ổn định hàng loạt 33+ nhân vật chính và NPC. Trước tiên xem thành phẩm thật chúng tôi chạy ra trong game của chính mình bằng phương pháp luận này —— ảnh gia đình 33 nhân vật tiên hiệp nguyên tác không pixel hỗn hợp (Zero Mixel), cùng cảnh "có cảm giác người sống" chạy thực tế trong trà lâu ven nước, có che phủ tiền cảnh 2.5D:

![](image_02.jpg)

▲ Ảnh nhóm lớn thực tế 33 nhân vật chính và NPC nguyên tác không pixel hỗn hợp của 《Thanh Vân Tiên Trấn》 (trích xuất 100% bằng quy trình 2D thuần túy)

![](image_03.jpg)

▲ Hiệu quả thực tế trà lâu ven nước của 《Thanh Vân Tiên Trấn》: gảy cổ cầm, ngồi bàn dài uống trà, trò chuyện, nhân vật và đồ nội thất 2.5D che phủ hòa hợp tự nhiên

Vì toàn bộ quy trình đã ổn như chó già [ghi chú dịch: tiếng lóng, nghĩa cực kỳ ổn định], tôi đóng gói toàn bộ mô hình trắng CC0 nguyên tác thuần túy, 12 bộ mẫu mẹ phong cách vẽ tinh phẩm, script trích xuất không mất mát và tự động gương ghép hình, quy phạm Prompt tránh hố và tham số nhập vào engine bên trong, làm thành một Agent Skill mã nguồn mở dùng ngay khi mở hộp: nb3-pixel-character-craft!

👉 Địa chỉ mã nguồn mở GitHub: https://github.com/cayden970207/nb3-pixel-character-craft

👉 Giấy phép mã nguồn mở: toàn bộ mô hình trắng / mẫu mẹ / khung xương động tác CC0-1.0 (dùng thương mại miễn phí không cần ghi nguồn) + script Python và trình xem trước MIT

👉 Nền tảng tương thích: Antigravity / Claude Code / Cursor / Codex (không có API sinh ảnh cũng phối hợp được với trang web Gemini / Flow kéo tay chạy thông)

## Một, ý tưởng phá cục cốt lõi: vì sao "chỉ viết Prompt" không được? Giải pháp「hai bánh xe cùng chạy」của chúng tôi

Nhiều người dùng Nano Banana 3 làm nhân vật ngay bước đầu đã kẹt chết —— chỉ dựa vào chữ rất khó một lần vẽ ra nhân vật bản đầu pixel sạch, phối màu hài hòa, ngũ quan không gây cười; dù rút thẻ rút được một tấm đẹp, cứ gắn hoạt ảnh 8 hướng là phong cách vẽ và dáng đi lại lập tức buông thả.

Vì vậy cốt lõi khi chúng tôi thiết kế Skill này không phải "dạy bạn học thuộc câu thần chú 500 chữ", mà trực tiếp cho bạn workflow hai bánh xe cùng chạy「thư viện mẫu mẹ phong cách tinh phẩm (Style Starters) + thư viện mô hình trắng nguyên tác 100% CC0 2-Bone IK」:

1️⃣ Chọn một mẫu mẹ phong cách tinh phẩm (không cần vẽ cứng từ số không): trong 12 bộ mẫu mẹ đỉnh kèm theo chọn nhân vật gần nhất với độ phân giải và phong cách vẽ của game bạn, ném vào Nano Banana 3 một câu sửa kiểu tóc/quần áo/phối màu —— thừa hưởng 100% tay nghề pixel đỉnh cấp, nét viền khép kín và quy trình mắt ngọc;

2️⃣ Gắn vào mô hình trắng CC0 8 hướng / 4 hướng: lấy nhân vật đã sửa làm Image 1, thẻ tư thế mô hình trắng hướng tương ứng (ref2) làm Image 2 đưa cho NB3, như "mặc quần áo cho con rối" khóa chết dáng đi và góc chi thể không sai một pixel;

3️⃣ Hai dòng script trích xuất không mất mát + tự động gương ghép hình: tự động căn chỉnh lưới pixel ảo, khử viền tím, trục giữa đầu khóa căn chống rung 0.0px, và tự động gương các hướng đối xứng ghép thành bảng sprite Godot 4 / Unity / Phaser hoàn chỉnh!

## Hai, bom tấn thị giác: thư viện mô hình trắng「đẳng cự 8 hướng」2-Bone IK nguyên tác 100% CC0

Làm game đẳng cự 2D (Isometric 2:1), thứ đáng tiền nhất cũng khó làm nhất chính là một bộ mô hình trắng khung xương 8 hướng động tác mượt mà, chân trái chân phải tuyệt đối không lẫn lộn, và không có rủi ro bản quyền. Chúng tôi tự viết engine dáng đi 2-Bone IK phân tích V4 (mã nguồn mở tại tools/build_mannequin_library.py), tuân thủ nghiêm ngặt đường cong dáng đi 8 khung hình của giáo trình hoạt ảnh Richard Williams (Contact chạm đất / Down hạ xuống / Passing chuyển qua / Up nâng lên):

• Gập gối động học nghịch 2-Bone thật: độ dài xương đùi và cẳng chân không đổi, gót chạm đất mũi chân đạp rời, vung tay tự nhiên có độ trễ, dứt hẳn chân thẳng zombie và đi khập khiễng;

• Mã màu chi trái phải 4 bậc độc sáng: bạc sáng = tay phải chân phải của nhân vật, xám đậm = tay trái chân trái của nhân vật, xám vừa = đầu và eo, viền ngoài khép kín đen than 1px, khiến NB3 phân biệt 100% tay chân trái phải tuyệt đối không đi cùng nhịp;

• Hướng chuẩn + gương tự động tiết kiệm 37.5% sức tính: đẳng cự 8 hướng chỉ cần sinh 5 hướng vàng S / SE / E / NE / N, 3 hướng xanh bạc hà NW / W / SW do script tự động gương!

![](image_04.jpg)

▲ GIF thực tế la bàn mô hình trắng 2-Bone IK đẳng cự 8 hướng nguyên tác 100% CC0: cùng màn hình trình diễn Walk đi bộ + Run chạy + Idle thở + mã màu 4 bậc (24 bộ bảng đầy đủ, 1,152 khung hình không cắt xén)

## Ba, 4 thể hình game kinh điển × 3 phong cách vẽ chủ lưu: từ siêu dễ thương 32px đến chiến kỳ độ nét cao 128px

Làm game pixel tuyệt đối không thể lấy một bộ khung xương co giãn thô bạo! Tỉ lệ đầu-thân, độ dày chi thể và ngân sách pixel ngũ quan của 32px, 48px, 64px, 128px hoàn toàn khác nhau. Chúng tôi tinh chỉnh riêng tỉ lệ cơ thể người cho 4 thể hình RPG pixel kinh điển, tạo thành bậc thang tăng đều hoàn hảo (24px → 36px → 56px → 89px):

① chibi_32 (khung vẽ 32×32, chiều cao thực 24px, ~1.8 đầu thân): đối chiếu 《Pokémon GBA/DS》《Zelda: The Minish Cap》, đầu to chi ngắn siêu dễ thương, độ nhận diện cao;

② cozy_48 (khung vẽ 48×48, chiều cao thực 36px, ~2.2 đầu thân): đối chiếu 《Stardew Valley》《Eastward》, cảm giác khói lửa đời sống ấm áp mạnh nhất;

③ studio_64 (64×64, sản phẩm chủ lực, chiều cao thực 55–59px, ~2.7 đầu thân): đối chiếu 《Witchbrook》《Sea of Stars》《Chrono Trigger》, chúng tôi đồng bộ nâng cấp mô hình trắng và lưới ảo lên 56px / 160×90, khiến mẫu mẹ tinh phẩm 59px gắn vào mô hình trắng 1:1 không co rút, giữ hoàn hảo mắt ngọc 2×3 có điểm sáng trắng 1px và nếp gấp quần áo nhiều lớp;

④ heroic_128 (khung vẽ 128×128, chiều cao thực 89px, ~3.7 đầu thân): đối chiếu 《Fire Emblem》《Octopath Traveler HD》《Castlevania》, vai buông tự nhiên eo thon, khắc họa tinh tế được giáp, áo choàng và hình bóng kiếm đeo!

![](image_05.jpg)

▲ GIF mô hình trắng 2-Bone IK CC0 4 thể hình lớn ⇄ thành phẩm thực tế NB3 cùng màn hình đi đều bước (24px → 36px → 56px → 89px, toàn bộ phóng to nguyên số nghiêm ngặt, không pixel hỗn hợp)

![](image_06.jpg)

▲ Tường tổng quan 12 bộ mẫu mẹ phong cách tinh phẩm tích hợp trong Skill (4 bậc thể hình × đô thị Nhật / tiên hiệp phương Đông / kỳ ảo phương Tây): mỗi ô kèm thẻ tham chiếu 512×512 [#FF00FF](https://x.com/hashtag/FF00FF) kéo ngay, tải xuống là lấy đi đổi trang phục sửa thiết lập nhân vật trực tiếp được

## Bốn, thực chiến cực hạn xuyên đề tài: lấy mẫu mẹ "thiếu nữ Tokyo ấm áp", chỉ 3 lần sinh ảnh biến đổi ma thuật thành "hacker cyberpunk"!

Nhiều người sẽ hỏi: "Mẫu mẹ tích hợp của bạn là đô thị, tiên hiệp, kỳ ảo, vậy tôi làm đề tài cyberpunk, khoa học viễn tưởng, gothic u ám hay tai thú có dùng được không?" Chúng tôi trực tiếp lấy độ tương phản cực đoan nhất làm một lần kiểm chứng thực tế —— biến mẫu mẹ thiếu nữ Tokyo 59px phong cách học đường ấm áp thành thiếu nữ hacker neon cyber khoa học viễn tưởng cứng, rồi gắn mô hình trắng 56px bản mới chạy ra đi bộ đẳng cự 8 khung hình, toàn trình chỉ tốn 3 lần sinh ảnh NB3:

• Lần sinh ảnh thứ 1 (mẫu mẹ đổi thiết lập nhân vật): tải lên thẻ mẫu mẹ thiếu nữ Tokyo + Template A1 kèm theo, một lần trúng lưới 64×64 chính xác, chiều cao thân 60px, rò màu chỉ 0.10%! (Tránh hố độc quyền: làm nhân vật phát sáng cyber khi tách nền trên nền đỏ tươi [#FF00FF](https://x.com/hash[tag/FF0](https://x.com/hashtag/00F0FF)0FF), màu neon tránh đỏ tươi đổi dùng xanh điện #00F0FF + cam hổ phách #FF8C24, tách nền không lẫn màu!)

• Lần sinh ảnh thứ 2～3 (gắn mô hình trắng CC0 56px): lần lượt in nửa đoạn trước h0 (F1–F4) và nửa đoạn sau bước ngược h1 (F5–F8), toàn trình 1:1 không co rút, kính bảo hộ phát sáng, mắt ngọc xanh 2×3, vòng tay toàn ảnh (hologram) và giày chiến không rối một sợi!

![](image_07.jpg)

▲ Hình động thực chiến: mẫu mẹ thiếu nữ Tokyo ➜ một câu sửa thành thiếu nữ hacker cyber ➜ gắn mô hình trắng CC0 56px ra đi bộ mượt 8 khung hình (chỉ 3 lần sinh ảnh NB3, 1:1 không co rút!)

![](image_08.jpg)

▲ Phân giải đồ họa văn bản 3 bước đầu-cuối hacker cyber: kiểm tra từng khung hình từ F1 chạm đất đến F8 nâng đối xứng, đầu không rung

## Năm, không chỉ đẳng cự 8 hướng: Top-Down nhìn từ trên 4 hướng & 14 bộ động tác NPC đời thường phổ biến đóng gói toàn bộ!

Nếu bạn làm RPG 4 hướng nhìn từ trên kinh điển (↓dưới / →phải / ↑trên / ←trái), chỉ cần sinh 3 hướng chuẩn (tổng cộng 6 lần sinh ảnh), hướng trái do script tự động gương. Kiểm chứng thực tế hiệp sĩ 32px, thiếu nữ 48px, kiếm khách 64px toàn bộ đạt rò màu cực thấp 0.00%–0.26% và rung đầu 0.0px:

![](image_09.jpg)

▲ GIF thực tế chơi được hoàn chỉnh ba bậc Top-Down nhìn từ trên 4 hướng (chỉ cần sinh ba hướng S / E / N, W tự động gương từ E)

Ngoài ra, để NPC trong thị trấn không chỉ biết đứng ngốc đi dạo bừa, chúng tôi còn đóng gói toàn bộ 14 bộ khung xương động tác đời thường phổ biến xuyên nhân vật mài ra trong 《Thanh Vân Tiên Trấn》 (mã nguồn mở CC0, vòng lặp 4 khung hình) vào Skill: nằm giường ngủ, gục bàn ngủ gật, ngồi bàn chạm trà [ghi chú dịch: cụng chén trà], bưng bát ăn cơm, vừa đi dạo vừa ăn, mặt đối mặt trò chuyện, tranh chấp cãi nhau, vui vẻ hoan hô, kinh ngạc, thở dài, ôm quyền giang hồ, vẫy tay mời khách, vươn vai, vỗ tay reo hò!

Quy phạm thiết kế then chốt nhất: chúng tôi thực thi nghiêm ngặt luật sắt không nội thất propScope —— động tác chi thể thuần túy nghiêm cấm vẽ bàn ghế, động tác cầm tay chỉ vẽ chén trà nhỏ/bát cơm, tuyệt đối không vẽ chết nội thất vào hình nhân vật, đưa vào game trực tiếp hòa hợp hoàn hảo với che phủ 2.5D của cảnh! Hơn nữa mỗi lần thêm 1 bộ động tác đời thường cho một nhân vật mới, chỉ cần 1～2 lần sinh ảnh NB3:

![](image_10.jpg)

▲ Hình động 14 bộ động tác NPC đời thường phổ biến CC0: khung xương mô hình trắng và in thực tế trình diễn đồng bộ (ngồi bàn cụng trà / chắp tay giang hồ / mặt đối mặt trò chuyện, không lẫn lớp nội thất!)

![](image_11.jpg)

▲ Trình diễn thành phẩm in một cú bấm nhân vật chuẩn mực trưởng thành của 《Thanh Vân Tiên Trấn》 và động tác phổ biến đa hướng (SE / SW / NE / NW)

## Sáu, tiết lộ 4 luật sắt kỹ thuật hậu trường "ổn định ra pixel thật"

Skill này sở dĩ ổn, đằng sau toàn là 4 quy phạm kỹ thuật cứng chúng tôi kiểm chứng thực tế hàng trăm tấm hình rồi khóa chết (đã tích hợp trong SKILL.md và script trích xuất, cài vào tự động có hiệu lực):

1️⃣ Luật sắt khối lưới ảo bội số cao (>= 10× pixel thật/khối ảo): tuyệt đối không sinh cứng pixel trên hình nhỏ 1×/2×! Toàn bộ ánh xạ khối lưới thô trên hình lớn 2K của NB3 (96×54 / 128×72 / 160×90 / 256×144, một khối chiếm 10.6×–26.7× pixel thật), rồi dùng extract_nb3_strip.py làm tìm kiếm pha toàn chu kỳ 10×10 + lấy mẫu trung vị lõi 3×3 khôi phục không mất mát, triệt để tiêu diệt viền mờ và nhiễu JPEG.

2️⃣ Ngân sách ngũ quan cảm nhận độ phân giải: 32/48px hạn chế nghiêm ngặt mắt pixel 1×2 sạch, không miệng; 64px (55–59px) kích hoạt mắt ngọc 2×3 có điểm sáng trắng 1px; 128px mới vẽ lông mày mắt độ nét cao hoàn chỉnh —— trị tận gốc bệnh chung AI vẽ mặt pixel nhỏ thành "miệng hoạt hình gây cười".

3️⃣ Chống rung trục giữa đầu + quét dọn điểm vụn ở rìa: script trích xuất khóa điểm neo ngang ở trung vị vùng 30% phía trước đỉnh đầu, bất kể áo choàng cánh tay vung thế nào, đầu nhân vật theo chiều ngang 0.0px bất động, và tự động dọn điểm vụn vượt biên của khung hình kề.

4️⃣ Van phanh chống đốt hạn mức + tương thích hai kênh: Skill quy định bắt buộc Agent trước tiên làm trình hướng dẫn mở đầu 4 câu hỏi → xác nhận ref1 định trang [ghi chú dịch: hình chốt tạo hình nhân vật] → chạy thử trước 1 hướng (Pilot Gate) nghiệm thu hài lòng rồi mới trải rộng hàng loạt; và đồng thời hỗ trợ Mode A (Agent tự động điều hình) và Mode B (tiếp sức trang web không API: Agent nhả đường dẫn thẻ tham chiếu và Prompt, bạn kéo vào trang web Gemini / Flow tải xuống rồi Agent một cú bấm trích xuất ghép hình)!

## Bảy, lên tay trong 30 giây: một dòng lệnh cài vào AI Agent của bạn!

Toàn bộ repo tinh gọn sạch sẽ, tổng dung lượng chỉ 11 MB, một dòng git clone là cài được vào Antigravity / Claude Code / Cursor / Codex:

# Cài đặt toàn cục Antigravity (khuyến nghị)

git clone https://github.com/cayden970207/nb3-pixel-character-craft.git ~/.gemini/config/skills/nb3-pixel-character-craft

# Hoặc cài đặt trong dự án (tương thích Antigravity / Claude Code / Cursor / Codex)

git clone https://github.com/cayden970207/nb3-pixel-character-craft.git ./.agents/skills/nb3-pixel-character-craft

Cài xong trực tiếp gửi cho Agent của bạn bất kỳ câu nào dưới đây là khởi công được (ngân sách sinh ảnh rõ ràng ngay trước mắt):

• Trải nghiệm thử nước (chỉ 3 lần sinh ảnh): Dùng nb3-pixel-character-craft, lấy mẫu mẹ tiên hiệp phương Đông của studio_64 sửa thành một nữ kiếm khách tóc trắng áo đỏ, chạy thử trước hoạt ảnh đi bộ 1 hướng cho tôi xem.

• RPG nhìn từ trên 4 hướng (6 lần sinh ảnh): Dùng nb3-pixel-character-craft để đổi phong cách mẫu khởi đầu jp_urban của studio_64 (giữ nguyên chiều cao đầy đủ 56-59px & mắt ngọc 2x3!) thành một nhân viên pha chế quán cà phê và sinh một bảng sprite đi bộ 4 hướng topdown4 hoàn chỉnh cho Godot 4.

• Đẳng cự 8 hướng + động tác đời thường (10 + 2 lần sinh ảnh): Dùng nb3-pixel-character-craft, gắn hình nhân vật của tôi lên đi bộ 8 hướng iso8 của studio_64, rồi phối thêm một động tác phổ biến ngồi bàn uống trà và mặt đối mặt trò chuyện.

Trong repo còn tích hợp một trình xem trước tương tác cục bộ 8 tab không phụ thuộc (python3 -m http.server 8899 mở /viewer/), hỗ trợ duyệt toàn bộ 12 bộ mẫu mẹ sao chép Prompt một cú bấm, kiểm tra tinh la bàn mô hình trắng 8 hướng, thậm chí dùng WASD trên bãi cỏ pixel tự mình thử đi nhân vật 4 hướng! references/engine-import-guide.md đi kèm cũng đã sắp xếp xong tham số cắt khung hình, FPS khuyến nghị và điểm neo lòng bàn chân chính xác (foot_y) của Godot 4 / Unity / Phaser 3 / RPG Maker, lấy được PNG 10 giây chạy vào game.

## Tám, kiểm chứng thực tế không ngữ cảnh thật: đổi một Agent khác khởi động lạnh chạy ra「Người đưa thư nấm」& tiến hóa từ vấp hố

Để kiểm chứng nhà phát triển bên ngoài cài vào rốt cuộc có dễ dùng không, chúng tôi vừa đẩy repo lên GitHub, lập tức lấy một Agent độc lập hoàn toàn không có ngữ cảnh lịch sử khác (Codex) trực tiếp một dòng lệnh cài Skill làm vài vòng kiểm chứng khởi động lạnh thật —— kết quả vừa chạy ra nhân vật mới siêu kinh diễm, vừa giúp chúng tôi tại chỗ bắt được hai chi tiết thực chiến và lập tức lặp vào v1.2:

1️⃣ 🍄 Nhân vật nguyên tác hoàn toàn mới「Người đưa thư nấm」(so sánh cùng màn hình 48×48 vs 64×64 + 3 bộ động tác đời thường):

Hoàn toàn không ngữ cảnh lịch sử, trực tiếp để Agent độc lập theo hướng dẫn Skill sửa mẫu mẹ thành người đưa thư nấm đội mũ nấm chấm đỏ, đeo túi đưa thư, một hơi chạy ra so sánh đi bộ Cozy 48×48 và Studio 64×64 bản mới (mắt ngọc 56–59px), còn trực tiếp gắn mô hình trắng động tác phổ biến sản xuất ra 3 bộ hình động đời thường 4 khung hình「vẫy tay chào hỏi / vui vẻ hoan hô / ăn bánh trôi ba màu」!

![](image_12.jpg)

▲ Kiểm chứng khởi động lạnh của Agent độc lập (Codex): GIF so sánh cùng màn hình đi bộ「Người đưa thư nấm」hoàn toàn mới Cozy 48×48 vs Studio 64×64

![](image_13.jpg)

▲ Agent độc lập kiểm chứng gắn mô hình trắng động tác đời thường phổ biến: GIF vòng lặp 4 khung hình ba liên「vẫy tay chào hỏi / vui vẻ hoan hô / ăn bánh trôi ba màu」của người đưa thư nấm

2️⃣ 🧙 Hố thật bắt được khi kiểm chứng &「khóa cứng đầu mũ chống rung (--lock-head)」vừa hợp nhất:

Khi kiểm chứng「tiểu ma nữ rừng」48×48 đội mũ nhọn lớn, chúng tôi phát hiện NB3 vẽ lại từng khung hình sẽ khiến chóp mũ nhảy 1px qua lại giữa X=21/22, chiều rộng mũ thở biến dạng giữa 21/22px (tục gọi Pixel Boiling sôi pixel, phóng đại 6 lần rất rõ). Thế là chúng tôi lập tức thêm mới tools/stabilize_strip.py và tích hợp vào assemble_sheet.py --lock-head: dùng căn chỉnh tương quan chéo mẫu vùng lõi 2D + khóa cứng đầu mũ ở cổ, không sinh ảnh lại mà ép rung đỉnh mũ xuống 0.0px, tỉ lệ sôi đầu từ 28.38% thẳng xuống 2.96%!

![](image_14.jpg)

▲ Kiểm chứng chống rung tiểu ma nữ rừng 48×48 (phóng đại 6×): trái là hình gốc (chóp mũ và chiều rộng mũ sôi 1px), phải là sau một cú bấm --lock-head (đỉnh mũ 0.0px bất động, giữ nguyên vẹn nhấp nhô đi bộ và hoạt ảnh tứ chi)

## Chín, đây chỉ là Skill mã nguồn mở đầu tiên của tôi, kỳ vọng mọi người cùng mài nó ổn hơn!

Cuối cùng cũng muốn rất thành thật nhắc mọi người: nb3-pixel-character-craft là Agent Skill và đường ống kỹ thuật mã nguồn mở đầu tiên của tôi, tầng dưới vẫn dựa vào mô hình sinh ảnh AI (Nano Banana 3). Dù chúng tôi đã thông qua mô hình trắng 2-Bone IK, lấy mẫu khối lưới ảo bội số cao, căn chỉnh dải lõi và khóa cứng đầu mũ kéo tỉ lệ thành phẩm lên một đoạn lớn, nhưng trong sử dụng thực tế, khi đối mặt tạo hình cực đoan (vũ khí siêu lớn, áo choàng bay siêu rộng, mặt lưng đa hướng phức tạp, độ phân giải cực thấp), vẫn có thể xuất hiện rút thẻ không ổn định ngẫu nhiên, biến dạng nhẹ một khung hình hoặc cần tinh chỉnh tay/rút lại.

Chúng tôi mở nguồn hoàn toàn nó (mô hình trắng CC0 + code MIT), chính là hy vọng nó không phải một "thành phẩm khép kín", mà là một điểm khởi đầu mọi người cùng xây dựng! Rất hoan nghênh các nhà phát triển indie, họa sĩ pixel và người chơi kỹ thuật AI:

• Mở Issue ném ra trường hợp lật xe và cảnh biên của bạn (giống như lần này chúng tôi nhờ kiểm chứng tiểu ma nữ đào ra thuật toán chống rung mũ lớn vậy);

• Mở PR đóng góp phương án mạnh hơn —— bất kể là thuật toán chống sôi pixel/tự sửa khung hình thông minh hơn, nhiều mẫu mẹ tinh phẩm phong cách hơn, mô hình trắng chiến đấu/cưỡi/ngâm phép mới, hay plugin nhập một cú bấm Godot / Unity / RPG Maker!

Kinh nghiệm vấp hố của một người có hạn, nhưng cộng đồng cùng mài Prompt, mô hình trắng, script hậu xử lý xuống, chúng ta sẽ làm việc「dùng AI sản xuất hàng loạt ổn định tư liệu game 2D chất lượng cao」càng làm càng ổn, càng làm càng sướng!

👉 Tới thẳng repo (hoan nghênh Star / Fork / PR): https://github.com/cayden970207/nb3-pixel-character-craft
