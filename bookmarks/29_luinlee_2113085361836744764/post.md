# 最近用 Opus 和 Astra 写了不少 UI，发现一个避免 AI slop 并且让界面更好看的秘诀：

- **Tác giả:** Zihua (@luinlee)
- **Thời gian:** 2026-10-22 08:49:44 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/luinlee/status/2113085361836744764
- **Loại:** thread (3 bài)

## Bài 1/3

最近用 Opus 和 Astra 写了不少 UI，发现一个避免 AI slop 并且让界面更好看的秘诀：

在 AGENTS.md 里加上 “Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.”

## Bài 2/3

不加这个的话，这两个模型（尤其是 Opus）生成的页面经常有各种莫名其妙的 slogan 类似的文字，而且界面很容易变得和说明书一样。大部分时候这些说明性文字是可以用更好的设计来避免的。这句话可以让模型把时间花在思考 UI/UX 上，而不是把所有含糊的问题都加上说明

## Bài 3/3

也可以试试我们做的 https://heydeer.ai 这个 AI code review 工具来约束：创建一个 check file 来要求 review 时避免 secondary labels and descriptions 即可（具体可以让你的 coding agent 看看 https://heydeer.ai/docs/check）。

🔗 [Most Accurate AI Code Review Agent · HeyDeer · Try Free](https://t.co/nJOKqvvAcZ)

> HeyDeer is an AI code review agent for GitHub pull requests, with the highest precision in ReviewBench’s default view. It catches real problems in every PR before they ship and fixes them on request.
