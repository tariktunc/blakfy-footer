# Changelog

## 2.2.0

**Security**
- XSS fix: `trackingParam` now validated through an allowlist regex + URL origin check before being appended to the href (`src/utils.js: sanitizeTrackingParam`)
- XSS fix: `domain`, `homeUrl`, and `anchor` values are now HTML-escaped before innerHTML injection (`escapeAttr`, `escapeHtml` helpers)

**RTL / Internationalization**
- Arabic and Hebrew footers now render with correct bidi ordering: `© year` wrapped in `<span dir="ltr">`, domain link wrapped in `<bdi>` for Unicode Bidi Algorithm isolation
- Footer mount element now receives an explicit `dir="rtl"` for RTL locales and `dir="ltr"` otherwise, preventing host-page bidi context inheritance
- Blakfy attribution link now carries `dir="ltr"` to keep Latin brand names correctly ordered in RTL containers

**Accessibility**
- Footer mount element now has `role="contentinfo"` and `aria-label="Site attribution"`
- Domain links use `<bdi>` wrapper for screen reader–friendly bidirectional text

**Performance**
- `refresh()` now skips re-render when the detected locale has not changed (eliminates unnecessary DOM churn on SPA navigations where locale is stable)

**Error handling**
- Observer callback errors are now surfaced via `console.warn` instead of silently discarded

**Tooling & quality**
- Test suite added: 60 tests across 4 files (Vitest + jsdom) — locale detection, rendering, config, security helpers
- ESLint flat config (`eslint.config.js`) — enforces no-eval, no-implied-eval, eqeqeq, no-unused-vars
- TypeScript declaration validation (`tsconfig.json` + `tsc --noEmit`)
- CI workflow now runs lint → typecheck → test before building dist
- `scripts/bump-version.js` — keeps `package.json` and `src/index.js` version in sync
- `"type": "module"` added to `package.json`

**Documentation**
- `llms.txt` added for AI crawler discoverability
- `CONTRIBUTING.md` added with dev workflow, project structure, and language addition guide

## 2.1.0
- SEO compliance — Blakfy link default `rel` artık `nofollow noopener` (John Mueller'ın agency credit footer linkleri için resmi tavsiyesi; Google [link spam policy](https://developers.google.com/search/docs/essentials/spam-policies) hizalaması)
- Anchor diversification — Blakfy linki için 4 varsayılan anchor (`Blakfy`, `Blakfy Studio`, `Site by Blakfy`, `Tasarım: Blakfy`); domain hash'inden deterministic seçim (aynı site → her zaman aynı anchor)
- Yeni configuration API: `window.BlakfyConfig` ile `linkRel`, `linkAnchor`, `trackingParam`, `anchors` override edilebilir
- README'ye `SEO Compliance Notes` bölümü eklendi (müşteri sayısı tier'ları, override senaryoları, sözleşme klozül önerisi)
- `nofollow` referral traffic, brand visibility ve AI search citation davranışını etkilemez (Ahrefs 2025 verisi: brand mention vs link 3:1)

## 2.0.0
- Modüler yapıya geçiş (src/ + dist/)
- 19 dil desteği (önceki 9 + es, it, pt, ko, hi, nl, pl, id, vi, th)
- Reactive locale detection — `<html lang>` ve URL değişimlerinde footer otomatik güncellenir (MutationObserver + pushState patch)
- 8 katmanlı locale detection (manual override, html lang, Next.js, URL path, URL query, cookie, localStorage, navigator)
- Public API: `window.BlakfyFooter.{init, destroy, refresh, getLocale, version}`
- `font-family: inherit` — site fontunu kullanır
- Responsive bug fix — pencere yeniden boyutlandırıldığında font-size doğru güncellenir
- Geriye uyumluluk: `footer.js` build target olarak kalır, legacy global'ler korunur

## 1.0.0
- İlk yayın — 9 dil destekli vanilla footer scripti
