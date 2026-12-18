# Shot list — A1 · I Turned My Old PC Into an AI Agent Server

Status: **CHECKLIST for owner recording** · 2026-12-07 · matches script **v4** (cut pass) · review-render timecodes
Rule: every on-screen command and result must be real (brand: evidence on screen). Where the review render shows an ILLUSTRATIVE terminal, replace it with these captures.

## Before you record (10 min)
- [ ] Screen recorder at **1920×1080, 30 fps**; terminal font ≥ 20 pt, dark theme, window ~1400 px wide (mobile-readable).
- [ ] Phone screen recording on (for shots 1, 8, 15, 16, 17).
- [ ] Hide or blur: real IPs, hostnames you don't want public, tailnet name, ntfy topic, GitHub tokens, email addresses.
- [ ] Plug-in power meter between the PC and the wall (shots 19).
- [ ] Note the date/time of each take — claims need dated evidence.

## Shots

| # | Script time | Length | What must be visible | Claim |
|---|---|---|---|---|
| 1 | 0:00 cold open | 5–8 s | **Phone screen recording**: a real push notification arrives ("task complete" + task name). Ideally recorded away from home. | A1-C9 |
| 2 | 0:04 cold open | 6–10 s | The **real old tower** in its corner, fan audible, slow push-in; then its monitor/terminal with the agent's finished summary or commit. | A1-C1 |
| 3 | 0:33 why this box | 8–10 s | **Spec card**: `lscpu \| head`, `free -h`, `lsblk` (CPU, RAM, disk) on the real machine. | A1-C1 |
| 4 | 1:22 BIOS | 8–12 s | **Phone video of the BIOS screen** with the "restore on AC power loss" (or equivalent) setting being set to ON. | A1-C12 |
| 5 | 2:00 clean base | 20–30 s | `sudo apt update && sudo apt upgrade -y` (speed up), then `apt-config dump APT::Periodic::Unattended-Upgrade` showing `"1"`. | A1-C11 |
| 6 | 2:30 clean base | 20–30 s | `ssh-keygen -t ed25519` → `ssh-copy-id` → key login works → `PasswordAuthentication no` in sshd_config → `sudo systemctl restart ssh` → `sudo ufw allow OpenSSH && sudo ufw enable` → `sudo ufw status`. Blur key fingerprints and IPs. | — |
| 7 | 2:52 survive | 15–20 s | **The failure first**: start the agent in a plain SSH session → close the laptop lid → reconnect → `ps aux \| grep agent` shows it's gone. | A1-C2 |
| 8 | 3:03 survive | 20–30 s | `tmux new -s agent` → start agent → detach (Ctrl-b d) → close lid → **reconnect from the phone** (phone screen recording) → `tmux attach -t agent` → still running. | A1-C2 |
| 9 | 3:25 survive | 15–20 s | `cat /etc/systemd/system/agent.service` — show `User=agent` and `Restart=on-failure` lines (zoom in post). | A1-C2 |
| 10 | 3:48 survive | 20–30 s | `sudo systemctl enable --now agent` → `sudo reboot` (cut the wait) → `systemctl is-active agent` = `active` → `journalctl -u agent -f` showing it pick up a task. | A1-C2 |
| 11 | 4:20 isolate | 20–30 s | As the agent user: `id` (no sudo, **no docker group**), `sudo -n true` fails, then a **rootless** container run with limits (`--memory 2g --cpus 2`, one mounted project folder) and the test result. Show `docker context ls` (rootless) or `podman info` (rootless: true). | A1-C3, C7, C8 |
| 12 | 4:54 isolate | 15–20 s | GitHub repo **Settings → Rules/Branches**: "Require a pull request before merging" on `main`; then the agent's branch and an open PR waiting for you. | A1-C3, C10 |
| 13 | 5:24 what broke | 30–60 s | **The real first failure**: log excerpt where the agent said "done" (or failed) → why → the fix → what the container/branch kept contained. If nothing broke, say so on camera and replace this section. | A1-C4 |
| 14 | 5:36 dispatch | 15–20 s | `ls ~/inbox ~/inbox/done ~/inbox/failed` before/after a task, and `cat ~/inbox/task-00X.md` with the five lines (goal, project, branch, finished, limits). | — |
| 15 | 6:08 dispatch | 20–30 s | `tailscale status` on the server (blur names/IPs) + **phone outside home** connecting over SSH and dropping a task file. | A1-C5 |
| 16 | 6:25 dispatch | 10–15 s | The notify command firing (`curl -d … ntfy.sh/<topic>`, topic blurred) + **phone receiving** one "done" and one "FAILED" notification. | A1-C9 |
| 17 | 7:13 a real day | 30–60 s | **One real day**: 3 tasks sent from the phone in the morning → what came back (done / partial / failed) and how long each took. Screenshots or a quick screen recording of the done/failed folders + PRs. | new |
| 18 | 7:20 keep it running | 10–15 s | `df -h` and `journalctl -u agent --since "7 days ago" \| grep -i fail \| tail` (after a week of running). | — |
| 19 | 7:54 cost | 10–15 s | **Plug meter** reading at idle and while a task runs; your electricity tariff; the day's model/API cost from the provider dashboard (blur account); your setup time. | A1-C6 |
| 20 | 8:08 verdict | 10–20 s | You (voice or face) giving the verdict from the run: **YES / PARTLY / NOT YET** and one sentence why. | — |

## Numbers to write down (fill the `[TBD]` in the script)
- [ ] Machine age + CPU / RAM / disk (shot 3)
- [ ] Watts idle: ____ · Watts working: ____ · Tariff: ____ /kWh → monthly estimate ____ (shot 19)
- [ ] Model/API cost for the test day: ____ (shot 19)
- [ ] Setup time from blank disk to first task: ____ (overall)
- [ ] First failure: what · why · fix (shot 13)
- [ ] Real day: 3 tasks → done / partial / failed + minutes each (shot 17)
- [ ] Verdict (shot 20)

## After recording
Send me the clips (or a shared folder link) plus the numbers above. I'll cut them into the video, replace every ILLUSTRATIVE terminal and placeholder, remove the review badge, update the claim ledger to OWN_OBSERVED, re-run preflight and render the candidate for your final review. Publish stays your decision.
