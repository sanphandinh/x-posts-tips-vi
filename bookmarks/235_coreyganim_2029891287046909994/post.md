# OpenClaw Masterclass for Beginners (full tutorial)

- **Tác giả:** Corey Ganim (@coreyganim)
- **Thời gian:** 2026-03-06 19:06:11 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/coreyganim/status/2029891287046909994
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Most people use AI like a chatbot. 

Open a browser, ask a question, copy-paste the answer somewhere else.

But what if your AI could actually do things? 

Send emails, update your calendar, research someone before a meeting, draft content, manage your tasks. 

All from a text message on your phone.  

That's what OpenClaw does. It turns AI into a personal assistant you can message from anywhere, with real tool access, not just chat. 

I've been running it for months. Here's everything you need to know.

PS: I'm hosting  a workshop called 48 Hour AI in Nashville. Two days. 25 business owners. You leave with a fully installed AI operating system, custom-built for your business.

[Details and application here.](https://docs.google.com/document/d/1WPZK819MjYq86hn2QF6Nm70o8XrEJoLPnkec-MvMMds/edit?usp=sharing)

-----------------------------------------

## What Is OpenClaw (And Why Should You Care)?

OpenClaw is a free, open-source tool that turns Claude into a personal AI assistant you can message from anywhere.

Here's the simple version: You install OpenClaw on your computer (or a server). It connects to your messaging apps like WhatsApp, Telegram, Discord, iMessage, or Signal. 

Then you can text your AI assistant just like you'd text a friend, and it responds with real capabilities, not just chat.

### Why this matters for non-technical users:

Most AI tools live in a browser tab. You have to go to them. OpenClaw flips that. Your AI comes to you, wherever you already are.

Waiting in line at the grocery store? Text your assistant to check your calendar and reschedule a meeting.

Driving home? Send a voice note asking it to draft an email to a client.

Lying in bed before sleep? Ask it to research tomorrow's meeting attendees and send you a briefing.

The AI becomes ambient. It's just there, ready to help, in the apps you already use every day.

### Key things that make OpenClaw different:

1. Self-hosted means you own your data. Unlike cloud AI services, OpenClaw runs on your own computer. Your conversations, files, and business data never leave your control. For anyone handling sensitive client information or proprietary business data, this matters.

1. Multi-channel means one assistant, many apps. Connect WhatsApp AND Telegram AND Discord AND iMessage all at once. Same assistant, same memory, accessible from whatever app you prefer at that moment.

1. Tool access means it can actually do things. Regular AI can only talk. OpenClaw can browse the web, run commands, manage files, control apps, send messages, and interact with dozens of other tools. It's the difference between an advisor and an employee.

1. Open source means no vendor lock-in. It's free to use, the code is public, and there's an active community building new features and integrations. You're not dependent on one company's roadmap or pricing changes.

## How to Set It Up (The Non-Technical Version)

I'm going to be honest: setting up OpenClaw requires some comfort with your computer's terminal (that black window where you type commands). But it's not as scary as it sounds, and I'll walk you through exactly what to do.

What you need before starting:

- A Mac or Windows computer (or Linux if you're technical)

- Node.js version 22 or newer (free software, 2-minute install from nodejs.org)

- An API key from Anthropic (the company that makes Claude)

Getting your Anthropic API key:

1. Go to console.anthropic.com and create an account

1. Add a payment method (you'll pay per use, typically $5-20/month for normal usage)

1. Create an API key and copy it somewhere safe

Installing OpenClaw:

Open your terminal (on Mac, search for "Terminal" in Spotlight) and type:

```
npm install -g @openclaw/openclaw
```

Then run the setup wizard:

```
openclaw setup

```

The wizard walks you through everything: entering your API key, choosing which messaging apps to connect, and setting basic preferences.

Finally, start the Gateway:

```
openclaw gateway

```

That's it. OpenClaw is now running on your computer.

Connecting your first messaging app:

For most people, I recommend starting with Telegram. Here's why:

- Setup takes 2 minutes (just create a bot and paste the token)

- No phone number linking or QR code scanning

- Works immediately

- Great for testing before connecting your main apps

WhatsApp is the most popular choice long-term, but it requires scanning a QR code to link your account, similar to WhatsApp Web. The setup wizard guides you through this.

## Security: Keeping Your AI Assistant Safe

This is important. You're giving an AI assistant real access to your accounts and data. Here's how to do it safely.

Rule 1: Always use authentication.

OpenClaw requires a password or token by default. Never disable this. It prevents random people from sending commands to your assistant.

Rule 2: Restrict who can message your bot.

Out of the box, your assistant will respond to anyone who messages it. That's dangerous. Lock it down to only accept messages from your own phone number or specific trusted contacts.

The setup wizard helps you configure this, but the concept is simple: create an "allowlist" of phone numbers or usernames that are permitted to interact with your assistant.

Rule 3: Keep it local by default.

OpenClaw only listens on your local computer by default. It's not exposed to the internet. If you want to access it remotely (like from your phone when you're away from home), use a secure method like Tailscale (a free, easy VPN service) rather than opening ports directly.

Rule 4: Run security audits regularly.

OpenClaw has a built-in command that checks for common security issues:

```
openclaw security audit

```

Run this after any configuration changes. It flags problems and can automatically fix many of them.

Rule 5: Treat it as personal, not shared.

OpenClaw is designed for one person (or one trusted household/team). Don't share access with people you don't fully trust. Each person who can message your assistant has the same level of access you do.

## What Can OpenClaw Actually Do?

Once running, your AI assistant gains serious capabilities. Here's a breakdown:

1. Respond across all your messaging apps

WhatsApp, Telegram, Discord, iMessage, Signal, Slack, Google Chat, and more. You message from any app, and the assistant responds in that same app. No app switching required.

This alone is valuable. Instead of opening a browser and going to Claude, you just text. The friction disappears.

2. Browse the web and do research

Your assistant can open websites, read content, search Google, and compile information. Need to know what a company does before a sales call? Ask your assistant. Want a summary of the latest news on a topic? Text it.

3. Manage files and documents

Create documents, organize folders, convert file formats, compress images. Your assistant has access to your filesystem (within boundaries you set) and can manipulate files on your behalf.

4. Control your browser

Need to fill out a form? Navigate a complex website? Take screenshots of a page? Your assistant can control a web browser, seeing what's on screen and interacting with it just like you would.

5. Connect to your apps through "Skills"

Skills are pre-built instruction sets that teach your assistant how to use specific tools. There's a whole marketplace of community-created skills for things like:

- Google Workspace (Gmail, Calendar, Drive, Docs, Sheets)

- Notion

- Todoist

- Slack

- Image generation

- Voice calls

- And dozens more

Installing a skill is one command. Once installed, your assistant knows how to use that tool.

6. Run on a schedule

Set up automated tasks that run at specific times. Every morning at 6am, have your assistant check your calendar, summarize today's meetings, and send you a briefing. Every Friday at 5pm, have it compile a weekly summary of completed tasks.

7. Connect to your phone

This one is powerful. You can install a companion app on your iPhone or Android that links to your OpenClaw setup. Your assistant can then:

- Take photos using your phone's camera

- Capture screenshots of your phone

- Send push notifications

- Get your current location

- Run commands on your mobile device

This turns your phone into an extension of your AI assistant.

## Real Use Cases From My Workflow

Theory is nice, but here's what I actually use OpenClaw for every single day:

1. Automatic meeting prep

I have a lot of calls with people I've never spoken to before. Before OpenClaw, I'd scramble to research them 5 minutes before the call, or just wing it.

Now, my assistant automatically monitors my calendar. When it sees a call with someone new (someone I haven't met before), it:

- Looks up their LinkedIn profile

- Researches their company

- Finds any recent news or content they've published

- Checks if we have any mutual connections

- Compiles everything into a one-page briefing document

- Saves it to my Google Drive

- Sends me a notification with the link

All of this happens automatically, 30 minutes before the call. I walk into every meeting prepared.

2. Content creation from my phone

I publish daily content, which means I'm always writing. With OpenClaw, I can text something like:

"Write an X article about how to set up Claude Cowork for beginners"

My assistant then:

- Researches the topic (checks official docs, recent articles, common questions)

- Writes a full 800-1000 word article in my voice

- Creates multiple headline options

- Generates thumbnail images

- Uploads everything to Google Drive

- Sends me links to review

I do a quick edit, and it's ready to publish. What used to take 2-3 hours now takes 20 minutes of review and polish.

3. Email and task triage

Every morning, my assistant pulls my tasks that are due today and categorizes them:

- Tasks it can complete for me (like drafting content)

- Tasks it can help with (like research or prep work)

- Tasks that require my direct involvement (like calls or decisions)

It then drafts what it can and sends me a summary. I review, approve, and move on. My mornings are now about reviewing AI-completed work rather than starting everything from scratch.

4. Podcast guest outreach

I host a podcast and constantly need to find and pitch potential guests. I give my assistant a list of YouTube channels or podcasts in my niche. It:

- Researches each creator

- Finds their contact information (email, LinkedIn, etc.)

- Watches/reads their recent content to understand their angle

- Writes personalized pitch emails using my proven template

- Saves each pitch as a Gmail draft ready to send

I review the drafts, make any tweaks, and hit send. Ten personalized pitches that would take me hours now take 15 minutes of review time.

5. Voice calls and follow-ups

Through Twilio integration, my assistant can actually make phone calls. I've used this for:

- Automated appointment reminders to clients

- Follow-up calls after someone downloads a lead magnet

- Quick voice check-ins that would otherwise fall through the cracks

The assistant uses text-to-speech for outbound messages and can transcribe responses.

6. Quick research on the go

This happens multiple times a day. I'm in a conversation and need to reference something. Instead of stopping to look it up, I text my assistant:

"What's the pricing for Notion's team plan?" "Find me the episode number where we discussed X topic" "What's [person's name]'s company and role?"

I get answers in seconds without breaking my flow.

## Common Questions

Do I need to keep my computer running?

Yes, if you're running OpenClaw on your laptop or desktop. The Gateway needs to be running to receive and respond to messages. Most people either:

- Run it on a Mac Mini or old laptop that stays on

- Run it on a small cloud server (DigitalOcean, etc.) for $5-10/month

- Use a Raspberry Pi

If your computer sleeps, you won't get responses until it wakes up.

How much does it cost?

OpenClaw itself is free. You pay for:

- Anthropic API usage (typically $5-20/month for normal use)

- Optionally, a server if you don't want to run it on your own computer

Is it hard to maintain?

Honestly, once set up, it mostly just works. Updates are one command. The community is active and helpful if you hit issues.

Can I use it with ChatGPT instead of Claude?

Yes. OpenClaw supports multiple AI providers including OpenAI, Google's Gemini, and others. Most people use Claude because it's best for tool use and long-context tasks, but you have options.

What if I break something?

OpenClaw has good defaults and safety guardrails. The security audit command catches most issues. And since it's self-hosted, you can always reset to a clean state if needed.

## The Bottom Line

OpenClaw turns AI from a chat interface into a true AI operating system.

Instead of going to AI, AI comes to you. Instead of copy-pasting between apps, your assistant works across all of them. Instead of just getting answers, you get actions completed.

The setup requires some technical comfort. It's not a one-click install. But for anyone who spends hours a day on repetitive knowledge work, the investment pays off quickly.

I've saved 10+ hours per week since implementing my OpenClaw workflows. Not because the AI is magic, but because it removes all the friction between "I need something done" and "it's done."

Resources:

- Official Docs: https://docs.openclaw.ai

- GitHub: https://github.com/openclaw/openclaw

- Community Skills: https://clawhub.com

- Community Discord: https://discord.gg/openclaw

And if you want a fully installed AI operating system (including OpenClaw) then you'll love my in-person 48 Hour AI workshop. April 24-25 in Nashville, TN.

[Details and application here.](https://docs.google.com/document/d/1WPZK819MjYq86hn2QF6Nm70o8XrEJoLPnkec-MvMMds/edit?usp=sharing)
