# Implementation Plan

## Twist
- `Time attack chess`

## MVP Shape
1. Use a deterministic chess rules core and three curated tactical rounds.
2. Keep input simple: click to select and move, keyboard for start/pause/restart.
3. Make timer pressure central to the score loop.
4. Expose automation hooks and a single scripted winning route.

## Verification Notes
- Use `window.advanceTime(ms)` for all automated progression.
- Ensure `window.render_game_to_text()` includes round, timer, score, phase, side-to-move, selection, legal targets, and current pieces.
- Capture pipeline should output 3 named GIFs plus start/final screenshots.
