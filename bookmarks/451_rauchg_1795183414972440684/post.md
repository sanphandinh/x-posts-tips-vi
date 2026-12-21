# RSC is more than server-driven UI. It's a complete serialization and streaming mechanism.

- **Tác giả:** Guillermo Rauch (@rauchg)
- **Thời gian:** 2024-05-28 03:00:53 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rauchg/status/1795183414972440684
- **Loại:** thread (6 bài)

## Bài 1/6

RSC is more than server-driven UI. It's a complete serialization and streaming mechanism.

I built a @nextjs demo that server-renders doge price data, rather than UI, providing an optimal SPA on App Router experience 🧵

[![Video](image_01.jpg)](https://x.com/rauchg/status/1795183414972440684)

*Video (19s) — bấm vào ảnh để xem trên X.*

## Bài 2/6

Demo: https://stream-chart.vercel.app/

First thing you'll notice is that the 'shell' loads instantly.

This is because of PPR: everything outside of the `<Suspense>` region where we read dynamic data (`getPriceData()` and `searchParams`) is pre-rendered.

Like a static SPA!

## Bài 3/6

After the initial static html is flushed, React streams some <script> tags.

Notably, in this case, instead of pushing markup, it's serializing the result of a `Promise`.

The client didn't have to initialize scripts, then hydrate and call `fetch` in an `useEffect` 🤯 https://x.com/rauchg/status/1795183418315084202/photo/1

![The stream shows a <script> tag that pushes data to the client](image_02.jpg)

## Bài 4/6

All it takes to pull this off is passing a `Promise` without `await`-ing it from a server to a client component. https://x.com/rauchg/status/1795183421477540197/photo/1

![Lines of code in a text editor.

async function getChartData(){} <Suspense fallback={<span>Fetching price...</span>}> <Chart chartData={getChartData(searchParams.ticker)} /> </Suspense>](image_03.jpg)

## Bài 5/6

It's not just the roundtrip, I get to:

1️⃣ Trim the data down
If the SPA queried the Kraken API directly, it'd be fetching more data than needed. Or, God forbid, I'd have to create a bespoke endpoint…

2️⃣ Add additional security and o11y
I don't have to expose a third party API, I can add caching, rate limits, logging, and overall make the system more secure and resilient.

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

Why? Server-rendering UI is not always possible / desirable, like with browser-only charting libraries.

Notably, this is the same underlying mechanism that provides an elegant integration and migration path to RSC for SWR and React Query users:
 
https://x.com/shuding_/status/1794461568505352693
