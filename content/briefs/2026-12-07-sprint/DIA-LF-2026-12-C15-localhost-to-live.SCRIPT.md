# Script + timed storyboard — DIA-LF-2026-12-C15-localhost-to-live

Status: **DRAFT v2 / NO PUBLISH AUTHORITY** · 2026-12-07 · agent draft, owner editorial review pending
Supersedes: DRAFT v1 (commit a903540, ~460 words). v2 adds use cases, secure-context explanation, LAN option, pre-share checklist, serve vs funnel, named-tunnel steps, webhook signatures, cleanup, real cost, real-phone testing, client sharing, common mistakes.

Selected package: **Your App Works on Localhost — Now Put It Online for $0** / `LOCALHOST → LIVE`
Lesson: localhost proves the code, not the edge; a public URL also needs routing, HTTPS, uptime and access control — and each free option trades one away.

Length: 1389 words of narration · review render 8:01 (Kokoro `am_adam`, local) · target with owner captures and measured results: 9–10 min. Length comes from added how-to substance, not padding; cut anything that stops changing the viewer's decision.

Markers: `[REAL]` owner capture required · `[TBD]` measured/observed value or cut · ILLUSTRATIVE terminals are reconstructions and must be replaced by real captures · on-screen notes cite the claim ledger in the brief JSON.

## Timed storyboard (G5)

| # | Time | Section | Visual / proof | On-screen note |
|---|---|---|---|---|
| 1 | 0:00–0:09 | COLD OPEN | [REAL] OWNER CAPTURE — Split screen: laptop browser on localhost:3000, then the phone with Wi-Fi visibly off loading the same app over mobile data. (REAL capture · C15-C4) |  |
| 2 | 0:09–0:29 | THE PLAN | Three-step diagram: QUICK → STABLE → ALWAYS-ON |  |
| 3 | 0:29–0:49 | WHY YOU'D NEED THIS | Comparison cards: SHOW A CLIENT / TEST WEBHOOKS / REAL PHONE |  |
| 4 | 0:49–1:05 | WHY LOCALHOST ISN'T ENOUGH | Flow diagram: YOUR LAPTOP → ROUTER → YOUR PHONE |  |
| 5 | 1:05–1:33 | WHY LOCALHOST ISN'T ENOUGH | Kinetic text: LOCALHOST GETS SPECIAL TREATMENT · browsers treat it as secure · plain http on a network IP → camera, location, offline features break | Secure-context rules: check MDN for the exact feature list |
| 6 | 1:33–2:01 | THE FREE LOCAL OPTION | ILLUSTRATIVE terminal `laptop — bash` → replace with [REAL] capture: npm run dev -- --host |  |
| 7 | 2:01–2:12 | WHAT PUBLIC NEEDS | Three-step diagram: ROUTE → HTTPS → UPTIME |  |
| 8 | 2:12–2:30 | RULE ZERO | Flow diagram: YOUR MACHINE → INTERNET |  |
| 9 | 2:30–2:51 | BEFORE YOU SHARE | Table “Check before any link leaves your laptop” (4 rows; TBD cells = measure) |  |
| 10 | 2:51–3:09 | 1 · QUICK TUNNEL | ILLUSTRATIVE terminal `laptop — bash` → replace with [REAL] capture: cloudflared tunnel --url http://localhost:3000 |  |
| 11 | 3:09–3:34 | 1 · QUICK TUNNEL | Kinetic text: TESTING ONLY · no uptime guarantee · request cap · no Server-Sent Events · new random URL every run | Cloudflare docs · checked 2026-12-07 · recheck on recording day |
| 12 | 3:34–3:56 | 2 · STABLE LINK | Comparison cards: SERVE / FUNNEL |  |
| 13 | 3:56–4:10 | 2 · STABLE LINK | ILLUSTRATIVE terminal `laptop — bash` → replace with [REAL] capture: tailscale funnel 3000; sudo reboot  # later |  |
| 14 | 4:10–4:28 | 2 · STABLE LINK | Kinetic text: PUBLIC TO ANYONE WITH THE LINK · free personal plan = non-commercial use · close the laptop → link is down | Tailscale docs & pricing · checked 2026-12-07 |
| 15 | 4:28–4:42 | 3 · ALWAYS-ON | [REAL] OWNER CAPTURE — The same app running on the old-PC server from the agent-server episode. (REAL capture) |  |
| 16 | 4:42–5:08 | 3 · ALWAYS-ON | ILLUSTRATIVE terminal `old-pc — bash` → replace with [REAL] capture: cloudflared tunnel login; cloudflared tunnel create app; cloudflared tunnel route dns app app.<your-domain>; sudo cloudflared service install | Named tunnel needs a Cloudflare account + a domain on Cloudflare (C15-C6) · verify in current docs |
| 17 | 5:08–5:22 | 3 · ALWAYS-ON | Kinetic text: NOW YOU OWN IT · uptime · updates · secrets · backups · or hand it to a host |  |
| 18 | 5:22–5:48 | WEBHOOKS, DONE RIGHT | Flow diagram: GITHUB → STABLE LINK → YOUR APP | GitHub signs webhook payloads with your secret · check current GitHub docs |
| 19 | 5:48–6:05 | CLEAN UP | Table “When the demo is over” (3 rows; TBD cells = measure) |  |
| 20 | 6:05–6:29 | THE REAL COST | Kinetic text: WHAT "FREE" COSTS · a domain: small yearly fee · your time: updates, uptime, security |  |
| 21 | 6:29–6:55 | TEST ON A REAL PHONE | Table “What the browser preview won't show you” (4 rows; TBD cells = measure) |  |
| 22 | 6:55–7:10 | SHARING WITH A CLIENT | Kinetic text: TELL THEM IT'S TEMPORARY · "This link works until Friday" · sample data · not production · feedback here |  |
| 23 | 7:10–7:30 | COMMON MISTAKES | Table “Mistakes I see most” (4 rows; TBD cells = measure) |  |
| 24 | 7:30–7:47 | DECISION | Table “Which one is yours?” (4 rows; TBD cells = measure) |  |
| 25 | 7:47–7:54 | VERDICT | Verdict card — DOES IT AUTOMATE? → [TBD] from the real run |  |
| 26 | 7:54–8:01 | NEXT | Kinetic text: NEXT · Turn an old PC into an always-on box · watch the agent-server episode |  |

