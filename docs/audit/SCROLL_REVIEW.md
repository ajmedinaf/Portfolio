# Scroll review

## Before
- A wheel/keyboard handler (`src/lib/sectionScroll.js`) intercepted input and animated to section
  boundaries. `StickySection` stacked sections with `position: sticky` and rising z-index.
- Effects: unexpected scroll distances, conflicts with trackpads and assistive tech, anchors landing under the
  header, content hidden behind stacked sections.

## After
- Native scrolling everywhere. `html { scroll-padding-top: 4rem; scroll-behavior: smooth }`
  (`scroll-behavior` is `auto` under `prefers-reduced-motion`).
- No sticky sections (Playwright asserts 0 sticky `main section` elements).
- `src/lib/scrollRestoration.js`: manual restoration from `history.state` for reload/back-forward, hash
  target on first load, top otherwise; cleanup resets `history.scrollRestoration`.

## Evidence (all re-run on the final build)
| Check | Result |
|-------|--------|
| 100 px wheel delta moves the page 60–130 px | pass |
| `/#codeguardian` lands with the section top between 0 and 140 px | pass |
| Reload at scrollY 3000 restores > 2500 | pass |
| No sticky sections | pass |
| Reduced motion: scroll-behavior auto, no autoplay | pass |

Not tested: Firefox/Safari scroll restoration, momentum scrolling on real touch devices.
