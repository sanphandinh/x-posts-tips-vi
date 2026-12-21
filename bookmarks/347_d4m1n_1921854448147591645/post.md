# kept failing at building anything complex with AI

- **Tác giả:** Dan Mindru (@d4m1n)
- **Thời gian:** 2025-05-12 16:06:21 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/d4m1n/status/1921854448147591645
- **Loại:** thread (14 bài)

## Bài 1/14

kept failing at building anything complex with AI

until I tried this: https://x.com/d4m1n/status/1921854448147591645/photo/1

![](image_01.jpg)

## Bài 2/14

if you like to watch a video instead, I got you 
https://www.youtube.com/watch?v=dH4mc9VQ96g 🙌

Let me tell you how I did it:

🔗 [TaskMaster AI and Cursor setup guide for vibe coding entire apps with Claude Sonnet](https://t.co/UtNwkcHS8V)

> All prompts on https://shipixen.com/tutorials/reduce-ai-coding-erro...

## Bài 3/14

I built an entire app with this. 

https://imgxai.com/imgxai

It's a free, bring you own key ChatGPT image gen UI with a ton of advanced options: multiple image generation, a queue system, parallel jobs and detailed controlled from aspect ratio to quality to masking. https://x.com/d4m1n/status/1921854455378567329/video/1

[![Video](image_02.jpg)](https://x.com/d4m1n/status/1921854455378567329)

*Video (24s) — bấm vào ảnh để xem trên X.*

## Bài 4/14

1. Write detailed requirements. 
Spend 15-20m and think this through. The AI doesn't know what you want to build.

Be concise but lay out all details, including tech stack. https://x.com/d4m1n/status/1921854458582978786/photo/1

![](image_03.jpg)

## Bài 5/14

2. Create a PRD.txt / Product requirements document.
(Prompt in the blog post below)

Take the above and create requirements.
Double check these. https://x.com/d4m1n/status/1921854462156538097/photo/1

![](image_04.jpg)

![](image_05.jpg)

![](image_06.jpg)

![](image_07.jpg)

## Bài 6/14

3. Use a task management system.
There are a few options: 

1. Taskmaster AI https://www.task-master.dev/
2. Roocode Boomerang Tasks https://docs.roocode.com/features/boomerang-tasks 
3. Shrimp Task Manager https://github.com/cjo4m06/mcp-shrimp-task-manager
4. Cline Task Tool https://docs.cline.bot/exploring-clines-tools/new-task-tool

After trying them all, I prefer TaskMaster AI.
The MCP works great with Cursor, but you can also use the CLI directly.

## Bài 7/14

But biggest reason to use TaskMaster AI:
It uses Perplexity to do web searches & seems a lot better at figuring out complexity because of it.

From what I've seen, it also identifies dependencies correctly & is good at implementing tasks in logical order.

Back to building.

## Bài 8/14

4. Use a simple build loop that *only* works with tasks, no matter what.

Here's the prompt loop:

"Show tasks"
"What's the next task I should work on? Please consider dependencies and priorities."
"Implement task 2 and all of its subtasks."
"I'd like to add a new task that ..."

Some more examples in the blog post below, but there isn't a lot to it. Just don't go outside of the task management system, things will start to go wrong when your app gets complex.

## Bài 9/14

Tips:
- Always start from a bootstrapped codebase. Don't ever start from scratch. Ideally, bootstrap it with a component library, but also consider form validation and database etc. 

- Treat bugs like tasks. Don't just say “fix it” — describe the bug, what you expected, and how it's failing. Then create a new task and let the AI go at it systematically. If you let it band-aid bugs, you're just kicking the problem down the road.

- When prompting the AI to work on the next task, ensure to provide additional context on e.g. UI preferences, API docs etc. You can also attach images!

- Always start a new chat when implementing the next task

- Be flexible: deprecate outdated tasks and add new ones as you go, but remember to ask it to analyze.

## Bài 10/14

All of these prompts and more are available in this blog post:

https://shipixen.com/tutorials/reduce-ai-coding-errors-with-taskmaster-ai 💪

🔗 [How to Reduce AI Coding Errors with a Claude TaskMaster AI, a task manager MCP](https://t.co/MUaE9dG7Vq)

> Learn how to set up a task manager MCP server (Claude TaskMaster AI) to reduce AI coding errors in Cursor, Windsurf, Lovable. Write a PRD, analyze complexity and break down tasks.

## Bài 11/14

It took me hours to build Imgx AI.

At best I could achieve this level in days instead, so I am quite impressed with what this can do even with current models.

This at a hands of a good developer is a fantastic combo!
What do you think of the app? 
Isn't it kinda cool?

https://imgxai.com/imgx

🔗 [Pro image generation with the gpt-image-1 API](https://t.co/PVXNniZD6z)

> The missing ChatGPT image generation interface. Made for Pro users.

## Bài 12/14

a HUGE thanks to @EyalToledano for making this tool.

It is incredibly awesome and has completely changed my perspective on AI coding.

THANK YOU 🙏

## Bài 13/14

sorry I am such an idiot, the link is: https://imgxai.com/imgx 🤦‍♂️

🔗 [Pro image generation with the gpt-image-1 API](https://t.co/JI1knmxmrR)

> The missing ChatGPT image generation interface. Made for Pro users.

## Bài 14/14

Here's the absolute best thing you can for continued success:

Break down files that are large than 500 lines. 
AI is not great at handling large files. 
It'll remove things and mess up the UI.

So if you have a file that is larger than 500 lines, break it down into smaller modules before working on a new task.

Here's a prompt you can use:
"Break down this file into logical modules so it's easier to ready.
Create directories if needed and move utils and interfaces to separate files, maintaining a domain-driven file structure."