## Narration

### 0:00 — COLD OPEN

[V: [REAL] OWNER CAPTURE — Split screen: laptop browser on localhost:3000, then the phone with Wi-Fi visibly off loading the same app over mobile data. (REAL capture · C15-C4)]
This app only exists on my laptop.
That's my phone. Wi-Fi off. Mobile data. Same app.
No server bought. No router settings touched.

### 0:09 — THE PLAN

[V: Three-step diagram: QUICK → STABLE → ALWAYS-ON]
There are three free ways to do this, and each one has a catch the tutorials skip.
A quick one for a demo in the next ten minutes.
A stable one for a link that has to last a few days.
And an always-on one, for something people depend on.
By the end, you'll know which one fits what you're doing, and what to check before you share anything.

### 0:29 — WHY YOU'D NEED THIS

[V: Comparison cards: SHOW A CLIENT / TEST WEBHOOKS / REAL PHONE]
Why would you even need this? Three situations come up all the time.
You want to show a client or a teammate what you built, without deploying it.
You're building an integration, and the other service needs a public address to send webhooks to.
Or you need to test on a real phone, with real mobile data, not the browser's phone preview.

### 0:49 — WHY LOCALHOST ISN'T ENOUGH

[V: Flow diagram: YOUR LAPTOP → ROUTER → YOUR PHONE]
It works on localhost means your code works. It doesn't mean anyone can reach it.
Localhost literally means this machine. Your phone isn't this machine. Neither is your client.
And your router, by design, doesn't let the internet walk into your laptop.

[V: Kinetic text: LOCALHOST GETS SPECIAL TREATMENT · browsers treat it as secure · plain http on a network IP → camera, location, offline features break]
[NOTE: Secure-context rules: check MDN for the exact feature list]
There's a second surprise. Browsers give localhost special treatment: they treat it as a secure context, even without HTTPS.
So features like the camera, location, or offline support work on localhost, then quietly stop working when you open the same app over plain HTTP from another device.
That's why every option in this video gives you HTTPS. It's not a nice extra. Half your app may depend on it.

### 1:33 — THE FREE LOCAL OPTION

