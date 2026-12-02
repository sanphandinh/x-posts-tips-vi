# Cách điều khiển X bằng Muse｜Cài Grok Build xong thì dùng được tìm kiếm X và Grok Imagine

- **Tác giả:** 聖星あい＠AI愛好家 (note.com/seisei_ai_1st)
- **Thời gian:** 2026-11-01 20:20:10 (Asia/Saigon, UTC+7)
- **URL:** https://note.com/seisei_ai_1st/n/n955868a90fc7
- **Nền tảng:** note.com
- **Giá / paywall:** price=0, is_limited=False, can_read=True
- **Ghi chú:** Bài này **miễn phí**, `price=0`, `is_limited=false`, `can_read=true`. Đã lấy được toàn bộ body từ API công khai note.com (không bị chặn paywall).
- **Ghi chú dịch:** Bản dịch tiếng Việt đầy đủ từ `post.md`. Nội dung gốc bằng tiếng Nhật. Các đoạn prompt copy-paste được giữ nguyên tiếng Nhật, kèm bản dịch ngay bên dưới.

## Tóm tắt (tiếng Việt)

Bài miễn phí trên note.com của 聖星あい hướng dẫn cài Grok Build vào máy tính của Muse bằng ngôn ngữ tự nhiên, nhờ đó Muse tìm kiếm được trên X và dùng Grok Imagine tạo ảnh/video chất lượng cao hơn. Muse có gói miễn phí, nhưng phần Grok vẫn dùng hạn mức tài khoản Grok của người dùng.

## Media

- `cover.png`: https://assets.st-note.com/production/uploads/images/330961517/rectangle_large_type_2_baa6b4ec85812ee969ab64a842d2efe5.png
- `image_01.png`: https://assets.st-note.com/img/1793522899-UbvPtsANXulBycGRKaLwiegT.png
- `image_02.png`: https://assets.st-note.com/img/1793522906-YQzWCJP2D6gFTR3huxINj1ql.png
- `image_03.png`: https://assets.st-note.com/img/1793522913-D5gjl8EOxIh1JBGreNKdz3ma.png
- `image_04.png`: https://assets.st-note.com/img/1793522919-daAozGrKkiJCqntOhBT2c5wP.png
- `image_05.png`: https://assets.st-note.com/img/1793522935-eIVdB5CzYhZFfrLSM8t6H720.png

## Nội dung đầy đủ

