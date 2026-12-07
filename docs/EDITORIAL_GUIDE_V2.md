# Does It Automate? — Editorial Guide V2

Date: 2026-12-07 | Status: ADOPTED EDITORIAL FOUNDATION / 2026-12-07 GROWTH DIRECTION

## 1. Authority and purpose

NINFA is the internal production engine; Does It Automate? is the public English-language technology media brand. The promise is unchanged: **We test AI systems on real work.**

The goal is to turn real engineering evidence into engaging, useful, differentiated media that compounds viewer trust and learning. A technically valid render is not necessarily a compelling story.

Authority: [frozen brand](BRAND_IDENTITY.md), [channel thesis](CHANNEL_THESIS.md), [editorial labels](EDITORIAL_LABELS_2026-10-30.md), [motion contract](contracts/DOES_IT_AUTOMATE_SHORTS_MOTION_V1.md), [distribution policy](DISTRIBUTION_STRATEGY.md). This foundation is operational editorial policy, supplemented by [Growth & Video Production Playbook V3](GROWTH_VIDEO_PLAYBOOK_V3.md); it does not grant publishing permission. The existing contracts win in a conflict.

Public labels: Experiments, Builds, Breakdowns. No Field Tests series name. Official logo only; never redraw it. Preserve English-language audience and brand. Four editorial pillars and their existing planning bands remain: Build & Automate (40–45%), Experiments & Stress Tests (25–30%), Replace / Compare / Decide (15–20%), Business & Economics (10–15%). Bands are planning hypotheses, not measured demand; choose a normalized mix totaling 100% for each planning cycle.

## 2. Transferable principles

From educational short-form practice: recognizable problems, one concrete distinction, one minimal example, immediate first-frame comprehension, useful next action, topic discovery from repeated questions, information-driven format selection.

From professional technical publishing: real event → tension → decision → tradeoff → evidence → outcome → transferable principle; credibility and qualified interest over raw impressions; resources only when they exist and are useful independently of conversion.

From shared editorial experiments: structural hook variation, semantic novelty, attention drivers grounded in real stakes, separate quality gates and objective-specific measurement.

These are internal cross-project design inspirations, not independent proof of YouTube effectiveness. Other brands' topics, audiences, cadences, languages, assets, personal information, source files and platform-specific safe zones are not imported. No confidential material is reproduced here.

## 3. Audience and editorial jobs

Primary audience remains practical builders, developers, automation enthusiasts and technically curious business professionals. Choose ONE primary audience problem and ONE primary editorial job for each piece:

| Job | Viewer outcome |
|---|---|
| Discover | Notice an unexpected, relevant system behavior |
| Understand | Gain a clear mental model of why something happens |
| Build | Learn a reproducible practical technique |
| Decide | Make a better choice between approaches, costs or tradeoffs |
| Evaluate | Understand a tested limit, outcome or uncertainty |
| Participate | Contribute a meaningful question, counterexample or test proposal |

These are jobs, not new public series or replacements for the four pillars. A piece may have secondary jobs but must not bury its main promise. Positive results, practical builds, neutral comparisons and failures are all eligible. No forced failure narrative.

## 4. Demand mining and topic selection

Collect actual questions from channel comments, YouTube Studio/search signals when available, developer communities, primary technical docs and genuine project incidents. Keep exact question, audience, source/date, evidence status and freshness. Distinguish a single interesting question from recurring demand. No invented trends or audience claims.

Candidate gates: identifiable audience problem, truthful proof plan, materially new editorial value, brand fit, feasible production, rights/privacy. Reject or hold any candidate that fails a hard gate.

Proposed ranking rubric: 0–2 each for problem importance, audience fit, demonstrability, novelty, useful viewer outcome, and feasibility. 0 = absent, 1 = partial, 2 = supported. Suggested shortlist threshold 8/12, to be calibrated; a score cannot override a hard gate. Record demand rationale separately, including unknown when no signal exists. Prioritize evidence readiness and viewer relevance over speculative reach.

## 5. Evidence and claims

For each material claim record wording, source/ref, evidence class, scope, observed result, caveat, and editorial reviewer. Classes:

