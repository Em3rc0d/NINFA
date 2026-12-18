# Growth brief — DIA-LF-2026-12-C15-localhost-to-live
Status: DRAFT / NO PUBLISH AUTHORITY · schema 3.0 · prepared 2026-12-07 by agent; human gates PENDING

## G0–G1 Audience / novelty
- Format: LONG_FORM · Pillar: BUILD_AUTOMATE · Viewer job: Decide
- Audience problem: A developer's app works on localhost, but they need a public URL to show a client, receive a webhook or test on a phone, and don't know which free option is safe or permanent.
- Demand: SOURCED
  - Owner Studio screenshots, manual observation 2026-12-07 (last 28 days): predecessor long-form 'Turn Your Old PC Into a Home Server' is the top long-form; YouTube search = 21.0% of views. Adjacent-topic signal, not topic-specific demand.
  - Owner Studio top content (28 days, 2026-12-07): 'Your App Works on Localh…' 230 views — highest on channel.
- Novelty: PENDING — see `NOVELTY_REVIEW.md` (candidate review against an incomplete ledger)
  - topic: Exposing a local app to the internet: temporary tunnel, private-network funnel, real hosting
  - angle: Long-form decision follow-up to the localhost Short; each option tested live with its catch
  - hook: Same app: localhost on laptop, then live on a phone over mobile data
  - lesson: Localhost proves the code, not the edge: a public URL also needs stable routing, TLS, uptime and secrets — and each free option trades one of these
  - problem: Developers pick the first tunnel they find and ship a demo/testing tool as if it were production
  - structure: hard cut demo → three options, each: setup → live test → catch → decision table
  - visual: Split screen laptop/phone, terminal commands, live URL on phone, decision table
  - cta: Next: put the app on the old-PC server permanently (links A1)

## G0K Knowledge research
- State: REVIEWED_RELEVANT · disclosure: PENDING (owner review)
- Public-safe summary: Internal deployment notes support the episode's central distinction as creative guidance: containers make code portable, but a public service also depends on routing, TLS, DNS and secrets. Public tool facts come from current official documentation, checked on 2026-12-07 and to be rechecked on recording day.
- Private packet kept outside this checkout. No writeback performed.

## G2 Packaging lab
Titles (10):
1. Your App Works on Localhost — Now Put It Online for $0
2. From Localhost to a Real URL in 10 Minutes
3. 3 Free Ways to Put Localhost on the Internet (and Their Catch)
4. Why 'It Works on Localhost' Isn't Enough
5. Stop Opening Ports on Your Router
6. The Free Tunnel Trick Every Developer Should Know
7. Cloudflare Tunnel vs Tailscale Funnel vs Real Hosting
8. I Shared My Localhost App With the Internet. Here's What Broke.
9. How to Show a Client Your App Without Deploying It
10. Localhost to Live: Which Free Option Should You Use?

Pairs (provisional score /12, not a prediction):
| # | Title | Visual / words | Mechanism | Score |
|---|---|---|---|---|
| 0 | Your App Works on Localhost — Now Put It Online for $0 | localhost:3000 in a browser bar, arrow to a phone showing the live app; words: LOCALHOST → LIVE | practical payoff | 10 |
| 1 | 3 Free Ways to Put Localhost on the Internet (and Their Catch) | Three labeled lanes, one with a warning icon; words: 3 WAYS. 1 CATCH. | comparison | 9 |
| 2 | Stop Opening Ports on Your Router | Router with a red open-port icon crossed out; words: CLOSE IT. | scoped risk | 8 |

Openings:
- (visible transformation) “This app only exists on my laptop. Watch it open on my phone, on mobile data, ten seconds from now.”
- (misconception) “'It works on localhost' means your code works. It doesn't mean anyone else can reach it.”
- (comparison) “There are three free ways to put this online, and each one has a catch nobody puts in the tutorial.”
- (scoped risk) “If your plan to share a demo is opening a port on your router, stop. There's a safer way that takes one command.”

