# Performance

Conditions: local `vite preview`, headless Chrome for Testing 158.0.8127.88, Lighthouse default mobile
emulation (simulated slow 4G, 4x CPU) and a desktop profile (10 Mbps, 40 ms RTT, no CPU slowdown). Median
of 3 runs. Lab data only.

| Metric | Mobile before | Mobile after | Desktop before | Desktop after | Target |
|--------|--------------:|-------------:|---------------:|--------------:|--------|
| Performance / A11y / BP / SEO | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | ≥ 95 |
| LCP | 1751 ms (1 run) | 1743 ms | 423 ms (1 run) | 393 ms | ≤ 2500 ms |
| TBT | 45 ms (1 run) | 52 ms | 0 ms | 0 ms | ≤ 200 ms |
| CLS | 0 | 0 | 0 | 0 | ≤ 0.1 |
| FCP | 1007 ms | 987 ms | 298 ms | 278 ms | — |

"Before" is a single baseline run on the audit start commit; "after" is the median of three. Differences in
LCP/TBT/FCP are within run-to-run noise: this audit did not materially change load performance, which was
already at the ceiling after the earlier optimisation work (static hero shell, lazy chunks).

INP proxy: Event Timing observer, mobile viewport with touch, 4x CPU throttle, taps on nav and pipeline
stages: worst interaction 184 ms (193 events logged). Under the 200 ms target but with little margin; it is a
proxy, not field INP.

Bundle (gzip, from the production build): app JS ≈ 85 kB, motion vendor ≈ 30 kB, CSS ≈ 5.7 kB. The privacy
modal is a separate lazy chunk.

Effect of the audit changes on runtime work: removed scroll-linked `useScroll`/`useSpring`/`useTransform`
(progress bar and hero parallax), the JS wheel/keyboard handler and sticky stacking. Reveal now uses only an
IntersectionObserver and a 300 ms transform transition (no opacity change, so content is never hidden).
