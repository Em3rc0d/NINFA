# V3 growth preflight — offline structural gate
Node.js 20+, no dependencies, no network or publishing. Copy [blank JSON](../../content/templates/video-growth-brief.json), fill from the reviewed per-video brief, then run:
```bash
node --test tools/growth-preflight/validate.test.mjs
node tools/growth-preflight/validate.mjs path/to/filled-brief.json
```
The blank template intentionally fails. Synthetic test fixture values are not editorial receipts. The validator checks field presence, counts, literal duplicates, allowed classifications, manual review declarations and no publishing authority. It does NOT inspect actual sources, assess claims or score accuracy, guarantee semantic novelty, validate file paths or verify signatures; a human must do that. Structural PASS means ready for human review only, never ready to publish. This is a standalone gate, not automatically integrated into existing renderers. The 14 fixture assertions were executed against the same pure validation function in a JavaScript isolate during authoring; Node CLI and test runner have not yet been run on the target host.