## G3 Evidence
| Claim ID | Proposed wording | Class | Source | Scope / caveat | Reviewed |
|---|---|---|---|---|---|
| C15-C1 | One cloudflared command gives a temporary trycloudflare.com URL without an account; the URL changes each run and dies when the process stops. | EXTERNAL_REPORTED | https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/ and https://developers.cloudflare.com/tunnel/concepts/ (checked 2026-12-07) | Quick Tunnels are for testing; recheck on recording day | no |
| C15-C2 | Quick Tunnels have no uptime guarantee, cap in-flight requests (200) and don't support Server-Sent Events. | EXTERNAL_REPORTED | https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/trycloudflare/ (checked 2026-12-07) | Limits may change | no |
| C15-C3 | Tailscale Funnel exposes a local port to the public internet over HTTPS; anyone with the URL can access it, and it must be enabled by a tailnet admin. | EXTERNAL_REPORTED | https://tailscale.com/docs/features/tailscale-funnel and https://tailscale.com/docs/use-cases/application-testing/share-local-dev-server-with-internet (checked 2026-12-07) | Personal plan is non-commercial use | no |
| C15-C4 | Each option worked / failed on our app as shown, including a test from mobile data. | HYPOTHESIS | Pending live tests | Owner's app and network | no |
| C15-C5 | A container that runs locally still needs edge routing, TLS, DNS and secrets to be a public service. | ILLUSTRATIVE | Own explanation + on-screen diagram | Conceptual; not a benchmark | no |
| C15-C6 | Publishing an application through a Cloudflare Tunnel hostname requires a Cloudflare account and a domain on Cloudflare. | EXTERNAL_REPORTED | https://developers.cloudflare.com/tunnel/setup (checked 2026-12-07); quick tunnels need no account or domain | Recheck on recording day | no |
| C15-C7 | Pages served from http://localhost count as secure contexts; plain http from another host does not, and many browser APIs are restricted to secure contexts. | EXTERNAL_REPORTED | https://developer.mozilla.org/en-US/docs/Web/Security/Secure_contexts and .../features_restricted_to_secure_contexts (checked 2026-12-07) | Show the exact APIs used in the demo app; browser support varies | no |
| C15-C8 | GitHub signs webhook deliveries with the webhook secret in the X-Hub-Signature-256 header (HMAC-SHA256); receivers should validate it. | EXTERNAL_REPORTED | https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries (checked 2026-12-07) | Header absent if no secret is configured | no |
| C15-C9 | Tailscale Serve shares a local service only within the tailnet; Funnel publishes it to the public internet (only on ports 443, 8443 and 10000, over TLS). | EXTERNAL_REPORTED | https://tailscale.com/docs/features/tailscale-serve and https://tailscale.com/docs/features/tailscale-funnel (checked 2026-12-07) | Funnel requires the funnel node attribute in the tailnet policy | no |
| C15-C10 | A Cloudflare Tunnel's DNS record is independent of the tunnel: if the tunnel stops, the record stays and visitors see an error, so clean-up means removing both. | EXTERNAL_REPORTED | https://developers.cloudflare.com/tunnel/concepts/routing/ (checked 2026-12-07) | Locally-managed tunnels | no |
| C15-C11 | Dev servers such as Vite expose the app on the local network with a host option. | EXTERNAL_REPORTED | https://vite.dev/config/server-options.html#server-host (checked 2026-12-07) | --host listens on all addresses (LAN and public). On WSL2, host: true alone is not enough to reach it from the LAN — relevant to the owner's Windows+WSL setup | no |
| C15-C12 | Each tunnel adds a hop through the provider's network; extra latency is small for demos. | HYPOTHESIS | Pending measured round-trip times on screen | CUT from script v3 (2026-12-07 cut pass): not measured. Restore only with measured round-trip times. | no |

## G4 Promise lock (proposed)
- Selected pair: #0 — Your App Works on Localhost — Now Put It Online for $0 / localhost:3000 in a browser bar, arrow to a phone showing the live app; words: LOCALHOST → LIVE
- Opening words: “This app only exists on my laptop. Watch it open on my phone, on mobile data, ten seconds from now.”
- Promise: You'll know which free way to put a localhost app online fits your case — quick demo, webhook testing, or something that stays up — and the catch of each.
- Payoff: Three options demonstrated live on the same app from a phone, with the observed catch for each and a one-screen decision table.
- HYPOTHESIS claims must be replaced by observed results or cut before G6.

## G5–G9
- Duration rationale: ~1,300 words of narration after the cut pass (review render 7:36 incl. holds); the three live demos must carry it to 8:30-10 min. If demos run short, restore content only where it changes the viewer's decision.
- Primary metric: Long-form views from YouTube search and Shorts-to-long-form conversion from the localhost Short
- Hypothesis: A long-form follow-up linked from the best-performing Short converts some of its audience and earns search traffic on 'localhost to internet' queries.
- Script / storyboard: DRAFT — see script_ref / storyboard_ref in the JSON.
- Preflight: BLOCKED on human gates only — see `PREFLIGHT_RECEIPT.md`.
