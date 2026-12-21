# Nếu bạn muốn tự động cào dữ liệu một trang web bằng Python, hãy dùng `autoscraper` 💡

- **Tác giả:** Rohan Paul (@rohanpaul_ai)
- **Thời gian:** 2024-10-31 21:32:57 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rohanpaul_ai/status/1851995781533925881
- **Loại:** thread (3 bài)

## Bài 1/3

Nếu bạn muốn tự động cào dữ liệu một trang web bằng Python, hãy dùng `autoscraper` 💡

Nó gần như là phép thuật 🪄 - Thay vì viết logic cào dữ liệu thủ công, bạn cung cấp một vài giá trị mẫu mà bạn muốn cào, và `autoscraper` sẽ suy ra các quy tắc cào dữ liệu cho bạn.

Nó học các quy tắc cào dữ liệu và trả về các phần tử tương tự. Sau đó bạn có thể dùng đối tượng đã học này với các URL mới để lấy nội dung tương tự hoặc đúng phần tử đó trên những trang mới.

`autoscraper` không yêu cầu XPath hay bộ chọn CSS chi tiết như các thư viện cào dữ liệu truyền thống. Thay vào đó, nó tự động hóa quá trình nhận dạng mẫu bằng cách học từ ví dụ bạn cung cấp.

Hãy thiết kế một ví dụ trong đó chúng ta sẽ cào các tiêu đề mới nhất từ một trang web tin tức nổi tiếng. (Lưu ý: Hãy chắc chắn bạn có quyền hợp pháp để cào trang web mong muốn; cào một số trang có thể vi phạm điều khoản dịch vụ của họ).

Giả sử chúng ta muốn cào các tiêu đề mới nhất từ "BBC News" (chỉ cho mục đích minh họa).

Hãy nhớ thay "BBC News headline example" bằng một tiêu đề thực tế từ trang BBC News để mô hình có thể học từ đó. Sau khi chạy script, bạn sẽ thấy một danh sách các tiêu đề đã cào được.

![](image_01.jpg)

## Bài 2/3

https://x.com/rohanpaul_ai/status/1851995826358489233/photo/1

![](image_02.jpg)

## Bài 3/3

👉 https://github.com/alirezamika/autoscraper
