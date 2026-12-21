# many people asked me how to write CLAUDE.md or AGENTS.md, and i see lots of bad advice fly

- **Tác giả:** Kun Chen (@kunchenguid)
- **Thời gian:** 2026-08-23 11:22:38 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/kunchenguid/status/2091380569716433349
- **Loại:** post

many people asked me how to write CLAUDE.md or AGENTS.md, and i see lots of bad advice flying around

so i took some time to write down a guide in https://blog.kunchenguid.com/p/your-agentsmd-is-a-neural-net

tl;dr
- handwrite your user level AGENTS.md
- for project level ones, you don't write it. you train it like a neural net

i also open sourced my private solution "backpass" at https://github.com/kunchenguid/backpass - it samples your past agent sessions for a repo, distill key learnings and losses, synthesize them, and produce a gradient descent step as a proposal that you can review and apply to improve your AGENTS.md and project level skills

easiest way to run it is just "npx -y backpass" in your repo

hope it helps! please share with whoever you think can benefit from it

🔗 [Your AGENTS.md is a Neural Net](https://t.co/QLAWfVhCFV)

> And here’s how to properly train it with gradient descent
