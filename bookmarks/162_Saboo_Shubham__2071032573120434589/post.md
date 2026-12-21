# Towards org-level agent harnesses 

- **Tác giả:** Lance Martin (@RLanceMartin)
- **Thời gian:** 2026-06-27 01:14:31 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/RLanceMartin/status/2070571422913876182
- **Loại:** quote-article

> Bài viết được @Saboo_Shubham_ chia sẻ (quote) ngày 2026-06-28 07:46:58 (Asia/Saigon): https://x.com/Saboo_Shubham_/status/2071032573120434589

![Ảnh bìa](image_01.jpg)

Claude Tag has grown [rapidly](https://www.anthropic.com/news/introducing-claude-tag) in Anthropic. I want to share some of the reasons for this and the behavioral shifts I’ve seen with this agent UX.

---

Single to multi-player

When I joined Anthropic, nearly everyone had their own Claude Code harness with personal connectors. Agent identity was tied to the individual.

Over the past few months, Claude Tag introduced an [org-level agent harness](https://x.com/karpath[y/status](https://claude.com/blog/agent-identity-access-model)/2069822834160124091), giving Claude its own identity, connectors, and skills within Slack.

I saw this give rise to a number of benefits. 

First, I think it helped to level the playing field of contributions. For example, new employees have immediate access to the same harness as everyone else, which helps people onboard more quickly.

Second, a harness with access to shared context, such as public channels in defined security boundaries, has [benefits](https://claude.com/blog/building-effective-human-agent-teams) like reducing work duplication and disseminating best practices.

![](image_02.jpg)

Finally, org-level harnesses open up different types of [multi-player](https://claude.com/blog/building-effective-human-agent-teams) work coordination. Claude works “inline” with teams on problems such as:

- Incidents are posted to a Slack channel and @Claude helps investigate the root cause with multiple engineers in a shared thread

- @Claude is tagged in a long discussion thread to write a postmortem with timeline and actions.

Synchronous to asynchronous

Like many, I've built Slackbots before. When Claude could only manage a limited amount of autonomous work, I needed to steer the bot with regular check-ins, nudges, and approvals.

In the past, the model capability didn't support a smooth asynchronous agent UX and I often found myself just returning to Claude Code in the CLI.

One way to think about product surfaces over time: [Claude is a light source](https://cheekypint.substack.com/p/a-cheeky-pint-with-anthropic-ceo) and the product is the lens that focuses it. As Claude gets more capable, the right product lens changes.

![](image_03.jpg)

With Claude's task length doubling every [four months](https://www.anthropic.com/institute/recursive-self-improvement), Claude Tag became an increasingly appealing product surface.

Of course, this was due to model capability. But, security improvements also made it possible to trust asynchronous work delegation.

Claude got more [resistant to prompt injection](https://www-[cdn.anthr](https://www.anthropic.com/engineering/claude-code-auto-[mode)opic.com/](https://claude.com/blog/agent-identity-access-model)0f0c97ad20d8005706296bd92aa1c27c6b2f4f61/Claude%20Opus%204.8%20System%20Card.pdf)), classifiers (auto-mode) could review actions, and Claude Tag developed a strong security model.

Asynchronous work in Claude Tag also paired well with new primitives, like goal, that let Claude run, measure against the goal, and self-correct:

- "Find opportunities to improve latency, check results, and profile."

- "Migrate framework X→Y across the code. Verify each migration e2e."

Long-horizon work also pairs well with the shift towards HTML as a communication surface for Claude, which @trq212 wrote about [here](https://x.com/trq212/status/2052809885763747935?s=20). 

I’ll often have Claude communicate a large body of experimental or data science work with a custom HTML dashboard and visualizations.

Reactive to proactive

An asynchronous UX often needs Claude to come to you:  if Claude runs for six hours and gets stuck, I want a proactive alert.

But proactivity preferences are task- or user-specific. Claude Tag makes this highly steerable with channel-based memory.

Memory is an important unlock for this UX, because it allows Claude to capture and remember your preferences for proactivity.

@trq212 mentions some examples [here](https://x.com/ClaudeDevs/status/2070235730295865661?s=20): give Claude Tag channel-specific response preferences (e.g., always respond, respond to specific request type) or just tell it specific triggers (e.g., a schedule or event-driven).

![](image_04.jpg)

There are a few places where I use this:

- Experiment monitoring: @Claude monitors a long running experiment and proactively helps to keep it running.

- Proactive search: @claude proactively searches channels so that I understand prior work and best practices before starting on a task.

- Channel watcher: I’ll tell @Claude to "ping me if < some condition is met >”. Claude will @-mention me under these conditions.

---

Claude Tag should be thought of as an org-level agent harness, with Slack being just the first of several surfaces.

It is enabled by a combination of factors, including Claude's capacity for long-horizon tasks and various security-related improvements.

It also unlocked a number of new interaction patterns such as multi-player, asynchronous, and proactive use of Claude.

Finally, it’s complementary with other surfaces for Claude Code, such as the CLI. I often use Claude Tag to initiate work, but follow-up in the CLI for certain tasks that require a more hands-on UX.

To learn more, check out these resources:

- See this [article](https://www.anthropic.com/news/introducing-claude-tag) for an overview of Claude Tag capabilities

- See this [article](https://claude.com/blog/agent-identity-access-model) on agent identity in Claude Tag

- See this [article](https://claude.com/blog/building-effective-human-agent-teams) on multi-player coordination with Claude Tag

- See videos with @trq212 [here](https://x.com/ClaudeDevs/status/2070235730295865661?s=20) and @lydiahallie here
