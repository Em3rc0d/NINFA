# Operating Model

## Persistence

### GitHub — technical source of truth
Store:
- thesis and MK decisions,
- architecture,
- code,
- experiment definitions,
- scene manifests,
- prompts/config,
- content status,
- analytics schemas,
- lightweight publication metadata,
- cost models,
- references.

### Google Drive — operational archive
Store:
- approved brand guides,
- lightweight scripts,
- captions,
- thumbnails,
- publication packages,
- research exports,
- analytics snapshots,
- operational docs.

### YouTube — video delivery
Published long-form video binaries live on YouTube.

### ChatGPT — continuity layer
Useful for active execution, but not the canonical store for detailed project state.

## Heavy-media rule

Do not upload final long-form MP4 renders to GitHub or the NINFA Drive repository by default.

Reason:
- unnecessary storage growth,
- poor versioning economics,
- video already has a delivery surface,
- scripts/manifests/captions are sufficient to reproduce editorial state.

Exceptions require an explicit reason.

## Production loop

Market signals → scoped knowledge retrieval and disclosure review → topic/novelty gate → provisional title/thumbnail/hook lab → research/experiment/evidence → final promise lock → retention script and storyboard → growth preflight → narration/render → audiovisual and destination QA → human approval → authorized upload → matched analytics → learning loop.

Every new video uses the [V3 playbook](GROWTH_VIDEO_PLAYBOOK_V3.md), [brief](../content/templates/VIDEO_GROWTH_BRIEF.md) and offline structural preflight. No costly final rendering before the editorial gate. Use the [knowledge-to-video contract](KNOWLEDGE_TO_VIDEO.md); the authorized private knowledge source remains read-only for NINFA and private research packets stay outside this checkout. Existing release contracts are unchanged.

## Current production architecture

Script → structured scene manifest → local Chatterbox voice clone or Kokoro fallback → evidence/graphics → FFmpeg renderer → SRT → QA → YouTube.

Narration policy:
- Chatterbox is the preferred local voice-clone path when the approved creator voice is required.
- Kokoro remains a fallback local TTS path.
- Human narration is always allowed when it produces the stronger editorial result.
- Voice references and generated heavy audio are not stored in GitHub by default.

Real interfaces and evidence take priority over generic generated footage.

See: `docs/VOICE_CLONE_CHATTERBOX.md`.

## Engineering principle

Reuse audited commodity plumbing where it saves time. Build NINFA's differentiated research quality, experiment design, opportunity scoring, editorial logic, learning loop and revenue tracking ourselves.

## Capital principle

Available budget is not a spending target.

A recurring paid tool earns its seat only when it measurably:
- improves output quality,
- saves meaningful human time,
- or generates more value/revenue than it costs.

## Distribution principle

A long-form episode is the research nucleus, not the only deliverable.

Expected derivative system:
- 2–3 Shorts,
- one carousel/image/community post,
- one poll or teaser,
- internal links/end screen/cards,
- analytics review,
- feedback into the next episode.
