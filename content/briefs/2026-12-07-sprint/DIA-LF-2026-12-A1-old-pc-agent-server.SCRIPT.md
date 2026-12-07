# Script + timed storyboard — DIA-LF-2026-12-A1-old-pc-agent-server

Status: **DRAFT v2 / NO PUBLISH AUTHORITY** · 2026-12-07 · agent draft, owner editorial review pending
Supersedes: the A1 script draft in the 2026-12-07 "Agent Lab" batch (chat deliverable, not in repo). Reason: novelty review found overlap with *Your First Automation: A Checklist…* (checks / loud failures). v2 moves those to a one-line callback and centres the lesson on **survive, isolate, dispatch**.

Selected package (brief pair #0): **I Turned My Old PC Into an AI Agent Server** / `OLD PC. AI AGENT.`
Lesson: an agent host needs three things — it **survives** disconnects and reboots, it **isolates** what the agent executes, and it can be **dispatched and report back** remotely.

Markers: `[REAL]` must be a capture from the owner's machine · `[TBD]` measured value or cut the line · `(A1-Cn)` claim ID in the brief ledger.

## Timed storyboard (G5)

| Time / beat | Viewer question or purpose | Voice (summary) | Visual proof / source | Payoff / transition |
|---|---|---|---|---|
| 0:00–0:08 Cold open | "What just happened?" | Task done, I'm not home, this old tower did it | Phone notification → tower → terminal summary [REAL] | Promise |
| 0:08–0:30 Promise | "What will I get?" | Three things an agent host needs; what broke | Three-word diagram: SURVIVE · ISOLATE · DISPATCH | Into layer 0 |
| 0:30–1:30 Why this box | "Why not laptop or cloud?" | Laptop sleeps; cloud bills; agent mostly waits | Spec card [REAL] (A1-C1); cost line [TBD] (A1-C6) | "First, it has to stay alive" |
| 1:30–3:30 SURVIVE | "Why does my agent die?" | SSH session dies → agent dies; persistent session; service for reboots | Disconnect/reconnect, reboot test [REAL] (A1-C2) | Micro-hook: "staying alive is the easy part" |
| 3:30–6:00 ISOLATE | "Is it safe to let it run alone?" | Writing code and running code are different permissions; containers + branch; I merge | Container list, branch view, blocked merge [REAL] (A1-C3) | Micro-hook: "this is where it went wrong" |
| 6:00–7:15 What broke | "Did it actually work?" | First real failure and its fix | Log excerpt [REAL] (A1-C4 — HYPOTHESIS until observed) | "Now I needed it to reach me" |
| 7:15–8:45 DISPATCH | "Can I use it away from home?" | Inbox of task files; private network; phone sends, phone hears back | Outside capture: phone → task → notification [REAL] (A1-C5) | Callback to cold open |
| 8:45–9:30 Cost + limits | "What does it cost / not do?" | Measured or labelled costs; limits | Cost table [TBD] (A1-C6) | Verdict |
| 9:30–10:00 Verdict | "Does it automate?" | YES / PARTLY / NOT YET from the run | Brand verdict card | Next episode |
| 10:00–10:20 Bridge | "What next?" | Next: full control from the phone | End screen → A2 | — |

Duration rationale: ~630 words of narration drafted (excluding [TBD] lines still to fill); runtime is driven by live demo footage (target 9–11 min, cut rather than pad). Captions: full English captions; on-screen commands at mobile-readable size. Audio: owner-approved natural voice policy; no music under commands. CTA: one — next episode.

## Narration

### 0:00 — Cold open
[V: phone lights up — "Agent: task complete". REAL]
[V: cut — old beige tower in a corner, fan running, terminal with the agent's summary. REAL]

My phone just said "task complete". I'm not home.
The computer that did the work is this — an old PC I almost threw away.

### 0:08 — Promise
[V: three words build on screen: SURVIVE · ISOLATE · DISPATCH]

To make an AI agent work while you're away, its computer needs three things.
It has to survive — disconnects, reboots, you closing your laptop.
It has to isolate — whatever the agent runs can't touch the rest of your life.
And you have to be able to dispatch work to it, and hear back, from anywhere.
I'll build all three on this box, and I'll show you the part that broke.

### 0:30 — Why this box
[V: spec card of the real machine. REAL]

Why not just use my laptop? Because laptops sleep, travel and run out of battery.
Why not the cloud? It works — but it's a monthly bill, and your code lives on someone else's machine.
Most of the time an agent is waiting: on a model, a build, a test. It doesn't need a fast computer. It needs one that never turns off.
[TBD: "This one draws about X watts — that's roughly Y a month where I live." Measured, or cut.]

### 1:30 — SURVIVE
[V: SSH into the server, start the agent, close the laptop lid. REAL]

Here's the first thing nobody tells you. Start an agent over SSH, close your laptop — and the agent dies with your session.
[V: reconnect — process gone. REAL]

[V: start a persistent terminal session, launch the agent inside, detach, close the lid, reconnect from the phone — still running. REAL]
The fix is a terminal session that lives on the server, not on your laptop. I can disconnect, go to sleep, reconnect hours later, and it's exactly where I left it.

[V: service status after a reboot — active. REAL]
For anything that has to survive a reboot or a power cut, I go one step further and run it as a system service. The machine restarts; the agent comes back on its own.

Staying alive is the easy part. Letting it run alone is the scary part.

### 3:30 — ISOLATE
[V: simple diagram — "agent writes code" box vs "code runs" box, separated by a wall.]

An AI agent does two very different things: it writes code, and it runs code.
If both happen with your permissions, on your main computer, then anything the agent gets wrong happens to your computer.
So I treat them as two different permissions.

[V: container list — each tool in its own container. REAL]
Everything the agent runs lives in a container. If it breaks something, I delete the container, not the machine.

[V: agent working on its own branch; attempt to merge to main blocked until approval. REAL]
And it works on its own branch. Nothing reaches the main version of a project until I say yes.
It can propose. It can't promote. That one rule is the difference between a helper and a liability.

Which is good — because this is where it went wrong.

### 6:00 — What broke
[V: real log, the failure highlighted. REAL]

[TBD — replace with what actually happened, using this shape:]
On the first real task, the agent [what it did]. [Why it happened.]
[V: the fix. REAL]
The fix was [fix]. Because it was inside a container and on its own branch, the damage stayed in a box: [what was contained].

If you want the checklist I use to make sure an automation actually did its job — I made a whole video on that. It's linked here.
[V: card → *Your First Automation: A Checklist…*]

### 7:15 — DISPATCH
[V: folder "inbox" with one task file per job. REAL]

Last piece: giving it work when I'm not at my desk.
I keep it boring. An inbox folder. One text file per task: what to do, which project, and what finished looks like.
The agent picks up the next file, works, and moves it to done or failed.

[V: owner outside, phone connected to the server over a private network, drops a new task file. REAL]
To reach the box from anywhere, I don't open ports on my router. My devices share a private network, so my phone sees this server as if I were home, and nobody else sees it at all.
[V: on-screen note: "Tailscale Personal: free for non-commercial use — checked 2026-12-07" (A1-C5)]

[V: task picked up at home → notification back on the phone. REAL]
That's the notification from the beginning of this video. Written on my phone. Done by an old PC. Reported back to my phone.

### 8:45 — Cost and limits
[V: table — hardware: already owned · electricity: [TBD] · model/API: [TBD] · setup time: [TBD]]

What did this cost? The hardware was already in my house. [TBD: electricity and model costs — measured, or labelled as estimates.]
What it doesn't do: it isn't fast, it isn't a GPU server, and it doesn't make the agent smarter. It makes it available, contained and reachable. You're still the editor.

### 9:30 — Verdict
[V: verdict card — DOES IT AUTOMATE? → TBD]

So — does it automate?
[TBD — honest verdict from the run. Shape if mixed:] Partly. It turned an old PC into something that keeps working when I don't — as long as I review what it proposes.

### 10:00 — Bridge
[V: end screen → A2]

Right now, everything depends on reaching this box safely from anywhere. Next episode: I run these agents entirely from my phone — no laptop, no open ports. It's right here.

## Open items before G6
- Replace every `[TBD]` with observed values or cut the line; A1-C4 must become OWN_OBSERVED or the "What broke" section changes.
- Confirm the checklist video's exact title/URL for the card.
- Owner editorial review, voice listening, mobile readability of terminal text.
