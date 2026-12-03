# Design review

Identity unchanged (tokens, typography, light/dark). Changes are refinements:

- Contrast: added `--code-accent` (#6D98F0) for text on the always-dark code panel; accent buttons use
  white text in light theme and #0C0E11 in dark. Axe reports no violations on `/` and `/es/` in both themes at
  1440 and 390 px.
- Type: nothing below 12 px; `text-wrap: balance` on headings, `pretty` on body; paragraph measure capped at
  33 rem where it ran long.
- Motion: no progress bar, parallax or staggered delays; reveal is an 8 px/300 ms transform only; pipeline has
  a visible Pause/Play control and is static under reduced motion.
- Interaction: both dialogs trap focus, close on Escape and return focus to the trigger.
- Layout: no horizontal overflow at 3840×2160, 2560×1440, 1920×1080, 1440×900, 1366×768, 1280×720, 1024×768,
  820×1180, 768×1024, 430×932, 390×844, 375×812, 360×800, 320×568 and 844×390 (baseline matrix, re-checked
  at six sizes on the final build).
- Impeccable detector (0.1.35) on the final build: 0 findings at 1440×900 and 390×844. A detector is a
  heuristic; this is not a substitute for a human design review.
- Hero shows no employer, award or metric (enforced by `tests/portfolio.test.mjs`).

Screenshots are kept outside the repo (see `portfolio-audit-artifacts/`).
