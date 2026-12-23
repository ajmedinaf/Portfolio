# Alejandro Medina — Portfolio

Live at **[medinafdzz.is-a.dev](https://medinafdzz.is-a.dev/)**

[![Alejandro Medina: AI research and systems engineering](public/images/og-card.png)](https://medinafdzz.is-a.dev/)

The site presents CodeGuardian, Biprism and Pulse with the evidence behind each one, plus technical reports and a CV.

Minimalist, high-assurance portfolio built with **React 19**, **Vite**, **Tailwind CSS**, **Motion**, and self-hosted **Satoshi** typography.

## Engineering & Security Posture
- **Zero third-party trackers or font CDNs:** All fonts and assets are self-hosted.
- **GDPR-compliant first-party cookies:** Explicit consent (`cg_portfolio_consent`, `SameSite=Lax; Secure`) before storing optional language (`EN`/`ES`) or theme (`Dark`/`Light`) preferences.
- **Hardened HTTP headers (`vercel.json` & `vite.config.js`):** Strict `Content-Security-Policy` (`default-src 'self'`, no `unsafe-eval`, `frame-ancestors 'none'`), HSTS preload, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP, and RFC 9116 [`/.well-known/security.txt`](public/.well-known/security.txt).
- **Accessible & responsive:** `prefers-reduced-motion` support, WCAG AA contrast, keyboard-accessible modals, and mobile-first responsive layout.

## Local Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

## License

MIT License — see [LICENSE](LICENSE).
