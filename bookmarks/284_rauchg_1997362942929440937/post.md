# React2Shell

- **Tác giả:** Guillermo Rauch (@rauchg)
- **Thời gian:** 2025-12-07 00:50:09 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/rauchg/status/1997362942929440937
- **Loại:** article

![Ảnh bìa](image_01.jpg)

[This strange data structure](https://github.com/lachlan2k/React2Shell-CVE-2025-55182-original-poc/blob/main/01-submitted-poc[.js#L1) is responsi](https://react2shell.com/)ble for many sleepless nights this week across the industry. This is the now infamous React2Shell payload as discovered by Lachlan Davidson, now widely circulating.

I wanted to provide my point of view on this attack, how it came about, what we’re doing, and the lessons learned.

This vulnerability is a doozy. A juxtaposition of a glaring omission of a safety check, combined with a stunningly brilliant mechanism to exploit it. The solution is like a brain teaser… a riddle to test your hacking skills, or as people in this community call it, “CTF” (capture the flag) exercise.

### Background: JS, React, Flight

First, a JavaScript primer. JS is famous for its highly dynamic nature. Types are dynamic and even code execution is dynamic. This hack exploits these two unique properties of the language, by abusing its inherent duck typing and prototypical nature to fool React’s parser, and JavaScript's ability to execute arbitrary dynamic code at runtime (or 𝚎𝚟𝚊𝚕 it) to make this the most severe possible class of vulnerability. The CVE-2025-55182 is a resulting 10.0/10.0.

Let’s also understand the React side. The vulnerability lies in the React Flight protocol, which is used to encode inputs and outputs for React Server Functions and Server Components (RSC). Why does React need this? The best way to think about RSC is as a “BFF” (Backend for the Frontend) framework, not unlike GraphQL. To make complex UIs really fast, React streams complex data that matches the shape of the rendering tree, in one hop.

Flight is the protocol that allows to transmit this data back and forth. It’s very powerful and complete. Imagine if JSON were able to represent data that’s not yet ready, like a 𝙿𝚛𝚘𝚖𝚒𝚜𝚎, so that your UI can render as fast as possible while some backend or database hasn’t responded yet. With power comes responsibility, so Lachlan smelled trouble.

### The exploit

To explain the exploit, I used @maple3142’s POC as a basis, which is shorter than Lachlan’s. Maple was the first person to exploit the vulnerability 30 hours after the patch came out. That the public fix was available in GitHub for everyone to see, and that it took this long to crack it is a testament to Lachlan’s discovery, which he put 100 hours of work into. That seemingly innocent request body took days of relentless research and trial-and-error.

> Noteworthy: it’s hard to know if Maple had “help” or not. As we partnered with industry peers to protect the internet, a leak of a [crucial clue happened](https://aws.amazon.com/security/security-bulletins/rss/aws-2025-030/#:~:text=%C2%A0%20%C2%A0%20%C2%A0%20%C2%A0%20%C2%A0%20%C2%A0%20%22RegexString%22%3A%20%22(%3Fi)%5C%22status%5C%22%5C%5Cs*%3A%5C%5Cs*%5C%22resolved_model%5C%22%22%2C), which will make sense later 

I was able to simplify Maple’s POC further, to my knowledge this being the minimum-viable-exploit:

```javascript
{
  0: {
    status: "resolved_model",
    reason: 0,
    _response: {
      _prefix: "console.log('☠️')//",
      _formData: {
        get: "$1:then:constructor",
      },
    },
    then: "$1:then",
    value: '{"then":"$B"}',
  },
  1: "$@0",
}
```

If this body is sent to any server running the vulnerable Flight code, like modern Next.js apps, the 𝚌𝚘𝚗𝚜𝚘𝚕𝚎.𝚕𝚘𝚐('☠️') string will be evaluated server side. That string can do virtually anything. Run programs, extract secrets, make network calls. It’s as bad as it gets.

The two key ingredients of the exploit 𝟶 and 𝟷 are called “Chunks” in Flight lingo. The entry point to the exploit is, as I foreshadow earlier, Flight’s key (and awesome!) capability to stream 𝙿𝚛𝚘𝚖𝚒𝚜𝚎’d data. The syntax for that is the @ in the 𝟷: ["$@𝟶" chunk](https://github.com/facebook/react/blob/6875c3eab48179f3c74a8a9f825c09554f683d7d/packages/react-server/src/ReactFlightReplyServer.js#L929-L933). It’s saying: 𝟶 is a 𝙿𝚛𝚘𝚖𝚒𝚜𝚎.

Now: what is this 𝚛𝚎𝚜𝚘𝚕𝚟𝚎𝚍_𝚖𝚘𝚍𝚎𝚕 business? This is the genius piece of the exploit. While Flight is intended to transport “user objects”, Lachlan found a way to confuse React. He’s essentially expressing “internal state”, an object that’s supposed to be private and contain React’s internal book keeping. Anytime React has to represent an “in-flight” object, it uses an internal data structure that keeps track of its status. 𝚛𝚎𝚜𝚘𝚕𝚟𝚎𝚍_𝚖𝚘𝚍𝚎𝚕 means its 𝚟𝚊𝚕𝚞𝚎 is ready to be used.

The key to the hack is the 𝚝𝚑𝚎𝚗 piece. In JS, if an object “quacks like a 𝙿𝚛𝚘𝚖𝚒𝚜𝚎”, meaning it has a 𝚝𝚑𝚎𝚗, then it’s a 𝙿𝚛𝚘𝚖𝚒𝚜𝚎. Since we used $@𝟶, React will eventually "𝚊𝚠𝚊𝚒𝚝" (.𝚝𝚑𝚎𝚗()) this data. To abuse this machinery, we set 𝚝𝚑𝚎𝚗: "$𝟷:𝚝𝚑𝚎𝚗", which will be called recursively. This is where Flight's glaring omission happens. This : syntax is designed to introduce references between user-defined objects, not to access the internal machinery of the JS runtime. (You’ll see that many exploits floating around (unnecessarily but successfully) access __𝚙𝚛𝚘𝚝𝚘__ or 𝚙𝚛𝚘𝚝𝚘𝚝𝚢𝚙𝚎.) Being able to freely access these is the usual smoking gun of this class of vulnerability.

The [CVE patch introduces 𝚑𝚊𝚜𝙾𝚠𝚗𝙿𝚛𝚘𝚙𝚎𝚛𝚝𝚢 checks](https://github.com/facebook/react/commit/bbed0b0ee64b89353a40d6313037bbc80221bc3d#diff-80176ba145466a6b4b583b8c2a66d815d792b3b50adb8acb39e75afa856daea1R921) to prevent this access. This is the primary safety omission in React and it’s a fundamental one, analogical to our-of-bounds memory access in C or use-after-free.

Once we fool React into resolving this chunk, it’s initialized with a hijacked, fake _𝚛𝚎𝚜𝚙𝚘𝚗𝚜𝚎. The next key of the attack is the access to a code evaluation mechanism. You’ll notice the attack uses a value that references a $𝙱, which stands for 𝙱𝚕𝚘𝚋 (𝚟𝚊𝚕𝚞𝚎: '{"𝚝𝚑𝚎𝚗":"$𝙱"}').

Why did the attacker choose to represent a 𝙱𝚕𝚘𝚋? In the React codebase, [there’re a couple lines](https://github.com/facebook/react/blob/6875c3eab48179f3c74a8a9f825c09554f683d7d/packages/react-server/src/ReactFlightReplyServer.js#L1066) that look like this:

```javascript
const backingEntry: Blob = (response._formData.get(blobKey): any);
return backingEntry;
```

Now that the attacker is controlling _𝚏𝚘𝚛𝚖𝙳𝚊𝚝𝚊 and 𝚙𝚛𝚎𝚏𝚒𝚡 all that’s left is to get .𝚐𝚎𝚝 to evaluate arbitrary code and 𝚋𝚕𝚘𝚋𝙺𝚎𝚢 to supply it.

And therein lies the last key to the puzzle. In JavaScript, there are two basic mechanisms to evaluate arbitrary code: `𝚎𝚟𝚊𝚕` 𝚊𝚗𝚍 `𝚗𝚎𝚠 𝙵𝚞𝚗𝚌𝚝𝚒𝚘𝚗`. But neither are present here, right? Except for this mysterious 𝚐𝚎𝚝: "$𝟷:𝚝𝚑𝚎𝚗:𝚌𝚘𝚗𝚜𝚝𝚛𝚞𝚌𝚝𝚘𝚛" piece. By accessing the `𝚝𝚑𝚎𝚗` property we're getting access to an instance of 𝙵𝚞𝚗𝚌𝚝𝚒𝚘𝚗, and then JavaScript happily lets us access its 𝚌𝚘𝚗𝚜𝚝𝚛𝚞𝚌𝚝𝚘𝚛. Once again, something that could be prevented by a 𝚑𝚊𝚜𝙾𝚠𝚗𝙿𝚛𝚘𝚙𝚎𝚛𝚝𝚢 check. The final exploit ends up semantically like:

```javascript
// RCE
Function("console.log('☠️')//")(/* args */)
```

> You'll notice the exploits circulating suffix the code with `//` (like Lachlan's original) or `;`. This is because 𝚐𝚎𝚝 is always called with 𝚙𝚛𝚎𝚏𝚒𝚡 + 𝚒𝚍, hence the exploit being _𝚙𝚛𝚎𝚏𝚒𝚡: "𝚌𝚘𝚗𝚜𝚘𝚕𝚎.𝚕𝚘𝚐('☠️')//". Otherwise thew 𝚗𝚎𝚠 𝙵𝚞𝚗𝚌𝚝𝚒𝚘𝚗 execution would fail with 𝚂𝚢𝚗𝚝𝚊𝚡𝙴𝚛𝚛𝚘𝚛 and the RCE would not succeed.

### Conclusions & Remediations

All in all, this calls on the timeless "don't trust user input" wisdom. Specifically, don't trust that the user input will not introduce confusion with JavaScript (𝚝𝚑𝚎𝚗 and 𝚌𝚘𝚗𝚜𝚝𝚛𝚞𝚌𝚝𝚘𝚛) internals, which then lead to the hijacking of React's internals (_𝚛𝚎𝚜𝚙𝚘𝚗𝚜𝚎, 𝚜𝚝𝚊𝚝𝚞𝚜, etc).

In addition to promptly rolling out the patches in React and Next.js, we collaborated with industry peers to roll out patching and mitigations.

Because this exploit relies on very specific keywords and tricks, Firewalls can go a long way (yet are not sufficient) in helping prevent this injection. The Vercel Firewall, enabled for everyone on our platform, contains pervasive mitigations for the shape of this exploit and its derivatives, and a [bounty program is open](https://x.com/cramforce/status/1997152588253614425) to help harden it further.

> ⚠️ Do not, under any circumstances, skip upgrading React and Next.js. [Here are our official resources](https://vercel.com/blog/resources-for-protecting-against-react2shell) on patching. Do it now! 

Security is the top priority for our company and our open source projects. I want to thank Lachlan Davidson for his insightful research and responsible disclosure. His talent goes where so far LLMs cannot. My gratitude also extends to every single one of our industry peers in the security space, research groups that we're now collaborating with like @S1r1u5_ & @hacktronai , @infosec_au & @assetnote, and our own Vercel team for their relentless ongoing efforts in protecting our customers and the broader internet.
