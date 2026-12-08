# Script + timed storyboard — DIA-LF-2026-12-C16-local-llm-4gb-gpu

Status: **DRAFT v2 / NO PUBLISH AUTHORITY** · 2026-12-07 · agent draft, owner editorial review pending
Supersedes: DRAFT v1 (commit a903540, ~330 words). v2 adds why/why-not, reading model names, memory rule of thumb, fair-test method, first run, oversize behaviour, long-context test, offline privacy check, heat/noise/power, local API, speed-vs-quality trade-off, mistakes, who it's for, dated-results warning.

Selected package: **I Ran a Private ChatGPT on a 4 GB GPU** / `4GB GPU. MY AI.`
Lesson: on 4 GB of VRAM, model size and quantization decide whether local AI is usable; it's enough for some jobs and clearly not for others.

Length: 1266 words of narration · review render 7:52 (Kokoro `am_adam`, local) · target with owner captures and measured results: 9–11 min. Length comes from added how-to substance, not padding; cut anything that stops changing the viewer's decision.

Markers: `[REAL]` owner capture required · `[TBD]` measured/observed value or cut · ILLUSTRATIVE terminals are reconstructions and must be replaced by real captures · on-screen notes cite the claim ledger in the brief JSON.

## Timed storyboard (G5)

| # | Time | Section | Visual / proof | On-screen note |
|---|---|---|---|---|
| 1 | 0:00–0:12 | COLD OPEN | [REAL] OWNER CAPTURE — Split screen: local model on the GTX 1650 (left) vs a cloud model (right), same question typed, live tokens-per-second counter on the left. (REAL capture · C16-C3 speed TBD) |  |
| 2 | 0:12–0:25 | THE QUESTION | Kinetic text: 4 GB GPU. MY AI. · speed · real answers · when it's enough · measured, not guessed |  |
| 3 | 0:25–0:43 | WHY LOCAL? | Comparison cards: WHY YES / WHY NOT |  |
| 4 | 0:43–1:06 | SETUP | ILLUSTRATIVE terminal `old-pc — bash` → replace with [REAL] capture: nvidia-smi --query-gpu=name,memory.total --format=csv; ollama --version; ollama ps | Runner GPU docs · checked 2026-12-07 · confirm exact card on screen |
| 5 | 1:06–1:32 | THE 4 GB RULE | Kinetic text: MEMORY ≈ PARAMETERS × BITS ÷ 8 · + room for the conversation itself · 4 GB fills up fast | Rule of thumb · real sizes measured on screen |
| 6 | 1:32–1:50 | THE 4 GB RULE | Table “Does it fit in 4 GB?” (4 rows; TBD cells = measure) |  |
| 7 | 1:50–2:16 | PICKING A MODEL | Table “How to read a model name” (4 rows; TBD cells = measure) |  |
| 8 | 2:16–2:31 | FIRST RUN | ILLUSTRATIVE terminal `old-pc — bash` → replace with [REAL] capture: ollama pull <model>; ollama run <model>; nvidia-smi |  |
| 9 | 2:31–2:51 | A FAIR TEST | Table “How I measured” (4 rows; TBD cells = measure) |  |
| 10 | 2:51–2:59 | SPEED | [TBD] RESULT PENDING — Median tokens per second and time to first word for models A, B and C, with the VRAM graph on screen. (C16-C3 · HYPOTHESIS until measured) |  |
| 11 | 2:59–3:13 | TOO BIG | Kinetic text: WHAT IF IT DOESN'T FIT? · the runner can split the model between GPU and CPU · it still runs — the question is how slowly |  |
| 12 | 3:13–3:20 | TOO BIG | [TBD] RESULT PENDING — What actually happened with the oversize model: VRAM maxed, CPU graph, observed speed. (Negative case · observed result only) |  |
| 13 | 3:20–3:40 | LONG CONVERSATIONS | [TBD] RESULT PENDING — Same model, short prompt vs a long document pasted in: memory used and speed for each. (Measured · TBD) |  |
| 14 | 3:40–3:55 | PRIVACY CHECK | [TBD] RESULT PENDING — Network cable unplugged and Wi-Fi off; the local model still answers. Proof that nothing goes out. (REAL capture) |  |
| 15 | 3:55–4:08 | HEAT · NOISE · POWER | [TBD] RESULT PENDING — GPU temperature, fan noise and power draw while generating, measured with a plug meter. (Measured · TBD) |  |
| 16 | 4:08–4:33 | QUALITY | Comparison cards: 5 PROMPTS / LOCAL A·B·C / CLOUD | Owner's scoring · 5 published prompts · not a benchmark |
| 17 | 4:33–4:42 | QUALITY | [TBD] RESULT PENDING — Side-by-side answers per prompt with rubric scores; one sentence per prompt on where local matched and where it fell apart. (C16-C4 · HYPOTHESIS until scored) |  |
| 18 | 4:42–4:57 | MAKE IT USEFUL | ILLUSTRATIVE terminal `old-pc — bash` → replace with [REAL] capture: curl http://localhost:11434/api/generate \ | Default local API address: check current Ollama docs |
| 19 | 4:57–5:21 | SPEED VS SMARTS | Comparison cards: SMALLER MODEL / BIGGER MODEL |  |
| 20 | 5:21–5:42 | IN YOUR TOOLS | Kinetic text: PLUG IT INTO YOUR TOOLS · editors · scripts · automations · anything that can call a local API |  |
| 21 | 5:42–5:59 | USE / DON'T USE | Table “When is local enough?” (3 rows; TBD cells = measure) |  |
| 22 | 5:59–6:18 | MISTAKES | Table “Mistakes that ruin local AI” (4 rows; TBD cells = measure) |  |
| 23 | 6:18–6:38 | WHO IT'S FOR | Comparison cards: GOOD FIT / NOT YET |  |
| 24 | 6:38–7:05 | A REAL USE | [TBD] RESULT PENDING — A real job end to end: a folder of private notes summarized by the local model through its API, with the network unplugged. (REAL capture · result TBD) |  |
| 25 | 7:05–7:23 | THESE NUMBERS AGE | Kinetic text: DATED RESULTS · models and runners improve every few months · re-run the same five prompts before you trust this |  |
| 26 | 7:23–7:35 | COST | Table “What it cost” (4 rows; TBD cells = measure) |  |
| 27 | 7:35–7:42 | VERDICT | Verdict card — DOES IT AUTOMATE? → [TBD] from the real run |  |
| 28 | 7:42–7:52 | NEXT | Kinetic text: NEXT · Put the best model behind the agent server · only if that episode is approved |  |

