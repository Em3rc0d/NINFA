# Script + timed storyboard — DIA-LF-2026-12-A1-old-pc-agent-server

Status: **DRAFT v3 / NO PUBLISH AUTHORITY** · 2026-12-07 · agent draft, owner editorial review pending
Supersedes: DRAFT v2 (commit 707ad78, ~630 words). v3 adds hardware minimums, BIOS power-restore, secure base (keys, firewall, unattended upgrades), systemd unit walkthrough, docker-group trap, isolation checklist, task-file format, notifications, first tasks, weekly maintenance, when to outgrow.

Selected package: **I Turned My Old PC Into an AI Agent Server** / `OLD PC. AI AGENT.`
Lesson: an agent host needs three things — it **survives** disconnects and reboots, it **isolates** what the agent executes (propose, never promote), and it can be **dispatched and report back** remotely.

Length: 1450 words of narration · review render 8:27 (Kokoro `am_adam`, local) · target with owner captures and measured results: 9–11 min. Length comes from added how-to substance, not padding; cut anything that stops changing the viewer's decision.

Markers: `[REAL]` owner capture required · `[TBD]` measured/observed value or cut · ILLUSTRATIVE terminals are reconstructions and must be replaced by real captures · on-screen notes cite the claim ledger in the brief JSON.

## Timed storyboard (G5)

| # | Time | Section | Visual / proof | On-screen note |
|---|---|---|---|---|
| 1 | 0:00–0:04 | COLD OPEN | Phone notification: “Task complete” |  |
| 2 | 0:04–0:10 | COLD OPEN | [REAL] OWNER CAPTURE — Old beige tower in a corner, fan running, terminal showing the agent's finished summary and commit. (REAL capture · A1-C1) |  |
| 3 | 0:10–0:33 | THE PLAN | Three-step diagram: SURVIVE → ISOLATE → DISPATCH |  |
| 4 | 0:33–0:53 | WHY THIS BOX | Comparison cards: LAPTOP / CLOUD / OLD PC | Power draw & monthly cost: TBD (measure with a plug meter) |
| 5 | 0:53–1:22 | WHAT YOU NEED | Table “Minimum box” (4 rows; TBD cells = measure) |  |
| 6 | 1:22–1:40 | WHAT YOU NEED | Kinetic text: ONE BIOS SETTING · "Restore on AC power loss" → ON · name varies by brand · after power loss · AC recovery |  |
| 7 | 1:40–2:03 | WHAT YOU NEED | Comparison cards: OLD PC / MINI PC / RASPBERRY PI |  |
| 8 | 2:03–2:29 | 0 · CLEAN BASE | ILLUSTRATIVE terminal `old-pc — first login` → replace with [REAL] capture: sudo apt update && sudo apt upgrade -y; sudo apt install unattended-upgrades; sudo dpkg-reconfigure -plow unattended-upgrades |  |
| 9 | 2:29–2:52 | 0 · CLEAN BASE | ILLUSTRATIVE terminal `laptop → old-pc` → replace with [REAL] capture: ssh-keygen -t ed25519; ssh-copy-id lab@old-pc; ssh lab@old-pc; sudo systemctl restart ssh; sudo ufw allow OpenSSH && sudo ufw enable |  |
| 10 | 2:52–3:02 | 1 · SURVIVE | Flow diagram: LAPTOP → SSH SESSION → AI AGENT |  |
| 11 | 3:02–3:25 | 1 · SURVIVE | ILLUSTRATIVE terminal `bash` → replace with [REAL] capture: ssh lab@old-pc; tmux new -s agent; ./run-agent --inbox ~/inbox; tmux attach -t agent |  |
| 12 | 3:25–3:47 | 1 · SURVIVE | ILLUSTRATIVE terminal `/etc/systemd/system/agent.service` → replace with [REAL] capture |  |
| 13 | 3:47–4:02 | 1 · SURVIVE | ILLUSTRATIVE terminal `bash` → replace with [REAL] capture: sudo systemctl enable --now agent; sudo reboot; systemctl is-active agent; journalctl -u agent -f |  |
| 14 | 4:02–4:19 | 2 · ISOLATE | Flow diagram: WRITES CODE → RUNS CODE (wall: SEPARATE PERMISSIONS) |  |
| 15 | 4:19–4:34 | 2 · ISOLATE | ILLUSTRATIVE terminal `agent@old-pc — rootless containers` → replace with [REAL] capture: docker run --rm --memory 2g --cpus 2 \; docker ps --format '{{.Names}}' |  |
| 16 | 4:34–4:53 | 2 · ISOLATE | Kinetic text: THE TRAP · adding the agent user to the docker group · = root on your machine → use rootless containers | Check current Docker docs: docker group = root-level access |
| 17 | 4:53–5:17 | 2 · ISOLATE | Flow diagram: AGENT BRANCH → REVIEW → MAIN |  |
| 18 | 5:17–5:26 | 2 · ISOLATE | Table “Isolation checklist” (4 rows; TBD cells = measure) |  |
| 19 | 5:26–5:39 | WHAT BROKE | [TBD] RESULT PENDING — Real log of the first task that failed, the fix, and what the container and branch kept contained. (A1-C4 · HYPOTHESIS until observed) |  |
| 20 | 5:39–5:51 | 3 · DISPATCH | Inbox → working → done/failed animation (illustrative) |  |
| 21 | 5:51–6:10 | 3 · DISPATCH | ILLUSTRATIVE terminal `~/inbox/task-004.md` → replace with [REAL] capture |  |
| 22 | 6:10–6:27 | 3 · DISPATCH | Flow diagram: PHONE → PRIVATE NETWORK → OLD PC | Tailscale Personal: free for non-commercial use · checked 2026-12-07 |
| 23 | 6:27–6:42 | 3 · DISPATCH | ILLUSTRATIVE terminal `agent@old-pc — notify` → replace with [REAL] capture: curl -d "task-004 done · PR #12" ntfy.sh/<hard-to-guess-topic>; curl -d "task-005 FAILED · see log" ntfy.sh/<hard-to-guess-topic> | Topic names on a public push server are public — use a hard-to-guess topic or self-host |
| 24 | 6:42–6:51 | 3 · DISPATCH | Phone notification: “Task complete” |  |
| 25 | 6:51–7:16 | FIRST TASKS | Table “What to give it first” (3 rows; TBD cells = measure) |  |
| 26 | 7:16–7:23 | A REAL DAY | [TBD] RESULT PENDING — One real day: three tasks sent from the phone in the morning, what came back as done, partial or failed, and how long each took. (Owner run · results TBD) |  |
| 27 | 7:23–7:41 | KEEP IT RUNNING | Table “Once a week, five minutes” (4 rows; TBD cells = measure) |  |
| 28 | 7:41–7:56 | WHEN TO OUTGROW IT | Comparison cards: NEED A GPU / NEED UPTIME / NEED A TEAM |  |
| 29 | 7:56–8:10 | COST & LIMITS | Table “What it cost” (4 rows; TBD cells = measure) |  |
| 30 | 8:10–8:15 | VERDICT | Verdict card — DOES IT AUTOMATE? → [TBD] from the real run |  |
| 31 | 8:15–8:27 | NEXT | Kinetic text: NEXT EPISODE · Run your agents from your phone · no laptop · no open ports |  |

