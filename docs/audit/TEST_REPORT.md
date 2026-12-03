# Test report

All commands were run on the final working tree (Linux, Node 22-compatible toolchain, Chrome for Testing
158.0.8127.88). Results below are the actual outputs of those runs.

| Command | Result |
|---------|--------|
| `npx eslint .` | exit 0 |
| `npm test` (node:test, content/CSP/assets/parity) | 6 tests, 6 pass, 0 fail |
| `npm run build` | succeeds (~4.6 s) |
| `PW_CHROME_PATH=/usr/bin/google-chrome npx playwright test` | 17 passed, 0 failed (~34 s) |
| `npm audit` | found 0 vulnerabilities |
| Lighthouse x3 (mobile and desktop) on local preview | median 100/100/100/100 both; see PERFORMANCE.md |
| Impeccable detector 1440×900 and 390×844 | 0 findings |

## Playwright coverage (`tests/e2e/portfolio.spec.mjs`)
Native wheel scroll and no sticky sections; anchor offset; reload restoration; blueprint dialog (focus in,
Tab trap over 8 presses, Escape, focus restored); privacy dialog (focus in, Escape); pipeline pause;
reduced-motion (no autoplay, no pause control, `scroll-behavior: auto`); no horizontal overflow at five
viewports (3840×2160 to 320×568); no cookies and no external requests before consent; axe (WCAG 2.0–2.2 A/AA
tags) on `/` and `/es/` in dark and light.

Red-green check: with `useDialogFocus` disabled, both dialog tests failed; restored, they pass.

## Not run
Firefox, WebKit, real devices, screen readers, forced-colors, 200% text zoom, GitHub Actions run of the new
CI step (it installs Chromium with `playwright install --with-deps`, which I could not exercise here), and
production URL checks.
