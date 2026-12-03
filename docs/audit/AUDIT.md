# Portfolio audit — summary and findings

Scope: https://github.com/medinafdzz/Portfolio at `main` 457c722, audited on branch `audit/scroll-a11y-polish`.
All measurements were taken against a local production build (`vite build` + `vite preview`) in headless
Chrome for Testing 158.0.8127.88 on Linux. Production (medinafdzz.is-a.dev) was not reachable from the
audit environment (proxy 403), so nothing here is field data or a production measurement.

## Method
Observe → measure → diagnose → implement → test → refine. Tools: Playwright, Lighthouse (3 runs per form
factor, median), axe-core (WCAG 2.0/2.1/2.2 A/AA tags), Impeccable detector 0.1.35, `npm audit`, manual
code review of the diff.

## Findings

| ID | Sev | Finding | Status |
|----|-----|---------|--------|
| F1 | P1 | Wheel/keyboard handler replaced native scrolling with section snapping (scroll hijack) | Fixed: native scroll, handler removed |
| F2 | P1 | Sections stacked with `position: sticky` + z-index "curtain" effect on every section | Fixed: plain `Section` component |
| F3 | P1 | Light theme colour contrast failures (axe `color-contrast`, 3 nodes per page, EN and ES, 1440 and 390) | Fixed: `--code-accent`, button text colours; axe clean on 8 page/theme/viewport combinations |
| F4 | P1 | Modal dialogs (blueprint, privacy) did not move focus in, trap Tab, or restore focus | Fixed: `useDialogFocus` hook; Playwright covers both |
| F5 | P2 | Pipeline animation autoplays with no pause control (WCAG 2.2.2) and ignored `prefers-reduced-motion` | Fixed: Pause/Play, stage click pauses, reduced motion shows a static frame |
| F6 | P2 | Stage buttons used `role=tab` without tabpanel semantics | Fixed: `role=group` + `aria-pressed` |
| F7 | P2 | Reload / back-forward lost position (short static shell) | Fixed: history-state scroll restoration |
| F8 | P2 | Text at 11px and below in several components | Fixed: 12px minimum |
| F9 | P2 | Hero progress bar, hero parallax and reveal delays/translations added motion without information | Removed / reduced to 8px, 300ms |
| F10 | P2 | Canvas backing store reassigned on every resize event | Fixed: only when size changes |
| F11 | P3 | Long measure in some paragraphs, ragged headings | `max-w-[33rem]`, `text-wrap: balance/pretty` |
| F12 | P3 | Dev-only npm vulnerability (reported critical) | Fixed with `npm audit fix`; `npm audit` now reports 0 |
| F13 | P3 | Biprism spacing between source link and stats grid | Tightened |

## Preserved
Visual identity (Canvas #F5F5F0, Graphite #171A1D, Steel #747B82, Border #DCDDD6, Cobalt #325EBA, light and
dark), bilingual content and parity tests, CSP `script-src 'self'`, no analytics or third-party requests
(verified: zero external requests and zero cookies before consent), hero content rules.

## Not done / limitations
- No Firefox or WebKit run (not installable in the environment). Chrome only.
- No real-device, screen-reader (NVDA/VoiceOver/TalkBack), forced-colors or 200% text zoom testing.
- Lighthouse and the INP proxy are lab results on a local server, not field data (no CrUX/RUM).
- Lighthouse CI in GitHub Actions was not run by me in this session.
- The "second review" was a same-author pass over the diff, not an independent reviewer; it should not be
  presented as independent.
- Remote branches `perf/optimizations`, `perf/og-es-card`, `content-biprism-redirect` still need deleting by
  the repo owner (`git push origin --delete ...`); my attempt was blocked by the proxy.
- Nothing was pushed or deployed. Changes are in a local commit only.
