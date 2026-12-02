# Bài đăng của @aleqsio

- **Tác giả:** Alex (@aleqsio)
- **Thời gian:** 2026-09-11 00:35:27 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/aleqsio/status/2098103071259668557
- **ID:** 2098103071259668557
- **Tương tác (lúc tải):** likes: 280, reposts: 32, replies: 20, quotes: 12, bookmarks: 139, impressions: 61,380
- **Loại:** Bài viết thường (quote)
- **Bookmark #:** 44/99
- **Ngôn ngữ gốc:** en
- **Văn bản dài:** có `note_tweet.text` (dùng bản đầy đủ, không cắt 280 ký tự)

## Nội dung bài

Here's what I think about the @ShopifyEng RN → native migration article:

When I rebuilt the Expo Go UI using Jetpack Compose last year, I already felt that all declarative UI frameworks are fairly similar in use, and that agents do a good job migrating between them when it comes to presentation layers. So I'm not surprised Shopify found it possible to fairly quickly rewrite an existing RN app into two separate native codebases. That was always the easier part.

I think the main problem lies in making sure the business logic layer doesn't diverge when there's nothing keeping it together. We introduced a few minor differences between the two Expo Go platforms despite trying very hard not to.
And consistency vs platform feel is one more question of taste, not something an agent will always solve for you.

I don't think react-native will go away, but I definitely feel react-native is evolving, will evolve further, and I have a couple of predictions:

➡️ More and more low level UIs as native components (either ExpoUI or local expo modules with native code files mixed with JS).
Agents are great at writing presentation layers, so why bother having JS lists with all that complexity and perf costs?

➡️ OTAs are more important than ever, prepare for changes ahead of time.
Slow app store review times vs cheap code push people to allow more customisability from JS, essentially treating the JS layer as server driven UI.

➡️ New UI paradigms mean RN remains valuable.
Think custom, per-user interfaces (made for you UIs streamed inside chat, customizable apps etc.) – you need an interpreted higher level abstraction layer that's easier to define and has an SDK.

➡️ Focus on brownfield with no clear set boundaries. Agents pick and choose if they want to build experiences in native or in JS, with most components/APIs/libraries available both as JS and native entrypoints.

In general: I don't think the falling cost of writing lower level code makes abstractions automatically obsolete. You get for free a lot of community effort on deciding/mapping platform quirks, stuff that would cost tokens and engineering effort otherwise, or even worse, would be missed and be a long-running paper-cut in your app.

I think it makes it necessary to make abstractions lock-in free. Use these opinions and higher level components when they make sense and give value, use lower level super easily and cheaply otherwise.

That's why I'm excited about stuff like Expo UI, the new modules API, our @swmansion libraries that work for both RN and native, and all the other effort we did as a community to make mixing those approaches possible and pain free.

## Bài được quote

- **Tác giả:** Mustafa Ali (@mustafa01ali)
- **Thời gian:** 2026-09-10 20:54:36 (Asia/Saigon, UTC+7)
- **URL:** https://x.com/mustafa01ali/status/2098047492772249730
- **ID:** 2098047492772249730
- **Tương tác (lúc tải):** likes: 5,311, reposts: 529, replies: 260, quotes: 679, bookmarks: 2,833, impressions: 3,261,065
- **Loại:** X Article
- **Tiêu đề:** Shopify is moving from React Native to Native

### Text bài được quote

https://t.co/PcXPOu2rAf

### Nội dung X Article được quote (plain_text đầy đủ)

Shopify is moving all of our mobile apps from React Native back to Swift and Kotlin.
Going all-in on React Native in 2020 was hugely successful for us. We saved a ton of time by building features once, enabled developers with no mobile background to contribute to our apps, and stopped constantly chasing feature parity.
Since then, LLMs have gotten dramatically better. They can use an iOS implementation to build the Android version and vice versa, help developers work outside their usual stack, and keep both platforms aligned through shared specs, tests, and review.
Native still means building and maintaining software on two platforms. That hasn’t gone away. But LLMs can now do enough of the implementation, translation, testing, and review that it’s no longer the deciding factor it was in 2020.
That has made greenfield rebuilds realistic. Shop went from proof of concept to a fully rebuilt native app in the app stores in 12 weeks. Other apps are also underway.
From the beginning, we wanted to contribute back to React Native and help make it better. We’re grateful for how the community embraced React Native Skia, FlashList, and Restyle, and we’re committed to transitioning them cleanly, with clear timelines and no surprises for the people who rely on them.
React Native was the right choice for us in 2020. Native is the right choice for us now. The goal hasn’t changed: build better apps and ship faster.

More details here: https://shopify.engineering/back-to-native

### Ảnh của bài được quote

- `quoted_image_01.jpg` — 1700x680, nguồn: https://pbs.twimg.com/media/HR3Bg9OWoAQYiNW?format=jpg&name=orig