- OWN_OBSERVED: actual recorded NINFA execution.
- EXTERNAL_REPORTED: attributed primary-source result; never present as our run.
- LOCAL_SIMULATION: controlled local model/fixture; scope explicit.
- ILLUSTRATIVE: reconstructed or hypothetical visual; never proof of occurrence.
- HYPOTHESIS: planned test or unresolved expectation; no factual outcome headline.
- UNKNOWN: unavailable or unverified; hold the dependent claim.

A claim can have multiple sources; do not conflate separate benchmarks, model runs, or conditions. A local SQLite test cannot prove remote exactly-once processing. A generated UI cannot prove a product exists. Cost claims distinguish API charge, compute, human time and other measured or unmeasured costs. Label uncertainty in narration and visual where it matters.

## 6. Hook lab and narrative diversity

Generate 3–5 distinct hook mechanisms per selected idea, not synonyms. Compare clarity, specificity, curiosity, credibility, audience fit, required payoff, clickbait risk and collision with recent hooks. Reject promise/payoff mismatch, unsupported fear, fake urgency and inflated results regardless of potential attention.

Mechanisms: familiar problem, surprising observation, practical payoff, comparison, misconception, decision, visible transformation, specific question, scoped risk, unexpected result. Choose the mechanism supported by the evidence. An experimental attention heuristic may inspire familiar, consequential, desirable or surprising framing; it is not validated psychology or an algorithm rule.

Examples below are **invented hook structures only**, not claims of existing experiments or approved copy:

| Job | Example candidate hook | Required payoff |
|---|---|---|
| Build | Can a workflow recover without starting over? | Actual reproducible recovery behavior |
| Understand | What does an API success response really prove? | Scoped demonstration of response vs state |
| Compare | When is a deterministic workflow enough? | Fair matched task comparison or explicit decision framework |
| Economics | What does a zero-API-cost workflow actually cost? | Transparent measured/unknown cost breakdown |
| Evaluate | What would make this automation unsafe to release? | Specific acceptance boundary and evidence |

Use existing contradiction-first formula for qualifying stories: EXPECTATION → ACTION → CONTRADICTION → PROOF → LESSON. Alternative structures: problem → build → result → limitation; decision → alternatives → evidence → tradeoff; misconception → minimal demo → mental model; cost question → measurement → breakdown → decision. These are optional structures, not canned templates.

First frame must be comprehensible without caption rescue; aim for meaningful first 1–2 seconds in Shorts and immediate promise confirmation in long-form. No mandatory 10–16 second runtime; duration follows the story. For long-form, first 30 seconds establishes stakes, promise and real proof without generic intro.

## 7. Novelty as permanent memory

Before selection compare candidate against published, planned and rejected/recent drafts using eight dimensions:

topic + angle + hook + lesson + diagnosis/problem + structure + visual concept + CTA.

Also record proof/incident ID, content family, platform and predecessor relationships. Reject cosmetic rewordings and redundant derivative lessons. The same mechanism may recur only with sufficiently different subject, lesson and execution; monitor style saturation. Topic recurrence is not automatically acceptable after a cooldown. A follow-up requires new evidence, different problem/lesson, longitudinal result or explicit owner request, with rationale logged. Same research nucleus may yield distinct derivatives; no forced repetition to meet cadence.

The current historical incident inventory is incomplete. Until a full ledger is reconciled, require manual semantic review; never certify novelty from filename matching alone.

## 8. Format follows the information

- Long-form: primary product for full experiments, builds, comparisons and cost/decision stories.
- Short: one understandable problem, discovery, result or lesson, without excess setup.
- Static visual: one scan explains a distinction, number or result.
- Carousel: meaningful sequence, progressive comparison or causal explanation.
- Poll/comment: a genuine unresolved research question after value has been delivered.

Use real UI, logs, state changes and source data first; diagrams and motion explain relationships rather than decorate. Each visual beat has an information job. Use readable typography, contrast, accurate text, natural voice, original motion and actual platform preview. No stock robot clichés, fake screenshots, excessive card walls, unnecessary motion or repeating creative template. Use the approved logo asset only; if unavailable, block brand-dependent finalization rather than fabricate a replacement. No face requirement. Do not inherit another platform's safe-area numbers.

