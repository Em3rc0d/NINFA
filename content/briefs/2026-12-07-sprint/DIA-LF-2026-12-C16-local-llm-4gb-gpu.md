# Growth brief — DIA-LF-2026-12-C16-local-llm-4gb-gpu
Status: DRAFT / NO PUBLISH AUTHORITY · schema 3.0 · prepared 2026-12-07 by agent; human gates PENDING

## G0–G1 Audience / novelty
- Format: LONG_FORM · Pillar: EXPERIMENT_STRESS · Viewer job: Evaluate
- Audience problem: People with an older gaming GPU want to know if a private, local ChatGPT-style model is actually usable on it before spending time or money.
- Demand: UNKNOWN — no topic-specific signal yet
- Novelty: PENDING — see `NOVELTY_REVIEW.md` (candidate review against an incomplete ledger)
  - topic: Local LLM chat on a 4 GB consumer GPU
  - angle: Measured test on the same budget GPU that already runs the channel's local voice
  - hook: Same question typed into local model and cloud model side by side, tokens-per-second counter visible
  - lesson: On 4 GB, model size and quantization decide everything; local is enough for some jobs and clearly not for others
  - problem: Viewers can't tell from spec sheets whether a small GPU gives a usable local AI
  - structure: question → setup → speed per model → quality on identical prompts → where local is enough → verdict
  - visual: Live chat with tokens/s overlay, VRAM usage graph, side-by-side answers, results table
  - cta: Next: put this model behind the agent server (A1) or a comparison episode

## G0K Knowledge research
- State: REVIEWED_RELEVANT · disclosure: PENDING (owner review)
- Public-safe summary: The internal knowledge base contains no local-inference measurement for this kind of hardware; a previous feasibility check on a different machine without a usable GPU was inconclusive. The episode would therefore produce new first-hand evidence. Public tool facts come from current official documentation.
- Private packet kept outside this checkout. No writeback performed.

## G2 Packaging lab
Titles (10):
1. I Ran a Private ChatGPT on a 4 GB GPU
2. Can an Old Gaming GPU Run Its Own AI?
3. Local AI on a GTX 1650: How Fast Is It Really?
4. 4 GB of VRAM vs ChatGPT: Same Questions, Real Answers
5. Is Local AI Worth It on a Budget GPU?
6. The Best AI Model That Fits in 4 GB
7. I Stopped Paying for AI Chat for a Week (Local Only)
8. Your Old Graphics Card Can Run AI. Should It?
9. Private AI at Home: What a 4 GB GPU Can and Can't Do
10. Local LLM on Cheap Hardware: Tested

Pairs (provisional score /12, not a prediction):
| # | Title | Visual / words | Mechanism | Score |
|---|---|---|---|---|
| 0 | I Ran a Private ChatGPT on a 4 GB GPU | GPU close-up with a live chat window; words: 4GB GPU. MY AI. | visible transformation | 9 |
| 1 | 4 GB of VRAM vs ChatGPT: Same Questions, Real Answers | Split screen two answers, measured tokens/s labels (only after measurement); words: LOCAL vs CLOUD | comparison | 9 |
| 2 | Is Local AI Worth It on a Budget GPU? | Budget GPU on a scale against a monthly subscription icon; words: WORTH IT? | decision | 8 |

Openings:
- (comparison) “Same question. Left: a model running on a four-year-old 4 GB graphics card. Right: a cloud model. Watch the speed counter.”
- (specific question) “Can a 4 GB graphics card run its own private AI? I measured it instead of guessing.”
- (misconception) “Everyone says you need a big GPU for local AI. I tried it on the one I already use to make this channel.”

## G3 Evidence
| Claim ID | Proposed wording | Class | Source | Scope / caveat | Reviewed |
|---|---|---|---|---|---|
| C16-C1 | This test runs on the owner's GTX 1650 with 4 GB of VRAM. | OWN_OBSERVED | NINFA content/CONTENT_STATUS.md (GTX 1650 4 GB used for local voice inference) + on-screen nvidia-smi capture (to capture) | Owner's card | no |
| C16-C2 | Ollama supports NVIDIA GPUs with compute capability 5.0 and newer drivers. | EXTERNAL_REPORTED | https://docs.ollama.com/gpu (checked 2026-12-07) | Docs list GTX 1650 Ti explicitly; confirm the owner's exact card is detected on screen; driver version must match docs on recording day | no |
| C16-C3 | Model [name, quantization] generates [X] tokens/s on this card. | HYPOTHESIS | Pending measurement | Per model/quantization/context length; no number before measuring | no |
| C16-C4 | On [N] identical prompts, the local model's answers were [judgement] versus the cloud model. | HYPOTHESIS | Pending side-by-side test with published prompt list | Small prompt set; opinion clearly labeled | no |
| C16-C5 | Local inference keeps prompts on the machine; it does not by itself make the setup secure. | ILLUSTRATIVE | Own explanation | Conceptual | no |
| C16-C6 | Ollama serves a local HTTP API by default at http://localhost:11434/api. | EXTERNAL_REPORTED | https://docs.ollama.com/api/introduction (checked 2026-12-07) | Default host; configurable | no |
| C16-C7 | Rule of thumb: weight memory ≈ parameters × bits per weight ÷ 8 (e.g. 4B at 4-bit ≈ 2 GB), plus extra memory for the context. | ILLUSTRATIVE | Arithmetic approximation; real model sizes shown on screen | Real files are larger (mixed quantization, metadata) | no |
| C16-C8 | The runner can split a model that does not fit between GPU and CPU, at lower speed. | EXTERNAL_REPORTED | https://docs.ollama.com/faq (checked 2026-12-07): `ollama ps` PROCESSOR column shows 100% GPU, 100% CPU, or a CPU/GPU split | Show the ollama ps output on screen for every model | no |
| C16-C9 | With the network unplugged and Wi-Fi off, the local model still answers. | HYPOTHESIS | Pending on-camera test | Proves no network dependency for that run only | no |
| C16-C10 | Longer context increases memory use and changes speed on this card. | HYPOTHESIS | Pending measurement (short vs long prompt) | Same model and settings | no |

## G4 Promise lock (proposed)
- Selected pair: #0 — I Ran a Private ChatGPT on a 4 GB GPU / GPU close-up with a live chat window; words: 4GB GPU. MY AI.
- Opening words: “Same question. Left: a model running on a four-year-old 4 GB graphics card. Right: a cloud model. Watch the speed counter.”
- Promise: You'll see exactly how fast and how good a private local AI is on a 4 GB GPU, and which jobs it's actually enough for.
- Payoff: Measured tokens/s per model, side-by-side answers on the same prompts, and a clear 'use local for / don't use local for' verdict.
- HYPOTHESIS claims must be replaced by observed results or cut before G6.

## G5–G9
- Duration rationale: ~1,270 words of narration (review render 7:52 incl. holds for pending results); narrated measurements expected to bring it to 9-11 min.
- Primary metric: Average view duration and percentage viewed (does measured data hold attention)
- Hypothesis: A measured, side-by-side format with a live speed counter holds attention better than the channel's tutorial format.
- Script / storyboard: DRAFT — see script_ref / storyboard_ref in the JSON.
- Preflight: BLOCKED on human gates only — see `PREFLIGHT_RECEIPT.md`.
