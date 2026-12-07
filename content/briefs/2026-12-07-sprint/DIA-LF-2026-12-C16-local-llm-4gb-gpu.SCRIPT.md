# Script + timed storyboard — DIA-LF-2026-12-C16-local-llm-4gb-gpu

Status: **DRAFT v1 / NO PUBLISH AUTHORITY** · 2026-12-07 · agent draft, owner editorial review pending

Selected package (brief pair #0): **I Ran a Private ChatGPT on a 4 GB GPU** / `4GB GPU. MY AI.`
Lesson: on 4 GB of VRAM, model size and quantization decide whether local AI is usable; it's enough for some jobs and clearly not for others.

Integrity: every number in this video is measured on the owner's card on recording day. No model names, speeds or quality judgements are fixed before the test. Quality comparisons are labelled as opinion on a small, published prompt set.

Markers: `[REAL]` capture from the owner's machine · `[TBD]` measured value or cut · `[MODEL A/B/C]` chosen on test day · `(C16-Cn)` claim ID.

## Test protocol (fix before recording)
- Hardware: owner's GTX 1650 4 GB (C16-C1); record driver version and `nvidia-smi` output.
- Runner: one local runner (e.g. Ollama); record version. Confirm GPU detection on screen (C16-C2).
- Models: three sizes that plausibly fit or nearly fit 4 GB; record exact model + quantization tags.
- Speed: same prompt, same context length, 3 runs each; report median tokens/s and time to first token.
- Quality: 5 published prompts (coding fix, summary, email, factual question, reasoning puzzle) run on each local model and one cloud model; owner scores with a written rubric; prompts and raw answers kept as evidence.
- Negative case: one model too big for 4 GB — record what happens (speed, VRAM, CPU spill).

## Timed storyboard (G5)

| Time / beat | Viewer question or purpose | Voice (summary) | Visual proof / source | Payoff / transition |
|---|---|---|---|---|
| 0:00–0:10 Cold open | "Can that small card keep up?" | Same question, local vs cloud, watch the counter | Split screen, live tokens/s overlay [REAL] (C16-C3) | Promise |
| 0:10–0:35 Promise | "What will I know?" | Real speed, real answers, which jobs local is enough for | Results-table teaser (blurred) | Setup |
| 0:35–2:00 Setup | "Will my card even work?" | The card, the runner, GPU detection | `nvidia-smi`, runner version, detection log [REAL] (C16-C1, C16-C2) | Rule of the video |
| 2:00–2:45 The 4 GB rule | "Why does size matter so much?" | Model must fit in VRAM; quantization shrinks it | VRAM bar filling per model (ILLUSTRATIVE until measured) | Model A |
| 2:45–6:00 Speed: A, B, C | "How fast is each?" | One model at a time; median tokens/s, first-token time | Live runs + VRAM graph [REAL] (C16-C3) | Micro-hook: "then I tried one that doesn't fit" |
| 6:00–7:00 Too big | "What if I push it?" | What actually happened with the oversize model | VRAM/CPU graph, tokens/s [REAL] | Quality |
| 7:00–9:15 Quality | "Are the answers any good?" | 5 prompts, local vs cloud, scored with a rubric | Side-by-side answers, rubric scores [REAL] (C16-C4) | Use / don't use |
| 9:15–10:15 Use / don't use | "Should I bother?" | Jobs where local is enough vs not; privacy is not security | Two-column card (C16-C5) | Verdict |
| 10:15–10:45 Verdict + bridge | "Does it automate?" | Verdict from data; next video | Verdict card → end screen (A1) | — |

Duration rationale: ~330 words of narration drafted; most of the spoken content is [TBD] results from the test. Target 10–13 min only if each model segment adds a new data point; otherwise shorter. Captions full; numbers on screen at mobile size; units always shown.

## Narration

### 0:00 — Cold open
[V: split screen — left: local model on the GTX 1650; right: cloud model; same question typed; tokens/s counter on the left. REAL]
Same question. On the left, a model running on a four-year-old graphics card with four gigabytes of memory. On the right, a cloud model.
Watch the counter.
[TBD: one honest line on what the counter showed.]

### 0:10 — Promise
[V: blurred results table.]
Can a small, cheap GPU run its own private AI — one that never sends your prompts anywhere?
I measured it instead of guessing. Speed, real answers, and which jobs it's actually good enough for.

### 0:35 — Setup
[V: card close-up, then `nvidia-smi`. REAL]
This is the same card I use to generate the narration for this channel. GTX 1650, four gigabytes.
[V: runner install, version, log line showing the GPU detected. REAL]
The runner's documentation lists the NVIDIA generations it supports and the driver it needs. Before anything else, I check that it actually sees the card — because if it falls back to the CPU, every number after this is wrong.

### 2:00 — The 4 GB rule
[V: VRAM bar — model sizes stacked against a 4 GB line. ILLUSTRATIVE, replaced with measured sizes.]
Here's the rule that decides everything: the model has to fit in the card's memory.
Big models don't. So we use smaller ones, and compressed versions of them — that's what quantization means: fewer bits per number, smaller file, some quality lost.
The question is how much speed and quality survive.

### 2:45 — Speed
[V: [MODEL A] run, counter, VRAM graph. REAL]
[MODEL A]: [TBD] tokens per second, first word after [TBD] seconds. That's [TBD: plain-language comparison, e.g. "faster than I read"].
[V: [MODEL B]. REAL]
[MODEL B]: [TBD].
[V: [MODEL C]. REAL]
[MODEL C]: [TBD].
[V: summary bar chart of measured medians.]
Same prompt, same settings, three runs each — this is the middle result, not the best one.
Then I tried one that doesn't fit.

### 6:00 — Too big
[V: oversize model, VRAM maxed, CPU graph. REAL]
[TBD — what actually happened: slower, partially offloaded, or failed to load. Describe exactly what was observed.]
On four gigabytes, there's a cliff. You don't get a little slower — [TBD: observed effect].

### 7:00 — Quality
[V: the 5 prompts listed on screen; link in description.]
Speed is half of it. So I gave every model the same five tasks, plus a cloud model as reference, and scored them with the same rubric.
[V: side-by-side answers, scores. REAL]
[TBD — per prompt, one sentence: where local matched, where it fell apart.]
[V: label "Owner's scoring, 5 prompts — not a benchmark".]
Five prompts isn't a benchmark. It's enough to see the pattern.

### 9:15 — Use / don't use
[V: two columns — LOCAL IS ENOUGH / USE CLOUD.]
[TBD — fill from results. Shape:] Local was enough for [jobs]. It wasn't for [jobs].
One more thing: local means your prompts stay on your machine. That's privacy, not security — the machine still needs to be locked down like any other.

### 10:15 — Verdict + bridge
[V: verdict card — DOES IT AUTOMATE? → TBD]
So — can a 4 GB card give you your own private AI?
[TBD — verdict from the data.]
[V: end screen.]
Next: I'm putting the best of these models behind the old PC that runs my agents — so the whole thing works without a cloud bill.

## Open items before G6
- Run the protocol; replace every `[TBD]` and `[MODEL]` with recorded values; keep raw logs/answers as private evidence.
- Recheck C16-C2 against the runner's current docs on recording day; confirm the exact card is detected (docs list the GTX 1650 Ti explicitly).
- Name the cloud model and date on screen; no claims about it beyond the 5 prompts.
- Bridge claim ("best of these models behind the agent server") only if that episode is planned/approved.
