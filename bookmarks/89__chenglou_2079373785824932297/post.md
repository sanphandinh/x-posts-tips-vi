# My dear UI developers, ML practitioners, and fans of programming language:

- **Tác giả:** Cheng Lou (@_chenglou)
- **Thời gian:** 2026-07-21 08:11:58 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/_chenglou/status/2079373785824932297
- **Loại:** thread (11 bài)

## Bài 1/11

My dear UI developers, ML practitioners, and fans of programming language:

Many months & billions of tokens later, I’m proud to present to you the first step in our long, long collective journey to turn vibe coding onto proof engineering, starting with: making user interfaces verifiable.

Introducing: Freerange, a zero-API tool that automatically deduces your code’s numerical ranges. By doing so, Freerange is able to prove that e.g.:
- your TS layouts obey your specified sizing
- that they’re free of NaNs and Infinity
- that your array indices stay within bounds

All of that, done statically. No browser, no running code, droppable into any codebase, and for the ML folks: RL-friendly

![](image_01.jpg)

## Bài 2/11

Your app has lots of numbers. If you ask “what do we know about these numbers”, most programming languages will tell you “not sure” or at best, “these are integers”. This doesn’t help you nor the AI agents

## Bài 3/11

Consider this progress bar logic. What do we know about start and end here? Well they shouldn’t be equal. Otherwise you’re dividing by zero and BAM, you’d be carrying around an Infinity that pollutes everything downstream. Freerange audit catches this https://x.com/_chenglou/status/2079374007724544448/photo/1

![](image_02.jpg)

## Bài 4/11

Another one, where we found a clash between your navigation bar size and the mobile site’s width. No more ugly mobile websites with bad column sizings! “number -> number” is the new “string -> string” https://x.com/_chenglou/status/2079374193171603778/photo/1

![](image_03.jpg)

![](image_04.jpg)

## Bài 5/11

The idea of Freerange isn’t new at all; powerful provers exist already in the wild. Google’s AlphaProof gets smarter the more verification they threw at it. But pre-AI, it was rather unrealistic to ask a dev to:
- statically verify some dirty scripts when quickly iterating on products
- especially in practical (though unprincipled) languages
- and especially when it involves rewriting chunks of code to cater to proof-friendliness in a way that was less ergonomic

## Bài 6/11

But AI doesn’t care; it’ll cut through the thick layers made for humans and rewrite code as fast and as well as needed

The sweet spot of what constitutes “good code” is gradually shifting in the age of AI; we’ve been having delayed reactions

## Bài 7/11

The first day we introduced Freerange into our Midjourney codebase, we’ve caught 12 layout bugs that slipped through the best agents. Can’t really blame LLMs for not catching those across thousands of files and shaky floating point calculations.

## Bài 8/11

As a second order effect, the more we use tools like Freerange, the better the AI models become, because we’d feed it more correct code data & better reinforcement learning. What better to teach to AI, if not more practical maths?

## Bài 9/11

As the quantity of code explodes in the next few years, I hope the folks worrying about quality can rest assured that there’s evidence that our ability to verify even the most casual vibe code can keep up with the amount of slop

Turns out that math was the ultimate spec

## Bài 10/11

I invite you to re-examine your own domain carefully and see whether a tipping point is already here for you: how much of what we do, of our existing “best practice” patterns, should be rewritten to leverage a sufficiently smart coder? Ask your agent; you might be surprised!

## Bài 11/11

https://github.com/chenglou/freerange
Run it through your codebases and give some feedback!

🔗 [GitHub - chenglou/freerange: Statically verify your layout code](https://t.co/2meoiB2nFj)

> Statically verify your layout code. Contribute to chenglou/freerange development by creating an account on GitHub.