## Narration

### 0:00 — COLD OPEN

[V: [REAL] OWNER CAPTURE — Split screen: local model on the GTX 1650 (left) vs a cloud model (right), same question typed, live tokens-per-second counter on the left. (REAL capture · C16-C3 speed TBD)]
Same question. On the left, a model running on a four-year-old graphics card with four gigabytes of memory. On the right, a cloud model.
Watch the counter.
[HOLD 2s on the visual; owner narration of observed results goes here]

### 0:12 — THE QUESTION

[V: Kinetic text: 4 GB GPU. MY AI. · speed · real answers · when it's enough · measured, not guessed]
Can a small, cheap GPU run its own private AI, one that never sends your prompts anywhere?
I measured it instead of guessing. Speed, real answers, and which jobs it's actually good enough for.

### 0:25 — WHY LOCAL?

[V: Comparison cards: WHY YES / WHY NOT]
First, why bother? Three real reasons.
Your prompts never leave the machine, which matters for private documents and client work. It works offline. And there's no bill per message.
And three real reasons not to: it's slower, the models that fit are smaller, and you're the one who maintains it.

### 0:43 — SETUP

[V: ILLUSTRATIVE terminal `old-pc — bash` → replace with [REAL] capture: nvidia-smi --query-gpu=name,memory.total --format=csv; ollama --version; ollama ps]
[NOTE: Runner GPU docs · checked 2026-12-07 · confirm exact card on screen]
This is the same card I use to generate the narration for this channel. GTX sixteen fifty, four gigabytes.
For the runner I'm using Ollama. Its documentation lists the NVIDIA generations it supports and the driver it needs.
Before anything else, I check that it actually sees the card, because if it quietly falls back to the CPU, every number after this is wrong.

### 1:06 — THE 4 GB RULE

[V: Kinetic text: MEMORY ≈ PARAMETERS × BITS ÷ 8 · + room for the conversation itself · 4 GB fills up fast]
[NOTE: Rule of thumb · real sizes measured on screen]
Here's the rule that decides everything: the model has to fit in the card's memory.
A rough rule of thumb: the number of parameters, times the bits per number, divided by eight, gives you the size in bytes.
So a four billion parameter model compressed to four bits is roughly two gigabytes. An eight billion one is around four, before anything else.
And the conversation itself takes memory too. The longer the chat, the more room it needs.

[V: Table “Does it fit in 4 GB?” (4 rows; TBD cells = measure)]
That's why we use smaller models, and compressed versions of them.
That's what quantization means: fewer bits per number, a smaller file, and some quality lost.
I picked three models that should fit, and one that shouldn't, on purpose. The question is how much speed and quality survive.

### 1:50 — PICKING A MODEL

[V: Table “How to read a model name” (4 rows; TBD cells = measure)]
When you go to download a model, the name tells you most of what you need.
The size, like four B or eight B, is billions of parameters. Bigger is usually smarter, and heavier.
The quantization tag, like Q4 or Q8, is how many bits per number. Lower means smaller and a bit rougher.
Pick the instruct or chat versions, which are tuned to follow instructions. And the context number tells you how much text it can hold at once.

### 2:16 — FIRST RUN

[V: ILLUSTRATIVE terminal `old-pc — bash` → replace with [REAL] capture: ollama pull <model>; ollama run <model>; nvidia-smi]
Getting the first one running takes two commands: download the model, then run it, and you're chatting in the terminal.
While it answers, I keep the GPU monitor open in a second window. If the memory used doesn't go up, the card isn't doing the work.

### 2:31 — A FAIR TEST

[V: Table “How I measured” (4 rows; TBD cells = measure)]
To keep it fair: same prompt, same settings, for every model.
I throw away the first run, because that one includes loading the model.
Then three runs, and I report the middle one, not the best one.
And I measure two things: how fast it writes once it starts, and how long you wait for the first word. They feel very different.

### 2:51 — SPEED

[V: [TBD] RESULT PENDING — Median tokens per second and time to first word for models A, B and C, with the VRAM graph on screen. (C16-C3 · HYPOTHESIS until measured)]
Here are the results for the three models that should fit.
[HOLD 5s on the visual; owner narration of observed results goes here]

### 2:59 — TOO BIG

[V: Kinetic text: WHAT IF IT DOESN'T FIT? · the runner can split the model between GPU and CPU · it still runs — the question is how slowly]
Then I tried one that doesn't fit.
Runners like this one don't just refuse. They can split the model, putting part of it on the graphics card and the rest on the main processor.
It still runs. The question is how slowly.

[V: [TBD] RESULT PENDING — What actually happened with the oversize model: VRAM maxed, CPU graph, observed speed. (Negative case · observed result only)]
On four gigabytes, there's a cliff.
[HOLD 4s on the visual; owner narration of observed results goes here]

### 3:20 — LONG CONVERSATIONS

[V: [TBD] RESULT PENDING — Same model, short prompt vs a long document pasted in: memory used and speed for each. (Measured · TBD)]
One more test most people skip: long conversations.
I asked the same model a short question, then pasted in a long document and asked again. Memory went up, and speed changed.
If you plan to use it for long files, test with long files, not with hello world.
[HOLD 3s on the visual; owner narration of observed results goes here]

### 3:40 — PRIVACY CHECK

[V: [TBD] RESULT PENDING — Network cable unplugged and Wi-Fi off; the local model still answers. Proof that nothing goes out. (REAL capture)]
And the privacy claim deserves proof, not a promise.
So I unplugged the network cable and turned off Wi-Fi, and asked again. If it still answers, nothing it needed came from outside.
[HOLD 3s on the visual; owner narration of observed results goes here]

### 3:55 — HEAT · NOISE · POWER

[V: [TBD] RESULT PENDING — GPU temperature, fan noise and power draw while generating, measured with a plug meter. (Measured · TBD)]
Under load, a small card still gets warm and loud. Here's temperature, fan noise and power draw while it's generating, measured, not estimated.
[HOLD 4s on the visual; owner narration of observed results goes here]

### 4:08 — QUALITY

[V: Comparison cards: 5 PROMPTS / LOCAL A·B·C / CLOUD]
[NOTE: Owner's scoring · 5 published prompts · not a benchmark]
Speed is half of it. So I gave every model the same five tasks: fix a small bug, summarize a document, write an email, answer a factual question, and solve a short logic puzzle.
A cloud model answered the same five, as a reference, and I scored everything with the same rubric. The prompts are in the description.
Five prompts isn't a benchmark. It's enough to see the pattern.
[HOLD 1s on the visual; owner narration of observed results goes here]

[V: [TBD] RESULT PENDING — Side-by-side answers per prompt with rubric scores; one sentence per prompt on where local matched and where it fell apart. (C16-C4 · HYPOTHESIS until scored)]
Here's where local matched, and where it fell apart.
[HOLD 5s on the visual; owner narration of observed results goes here]

### 4:42 — MAKE IT USEFUL

[V: ILLUSTRATIVE terminal `old-pc — bash` → replace with [REAL] capture: curl http://localhost:11434/api/generate \]
[NOTE: Default local API address: check current Ollama docs]
One more thing that makes this more than a toy: the runner also gives you a local API on your own machine.
That means your own scripts and tools can use the model, the same way they'd use a cloud API, without anything leaving the house.

### 4:57 — SPEED VS SMARTS

[V: Comparison cards: SMALLER MODEL / BIGGER MODEL]
On a four gigabyte card, every choice is a trade.
A smaller model answers quickly, fits easily, and makes more mistakes. A bigger one gives better answers, but barely fits, runs slower, and leaves less room for long conversations.
My advice: decide what the job is first. For quick rewrites and summaries, speed wins. For anything where a wrong answer costs you time, take the slower, better model.

### 5:21 — IN YOUR TOOLS

[V: Kinetic text: PLUG IT INTO YOUR TOOLS · editors · scripts · automations · anything that can call a local API]
And because it speaks through a local API, you're not stuck in a terminal chat.
Many editors, note apps and automation tools let you point them at a local model instead of a cloud one.
Just keep expectations matched to the model size: a small local model is a good assistant for small jobs, not a replacement for the biggest cloud models.

### 5:42 — USE / DON'T USE

[V: Table “When is local enough?” (3 rows; TBD cells = measure)]
So when is local enough? That depends on the results, and I'll fill this in from what I measured, not from what I expected.
What I can say already: local means your prompts stay on your machine.
That's privacy, not security. The machine still needs to be locked down like any other.

### 5:59 — MISTAKES

[V: Table “Mistakes that ruin local AI” (4 rows; TBD cells = measure)]
The mistakes I made so you don't have to.
Picking a model that's too big, then deciding local AI is useless. Judging speed from the first run, which includes loading.
Assuming the GPU is being used, when the CPU is doing all the work. And setting a huge context you don't need, which eats the memory.

### 6:18 — WHO IT'S FOR

[V: Comparison cards: GOOD FIT / NOT YET]
So who is this for? If you work with private documents, need something offline, or run lots of small, repeated tasks, a local model on a small card is worth trying.
If you need long reasoning, work across a big codebase, or just want the best possible answer, the cloud models are still ahead, and that's okay.

### 6:38 — A REAL USE

[V: [TBD] RESULT PENDING — A real job end to end: a folder of private notes summarized by the local model through its API, with the network unplugged. (REAL capture · result TBD)]
Benchmarks are nice, but here's a real job.
I keep a folder of private notes I'd never paste into a website. A short script sends each file to the local model through that API, and asks for a three line summary.
This is exactly the kind of small, repeated, private task where local makes sense. Here's how long the whole folder took, and how many summaries I'd actually keep.
[HOLD 3s on the visual; owner narration of observed results goes here]

### 7:05 — THESE NUMBERS AGE

[V: Kinetic text: DATED RESULTS · models and runners improve every few months · re-run the same five prompts before you trust this]
One honest warning: these numbers age fast.
New small models and runner updates come out every few months, and some of them change what fits in four gigabytes.
That's why the prompts and the method are in the description. Re-run them on your own card before you trust my results, or anyone else's.

### 7:23 — COST

[V: Table “What it cost” (4 rows; TBD cells = measure)]
What did it cost? The card was already in the machine, the software is free, and there's no subscription.
The real cost is electricity while it's generating, and I'll show you the measured number, not a guess.

### 7:35 — VERDICT

[V: Verdict card — DOES IT AUTOMATE? → [TBD] from the real run]
So, can a four gigabyte card give you your own private AI?
[HOLD 2s on the visual; owner narration of observed results goes here]

### 7:42 — NEXT

[V: Kinetic text: NEXT · Put the best model behind the agent server · only if that episode is approved]
Next, I'm putting the best of these models behind the old PC that runs my agents, so the whole thing works without a cloud bill.
[HOLD 2s on the visual; owner narration of observed results goes here]

