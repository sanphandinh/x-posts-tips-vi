# Let's deep dive on why the React gets better INP here:

- **Tác giả:** Ricky (@rickyfm)
- **Thời gian:** 2025-12-20 04:24:24 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rickyfm/status/2002127904160071891
- **Loại:** thread (24 bài)

## Bài 1/24

Let's deep dive on why the React gets better INP here:

## Bài 2/24

In this demo, there's a button that shows a count, and then a table that shows the results (we'll run this with the settings set to 10,000 rows):

https://solid-react-demo.vercel.app/ https://x.com/rickyfm/status/2002128141163413818/photo/1

![](image_01.jpg)

## Bài 3/24

For some context, Interaction to Next Paint (INP) measures the time it takes from the start of a click to show anything to the user:

https://web.dev/articles/inp https://x.com/rickyfm/status/2002128368108777917/photo/1

![](image_02.jpg)

## Bài 4/24

If you have a bad INP score, you can improve it by limiting the updates in a event to only the feedback needed to show the user their action was applied:

https://web.dev/articles/optimize-inp#yield_to_allow_rendering_work_to_occur_sooner https://x.com/rickyfm/status/2002128485058552260/photo/1

![](image_03.jpg)

## Bài 5/24

For the demo, this means INP only includes the button count updating. INP does not include all of the results of the click updating, like this tweet is measuring:

https://x.com/ryanflorence/status/2001385390058750329?s=20

## Bài 6/24

To get a reliable measurement, let's use incognito mode to remove any extensions that might be listening to events like 1Password. 

Then we'll trace an interaction with Lighthouse tab of DevTools: https://x.com/rickyfm/status/2002129099855470947/photo/1

![](image_04.jpg)

## Bài 7/24

For React, INP is 80ms, broken down to:
- 20ms input delay
- 1ms event processing
- 60ms presentation delay https://x.com/rickyfm/status/2002129341753561187/photo/1

![](image_05.jpg)

## Bài 8/24

We can click "view trace" and then "INP breakdown" on the left sidebar to see an overlay on the trace of how INP was computed: https://x.com/rickyfm/status/2002129455876354057/photo/1

![](image_06.jpg)

## Bài 9/24

This shows the delay before React got the event, and a delay presenting the result, but the event and update were handled fast.

Looking at a trace in dev mode, we can see that React rendered a quick Blocking update for the count, and then scheduled a Transition for the rest: https://x.com/rickyfm/status/2002129617684214207/photo/1

![](image_07.jpg)

## Bài 10/24

And if you look at only the time from when React got the event to the first paint, we can see that time is only ~24ms https://x.com/rickyfm/status/2002129768335225000/photo/1

![](image_08.jpg)

## Bài 11/24

So what's with the delays before and after the event?

We can investigate it by hovering over "Input Delay" to see the slow parts: https://x.com/rickyfm/status/2002129880595726455/photo/1

![](image_09.jpg)

## Bài 12/24

Same with hovering over "Presentation Delay": https://x.com/rickyfm/status/2002129967728181389/photo/1

![](image_10.jpg)

## Bài 13/24

The input is is delayed because of the expensive animation frames to render the Clock on the page, called out as a problem here: 

https://web.dev/articles/optimize-input-delay#be_mindful_of_interaction_overlap https://x.com/rickyfm/status/2002130121298489566/photo/1

![](image_11.jpg)

## Bài 14/24

The presentation delay is because of the massive size of the DOM, called out as a problem here:

https://web.dev/articles/optimize-inp#minimize_presentation_delay https://x.com/rickyfm/status/2002130236427939979/photo/1

![](image_12.jpg)

## Bài 15/24

So the React app is optimized to prioritize INP by rendering the count of the button first, in under 1ms. The rest of the INP delay is caused by things outside React's control.

## Bài 16/24

After the interaction, React immediately starts rendering the results. This is yieldy, so the animation frames from the clock delay the results more than non-React versions, but this yielding is what allows the Clock to stay fluid and additional clicks to be handed: https://x.com/rickyfm/status/2002130818232430861/photo/1

![](image_13.jpg)

## Bài 17/24

Now let's look at Solid's version (no shade intended, you can do this in React too, I'm just explaining the differences in the demo).

Solid INP is 210ms, broken down to:
- 10ms input delay
- 30ms event processing
- 180ms presentation delay https://x.com/rickyfm/status/2002131166938472546/photo/1

![](image_14.jpg)

## Bài 18/24

Looking at the trace the same as before, we can see where the time is spent. 

There's an input delay for the same reason as React, but the update takes longer (30ms) and the processing delay from layout/paint takes longer (180ms): https://x.com/rickyfm/status/2002131345791988109/photo/1

![](image_15.jpg)

## Bài 19/24

This is because in the Solid app code, there's no separation between updating the button count, and updating the results table. 

So solid has to update everything to show anything to the user. That means paying the cost in processing the event, and in the presentation delay.

## Bài 20/24

The trade off is that the Solid app updates the table much faster than the React app (as @ryanflorence mentioned in the thread above) but drops frames to do it.

In Solid, it takes 212ms to update the table: https://x.com/rickyfm/status/2002131649853817180/photo/1

![](image_16.jpg)

## Bài 21/24

@ryanflorence In React, it takes 850ms, but there are less dropped frames, keeping the Clock and interactions smooth. 

This is the tax of keeping the clock animating and clicks interactive while the table is updating: https://x.com/rickyfm/status/2002131812852904161/photo/1

![](image_17.jpg)

## Bài 22/24

@ryanflorence That might sound bad, but this is a completely contrived example. In practice, both React and Solid are bound by the massive size of the DOM and in both cases the fix is to reduce the DOM size with techniques like virtualization. When you do that, both are fast.

## Bài 23/24

@ryanflorence tl;dr: in the contrived demo, the React app has better INP than the Solid app and keeps the animation frames and interaction continuous, but the Solid app shows the results faster overall because it blocks the thread to processes everything at once. It's a tradeoff.

## Bài 24/24

@ryanflorence In case it wasn’t clear, isn’t a Solid vs React comparison. You can build both versions in either library. For example, you can defer the results in Solid like this:

---

## Bài được quote — Sergei Garin 🇷🇺 (@MrFlashAccount)

https://x.com/MrFlashAccount/status/2001380927923278144

> @ryanflorence @RyanCarniato @en_JS Fortunately I have it already: https://solid-react-demo.vercel.app/
> 
> React runs in concurrent mode, while solid (obviously) is not
> 
> 6x slowdown, 10k elements, 29ms inp react vs 145ms solidjs. 
> 
> Take it with a grain of salt though, always test yourself https://x.com/MrFlashAccount/status/2001380927923278144/photo/1

![](image_18.jpg)

![](image_19.jpg)
