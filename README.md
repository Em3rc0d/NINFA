# Project NINFA

**Autonomous AI Media Engine**

NINFA is the internal production and learning engine behind the public English-language YouTube brand **Does It Automate?**.

For agents working on new videos, start with [AGENTS.md](AGENTS.md). It defines mandatory knowledge retrieval, editorial packaging and review gates.

## Current phase

**MK1 — Production validated; distribution and audience-learning phase**

NINFA has crossed the first end-to-end production gate:
- a full local/open-source video factory works,
- local Kokoro narration is viable,
- 1080p long-form assembly works,
- two complete long-form episodes have been produced,
- the next milestone is repeatable audience growth and real experiment-driven content.

## Public brand

- **Channel:** Does It Automate?
- **Handle:** @DoesItAutomate
- **Promise:** We test AI systems on real work.
- **Internal engine:** Project NINFA

Brand identity is frozen in [docs/BRAND_IDENTITY.md](docs/BRAND_IDENTITY.md).

The owner-accepted **Shorts motion direction** and fail-closed audiovisual/QA contract are tracked in [Does It Automate? Shorts Motion v1](docs/contracts/DOES_IT_AUTOMATE_SHORTS_MOTION_V1.md) (creative principles accepted; prototype is not cleared for publication).

A separate [Motion v1.3 local AV finisher](tools/motion-v13/README.md) can reuse already-rendered clean visuals, private voice and caption manifests with hash-keyed caching, but **does not** constitute a certified full video renderer or a publishing integration.

[Motion v1.4 Scene Engine](tools/motion-v14/README.md) adds **three bounded, manual, local-only visual composition families** that can generate clean silent MP4s compatible with v1.3. This is an engineering proof, not an authorized generalized video factory or release.

[Motion v1.5 evidence-first production slice](tools/motion-v15/README.md) adds an independently reproducible SQLite duplicate-event case and a different local silent visual composition. It regenerates evidence before rendering, but still needs a new owner voice recording and manual review; it is not a publishing service.

**S01 Motion V2 (review-only):** [native-1080p offline renderer, evidence and 19-check technical QA](tools/motion-s01-v2/README.md). This is an **18s visual review with original UI SFX, not approved narration or a published Short**; the [S01 motion decision receipt](docs/contracts/decisions/S01_MOTION_V2_LOCAL_RENDER_2026-10-30.md) keeps release fail-closed.

**S03 local technical review (2026-11-01):** [S03 — I Crashed My Automation at Step 2](content/shorts/2026-11-01-crash-recovery/STORYBOARD.md) is a source-backed local crash/restart demonstration with [replay evidence](experiments/crash-recovery/evidence.json) and [native 1080p motion source](tools/motion-s03/README.md). The archived preview passed technical QA; release approval for that exact artifact is not recorded. See the [current content register](content/CONTENT_STATUS.md) for later reported production work and outstanding verification.

## North star

Build an autonomous, profitable English-language technology media business where YouTube is the primary distribution channel and the content engine is the compounding asset.

## Canonical persistence

- **GitHub:** technical source of truth — decisions, architecture, code, manifests, research summaries, experiment definitions, content state and analytics schemas.
- **Google Drive:** operational archive — brand guides, lightweight publication packages, scripts, thumbnails, captions, research exports and analytics snapshots.
- **YouTube:** published video binaries and audience behavior.
- **ChatGPT context:** continuity layer only.

### Heavy-media rule

Do **not** store final long-form MP4 renders in GitHub or the project Drive repository unless explicitly required. Keep repositories lightweight. Preserve scripts, manifests, captions, thumbnails, brand assets, metadata and reproducibility instructions instead.

See [docs/MEDIA_STORAGE_POLICY.md](docs/MEDIA_STORAGE_POLICY.md).

## Channel thesis

We build, test and explain AI systems that actually do useful work.

Primary content pillars:
- Build & Automate
- Experiments & Stress Tests
- Replace / Compare / Decide
- Business & Economics

Long-form duration is **topic-driven**. There is no fixed 8-minute or 10-minute mandate. The first two production episodes naturally landed around five minutes; future videos should be as long as the evidence and story justify.

Target automation remains **90–95% of production operations**, with a human editor-in-chief as the final quality and factual gate.

See [docs/CHANNEL_THESIS.md](docs/CHANNEL_THESIS.md).

## Editorial guide

[Editorial Guide V2 — editorial foundation](docs/EDITORIAL_GUIDE_V2.md) consolidates audience-demand mining, diversified narrative mechanisms, semantic novelty, evidence classification, proof-of-work, packaging, audiovisual judgment and objective-specific audience learning. It transfers general editorial methods, not other brands' identities or publication authority. The frozen brand and existing contracts remain authoritative.

**Required for new video jobs:** [Growth & Video Production Playbook V3](docs/GROWTH_VIDEO_PLAYBOOK_V3.md), [per-video brief](content/templates/VIDEO_GROWTH_BRIEF.md) and [offline growth preflight](tools/growth-preflight/README.md). Package first, validate proof, lock promise and retention beats before final production. Growth outcomes are not guaranteed.

**Knowledge-first research:** [Knowledge-to-Video Contract](docs/KNOWLEDGE_TO_VIDEO.md) requires selective review of the authorized knowledge base before topic selection and scripting, followed by independent public-source verification and disclosure review. No private corpus is mirrored here.

## Production stack proven in MK1

Script → scene manifest → local Kokoro narration → real evidence / browser captures / diagrams / motion graphics → FFmpeg assembly → captions → QA → YouTube.

Paid tooling may enter the stack only when it earns its seat through measurable quality, time or revenue improvement.

## Content state

1. **Video 001 — complete / published**
   - *I Built an AI YouTube Video Factory for $0 — Here’s What Actually Worked*
   - Origin story and proof of the local factory.
2. **Video 002 — complete / uploaded**
   - *I Replaced a Paid AI Video Editor With Free Tools — Here’s What Happened*
   - Pictory vs local NINFA workflow.
3. **Video 003 — voiceover production candidate**
   - *600 Real Business Tasks Exposed AI Agents — Here’s Where They Break*
   - Public AutomationBench evidence analysis, not a new NINFA-run benchmark. See the [production package](content/video-003/PRODUCTION_PACKAGE_V1.md). Final narration, editorial QA and publication are not verified.

See [content/CONTENT_STATUS.md](content/CONTENT_STATUS.md) and the [2026-12-07 reconciliation](docs/MK1_RECONCILIATION_2026-12-07.md) for the evidence boundary, recent reported renders and unresolved distribution checks.

## Distribution loop

Each long-form experiment should become a small distribution system:

Long-form → 2–3 Shorts → one image/carousel/community post → one poll/teaser → end screen/cards → analytics → next-video learning.

See [docs/DISTRIBUTION_STRATEGY.md](docs/DISTRIBUTION_STRATEGY.md).

## Open-source references

NINFA reuses commodity production infrastructure where appropriate instead of rebuilding everything from scratch.

- `harry0703/MoneyPrinterTurbo`
- `metiutek/tube-assistant`
- `strangedeev/youtube-automation-agent`
- Voicebox / Kokoro
- Playwright
- FFmpeg

See [docs/REFERENCES.md](docs/REFERENCES.md).

## Current gate

MK1 now asks:

> Can this system repeatedly produce videos people choose to click, continue watching and want more of?

The next proof is external: impressions, CTR, first-30-second retention, average view duration, traffic sources, returning viewers and conversion into the next video.