## Narration

### 0:00 — COLD OPEN

[V: Phone notification: “Task complete”]
My phone just said: task complete.
I'm not home.

[V: [REAL] OWNER CAPTURE — Old beige tower in a corner, fan running, terminal showing the agent's finished summary and commit. (REAL capture · A1-C1)]
The computer that did the work is this. An old PC I almost threw away.
[HOLD 1s on the visual; owner narration of observed results goes here]

### 0:10 — THE PLAN

[V: Three-step diagram: SURVIVE → ISOLATE → DISPATCH]
To make an AI agent work while you're away, its computer needs three things.
It has to survive: disconnects, reboots, you closing your laptop.
It has to isolate: whatever the agent runs can't touch the rest of your life.
And you have to be able to dispatch work to it, and hear back, from anywhere.
I'll build all three on this box, step by step, and I'll show you the part that broke.

### 0:33 — WHY THIS BOX

[V: Comparison cards: LAPTOP / CLOUD / OLD PC]
[NOTE: Power draw & monthly cost: TBD (measure with a plug meter)]
Why not just use my laptop? Because laptops sleep, travel and run out of battery.
Why not the cloud? It works, but it's a monthly bill, and your code lives on someone else's machine.
Most of the time, an agent is waiting: on a model, a build, a test.
It doesn't need a fast computer. It needs one that never turns off.

### 0:53 — WHAT YOU NEED

[V: Table “Minimum box” (4 rows; TBD cells = measure)]
Here's the minimum. Any sixty-four bit processor from the last ten years is fine, because the AI model itself usually runs in the cloud. This box is the one that waits, runs tests, and keeps the work.
Eight gigabytes of memory is comfortable. If you can swap the old hard drive for a cheap SSD, do it. Every build and install will feel faster.
And plug it into the router with a cable. Wi-Fi dropping in the middle of the night is the first thing that will break.

[V: Kinetic text: ONE BIOS SETTING · "Restore on AC power loss" → ON · name varies by brand · after power loss · AC recovery]
One setting most tutorials skip: go into the BIOS and turn on the option that powers the machine back on after a power cut.
Every brand names it differently. Look for something like restore on AC power loss.
Without it, a two second outage turns your always-on server into a dead box until you get home.

[V: Comparison cards: OLD PC / MINI PC / RASPBERRY PI]
What about a Raspberry Pi, or a mini PC? Both work.
A mini PC is quieter and uses less power, but you have to buy it. A Pi is cheap, but it's a different processor family, so check that the container images you need exist for it, and boot it from an SSD, because SD cards wear out under constant writes.
I'm using what was already in the closet.

### 2:03 — 0 · CLEAN BASE

[V: ILLUSTRATIVE terminal `old-pc — first login` → replace with [REAL] capture: sudo apt update && sudo apt upgrade -y; sudo apt install unattended-upgrades; sudo dpkg-reconfigure -plow unattended-upgrades]
Step zero: install a server version of Linux. No desktop, nothing extra. Fewer things running means fewer things breaking at three in the morning.
I use the long term support release, and during the install I tick the box for the SSH server, so I never need a keyboard on this machine again.
First login: update everything, then turn on automatic security updates, so a box nobody looks at still gets patched.

[V: ILLUSTRATIVE terminal `laptop → old-pc` → replace with [REAL] capture: ssh-keygen -t ed25519; ssh-copy-id lab@old-pc; ssh lab@old-pc; sudo systemctl restart ssh; sudo ufw allow OpenSSH && sudo ufw enable]
Next, keys instead of passwords. I create a key on my laptop, copy it to the server, and confirm I can log in with it.
Then I turn password login off completely. An always-on computer on your network with only a password lock is an invitation.
Last, the firewall: allow SSH, block everything else. If you skip this section, please don't skip this section.

### 2:52 — 1 · SURVIVE

[V: Flow diagram: LAPTOP → SSH SESSION → AI AGENT]
Now, layer one: survive. Here's the first thing nobody tells you.
Start an agent over SSH, close your laptop, and the agent dies with your session.

[V: ILLUSTRATIVE terminal `bash` → replace with [REAL] capture: ssh lab@old-pc; tmux new -s agent; ./run-agent --inbox ~/inbox; tmux attach -t agent]
The fix for interactive work is a terminal session that lives on the server, not on your laptop. I use tmux.
I start a session, run the agent inside, and detach. I can close the laptop, go to sleep, reconnect from my phone hours later, and it's exactly where I left it.
That's perfect while you're experimenting. It's not enough for a box that has to run on its own.

[V: ILLUSTRATIVE terminal `/etc/systemd/system/agent.service` → replace with [REAL] capture]
So the real version is a system service. A short file tells Linux what to run, which user runs it, and to restart it if it crashes.
Notice the user line. The agent doesn't run as me, and it definitely doesn't run as root. It gets its own account with no admin rights.
The restart line means if the process dies, the system brings it back after a few seconds.

[V: ILLUSTRATIVE terminal `bash` → replace with [REAL] capture: sudo systemctl enable --now agent; sudo reboot; systemctl is-active agent; journalctl -u agent -f]
Enable it, reboot the machine, and check. It comes back on its own.
And one command gives me the live log, so I can always see what it's doing without attaching to anything.
Staying alive is the easy part. Letting it run alone is the scary part.

### 4:02 — 2 · ISOLATE

[V: Flow diagram: WRITES CODE → RUNS CODE (wall: SEPARATE PERMISSIONS)]
Layer two: isolate. An AI agent does two very different things: it writes code, and it runs code.
If both happen with your permissions, on your main computer, then anything the agent gets wrong happens to your computer.
So I treat them as two different permissions.

[V: ILLUSTRATIVE terminal `agent@old-pc — rootless containers` → replace with [REAL] capture: docker run --rm --memory 2g --cpus 2 \; docker ps --format '{{.Names}}']
Everything the agent runs lives in a container. It only sees the one project folder I mount, and it gets a memory and CPU limit, so a runaway test can't freeze the box.
If it breaks something, I delete the container, not the machine.

[V: Kinetic text: THE TRAP · adding the agent user to the docker group · = root on your machine → use rootless containers]
[NOTE: Check current Docker docs: docker group = root-level access]
Here's a trap I almost fell into. The quick way to let a user run containers is to add it to the docker group.
But that group can control the whole machine. It's root in disguise.
So the agent account uses rootless containers instead. Docker has a rootless mode, and Podman works rootless out of the box.

[V: Flow diagram: AGENT BRANCH → REVIEW → MAIN]
Then the code itself. The agent works on its own branch, and on the repository I turn on the rule that requires a pull request before anything reaches main.
It can propose. It can't promote. That one rule is the difference between a helper and a liability.
Same idea for secrets: the agent gets its own tokens with the smallest permissions that work. Never your personal keys.

[V: Table “Isolation checklist” (4 rows; TBD cells = measure)]
Four rules. Its own account. Rootless containers with limits. Its own branch. Its own keys.
Which is good, because this is where it went wrong.

### 5:26 — WHAT BROKE

[V: [TBD] RESULT PENDING — Real log of the first task that failed, the fix, and what the container and branch kept contained. (A1-C4 · HYPOTHESIS until observed)]
If you want the checklist I use to make sure an automation actually did its job, I made a whole video on that. It's linked here.
[HOLD 4s on the visual; owner narration of observed results goes here]

### 5:39 — 3 · DISPATCH

[V: Inbox → working → done/failed animation (illustrative)]
Layer three: dispatch. Giving it work when I'm not at my desk.
I keep it boring. An inbox folder. One text file per task.
The agent picks up the next file, works, and moves it to done or failed.

[V: ILLUSTRATIVE terminal `~/inbox/task-004.md` → replace with [REAL] capture]
Each task file has the same five lines. What to do. Which project. Which branch.
What finished looks like, written as something it can check. And the limits: what it's not allowed to touch, and how long it gets.
That last line matters. An agent without a time limit will happily spend the whole night on one wrong idea.

[V: Flow diagram: PHONE → PRIVATE NETWORK → OLD PC]
[NOTE: Tailscale Personal: free for non-commercial use · checked 2026-12-07]
To reach the box from anywhere, I don't open ports on my router.
My devices share a private network, so my phone sees this server as if I were home, and nobody else sees it at all.
Install it on the server, log in, install the app on your phone, and you can SSH in from a bus.

[V: ILLUSTRATIVE terminal `agent@old-pc — notify` → replace with [REAL] capture: curl -d "task-004 done · PR #12" ntfy.sh/<hard-to-guess-topic>; curl -d "task-005 FAILED · see log" ntfy.sh/<hard-to-guess-topic>]
[NOTE: Topic names on a public push server are public — use a hard-to-guess topic or self-host]
And it has to talk back. When a task finishes or fails, one line sends a push notification to my phone, with the task name and a link.
Failures matter more than successes. An agent that fails silently is worse than no agent at all.

[V: Phone notification: “Task complete”]
That's the notification from the beginning of this video.
Written on my phone. Done by an old PC. Reported back to my phone.

### 6:51 — FIRST TASKS

[V: Table “What to give it first” (3 rows; TBD cells = measure)]
What should you give it first? Tasks where finished is easy to check and mistakes are easy to undo.
Writing or fixing tests. Updating one dependency. Documentation. Small refactors.
What I'd wait on: database migrations, anything that touches production, and anything near logins, payments or secrets. Not because the agent is always wrong there, but because when it is, you find out too late.

### 7:16 — A REAL DAY

[V: [TBD] RESULT PENDING — One real day: three tasks sent from the phone in the morning, what came back as done, partial or failed, and how long each took. (Owner run · results TBD)]
Here's what one real day looked like.
[HOLD 4s on the visual; owner narration of observed results goes here]

### 7:23 — KEEP IT RUNNING

[V: Table “Once a week, five minutes” (4 rows; TBD cells = measure)]
Keeping it running takes about five minutes a week.
Check the disk, because containers and logs fill it up quietly. Skim the failures from the last seven days. Let updates install, and reboot when the system asks.
And make sure every project is pushed somewhere else. This box can die. The work can't.

### 7:41 — WHEN TO OUTGROW IT

[V: Comparison cards: NEED A GPU / NEED UPTIME / NEED A TEAM]
When should you outgrow this? Three signals.
You need a real GPU. You need guaranteed uptime for something public. Or you need a team to share it.
Until then, an old PC in a corner is a very good place for an agent to live.

### 7:56 — COST & LIMITS

[V: Table “What it cost” (4 rows; TBD cells = measure)]
What did this cost? The hardware was already in my house.
What it doesn't do: it isn't fast, it isn't a GPU server, and it doesn't make the agent smarter.
It makes it available, contained and reachable. You're still the editor.

### 8:10 — VERDICT

[V: Verdict card — DOES IT AUTOMATE? → [TBD] from the real run]
So, does it automate?
[HOLD 2s on the visual; owner narration of observed results goes here]

### 8:15 — NEXT

[V: Kinetic text: NEXT EPISODE · Run your agents from your phone · no laptop · no open ports]
Right now, everything depends on reaching this box safely from anywhere.
Next episode: I run these agents entirely from my phone. No laptop, no open ports.
[HOLD 1s on the visual; owner narration of observed results goes here]