## 9. Packaging and derivatives

Title and thumbnail are a single promise; complement rather than duplicate. Keep thumbnail text short (existing guidance 0–4 words); use only supported numbers. Generate distinct concepts and review at mobile size. Respect the existing thumbnail draft and frozen brand authority. Never lock a result before the evidence exists.

One strong long-form research nucleus can yield 2–3 Shorts, a community visual and a poll/teaser only if each earns a distinct job. A derivative should stand alone and give viewers a relevant next step; do not crop and repost blindly. Link to adjacent videos or public reproducibility resources when they serve the viewer. Caption and CTA must match the piece, not rescue it.

CTA options: watch the relevant experiment, inspect reproducible code, propose a test, share a counterexample, or subscribe for more of this specific value. A useful checklist, benchmark sheet or architecture diagram may be offered only if real and shareable. No engagement bait, forced lead magnets, fake scarcity, mass outreach or unrelated promotion.

## 10. Editorial preflight and release

Proposed brief fields: content_id, public_brand, locale, pillar, job, audience_problem, demand_refs, topic_id, angle_id, incident_id, novelty_review_ref, hook_candidates, selected_hook, promise, required_payoff, claim_refs, evidence_scope, narrative, visual_job, format, duration_rationale, CTA, packaging_hypotheses, metric_hypothesis, source_refs, rights_review, review_state.

Preflight decisions: READY_FOR_REVIEW / REVISE / BLOCKED. Missing evidence for factual result, duplicate content, unfulfilled promise, wrong brand, unsafe disclosure, or unverified rights blocks the dependent output. No invented review receipts. Semantic editorial and visual judgments are not certified by a schema or numeric score.

Review order: scope/evidence → novelty → hook/promise → narrative/utility → brand/visual/audio → destination QA → human approval → platform receipt. Existing motion and release contracts are not modified. No autonomous scheduling or publication is authorized.

## 11. Learning loop

Use YouTube-native metrics aligned to objective:
- Discovery: impressions/CTR for long-form; shown-in-feed and stayed-to-watch for Shorts, with platform definitions preserved.
- Understanding/utility: first-30-second and later retention, average view duration/percentage, substantive questions and repeat viewing.
- Loyalty: relevant subscribers and returning viewers where available.
- Decision/build value: contextual comments, reproducibility interest, relevant resource/next-video traffic when attributable.
- Business outcome: separately verified opportunities/revenue; do not infer from views.

Use matched 48h/day-7 snapshots prospectively for Shorts; keep different metric windows separate, mark absent fields unknown, and record observation time, topic, packaging and traffic context. Compare compatible cohorts and change one major variable when feasible. Never infer causality from one viral video or unmatched lifetime view counts. October audience data are early observational signals, not a universal duration or hook law.

Review at most three new hypotheses per cycle; decisions RETAIN / REVISE / REJECT / INCONCLUSIVE with evidence. Examples: question vs concrete-result opening, proof-first vs setup-first, or practical payoff vs contradiction framing. These are future tests, not completed findings. No fixed publishing cadence until quality, distribution and unit economics support it.

## 12. Adoption and limitations

The owner authorized stronger packaging and a mandatory future-video pipeline on 2026-12-07. V3 supplies the operational gates. No new content runs, analytics refresh or certification of improved retention or growth resulted from adopting the editorial direction. First adoption step: reconcile the novelty ledger, apply this checklist to one candidate, obtain editorial review, and collect comparable audience evidence after authorized release. The V3 structural preflight is a bounded offline aid, not semantic certification or release authority.

Related: [audience-learning receipt](MK1_AUDIENCE_LEARNING_2026-10-30.md), [cross-profile media transfer](contracts/SOCIAL_SKILLS_MEDIA_ADAPTER_2026-10-12.md), [premium media QA](contracts/PREMIUM_POST_MEDIA_QA_2026-10-12.md), [December reconciliation](MK1_RECONCILIATION_2026-12-07.md).
