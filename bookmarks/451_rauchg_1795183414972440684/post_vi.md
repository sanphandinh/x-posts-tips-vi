# RSC không chỉ là UI do server điều khiển. Nó là một cơ chế serialization và streaming hoàn chỉnh.

- **Tác giả:** Guillermo Rauch (@rauchg)
- **Thời gian:** 2024-05-28 03:00:53 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rauchg/status/1795183414972440684
- **Loại:** thread (6 bài)

## Bài 1/6

RSC không chỉ là UI do server điều khiển. Nó là một cơ chế serialization và streaming hoàn chỉnh.

Tôi đã làm một demo @nextjs render ở phía server dữ liệu giá doge, thay vì UI, mang lại trải nghiệm SPA tối ưu trên App Router 🧵

[![Video](image_01.jpg)](https://x.com/rauchg/status/1795183414972440684)

*Video (19s) — bấm vào ảnh để xem trên X.*

## Bài 2/6

Demo: https://stream-chart.vercel.app/

Điều đầu tiên bạn sẽ nhận thấy là 'shell' tải ngay lập tức.

Đó là nhờ PPR: mọi thứ bên ngoài vùng `<Suspense>` nơi chúng ta đọc dữ liệu động (`getPriceData()` và `searchParams`) đều được pre-render.

Giống như một SPA tĩnh!

## Bài 3/6

Sau khi HTML tĩnh ban đầu được flush, React stream một số thẻ <script>.

Đáng chú ý, trong trường hợp này, thay vì đẩy markup, nó đang serialize kết quả của một `Promise`.

Client không phải khởi tạo script, rồi hydrate và gọi `fetch` trong một `useEffect` 🤯 https://x.com/rauchg/status/1795183418315084202/photo/1

![Stream hiển thị một thẻ <script> đẩy dữ liệu tới client](image_02.jpg)

## Bài 4/6

Tất cả những gì cần để làm được điều này là truyền một `Promise` mà không `await` nó từ một server component sang một client component. https://x.com/rauchg/status/1795183421477540197/photo/1

![Các dòng code trong một trình soạn thảo văn bản.

async function getChartData(){} <Suspense fallback={<span>Fetching price...</span>}> <Chart chartData={getChartData(searchParams.ticker)} /> </Suspense>](image_03.jpg)

## Bài 5/6

Không chỉ là vòng roundtrip, tôi còn có thể:

1️⃣ Cắt gọn dữ liệu
Nếu SPA truy vấn trực tiếp Kraken API, nó sẽ lấy nhiều dữ liệu hơn cần thiết. Hoặc, trời cấm, tôi sẽ phải tạo một endpoint riêng…

2️⃣ Thêm bảo mật và o11y bổ sung
Tôi không phải phơi bày một API bên thứ ba, tôi có thể thêm caching, rate limit, logging, và nhìn chung làm hệ thống an toàn và bền bỉ hơn.

![
async function getChartData(ticker = "XDGUSD") {
  const data = await getPriceData(ticker);

  if (data.error.length) {
    throw new Error(data.error.join(", "));
  }

  let convertedData = data.result.slice(-12).map((elem) => {
    let date = new Date(elem[0] * 1000);
    let formattedDate =
      date.toLocaleString("default", { month: "short" }) + " " + date.getDate();
    let averagePrice = (parseFloat(elem[2]) + parseFloat(elem[3])) / 2;
    return {
      date: formattedDate,
      DOGE: averagePrice,
    };
  });

  return convertedData;
}

async function getChartData(ticker = "XDGUSD") {
  const data = await getPriceData(ticker);

  if (data.error.length) {
    throw new Error(data.error.join(", "));
  }

  let convertedData = data.result.slice(-12).map((elem) => {
    let date = new Date(elem[0] * 1000);
    let formattedDate =
      date.toLocaleString("default", { month: "short" }) + " " + date.getDate();
    let averagePrice = (parseFloat(elem[2]) + parseFloat(elem[3])) /](image_04.jpg)

## Bài 6/6

Tại sao? Render UI ở phía server không phải lúc nào cũng khả thi / đáng mong muốn, chẳng hạn với các thư viện biểu đồ chỉ chạy trên trình duyệt.

Đáng chú ý, đây là cùng một cơ chế nền tảng mang lại cách tích hợp và lộ trình chuyển đổi thanh lịch sang RSC cho người dùng SWR và React Query:

https://x.com/shuding_/status/1794461568505352693
