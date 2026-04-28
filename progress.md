Original prompt: Automation: Daily Classic Game. Build a fresh standalone daily web game in the canonical automation root, with a brand-new folder/repo, GitHub publish flow, verification, deploy, and tracking updates. Today's selected concept is Chess (digital) with the "Time attack chess" twist.

- Preflight passed from the canonical automation root and identified `chess-digital` as the next eligible queue item.
- Initial scaffold was discarded after detecting that `games/2026-04-26-chess-time-attack/` already carried existing git history and a remote, which would have violated the fresh-destination rule.
- Canonical daily folder switched to `games/2026-04-26-chess-clock-gauntlet/`.
- Initial file layout, README shell, design notes, and implementation plan were recreated in the fresh folder for the first commit.
- Next: initialize git in the clean folder, create the GitHub repo immediately after the first commit, then replace scaffold stubs with the deterministic chess implementation.