[V: ILLUSTRATIVE terminal `laptop — bash` → replace with [REAL] capture: npm run dev -- --host]
Quick detour. If the only goal is testing on your own phone at home, you may not need the internet at all.
Most dev servers have a host option that makes them listen on your local network, and then your phone can open your laptop's address on the same Wi-Fi.
Two catches. Your operating system's firewall may ask for permission, and it's plain HTTP, so the secure-context features I just mentioned won't work. For those, you're back to one of the three options.

### 2:01 — WHAT PUBLIC NEEDS

[V: Three-step diagram: ROUTE → HTTPS → UPTIME]
So to be public, something has to route traffic to you, give you HTTPS, stay up, and decide who gets in.
Every option today handles some of these. Never all four, for free.

### 2:12 — RULE ZERO

[V: Flow diagram: YOUR MACHINE → INTERNET]
The old way is opening a port on your router. Don't.
That puts your actual machine directly on the internet, and most people forget to close it.
All three options work the other way around: your machine reaches out, and traffic comes back through that connection. Nothing on your router opens.

### 2:30 — BEFORE YOU SHARE

[V: Table “Check before any link leaves your laptop” (4 rows; TBD cells = measure)]
Before any of these links leaves your laptop, four checks.
Turn off debug mode. Detailed error pages show your code and file paths to whoever triggers them.
Make sure the server isn't exposing your environment file or keys. Disable or protect admin routes, because a public link is public.
And use sample data. Demo links get forwarded.

### 2:51 — 1 · QUICK TUNNEL