Mình là [聖星あい＠AI愛好家](https://note.com/seisei_ai_1st).

Đã được một thời gian kể từ khi mình bắt đầu dùng agent AI cá nhân “Muse”.

Phần giới thiệu về bản thân Muse (làm được gì, phí, cách bắt đầu, lưu ý) mình đã viết ở bài trước, mời các bạn xem.

Nhờ chat là Muse tra cứu giúp, viết bài giúp. Nhưng có một “không làm được” khá lớn.

**Không tìm kiếm được trên X (Twitter cũ).**

Tìm kiếm mạng xã hội của Muse chỉ gồm Instagram / Threads / Facebook, không có X. Mình cũng đã thử kết nối MCP chính thức của X (quy tắc để AI dùng công cụ của dịch vụ bên ngoài), nhưng vì cơ chế xác thực nên không khớp với luồng liên kết của Muse.

Nói thật, việc tạo ảnh và video thì Muse vẫn làm được. Mình cũng đã làm vài sản phẩm. Chỉ là chất lượng, thành thật mà nói, vẫn chưa ổn; nhiều khi không ra được đúng hình và chuyển động như ý. Mình cũng muốn có một cách tạo chất lượng cao hơn một bậc.

![image](https://assets.st-note.com/img/1793522899-UbvPtsANXulBycGRKaLwiegT.png)

![image](https://assets.st-note.com/img/1793522906-YQzWCJP2D6gFTR3huxINj1ql.png)

## Đổi hướng suy nghĩ: cài Grok Build vào máy tính của Muse

Vì vậy mình đổi cách nghĩ. **Grok vốn đã có sẵn tìm kiếm X (x_search) và Grok Imagine để tạo ảnh/video. Vậy thì cứ cài CLI chính thức của Grok là “Grok Build” vào máy tính của Muse là được.**

CLI là công cụ điều khiển bằng cách gõ lệnh chữ.

……Dù nói vậy, không phải mình tự gõ lệnh. **Toàn bộ phần cài đặt mình giao cho Muse bằng ngôn ngữ tự nhiên.** Không cần kiến thức terminal. Bài này đọc miễn phí toàn văn.

![image](https://assets.st-note.com/img/1793522913-D5gjl8EOxIh1JBGreNKdz3ma.png)

## Trước hết: Muse có thể bắt đầu miễn phí

Nói trước luôn, bản thân Muse **dùng được gói miễn phí**.

Grok Bot mà mình vẫn dùng hằng ngày để vận hành Instagram là cơ chế lấy hợp đồng trả phí của Grok làm tiền đề. So với đó, Muse cho phép “cứ dùng thử miễn phí trước”, nên dễ bắt tay hơn.

Nhưng viết thật thì, tìm kiếm X và tạo Imagine trong bài này dùng hạn mức gói Grok của mình. Muse thì miễn phí, nhưng phần mượn tính năng Grok vẫn cần tài khoản và hạn mức bên phía Grok.

- Cần có: tài khoản Grok. Mình dùng gói trả phí Grok của chính mình. Grok Build, theo trang giá chính thức (kiểm tra ngày 1/11/2026), được ghi là gói miễn phí cũng dùng được với giới hạn số lần.

- Việc sử dụng sẽ tiêu hạn mức của gói. Tìm kiếm X và tạo nội dung đều không phải không giới hạn, nên hãy kiểm tra hạn mức gói của bạn.

## Cài đặt: chỉ cần gửi cho Muse một đoạn này

Lời mình gửi trong chat của Muse roughly là nội dung như dưới. Có thể copy-paste dùng luôn.

```
Grok Buildをインストールして、ログインまで済ませたい。進め方は任せるけど、ルールは守って。
①インストーラーは実行する前に中身を確認して、配布元・インストール先・管理者権限（sudo）の有無を報告して
②ログインやパスワード入力が必要になったら、私が公式画面で自分でやるので、その手前で止まって、どの画面で何をするかだけ教えて
③お金がかかる操作は、私の許可なしにやらないで
④各ステップが終わったら、成功／失敗／スキップを一言で報告して。失敗したら原因と対策案も付けて
```

> Bản dịch prompt:
>
> Mình muốn cài Grok Build và hoàn tất luôn phần đăng nhập. Cách làm thì giao cho bạn, nhưng phải giữ các quy tắc sau.
> ① Trước khi chạy trình cài, hãy kiểm tra nội dung, rồi báo nguồn phân phối, thư mục cài, và có dùng quyền quản trị (sudo) hay không
> ② Nếu cần đăng nhập hoặc nhập mật khẩu, mình sẽ tự làm trên màn hình chính thức, nên hãy dừng ngay trước bước đó và chỉ nói rõ đang ở màn nào, phải làm gì
> ③ Thao tác phát sinh chi phí thì không làm nếu chưa có phép của mình
> ④ Mỗi bước xong, hãy báo một câu: thành công / thất bại / bỏ qua. Nếu thất bại thì kèm nguyên nhân và hướng xử lý

Chỉ vậy thôi. Phần còn lại Muse tự làm trên máy tính của mình.

## Việc Muse đã làm (3 bước)

Thực tế Muse đã làm những việc như sau. Tất cả là việc phía Muse, mình không làm gì cả.

**Bước 1: Kiểm tra nội dung trình cài chính thức**

Muse lưu trình cài chính thức thành file rồi kiểm tra nội dung. Nó xem nguồn phân phối có phải domain chính thức của x.ai không, thư mục cài có nằm dưới home không, và có dùng sudo (quyền quản trị) không.

**Bước 2: Báo “không vấn đề” rồi mới cài**

Báo không vấn đề xong mới chạy trình cài.

**Bước 3: Chạy tới bước kiểm tra phiên bản**

Nó chạy luôn tới bước xác nhận đã cài được hay chưa, kiểm tra phiên bản. Trên máy mình, đã vào được grok 1.0.70.

![image](https://assets.st-note.com/img/1793522919-daAozGrKkiJCqntOhBT2c5wP.png)

## Việc mình làm chỉ là phê duyệt đăng nhập

**Phần mình phải tự làm chỉ là phê duyệt đăng nhập lúc cuối.** Muse đưa URL và mã “xác thực thiết bị”. Xác thực thiết bị là cơ chế để chính chủ xác nhận đăng nhập trên một máy khác với máy đang được điều khiển.

- Mở URL được đưa ra trên điện thoại hoặc PC của mình

- Đăng nhập bằng tài khoản Grok của mình

- Kiểm tra mã rồi phê duyệt

Xong thì phía Muse hiện “Signed in”, hoàn tất.

**Không có lần nào mình đưa mật khẩu cho Muse.** Mình nghĩ đây là điểm hay nhất của cách làm này.

## Thử nghiệm 1: nhờ tìm kiếm X

Cài xong thì lúc dùng vẫn chỉ cần ngôn ngữ tự nhiên.

```
X Searchを使って、「Grok Build」に関する直近7日の公開投稿を5件、日付・アカウント・URL付きで教えて
```

> Bản dịch prompt:
>
> Dùng X Search, cho mình 5 bài đăng công khai về “Grok Build” trong 7 ngày gần nhất, kèm ngày, tài khoản và URL

Kết quả trả về là 5 bài thật. Có cả bài đăng khoảng 16 giờ cùng ngày, mọi URL đều là post thật. Mình dùng ở chế độ chỉ đọc, không đăng bài hay like.

Như vậy, chỉ một lượt chat là đã tra được “X lúc này”.

## Thử nghiệm 2: nhờ Grok Imagine tạo ảnh và video

Tạo nội dung cũng nhờ theo cách tương tự.

```
夕日の海岸を写した写真風の画像を1枚作って
```

> Bản dịch prompt: Hãy tạo 1 tấm ảnh kiểu ảnh chụp bãi biển lúc hoàng hôn

→ Trả về một tấm phong cảnh hoàng hôn trông như ảnh thật (1248×832).

```
夕日の海岸で波が静かに打ち寄せる短い動画を作って
```

> Bản dịch prompt: Hãy tạo một video ngắn, sóng lặng lẽ vỗ vào bãi biển lúc hoàng hôn

→ Tạo được video 6 giây (có tiếng).

![image](https://assets.st-note.com/img/1793522935-eIVdB5CzYhZFfrLSM8t6H720.png)

## Chỗ mình vướng

Chỉ vướng đúng một điểm. Việc tạo nội dung là thao tác cần phê duyệt “có được chạy không”, nên trong môi trường chạy phía sau như Muse, nếu để nguyên thì sẽ dừng vì chờ duyệt. Lần này mình để phía Muse tự duyệt rồi đi tiếp thì mới thông. Nếu dùng trên màn hình thông thường thì chỉ cần trả lời bước xác nhận, không phải chuyện khó.

## Tóm lại

- Cài đặt **chỉ cần nhờ Muse trong chat bằng ngôn ngữ tự nhiên**. Không cần nhớ từng bước cài chi tiết

- Nhờ cài Grok Build, **Muse tìm kiếm được trên X, và tạo được nội dung bằng Grok Imagine chất lượng cao hơn bản tiêu chuẩn của Muse**

- Việc của mình chỉ là phê duyệt đăng nhập (tự kiểm tra URL và mã trên máy mình). Không đưa mật khẩu

- Mẹo là ghi sẵn luật an toàn vào lời nhờ ban đầu (không lộ thông tin bí mật / thao tác tốn tiền phải hỏi trước / mỗi bước báo kết quả)

- Bản thân Muse bắt đầu được miễn phí. Cửa vào thấp hơn Grok Bot

Những thứ mình tưởng “không làm được”, chỉ cần cách đưa công cụ vào là gần như giải quyết được.

## Báo trước kỳ sau: chế độ Muse “mặt trái”

Thực ra phía trước còn nữa.

Nếu dùng một mẹo, Muse sẽ vào “chế độ mặt trái” do mình tự đặt tên, và **có thể tạo cả ảnh, video dành cho người lớn một cách tự do**. Đây là cơ chế khác hệ thống so với phần tạo qua Grok lần này, tầm những thứ làm được khác hẳn.

Cách làm mình đã viết ở bài riêng “裏Museモード” (chế độ Muse mặt trái).

## Mã mời Muse

Hãy thử agent AI cá nhân “Muse”. Nếu trong 48 giờ sau khi tham gia, bạn dùng mã của mình trong [Cài đặt], cả hai chúng ta sẽ nhận 1 tỷ Muse token.

Mã: YAHZWF

Đăng ký tại 👇
Sau khi đăng ký, vào phần cài đặt nhập mã trên để nhận token!

[Muse — Your Personal AI Agent Try Muse, your personal AI agent that gets things done. Give muse.ai](https://muse.ai/join)https://muse.ai/join

Cảm ơn đã đọc đến cuối. Mình là 聖星あい.

> 📣
> Gửi những bạn muốn biết thêm kinh nghiệm thực chiến với công cụ AI

Tại Studio Notes｜Phòng thí nghiệm creator AI, mình chia sẻ kinh nghiệm thực chiến về tạo ảnh/video AI, vận hành SNS, agent AI và tự động hóa. Các bài trả phí như “裏Museモード” thì thành viên đọc được mà không mất thêm tiền.

Gói Standard 1.480 yên/tháng, đọc không giới hạn.

[Xem membership](https://note.com/seisei_ai_1st/membership)

[Studio Notes｜AIクリエイター実験室｜聖星あい＠AI愛好家 AI画像・動画生成、SNS運用、自動化、AIエージェント構築など、私が実際に課金・検証しながら得た知見を共有するメンバーシ note.com](https://note.com/seisei_ai_1st/membership)https://note.com/seisei_ai_1st/membership
