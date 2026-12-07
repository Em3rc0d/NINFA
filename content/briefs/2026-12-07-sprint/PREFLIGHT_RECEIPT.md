# Preflight receipt — sprint 2026-12-07

Base: main @ ea3c7d538b8b73ff076fdfb527732a9fbd8de6c6 · Node v22.23.5 · run 2026-12-07T16:09:37-05:00

## Validator self-test
```
# tests 20
# pass 20
# fail 0
```

## DIA-LF-2026-12-A1-old-pc-agent-server.json
```json
{
  "ok": false,
  "errors": [
    "missing rights_review_ref",
    "missing editorial_review_ref",
    "novelty unresolved",
    "reviewed scoped claim ledger required",
    "manual reviews unresolved",
    "knowledge disclosure review unresolved"
  ],
  "status": "BLOCKED",
  "publish_authority": "NONE"
}
```

## DIA-LF-2026-12-C15-localhost-to-live.json
```json
{
  "ok": false,
  "errors": [
    "missing script_ref",
    "missing storyboard_ref",
    "missing rights_review_ref",
    "missing editorial_review_ref",
    "novelty unresolved",
    "reviewed scoped claim ledger required",
    "manual reviews unresolved",
    "knowledge disclosure review unresolved"
  ],
  "status": "BLOCKED",
  "publish_authority": "NONE"
}
```

## DIA-LF-2026-12-C16-local-llm-4gb-gpu.json
```json
{
  "ok": false,
  "errors": [
    "missing script_ref",
    "missing storyboard_ref",
    "missing rights_review_ref",
    "missing editorial_review_ref",
    "novelty unresolved",
    "reviewed scoped claim ledger required",
    "manual reviews unresolved",
    "knowledge disclosure review unresolved"
  ],
  "status": "BLOCKED",
  "publish_authority": "NONE"
}
```

## Reading
Agent-completable structural fields pass. Remaining blockers are human gates by design (novelty confirmation, claim review, promise/rights/editorial review, knowledge disclosure review); C15 and C16 also lack script/storyboard. Even STRUCTURALLY_READY would not be semantic approval or publish authority.
