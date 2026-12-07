# Content Status

Status date: 2026-12-07

This register distinguishes repository-verified evidence, historically recorded uploads, and reported media renders whose exact artifacts have not been re-audited. A technical pass is not publication approval.

## Voice engine — VALIDATED / PRODUCTION-CANDIDATE

Local Chatterbox voice cloning has been validated for Does It Automate.

Validated:
- Spanish reference → English narration,
- local Docker workflow,
- CPU fallback,
- NVIDIA CUDA path,
- GTX 1650 4 GB successful inference,
- zero paid TTS API requirement.

Measured baseline:
- CPU: ~83 s audio in 837 s, RTF ~10.08.
- GTX 1650: 79.9 s audio in 279.9 s, RTF ~3.50.
- observed GPU speedup vs CPU baseline: ~2.99x.

Canonical maintenance doc:
`docs/VOICE_CLONE_CHATTERBOX.md`.

## Video 001 — COMPLETE / PUBLISHED
**I Built an AI YouTube Video Factory for $0 — Here’s What Actually Worked**

Runtime: ~5:29.
YouTube: https://youtu.be/kWGgE9pFD_w

## Video 002 — COMPLETE / UPLOADED
**I Replaced a Paid AI Video Editor With Free Tools — Here’s What Happened**

Runtime: ~5:01.
Observed upload URL: https://youtu.be/aujH-Lla_Kc

Verify visibility in YouTube Studio when needed.

## Video 003 — READY FOR VOICEOVER PRODUCTION
**600 Real Business Tasks Exposed AI Agents — Here’s Where They Break**

The original plan to spend API credits running a fresh 100-task benchmark remains retired as unnecessary duplication.

Production approach:
- use public benchmark evidence,
- attribute every result to the organization/researchers who ran it,
- analyze real task structures and failure data,
- reconstruct visuals only when clearly labeled,
- spend $0 on benchmark API replication,
- generate narration in local Chatterbox using section-level WAV files.

Production package:
`content/video-003/PRODUCTION_PACKAGE_V1.md`.

Primary evidence:
**Zapier AutomationBench**
- 600 public scored tasks,
- six business domains,
- 47 simulated SaaS tools,
- deterministic final-state scoring.

The concrete failure replays currently used in Video 003 come from a published Qwen3.6-27B base AutomationBench run and must not be attributed to other models.

Separate public vs held-out/private benchmark splits must never be presented as the same run.

## Video 003 integrity rule

Do not say:
“I gave an AI agent 100 tasks”

unless we actually run such an experiment ourselves.

Allowed truthful formulations:
- “I analyzed public benchmark evidence”
- “Zapier tested agents across realistic business workflows”
- “The published trace/result shows…”
- “I reconstructed this example from published benchmark data”

## Local experiment and production register

| Item | Evidence / production state | Distribution state |
|---|---|---|
| S01 — timezone ambiguity | Repository-verified local Python fixture; native 1080p 18s visual review; 19/19 archived technical checks | Exact preview remains review-only; final narration, captions and approval not recorded |
| S03 — crash recovery | Repository-verified local Python/SQLite experiment; 12/12 archived experiment tests and 27/27 archived preview QA checks | Exact 18s preview remains review-only; later publication status not independently verified |
| Crash recovery long-form (2026-11-03) | Reported 2:58 English 1080p review render with subtitles and 19/19 technical checks; final artifact and receipt not re-audited | No publication confirmation |
| Native Kokoro vertical long-form test (2026-11-11) | Reported 3:09 English vertical 1080p review render; 14 segments; artifact and source package not re-audited | Editorial review / distribution unverified |
| Cloud reliability Short (2026-11-11) | Reported 32s English vertical 1080p review render; artifact and source package not re-audited | Distribution unverified |

Sources for repository-verifiable items:
- [S01 evidence](../experiments/timezone-ambiguity/evidence.json) and [motion V2](../tools/motion-s01-v2/README.md).
- [S03 evidence](../experiments/crash-recovery/evidence.json) and [storyboard / exact preview gates](shorts/2026-11-01-crash-recovery/STORYBOARD.md).

S03 scope: 6 recorded actions / 2 repeats without checkpoints; 4 actions / 0 repeats with transactional local SQLite checkpoints. No AI model or remote provider was tested; this does not prove external exactly-once processing.

Reported later renders are continuity records, not certified release receipts. Do not infer publication or count them as independent validated episodes without artifact and platform evidence.

## Platform-observed items (YouTube Studio, owner screenshots, 2026-12-07)

Evidence level: **platform-observed, partial.** Source: owner's YouTube Studio mobile screenshots shared on 2026-12-07 (~14:33–14:37 America/Lima). Titles may be truncated by the app (`…`). Video IDs/URLs were not captured, so these items do **not** yet meet the "platform-verified" level of the [December reconciliation](../docs/MK1_RECONCILIATION_2026-12-07.md). Linking them to the reported renders above is UNKNOWN. Metrics are point-in-time and not matched analytics windows.

| Item (as shown) | Observed | Format | Views at observation | Notes |
|---|---|---|---|---|
| *Turn Your Old PC Into a Home Server — Deploy You…* | Published 2026-11-08; visibility Public | Long-form, 5:57 | 200 (since published); watch time 1.7 h | Best long-form in the 28-day window; ≈30 s average view implied (1.7 h / 200) |
| *I Built My Own Cloud…* (thumbnail "CAN I TRUST IT? · MY OWN CLOUD") | "3 weeks ago" | Long-form, 7:15 | 88 | Exact date UNKNOWN |
| *I Bu…* (third card, title truncated) | Shown next to the two above | UNKNOWN | 46 | Title UNKNOWN |
| *Your App Works on Localh…* | Listed in top content, last 28 days | Vertical thumbnail; Short or long-form UNKNOWN | 230 (last 28 days) | Highest-viewed item in the window |
| *5 Boring Automations Busines…* | "First 5 hours 56 minutes" → published 2026-12-07 | Vertical thumbnail | 8 | Possible overlap/supersession with priority-queue item 3 below — UNKNOWN |
| *Your First Automation: A Checklist From Idea to Running Every Day* | "5 hours ago" → published 2026-12-07 | UNKNOWN | UNKNOWN | Thumbnail shows PASS/FAIL checks and "loud failures" |

Channel snapshot at the same observation: 4 subscribers; 2.2K lifetime views; last 28 days (Nov 9 – Dec 6, 2026): 999 views (705 Shorts / 294 videos), 4.0 watch hours, +2 subscribers; published in the window: 8 videos, 7 Shorts; traffic: Shorts feed 54.2%, YouTube search 21.0%, browse features 11.1%, other YouTube features 6.2%, other 7.4%; monthly audience 326, of which new viewers 98.2%. Studio notes that views and watch time now include TV co-views.

Next verification: capture video IDs/URLs and exact publish dates in Studio, then match each item to its source package and release approval (or record it as published without a repository receipt).

## Priority queue after Video 003

1. **n8n vs AI Agents: What Should You Learn Now?**
2. **I Built an AI Employee for Less Than $20**
3. **5 AI Automations Businesses Will Actually Pay For**
4. **I Built a 24/7 AI Research Agent — Here’s What It Actually Gets Right**
5. **I Replaced 3 SaaS Tools With One AI Agent**
