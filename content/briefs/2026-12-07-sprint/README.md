# Growth sprint 2026-12-07 — candidate briefs

Status: **DRAFT / NO PUBLISH AUTHORITY.** Agent-prepared V3 briefs for owner/editor review. Nothing here approves production, rendering or publication.

| Content ID | Pillar / job | State |
|---|---|---|
| DIA-LF-2026-12-A1-old-pc-agent-server | BUILD_AUTOMATE / Build | Brief + long script/storyboard DRAFT v4 (cut pass) |
| DIA-LF-2026-12-C15-localhost-to-live | BUILD_AUTOMATE / Decide | Brief + long script/storyboard DRAFT v3 (cut pass) |
| DIA-LF-2026-12-C16-local-llm-4gb-gpu | EXPERIMENT_STRESS / Evaluate | Brief + long script/storyboard DRAFT v2 |

- G0K: manual read-only retrieval from the authorized knowledge base on 2026-12-07; private packet kept outside this checkout; no writeback. Disclosure review PENDING (owner).
- Novelty: candidate review in `NOVELTY_REVIEW.md` against an **incomplete** ledger (Studio-visible videos are missing from `content/CONTENT_STATUS.md`).
- Preflight: see `PREFLIGHT_RECEIPT.md` — all three BLOCKED on human gates by design.
- Sprint size follows V3 §5 (3 packages, at most 3 hypotheses). No publishing quota implied.

## Long-form revision (2026-12-07, later)
- Scripts expanded to long-form (A1 v3 ~1,450 words, C15 v2 ~1,390, C16 v2 ~1,270) after the owner set an 8–15 min target. Earlier drafts are superseded; history in git.
- Agent review renders (Kokoro `am_adam`, review-only, not in this repo): A1 8:27, C15 8:02, C16 7:52 before owner captures and measured results.
- Claim ledgers extended (A1-C7…C13, C15-C7…C12, C16-C6…C10); C15-C6 now cites a primary Cloudflare source. The five entries first marked 'not re-checked' (A1-C8, A1-C10, A1-C11, C15-C11, C16-C8) were verified against primary docs on 2026-12-07. All `reviewed: false` pending owner review.

## Cut pass (2026-12-07, owner-accepted)
- A1 v4: isolation recap and closet line cut; update step corrected to 'confirm' (A1-C11). Pi/mini-PC segment and the 'don't skip' joke kept (length floor / owner's voice).
- C15 v3: repeated promise, duplicated mistakes and unmeasured latency line (C15-C12) cut. Narration-only runtime 7:36; live demos must carry it past 8 min.
- C16 unchanged on purpose: its cuts are deferred until the measured results are narrated, to keep it above 8 min.
