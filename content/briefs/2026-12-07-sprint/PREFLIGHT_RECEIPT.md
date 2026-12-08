# Preflight receipt — sprint 2026-12-07 (long-form revision)

Base: main @ e1137dc6dd0b259ab0c2faaa54f490466e0ff32a · Node v22.23.5 · run 2026-12-07T22:25:08-05:00 (ledger verification update)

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
All three briefs carry long-form script and storyboard refs and extended claim ledgers. Remaining blockers are human gates by design: rights and editorial review refs, novelty confirmation, claim review, promise/rights/editorial status, knowledge disclosure review. Structural readiness would still not be semantic approval or publish authority.
