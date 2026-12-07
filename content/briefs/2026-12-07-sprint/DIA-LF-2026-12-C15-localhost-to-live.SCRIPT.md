# Script + timed storyboard — DIA-LF-2026-12-C15-localhost-to-live

Status: **DRAFT v1 / NO PUBLISH AUTHORITY** · 2026-12-07 · agent draft, owner editorial review pending

Selected package (brief pair #0): **Your App Works on Localhost — Now Put It Online for $0** / `LOCALHOST → LIVE`
Lesson: localhost proves the code, not the edge. A public URL also needs routing, TLS, uptime and access control — and each free option trades one of these away.

Blocking novelty check: the owner must confirm what the existing localhost Short shows. If it already demonstrates a tunnel, cut Option 1 to a 15-second recap and spend the time on the decision.
Hook note: if this ships right after A1 (which also opens on a reveal), use the brief's "misconception" opening instead.

Markers: `[REAL]` capture from the owner's machine/phone · `[TBD]` observed value or cut · `(C15-Cn)` claim ID · tool facts must be rechecked against official docs on recording day.

## Timed storyboard (G5)

| Time / beat | Viewer question or purpose | Voice (summary) | Visual proof / source | Payoff / transition |
|---|---|---|---|---|
| 0:00–0:10 Cold open | "How is that on your phone?" | App exists only on my laptop; watch it on my phone, on mobile data | Split screen: laptop `localhost:3000` → phone with Wi-Fi off loading the app [REAL] (C15-C4) | Promise |
| 0:10–0:35 Promise | "What will I learn?" | 3 free ways, the catch of each, which to pick | Three lanes graphic + decision-table teaser | Misconception |
| 0:35–1:45 Misconception | "Why can't others reach localhost?" | Localhost = this machine only; public needs routing, TLS, uptime, access | Diagram: laptop ↔ router ↔ internet; four missing pieces (C15-C5, ILLUSTRATIVE) | "Rule zero: don't open ports" |
| 1:45–2:30 Rule zero | "Why not port forwarding?" | Opening a router port puts your machine on the internet; all three options avoid it | Router settings screen (no real IP shown) [REAL]; outbound-only arrow | Option 1 |
| 2:30–4:30 Option 1 — quick tunnel | "Fastest way?" | One command, no account; URL random and temporary | Terminal + phone test [REAL]; catch card (C15-C1, C15-C2) | Micro-hook: "close the terminal and watch" |
| 4:30–6:30 Option 2 — private network funnel | "Can I keep the same URL?" | Stable HTTPS URL tied to your device; anyone with the link gets in | Enable in admin [REAL]; same URL after restart [REAL]; warning card (C15-C3) | Micro-hook: "but it's still your laptop" |
| 6:30–8:15 Option 3 — always-on | "What if it must stay up?" | Move it to a box that never sleeps (the old-PC server) with a stable tunnel/domain or a host | A1 server capture [REAL]; named tunnel/domain requirement card (C15-C6) | Decision |
| 8:15–9:15 Decision | "Which one is mine?" | Demo today / webhook for a week / always on | One-screen decision table | Verdict |
| 9:15–9:45 Verdict + bridge | "Does it automate?" | Verdict from the tests; next video | Verdict card → end screen (A1 or A2) | — |

Duration rationale: ~460 words of narration drafted (plus the decision table and [TBD] lines); runtime is driven by three live setups (target 8–11 min, cut rather than pad). Each option must change the viewer's decision or be cut. Captions full; commands at mobile-readable size; no real IPs, tokens or account names on screen.

## Narration

### 0:00 — Cold open
[V: laptop browser on `localhost:3000`. REAL]
This app only exists on my laptop.
[V: phone, Wi-Fi visibly off, opens a URL — the same app loads. REAL]
That's my phone. Wi-Fi off. Mobile data. Same app.
No server bought. No router settings touched.

### 0:10 — Promise
[V: three lanes appear: QUICK · STABLE · ALWAYS-ON]
There are three free ways to do this. Each one has a catch the tutorials skip.
By the end, you'll know which one fits what you're doing — a demo today, a webhook this week, or something that has to stay up.

### 0:35 — Why localhost isn't enough
[V: diagram — laptop, router, internet; "localhost" stays inside the laptop.]
"It works on localhost" means your code works. It doesn't mean anyone can reach it.
Localhost literally means "this machine". Your phone isn't this machine. Neither is your client.
[V: four missing pieces light up: ROUTE · HTTPS · UPTIME · WHO CAN ACCESS]
To be public, something has to route traffic to you, give you HTTPS, stay up, and decide who gets in. Every option today handles some of these — never all four for free.

### 1:45 — Rule zero
[V: router admin page, port-forwarding section — no real IP. REAL]
The old way is opening a port on your router. Don't.
That puts your actual machine directly on the internet.
[V: arrow from laptop going *out* to the internet, not in.]
All three options work the other way around: your machine reaches out, and traffic comes back through that connection. Nothing on your router opens.

### 2:30 — Option 1: the quick tunnel
[V: terminal — one `cloudflared tunnel --url` command, random trycloudflare.com URL prints. REAL]
Option one. One command. No account.
You get a random address, and it works on my phone right away.
[V: phone loads the URL. REAL]
Here's the catch.
[V: close the terminal → phone refresh fails. REAL]
Close the terminal, and it's gone. Start it again, and you get a different address.
[V: card — "testing only · no uptime guarantee · request cap · no Server-Sent Events" (C15-C1, C15-C2)]
Cloudflare says it plainly: this is for testing. There's no uptime guarantee, a cap on concurrent requests, and some features — like Server-Sent Events — don't work through it.
Perfect for showing someone a demo in the next ten minutes. Useless for a link you send tomorrow.

### 4:30 — Option 2: a stable link from your private network
[V: Tailscale admin — enabling Funnel. REAL]
Option two. If your devices already share a private network, you can publish one port from it to the public internet.
[V: `tailscale funnel 3000` → stable https URL; restart → same URL. REAL]
This address stays the same, so it works for a webhook or a client review that lasts a few days.
[V: warning card (C15-C3)]
The catch: anyone with that link can reach that port. Don't funnel anything with private data. And the free personal plan is meant for non-commercial use.
[V: laptop lid closing → URL stops responding. REAL]
And the other catch — it's still your laptop. Close it, and your "stable" link is down.

### 6:30 — Option 3: give it a home that never sleeps
[V: the old-PC server from the agent-server episode. REAL]
If it has to stay up, it has to live somewhere that doesn't close its lid.
I moved the same app to the old PC that runs my AI agents.
[V: card (C15-C6): "stable hostname = Cloudflare account + a domain you control — check current docs"]
From there you can give it a permanent name with a tunnel tied to your own domain, or deploy it to a host. This is the step where "it works on localhost" becomes "it works for everyone" — and where you start owning uptime, updates and secrets.
[TBD: show what you actually set up and what it cost — or cut this line.]

### 8:15 — Decision
[V: one-screen table.]
| You need | Use | Watch out for |
|---|---|---|
| A demo in the next hour | Quick tunnel | Random URL, dies with the terminal |
| A link for a webhook or a client this week | Private-network funnel | Public to anyone with the link; laptop must be on |
| Something that stays up | Always-on box or a host | You own uptime, updates and secrets |

### 9:15 — Verdict + bridge
[V: verdict card — DOES IT AUTOMATE? → TBD]
So — does it automate getting your app online for free?
[TBD — from the tests. Shape:] For demos and testing, yes, in one command. For anything permanent, the free part is the tunnel, not the responsibility.
[V: end screen.]
If you don't have an always-on box yet, here's how I turned an old PC into one.

## Open items before G6
- Owner confirms the localhost Short's content (novelty).
- Recheck C15-C1…C15-C3 and C15-C6 against official docs on recording day; replace C15-C6's secondary source with a primary one.
- No real IPs, account names, tokens or tailnet names visible; blur on capture.
