# Copy This: How I Built & Shipped My First iOS App Using AI

- **Tác giả:** Steve Avon (@SteveAvon40)
- **Thời gian:** 2026-02-19 02:33:08 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/SteveAvon40/status/2024205561332441194
- **Loại:** quote-article

> Bài viết được @AdityaShips chia sẻ (quote) ngày 2026-02-19 16:46:50 (Asia/Saigon): https://x.com/AdityaShips/status/2024420402265804954

![Ảnh bìa](image_01.jpg)

Not sure if anyone will read this, but I just deployed my first app to the iOS App Store. I am very new to this, and I thought sharing my story may help some others that are new and having trouble getting started.

First - a quick about me: I have worked in Salesforce for 10+ years, but with the advancements of AI, I recently decided to take a swing at mobile apps. I wanted to build something quickly so I can get an end-to-end understanding of the process and tools out there. My thought was to try to build something that would be beneficial to me personally, as I don’t expect anyone else to use this.

I’ll start by telling you what the app is and then go into how it was built - the app I created is called Cluck - it is a morning and night routine tracker. A user can set a time for their routine to start, an audio alarm, set their habits, and be reminded constantly to finish their routine. The idea was to ‘nag’ the person with Rooster Clucks so they feel no choice but to finish the routine.

So now, the build. I saw this post by @ErnestoSOFTWARE - 

> Bài đăng được nhúng: https://x.com/i/status/2018392700022563015

- and decided to post this into Claude to get ideas. The ideas generated were very high level, and some I wasn’t a fan of, but there was one that stuck out to me - a morning and night routine tracker. This is something I have struggled with - staying consistent in my routines, so I thought something like this would be beneficial to me.

I went back and forth with Claude for planning, then I was ready to build. I took the idea and plugged it into [Appthetics.com](https://t.co/r0s09HVZfS) - [which I foun](https://x.com/AdityaShips)d on here from @AdityaShips - I asked it to give me some mockups of what the screens could look like. I really like this app - I was able to have a good back and forth to get the screens just right.

Next, I had the Claude web create an MD file with the build plan. I chose to go with React Native and Expo, since I have some familiarity already. I took it and put it into my Claude Code and told it to build. This did take a while - there was a lot of back and forth with me testing and working through the functionality.

Claude definitely did a great job, but there were some things it struggled with: There were issues around the ‘alarm’ - the trigger audio that begins playing when it’s time to start your routine. The refreshing and push notifications were also an issue - took a lot of back and forth with testing.

I wanted to spend as little money as possible here, since it’s not an app I plan to make money on. I wanted free audio, which took a little while to find. I finally found it on pixabay.com - they had a good selection of free audio samples that I considered ‘motivational’ enough. At some point, I want to look into if it’s possible to get famous speeches or something.

I used ChatGPT to generate an app icon. I asked Claude for a prompt, pasted it in, and I got something pretty quick. I was really happy with these results. Finally, I was ready to deploy.

Getting it on the App Store was a little challenging. They require a lot of detail for submission. Luckily, they accepted on my first attempt. It’s a very simple app - I don’t collect any data or use any backend. Your routine is stored in the phone itself. I would imagine more complex apps have a lot less luck. It took 3 days for the app store to approve.

I guess that’s it. If you stuck around this long, I appreciate that very much. This was a fun process, and really didn’t take too long. I hope this helps someone.

Here's a [link to the app](https://apps.apple.com/app/cluck[-daily-routine-t](https://github.com/savon40/Cluck)racker/id6759136957) if you are curious. And here is a link to the repo 

And for those of you wondering, this is what my morning routine looks like:

![](image_02.jpg)
