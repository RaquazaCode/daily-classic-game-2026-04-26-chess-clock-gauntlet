# daily-classic-game-2026-04-26-chess-clock-gauntlet

<div align="center">
  <h3>Time Attack Chess is a deterministic tactical gauntlet built around fast legal-move puzzles and a draining clock.</h3>
  <p>Race through three curated boards, beat the scripted defense, and bank score before the timer expires.</p>
</div>

<div align="center">
  <p>Media captures will be added after the first verification pass.</p>
</div>

## Quick Start
- `pnpm install`
- `pnpm dev`
- Open `http://127.0.0.1:4173`

## How To Play
- Press `Enter` to start the gauntlet.
- Click a white piece, then click a highlighted destination square to move.
- Press `P` to pause, `R` to restart the current round, and `N` to restart the full run.

## Rules
- Each round uses standard legal chess movement and checks via a deterministic rules engine.
- Illegal moves cost time.
- Black replies from a deterministic defense line, so the same inputs always produce the same result.

## Scoring
- Correct tactical moves award base score.
- Captures award piece-value bonuses.
- Finishing rounds quickly banks the remaining clock as a bonus.

## Twist
- **Time Attack Chess**: each puzzle is played against a shrinking shared clock instead of a traditional long-form match timer.

## Verification
- `pnpm test`
- `pnpm build`
- `pnpm capture`
- Browser hooks:
  - `window.advanceTime(ms)`
  - `window.render_game_to_text()`

## Project Layout
- `src/` game loop, renderer, and deterministic chess logic
- `tests/` rules and timer coverage
- `scripts/` build, self-check, and capture tooling
- `docs/plans/` implementation plan and action payloads
- `artifacts/playwright/` screenshots, GIF clips, and text snapshots

## GIF Captures
- `clip-01-opening-net.gif` - first tactical board clear
- `clip-02-queen-squeeze.gif` - second board pressure route
- `clip-03-final-mate.gif` - winning sequence and final score
