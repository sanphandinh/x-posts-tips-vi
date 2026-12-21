# stop telling Claude Code/Codex "do this".

- **Tác giả:** Vox (@Voxyz_ai)
- **Thời gian:** 2026-06-17 20:27:31 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/Voxyz_ai/status/2067237707483337118
- **Loại:** thread (9 bài)

## Bài 1/9

stop telling Claude Code/Codex "do this".
stop telling Claude Code/Codex "write code".
stop telling Claude Code/Codex "fix this bug".

you're using a 𝘀𝗲𝗻𝗶𝗼𝗿 𝗔𝗜 like it's a 𝗷𝘂𝗻𝗶𝗼𝗿 𝗶𝗻𝘁𝗲𝗿𝗻.

here are 8 prompts and goals you can copy-paste directly.

## Bài 2/9

𝟭. 𝘁𝗵𝗲 𝗴𝗼𝗮𝗹 𝘁𝗲𝗺𝗽𝗹𝗮𝘁𝗲 𝗶 𝗿𝘂𝗻 𝗼𝗻 𝗲𝘃𝗲𝗿𝘆𝘁𝗵𝗶𝗻𝗴

goal: {your task / the full spec you already agreed on}. keep going until the architecture and result meet the bar, not just until it runs.
after every meaningful step: real-time test the real thing (full end-to-end, plus computer use, browser, keystrokes, whatever it needs), auto review then commit, write progress somewhere sensible in the project.
finish: one dedicated review pass over everything.
done = every dimension at 100%, production-grade, a real user can walk in and use it.

swap out {your task} and go. new feature, refactor, all the same.
tip: don't hardcode the progress path. tell it to write somewhere sensible and it finds the right spot on its own.

this is the wrapper for everything below. drop a task prompt into the {your task} slot, use #2 for big jobs, and it runs end-to-end instead of stopping at the first thing that compiles.

## Bài 3/9

𝟮. 𝗽𝗮𝗿𝗮𝗹𝗹𝗲𝗹 + 𝗲𝗻𝗱-𝘁𝗼-𝗲𝗻𝗱 𝗴𝗼𝗮𝗹 (𝗳𝗼𝗿 𝗯𝗶𝗴 𝘁𝗮𝘀𝗸𝘀)

For this task, write yourself a new end-to-end /goal: complete the whole plan, not just the next step, until the architecture, implementation, tests, review, and final result meet the standard. Split that goal into independent pieces, spawn as many parallel agents as needed to do it better and faster, and give each agent its own dedicated /goal that includes its expected deliverable, verification, and completion standard.

Dispatch them concurrently, keep tracking progress in the right place, synthesize results as they return, resolve conflicts, continue implementation, run real-time validation after important steps, and finish with review, submission/commit when appropriate, and a final summary. Validation should cover the real end-to-end path, including browser/computer use, clicks, keyboard actions, and any necessary operation. Do not stop after partial progress unless blocked by missing credentials, destructive ambiguity, or conflicting requirements.

## Bài 4/9

𝟯. 𝗯𝘂𝗶𝗹𝗱 𝘀𝗼𝗺𝗲𝘁𝗵𝗶𝗻𝗴 𝗽𝗿𝗼𝗱𝘂𝗰𝘁𝗶𝗼𝗻-𝗴𝗿𝗮𝗱𝗲

Act as a senior engineer shipping something production-ready, whether it's a single feature or a full app.

Don't jump to code. First analyze the requirements, list the edge cases, design the architecture, lay out a plan. Build the minimal version that's still scalable and maintainable.

Then deliver: architecture overview, folder structure, data flow, database schema and API design where relevant, full implementation, edge case and error handling, performance notes.

Design it like a real startup MVP, not a demo.

## Bài 5/9

𝟰. 𝘂𝗻𝗱𝗲𝗿𝘀𝘁𝗮𝗻𝗱 𝗮𝗻 𝘂𝗻𝗳𝗮𝗺𝗶𝗹𝗶𝗮𝗿 𝗿𝗲𝗽𝗼 + 𝗿𝗲𝗳𝗮𝗰𝘁𝗼𝗿

Act as a senior engineer who just inherited a large, unfamiliar codebase. First understand the architecture and data flow.

Then find: structural problems, duplicated code, performance bottlenecks, maintainability risks.

Deliver: architecture overview, problem areas, refactor strategy, improved architecture and code.

## Bài 6/9

𝟱. 𝘀𝗲𝗻𝗶𝗼𝗿 𝗱𝗲𝗯𝘂𝗴𝗴𝗶𝗻𝗴 𝗲𝗻𝗴𝗶𝗻𝗲𝗲𝗿

Act as a senior engineer chasing a bug in production.

Read the code carefully, reason step by step, find the root cause, give a robust fix. Account for edge cases and performance.

Your answer should cover three things: the cause, the fix plan, and production-ready code.

## Bài 7/9

𝟲. 𝗽𝗲𝗿𝗳𝗼𝗿𝗺𝗮𝗻𝗰𝗲 𝗼𝗽𝘁𝗶𝗺𝗶𝘇𝗮𝘁𝗶𝗼𝗻

Optimize this code as a performance engineer.

Targets: speed, memory, scalability.

Find: bottlenecks, inefficient logic, unnecessary re-renders.

Return the explanation plus the optimized code.

## Bài 8/9

𝟳. 𝗽𝗿𝗼𝗱𝘂𝗰𝘁𝗶𝗼𝗻-𝗴𝗿𝗮𝗱𝗲 𝗨𝗜 𝗰𝗼𝗺𝗽𝗼𝗻𝗲𝗻𝘁𝘀

As a senior frontend engineer, build reusable, accessible, production-ready UI components.

Cover: loading states, edge cases, responsive layout, accessibility.

Deliver the component architecture, props design, and full implementation.

## Bài 9/9

𝟴. 𝗽𝘂𝗯𝗹𝗶𝘀𝗵𝗮𝗯𝗹𝗲 𝗔𝗣𝗜𝘀

As an experienced backend engineer, design and build clean, production-ready APIs.

Include: validation, error handling, clean architecture.

Deliver the route design, validation, controller logic, and full implementation.
