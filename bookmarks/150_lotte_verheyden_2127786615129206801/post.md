# How to evaluate an agent skill

- **Tác giả:** Lotte (@lotte_verheyden)
- **Thời gian:** 2026-12-01 22:27:16 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/lotte_verheyden/status/2127786615129206801
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Agent skills are great, they enable you to give nuanced instructions to your agent. But when it comes to skills, how do you evaluate them?

It is tempting to evaluate a skill the same way you evaluate a system prompt. But skills are not prompts, and skill evals are not prompt evals. Let's walk through what that means for your skill eval setup.

## Why skill evals are not prompt evals

Evaluating an agent skill differs from evaluating a prompt in two fundamental ways:

### 1. Progressive disclosure

Prompts are always immediately in an agent's context. A skill, on the other hand, uses progressive disclosure: the agent starts with only the frontmatter in context, and loads SKILL.md (and any other files) only if it deems them useful.

This means that, unlike for prompts, you can't just blindly evaluate assuming the agent was aware of the skill content.

![](image_02.jpg)

### 2. Agent behavior is (often) more complex

The decision to put something into a skill implies a that it was too complex to fit everything into one long string that's always completely in the agent's context.

Evaluating a skill therefore means evaluating more complex behavior. This shifts the focus to a specific kind of evals.

## Separate skill routing from skill quality

Before writing evaluators, you need to separate two questions that often get tangled together:

1. Does the agent pick the right skill when left on its own?

1. Does the skill itself actually help when the agent uses it?

This means you will test two things every time you edit your skill:

| Eval | Setup |
| --- | --- |
| **Skill routing** | All skills available (check the right skill is picked, with no interference) |
| **Skill quality (lift)** | `Forced skill` vs. baseline (`No skill` or previous version) |

So how do you evaluate these? 

## Evaluating skill routing

Routing evals test whether the agent loads the right skill (files) when left on its own.

To test this, create a dataset where each item pairs a prompt + environment with the skill file that should be loaded into content (as expected_output). When you [link skills to traces](https://langfuse.com/docs/skill-management/tracing), loading a skill file into [context will be reco](https://langfuse.com/docs/evaluation/evaluation-methods/code-evaluators)rded on a trace, so you can use a code-based evaluator to check this.

![](image_03.jpg)

### 1. Skill-level triggering and coexistence

First, test whether the frontmatter of the skill is clear enough for the agent to load your skill when it should, and leave it alone when it shouldn't.

This gets harder (and more important) as your skill library grows: every new skill competes for attention, so adding a new skill can change routing behavior for existing skills. 

![](image_04.jpg)

### 2. Intra-skill routing (other skill files)

Larger skills use multiple files and progressive disclosure to keep context size low. For example, our [Langfuse skill](https://github.com/langfuse/skills/tree/main/skills/langfuse) keeps core rules and a routing index in SKILL.md and delegates workflows to references:

![](image_05.jpg)

Loading of these sub-files into context needs to be tested individually. Here's an example of 2 items in the dataset we use to test our Langfuse skill:

![](image_06.jpg)

## Evaluating skill quality

Next to skill routing, also test whether using the skill actually improves your agent.

To isolate skill quality from routing, force the agent to use the skill during the run, and compare the results against a baseline (either no skill, or the previous version of the skill). This is similar to any form of agent testing in general. 

Once you run these experiments, how do you decide what to evaluate? There isn't one true-for-all answer. But there are two categories of eval metrics that we often see when people are evaluating skills: 

- outcome & trajectory (quality) metrics

- trajectory efficiency metrics

> Generally, a good starting point for coming to a metric set for your specific agent is the [Evaluate section in our academy](https://langfuse.com/academy/evaluate).

### 1. Task outcome & trajectory

Because skills target multi-step work, concrete outcome and trajectory checks often make sense. The exact metrics you'll measure come from reading your traces ([error analysis](https://langfuse.com/academy/monitoring/error-analysis)) and depend on your use case. Some examples:

Coding

- does the compile without errors? (outcome)

- does the test suite pass? (outcome)

- expected code patterns (outcome)

- clean workspace, no stray temp files (outcome)

CLI/API operations

- no collateral writes (outcome)

- tool adherence, no workarounds (trajectory)

Encoded team workflows

- step order (trajectory)

- output format (outcome)

Some tips:

Score per constraint (avoid one monolithic score). Grade concrete sub-checks (builds_cleanly, uses_production_label, no_collateral_writes) so you can immediately see which requirement breaks.

Pick pass@k vs. pass^k based on user risk. Use pass@k (succeeding at least once in k attempts) for workflows where the agent can iterate. Use pass^k (succeeding across every trial) for actions like production migrations/compliance reviews.

### 2. Trajectory efficiency & cost

Quality evals can still hide severe friction, because strong frontier models often recover from broken instructions. Try to track whether your agent gets the job done efficiently as well: 

1. Tool error rate: non-zero exit codes, 4xx responses, failed tool spans, etc. per run.

> In our own CLI skill iterations, tracking CLI error rate caught a 25% hallucinated-flag rate and a No server URL found retry loop hitting 90% of runs. Both were fixed with two-line edits to SKILL.md.

2. Workaround rate: Track when the agent abandons the skill's recommended path (for example, dropping from your CLI to raw curl, or falling back to web search).

3. Token cost, turns, and wall-clock time (passing runs only): for these metrics, make a distinction between successful vs. failed runs (failed runs often look cheap because the agent gave up early). 

> In production, you can also track the cost of misrouted skills. When an agent loads the wrong skill or misses a needed one, the extra tokens, latency, and degraded outcomes add up quickly and show which routing failures are worth fixing first.

## How to sequence this without Goodharting yourself

Looking at routing, trajectory efficiency, and multi-constraint outcome graders together, it is easy to over-engineer your evaluation suite, or worse, optimize against a flawed metric.

First of all, make sure you are recording skill usage on your agent's traces. Always track which skills are available, when a skill gets loaded into context and which files get loaded exactly. [Skill management in Langfuse](https://langfuse.com/docs/skill-management/overview) does this for you. 

Then, as covered in [Choosing what to evaluate](ht[tps://langfuse.com/academy/evaluate/](https://langfuse.com/blog/2026-06-09-ai-is-eating-ai-engineering)choosing-what-to-evaluate) and AI is eating the AI engineering loop, your metric set should emerge from observing your agent's traces:

1. Start by reading traces. You will learn a lot from just observing how your agent is behaving and form an opinion on how you'd prefer things to go.

1. Add routing evals first. Everything else is noise if the skill never gets loaded.

1. Layer in outcome and trajectory evals. These should be heavily inspired by the outcome of your error analysis.

1. Re-run your no-skill baseline when models upgrade. Newer models absorb older skills, so you know what to drop.

---

Read more articles like this on the [Langfuse blog](https://langfuse.com/blog). 
