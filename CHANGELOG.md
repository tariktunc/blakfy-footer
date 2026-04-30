# Changelog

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
