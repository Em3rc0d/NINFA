# Novelty review — sprint 2026-12-07 (A1, C15, C16)

Status: **CANDIDATE — manual semantic review by agent; editor confirmation required.** `novelty_status` stays `PENDING` in every brief.

## Ledger used (incomplete)

| Source | Items |
|---|---|
| NINFA `content/CONTENT_STATUS.md` (2026-12-07) | Video 001 ($0 video factory), Video 002 (paid editor vs free tools), Video 003 candidate (600-task AutomationBench analysis), S01 timezone ambiguity, S03 crash recovery, crash-recovery long-form review render (2026-11-03), Kokoro vertical test (2026-11-11), cloud reliability Short (2026-11-11) |
| Owner Studio screenshots (manual observation 2026-12-07) — **not in the register** | *Turn Your Old PC Into a Home Server — Deploy You…* (published 2026-11-08, public, 200 views), *I Built My Own Cloud…* ("CAN I TRUST IT?", 88 views), a third "I Bu…" title (truncated, 46 views), *Your App Works on Localh…* (230 views in 28 days), *5 Boring Automations Busines…* (published 2026-12-07), *Your First Automation: A Checklist From Idea to Running Every Day* (published 2026-12-07). Studio ranking shows at least 10 videos. |

Gap: full titles, scripts and lessons of the Studio-only items are UNKNOWN. This review cannot certify novelty against them.

## Per-candidate review

### A1 — Old PC → AI agent server
- **Predecessor:** *Turn Your Old PC Into a Home Server* (same hardware, same visual family). Follow-up allowed only with a different problem/lesson → **logged rationale:** predecessor = serve a website from an old PC; A1 = keep an AI agent running unattended, isolated and remotely dispatched. Different viewer job (Build an agent host) and different payoff.
- **Collision risk — HIGH on one beat:** *Your First Automation: A Checklist…* thumbnail shows PASS/FAIL checks and "loud failures". A1's draft script leans on "done must be checkable" and "silent failure is the worst". **Action:** demote those to a one-line callback ("I covered checks in the last video") and keep A1's lesson on runtime survival + isolation + remote dispatch.
- Hook/visual: notification-then-reveal not used in known items. Candidate: DISTINCT with the beat change above.

### C15 — Localhost → live
- **Predecessor:** *Your App Works on Localh…* (best performer; format and content UNKNOWN — Studio lists it under top content with a vertical thumbnail).
- **Collision risk — UNKNOWN/MEDIUM:** if that piece already demonstrates a tunnel, C15 must not repeat the same tool demo. Follow-up rationale: long-form *decision* (three options, each with its catch, live from a phone) vs a single tip.
- **Owner check required:** confirm what the localhost piece shows before locking.

### C16 — Local LLM on a 4 GB GPU
- Related: Video 001/002 use the same GTX 1650 for local *voice*; no known item measures local *LLM chat*. Visual (tokens/s overlay, side-by-side answers) and lesson (quantization/model size decide usability) not found in the ledger.
- Candidate: DISTINCT. Avoid reusing the "$0 factory" framing as the hook.

## Hook diversity across the sprint
Mechanisms selected: visible transformation (A1), visible transformation (C15), comparison (C16). **Note:** A1 and C15 both open on a reveal; if published back to back, switch C15 to its "misconception" opening to avoid style saturation.

## Applied changes (2026-12-07, v2)
- A1: script rewritten as DRAFT v2 (`DIA-LF-2026-12-A1-old-pc-agent-server.SCRIPT.md`). Output checks / loud failures reduced to a one-line callback card to the checklist video; lesson is now survive · isolate · dispatch. Novelty status remains PENDING for editor confirmation.
