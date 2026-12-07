# Growth brief — DIA-LF-2026-12-A1-old-pc-agent-server
Status: DRAFT / NO PUBLISH AUTHORITY · schema 3.0 · prepared 2026-12-07 by agent; human gates PENDING

## G0–G1 Audience / novelty
- Format: LONG_FORM · Pillar: BUILD_AUTOMATE · Viewer job: Build
- Audience problem: Developers want an AI coding agent that keeps working when their laptop is closed, without paying for a cloud server or giving it access to their main machine.
- Demand: SOURCED
  - Owner Studio screenshots, manual observation 2026-12-07 (last 28 days): predecessor long-form 'Turn Your Old PC Into a Home Server' is the top long-form; YouTube search = 21.0% of views. Adjacent-topic signal, not topic-specific demand.
- Novelty: PENDING — see `NOVELTY_REVIEW.md` (candidate review against an incomplete ledger)
  - topic: Always-on AI agent host on reused consumer hardware
  - angle: Sequel to the old-PC home server: same box, new job — running agents unattended
  - hook: Finished-task notification on the phone, then reveal of the old tower doing the work
  - lesson: An agent host needs three things: survive disconnects/reboots, isolate what the agent executes (propose vs promote), and dispatch/report remotely. Output checks are a callback to the checklist video, not this episode's lesson.
  - problem: Agents die with the SSH session or the laptop lid; running them on the main machine is risky
  - structure: problem → build in 4 layers → first real task → what broke → verdict
  - visual: Real machine captures, terminal/log, phone notifications, one growing architecture diagram
  - cta: Next episode: control the agents from your phone (A2)

## G0K Knowledge research
- State: REVIEWED_RELEVANT · disclosure: PENDING (owner review)
- Public-safe summary: Internal agent-engineering and deployment notes support the episode's structure as creative guidance: keep generating and executing as separate permissions, require approval before consequential actions, and start with the simplest local queue before adding infrastructure. No internal note is used as a public factual claim; all on-screen claims come from the owner's own demonstration or current public documentation.
- Private packet kept outside this checkout. No writeback performed.

## G2 Packaging lab
Titles (10):
1. I Turned My Old PC Into an AI Agent Server
2. This Old PC Now Runs My AI Agents While I'm Away
3. Why Your AI Agent Dies When You Close Your Laptop
4. Stop Running AI Agents on Your Main Computer
5. The $0 AI Agent Server Hiding in Your Closet
6. How to Run AI Coding Agents Without Your Laptop
7. Old PC vs Cloud VPS: Where Should Your AI Agent Live?
8. I Gave My AI Agent Its Own Computer. Here's What Broke.
9. Build an Always-On AI Agent Box With Hardware You Already Own
10. My AI Agent Works From a 10-Year-Old PC

Pairs (provisional score /12, not a prediction):
| # | Title | Visual / words | Mechanism | Score |
|---|---|---|---|---|
| 0 | I Turned My Old PC Into an AI Agent Server | Beige tower left, terminal with agent output right; words: OLD PC. AI AGENT. (sequel framing to predecessor thumbnail) | visible transformation | 10 |
| 1 | Why Your AI Agent Dies When You Close Your Laptop | Closing laptop lid with a red 'session terminated' line; words: IT DIED. | familiar problem | 9 |
| 2 | Stop Running AI Agents on Your Main Computer | Main laptop with a warning frame vs separate tower with a green check; words: NOT HERE. | scoped risk | 8 |

Openings:
- (visible transformation) “My phone just said 'task complete'. I'm not home. The computer that did it is this old tower I almost threw away.”
- (familiar problem) “Close your laptop and your AI agent dies. Here's the fix, on hardware you already own.”
- (scoped risk) “Running an AI agent on your main computer means it runs with your permissions. So I gave it its own machine.”
- (decision) “Cloud server or the old PC in my closet — where should an AI agent actually live?”

## G3 Evidence
| Claim ID | Proposed wording | Class | Source | Scope / caveat | Reviewed |
|---|---|---|---|---|---|
| A1-C1 | This PC is [age/specs] and runs the agent host. | OWN_OBSERVED | Owner recording of machine spec screen (to capture) | Owner's machine only | no |
| A1-C2 | A process started in a plain SSH session stops when that session ends; a persistent terminal session or system service keeps it running. | OWN_OBSERVED | On-screen demo: disconnect/reconnect and reboot test (to capture) | Demonstrated configuration only | no |
| A1-C3 | The agent's tools run in containers and it works on its own branch; it can propose changes but nothing reaches main without owner approval. | OWN_OBSERVED | Repo/branch and container captures (to capture) | Owner's setup; not a general security guarantee | no |
| A1-C4 | The first real task failed in a way the agent reported as done. | HYPOTHESIS | Pending run log | Replace with observed outcome or cut | no |
| A1-C5 | Tailscale's Personal plan is free for non-commercial use, with unlimited user devices. | EXTERNAL_REPORTED | https://tailscale.com/pricing (checked 2026-12-07; recheck on recording day) | Plan terms drift; non-commercial-use condition must be stated | no |
| A1-C6 | Electricity cost: [X] per month at [tariff]. | HYPOTHESIS | Pending plug-meter measurement | Owner tariff; label estimate if not measured | no |

## G4 Promise lock (proposed)
- Selected pair: #0 — I Turned My Old PC Into an AI Agent Server / Beige tower left, terminal with agent output right; words: OLD PC. AI AGENT. (sequel framing to predecessor thumbnail)
- Opening words: “My phone just said 'task complete'. I'm not home. The computer that did it is this old tower I almost threw away.”
- Promise: By the end you can turn an old PC into a box that runs an AI coding agent unattended, survives disconnects and reboots, keeps the agent's actions contained, and tells you when it's done.
- Payoff: Working 4-layer setup shown end to end on the owner's machine, the first real failure and its fix, cost table with measured or labeled values, verdict: Does it automate? [YES/PARTLY/NOT YET].
- HYPOTHESIS claims must be replaced by observed results or cut before G6.

## G5–G9
- Duration rationale: ~630 words of drafted narration plus live demo footage; 9-12 min if the demo beats carry real state changes. Cut rather than pad.
- Primary metric: First-30-second retention (vs channel baseline: ~30 s average view on predecessor)
- Hypothesis: Opening on the finished result (notification + reveal) raises first-30s retention versus the predecessor's opening, at similar CTR from the sequel framing.
- Script / storyboard: DRAFT — see script_ref / storyboard_ref in the JSON.
- Preflight: BLOCKED on human gates only — see `PREFLIGHT_RECEIPT.md`.
