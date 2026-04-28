# Design

## Concept
Build a deterministic browser chess game around the `Time attack chess` twist from the catalog. The player controls white pieces across a short tactical gauntlet while a shared timer counts down.

## MVP Goals
- Legal move validation with standard chess movement rules.
- Deterministic black-side responses.
- Click-driven input plus keyboard start/pause/reset controls.
- Visible scoring, timer pressure, and round progression.
- Browser hooks for deterministic automation.

## Presentation
- Single centered canvas.
- Warm board palette with strong white/black piece contrast.
- Minimal HUD: round, score, clock, prompt, and controls.

## Verification Target
- One scripted capture route that clears all rounds and lands in a `won` state.