[V: ILLUSTRATIVE terminal `laptop — bash` → replace with [REAL] capture: cloudflared tunnel --url http://localhost:3000]
Option one: the quick tunnel. Install Cloudflare's small tunnel program, run one command, no account.
You get a random address with HTTPS, and it works on my phone right away.
Here's the catch.
Close the terminal, and it's gone. Start it again, and you get a different address.

[V: Kinetic text: TESTING ONLY · no uptime guarantee · request cap · no Server-Sent Events · new random URL every run]
[NOTE: Cloudflare docs · checked 2026-12-07 · recheck on recording day]
Cloudflare says it plainly: this is for testing.
There's no uptime guarantee, a cap on concurrent requests, and some features, like Server-Sent Events, don't work through it.
And for webhooks, the changing address is a real problem: every time you restart, you have to paste the new URL into the other service's settings.
Perfect for showing someone a demo in the next ten minutes. Useless for a link you send tomorrow.

### 3:34 — 2 · STABLE LINK

[V: Comparison cards: SERVE / FUNNEL]
Option two uses a private network between your devices. I use Tailscale, and it has two different commands that people mix up.
Serve shares your app only inside your private network: your phone, your other computers, people you invite.
Funnel publishes it to the whole internet. If the only person who needs it is you on your phone, use serve, not funnel.

[V: ILLUSTRATIVE terminal `laptop — bash` → replace with [REAL] capture: tailscale funnel 3000; sudo reboot  # later]
When someone outside does need it, funnel gives you a public HTTPS address tied to your device.
This address stays the same, so it works for a webhook or a client review that lasts a few days. Restart, and it's still the same link.

[V: Kinetic text: PUBLIC TO ANYONE WITH THE LINK · free personal plan = non-commercial use · close the laptop → link is down]
[NOTE: Tailscale docs & pricing · checked 2026-12-07]
The catch: anyone with that link can reach that port. Don't funnel anything with private data.
The free personal plan is meant for non-commercial use, so client work may need a paid plan. Check their terms.
And the other catch: it's still your laptop. Close it, and your stable link is down.

### 4:28 — 3 · ALWAYS-ON

[V: [REAL] OWNER CAPTURE — The same app running on the old-PC server from the agent-server episode. (REAL capture)]
If it has to stay up, it has to live somewhere that doesn't close its lid.
I moved the same app to the old PC that runs my AI agents. It's on all the time, it's on a cable, and it comes back by itself after a power cut.

[V: ILLUSTRATIVE terminal `old-pc — bash` → replace with [REAL] capture: cloudflared tunnel login; cloudflared tunnel create app; cloudflared tunnel route dns app app.<your-domain>; sudo cloudflared service install]
[NOTE: Named tunnel needs a Cloudflare account + a domain on Cloudflare (C15-C6) · verify in current docs]
From there, the free tunnel has a grown-up version: a named tunnel.
You log in, create a tunnel with a name, point a hostname on your own domain at it, and install it as a service so it survives reboots.
Now the address never changes, and it doesn't depend on any terminal staying open.
If only you and a few people should see it, you can also put a login page in front of it, instead of leaving it open to everyone.

[V: Kinetic text: NOW YOU OWN IT · uptime · updates · secrets · backups · or hand it to a host]
This is the step where it works on localhost becomes it works for everyone.
It's also where you start owning uptime, updates, secrets and backups. If you don't want that job, a hosting platform is the honest answer, and that's fine.

### 5:22 — WEBHOOKS, DONE RIGHT

[V: Flow diagram: GITHUB → STABLE LINK → YOUR APP]
[NOTE: GitHub signs webhook payloads with your secret · check current GitHub docs]
Since webhooks are the most common reason people need this, let's do one properly.
GitHub, for example, sends an event to your address every time something happens in a repository.
When you set the webhook up, give it a secret. GitHub uses that secret to sign every delivery, and your app should check the signature before trusting anything.
Because the moment your address is public, anyone can send requests to it, not just GitHub.

### 5:48 — CLEAN UP

[V: Table “When the demo is over” (3 rows; TBD cells = measure)]
And when the demo is over, clean up.
The quick tunnel dies when you stop it. For funnel, turn it off and check the status command says nothing is published.
For a named tunnel you no longer need, delete the tunnel and its DNS record, so you don't leave a hostname pointing at nothing.

### 6:05 — THE REAL COST

[V: Kinetic text: WHAT "FREE" COSTS · a domain: small yearly fee · your time: updates, uptime, security]
Is it really free? The tunnels are. For the permanent version you'll want your own domain, which is a small yearly fee.
The bigger cost is your time: keeping the box updated, watching that it stays up, and thinking about security.
And every tunnel adds a hop through someone else's network, so expect a little extra delay. For demos and testing, you won't notice. I'll show you my measured numbers on screen.

### 6:29 — TEST ON A REAL PHONE

[V: Table “What the browser preview won't show you” (4 rows; TBD cells = measure)]
Once your app is reachable from your phone, actually test it like a phone.
Turn Wi-Fi off and use mobile data, because slow networks expose loading problems your laptop hides.
Go through the camera and location permission prompts, which only show up on a real device. Use your thumbs, not a mouse: tiny buttons and hover menus fail fast.
And rotate the screen. Landscape is where layouts quietly break.

### 6:55 — SHARING WITH A CLIENT

[V: Kinetic text: TELL THEM IT'S TEMPORARY · "This link works until Friday" · sample data · not production · feedback here]
If the link is going to a client, say three things with it.
That it's temporary, with a date. That it's using sample data, not the real system.
And where to send feedback. It sounds small, but it stops a demo link from turning into something they depend on.

### 7:10 — COMMON MISTAKES

[V: Table “Mistakes I see most” (4 rows; TBD cells = measure)]
Four mistakes I see over and over.
Leaving a tunnel running for days after the demo. That's a forgotten public door. Stop it when you're done.
Sharing the development server as if it were production. Build it properly first.
Using funnel when serve was enough. And using the quick tunnel for webhooks, then wondering why they stopped arriving.

### 7:30 — DECISION

[V: Table “Which one is yours?” (4 rows; TBD cells = measure)]
So here's the decision.
A demo in the next hour: the quick tunnel.
Just you and your team: the private network, with serve.
A link for a webhook or a client this week: funnel.
Something that stays up: a named tunnel on an always-on box, or a host.
[HOLD 1s on the visual; owner narration of observed results goes here]

### 7:47 — VERDICT

[V: Verdict card — DOES IT AUTOMATE? → [TBD] from the real run]
So, does it automate getting your app online for free?
[HOLD 2s on the visual; owner narration of observed results goes here]

### 7:54 — NEXT

[V: Kinetic text: NEXT · Turn an old PC into an always-on box · watch the agent-server episode]
If you don't have an always-on box yet, here's how I turned an old PC into one.
[HOLD 2s on the visual; owner narration of observed results goes here]

