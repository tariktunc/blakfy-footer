# Blakfy Footer

Sayfa dilini otomatik algılayan, telif hakkı + Blakfy atıf satırı ekleyen çok dilli footer scripti. Tek bir `<script>` etiketi, sıfır konfigürasyon, jsDelivr CDN üzerinden sunulur — `main` branch'e yapılan her push ~12 saat içinde tüm host sitelere yansır.

> **English docs:** [README.md](README.md)

---

## İçindekiler

1. [Hızlı Kurulum](#hızlı-kurulum)
2. [Framework Rehberleri](#framework-rehberleri)
   - [Next.js — App Router](#nextjs--app-router)
   - [Next.js — Pages Router](#nextjs--pages-router)
   - [Next.js i18n / next-intl](#nextjs-i18n--next-intl)
   - [Vue / Nuxt](#vue--nuxt)
   - [SvelteKit](#sveltekit)
   - [Astro](#astro)
   - [Remix](#remix)
   - [Sade React / Vite](#sade-react--vite)
   - [Saf HTML](#saf-html)
3. [Sabitlenmiş Versiyon Rehberi](#sabitlenmiş-versiyon-rehberi)
4. [Manuel Locale Override](#manuel-locale-override)
5. [Özel Refresh Tetikleyici](#özel-refresh-tetikleyici)
6. [Public API](#public-api)
7. [Konfigürasyon (window.BlakfyConfig)](#konfigürasyon-windowblakfyconfig)
8. [Desteklenen Diller](#desteklenen-diller)
9. [Tarayıcı Uyumluluğu](#tarayıcı-uyumluluğu)
10. [Karanlık Mod](#karanlık-mod)
11. [Bundle Boyutu](#bundle-boyutu)
12. [CSP Notu](#csp-notu)
13. [Gizlilik / GDPR](#gizlilik--gdpr)
14. [Sorun Giderme](#sorun-giderme)
15. [SEO Uyumluluk Notları](#seo-uyumluluk-notları)
16. [AI Ajan Kurulum Rehberi](#ai-ajan-kurulum-rehberi)
17. [Lisans / İletişim](#lisans--iletişim)

---

## Hızlı Kurulum

Şu satırı `</body>` kapanış etiketinden hemen önce ekleyin:

```html
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

Geriye uyumluluk için eski URL (`footer.js`) çalışmaya devam etmektedir.

---

## Framework Rehberleri

### Next.js — App Router

`app/layout.tsx`:

```tsx
import Script from 'next/script';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        {children}
        <Script
          src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
```

### Next.js — Pages Router

`pages/_app.tsx`:

```tsx
import Script from 'next/script';
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Script
        src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
        strategy="afterInteractive"
      />
    </>
  );
}
```

### Next.js i18n / next-intl

Herhangi bir kurulum gerekmez. Script, locale'i `<html lang>`, `__NEXT_DATA__.locale`, URL path (`/tr/...`), cookie (`NEXT_LOCALE`, `i18next`) vb. kaynaklardan otomatik algılar. `<html lang>` doğru ayarlandığında footer, dil değişikliğinde MutationObserver aracılığıyla otomatik güncellenir.

### Vue / Nuxt

`nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        {
          src: 'https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js',
          defer: true,
          tagPosition: 'bodyClose',
        },
      ],
    },
  },
});
```

Sade Vue 3 (Vite) için `index.html`'de `</body>` öncesine script ekleyin.

### SvelteKit

`src/app.html`:

```html
<body data-sveltekit-preload-data="hover">
  <div style="display: contents">%sveltekit.body%</div>
  <script
    src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
    defer
  ></script>
</body>
```

### Astro

`src/layouts/BaseLayout.astro`:

```astro
---
// frontmatter
---
<html lang={Astro.currentLocale ?? 'tr'}>
  <head>...</head>
  <body>
    <slot />
    <script
      is:inline
      src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
      defer
    ></script>
  </body>
</html>
```

Astro'nun script'i bundle'lamasını önlemek için `is:inline` kullanın.

### Remix

`app/root.tsx`:

```tsx
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from '@remix-run/react';

export default function App() {
  return (
    <html lang="tr">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
        <script
          src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
          defer
        />
      </body>
    </html>
  );
}
```

### Sade React / Vite

`index.html` (Vite proje kökü):

```html
<!DOCTYPE html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <title>Uygulamam</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
    <script
      src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
      defer
    ></script>
  </body>
</html>
```

### Saf HTML

```html
<!DOCTYPE html>
<html lang="tr">
  <head>...</head>
  <body>
    <!-- içerikleriniz -->
    <script
      src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
      defer
    ></script>
  </body>
</html>
```

---

## Sabitlenmiş Versiyon Rehberi

Varsayılan olarak CDN URL'i `@main` kullanır — `main` branch'e yapılan her push ~12 saat içinde tüm sitelere yansır. SEO ve hukuki güncellemelerin tüm dağıtımlara ulaşması için bu davranış kasıtlıdır.

Belirli bir sürüme sabitlemek isterseniz:

```html
<!-- Major versiyona sabitle (minor/patch güncellemelerini alır) -->
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@v2/dist/blakfy.min.js" defer></script>

<!-- Tam versiyona sabitle (donmuş — otomatik güncelleme yok) -->
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@v2.1.0/dist/blakfy.min.js" defer></script>
```

**Öneri:** SEO uyumluluk güncellemelerinin otomatik alınması için `@main` kullanın.

---

## Manuel Locale Override

Otomatik algılama yanlış dili seçiyorsa, script yüklenmeden önce override ayarlayın:

```html
<script>window.__blakfyFooterLocale = 'tr';</script>
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

Bu, en yüksek öncelikli algılama kaynağıdır.

---

## Özel Refresh Tetikleyici

Uygulamanız locale'i script'in izleyemeyeceği bir mekanizma ile değiştiriyorsa (örn. `<html lang>` değişimi olmayan state store güncellemesi), özel event dispatch edin:

```js
window.dispatchEvent(new Event('blakfy:refresh'));
```

Footer hemen yeniden algılama yaparak render edilir.

---

## Public API

Script yüklendikten sonra `window.BlakfyFooter` şunları sunar:

| Metod         | Açıklama                                                      |
| ------------- | ------------------------------------------------------------- |
| `init()`      | Stilleri enjekte et + footer'ı render et + observer'ları bağla (idempotent) |
| `destroy()`   | Footer'ı, stilleri kaldır ve tüm observer'ları ayır          |
| `refresh()`   | Locale'i yeniden algıla ve render et                          |
| `getLocale()` | Aktif locale kodunu döndürür                                  |
| `version`     | Script versiyon string'i (`"2.2.0"`)                          |

Geriye uyumluluk için eski global'ler korunmuştur: `window.initBlakfyFooter`, `window.getBlakfyFooterLocale`.

TypeScript tip tanımları: [`types/blakfy-footer.d.ts`](types/blakfy-footer.d.ts).

---

## Konfigürasyon (window.BlakfyConfig)

Tüm konfigürasyon opsiyoneldir. Script yüklenmeden önce `window.BlakfyConfig` ayarlayın:

```html
<script>
  window.BlakfyConfig = {
    linkRel: 'nofollow noopener',         // outbound link rel özelliği
    linkAnchor: null,                     // null = otomatik çeşitlendirme (önerilir)
    trackingParam: '?ref=blakfy-footer',  // analitik için URL son eki
    anchors: ['Blakfy', 'Blakfy Studio', 'Site by Blakfy', 'Tasarım: Blakfy']
  };
</script>
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

| Alan            | Varsayılan                                                              | Amaç                                                                                                                                        |
| --------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `linkRel`       | `'nofollow noopener'`                                                   | Blakfy linkindeki `rel` özelliği. Detaylar için **SEO Uyumluluk Notları**'na bakın.                                                         |
| `linkAnchor`    | `null` (otomatik)                                                       | Belirli bir anchor metni zorla. `null` ise domain hash'ine göre `anchors` havuzundan deterministik seçilir (aynı site → her zaman aynı anchor). |
| `trackingParam` | `''`                                                                    | `https://blakfy.com` URL'sine eklenen son ek (örn. `?ref=...`).                                                                             |
| `anchors`       | `['Blakfy', 'Blakfy Studio', 'Site by Blakfy', 'Tasarım: Blakfy']`      | Anchor çeşitlendirme havuzu. Domain hash mod dizi uzunluğu anchor'ı belirler.                                                               |

---

## Desteklenen Diller

19 dil: `tr`, `en`, `de`, `fr`, `zh`, `he`, `ja`, `ru`, `ar`, `es`, `it`, `pt`, `ko`, `hi`, `nl`, `pl`, `id`, `vi`, `th`.

Algılanan locale bu listede yoksa `tr`'ye geri döner.

---

## Tarayıcı Uyumluluğu

ES6+ gerektirir (arrow function, template literal, `const`/`let`, `URLSearchParams`, `MutationObserver`). Tüm modern evergreen tarayıcılarda desteklenir:

| Tarayıcı          | Minimum versiyon |
| ----------------- | ---------------- |
| Chrome / Edge     | 51+              |
| Firefox           | 54+              |
| Safari            | 10+              |
| Samsung Internet  | 5+               |

**IE 11 desteklenmez.** IE 11 desteği gerekiyorsa Babel ile transpile edilmiş bir build kullanın.

---

## Karanlık Mod

Footer, CSS `@media (prefers-color-scheme: dark)` kuralı aracılığıyla kullanıcının sistem renk şemasına otomatik olarak uyum sağlar — herhangi bir yapılandırma gerekmez.

| Şema          | Metin rengi |
| ------------- | ----------- |
| Açık mod      | `#666`      |
| Karanlık mod  | `#999`      |

Renk, işletim sistemi düzeyindeki tercih değiştiğinde JavaScript devreye girmeksizin anında geçiş yapar. Siteniz kendi karanlık modunu CSS sınıfıyla uyguluyorsa (örn. `<html>` üzerinde `.dark`), footer'ın medya sorgusuna dayalı rengi işletim sistemi tercihini bağımsız olarak takip etmeye devam eder. Gerekirse `#blakfy-kunye-mount` öğesini daha yüksek özgüllükte hedefleyen bir CSS kuralıyla rengi geçersiz kılabilirsiniz.

---

## Bundle Boyutu

| Dosya                 | Ham     | Gzip    |
| --------------------- | ------- | ------- |
| `dist/blakfy.js`      | 15.1 KB | ~4.4 KB |
| `dist/blakfy.min.js`  | 9.3 KB  | ~3.5 KB |

Minified + gzip maliyeti 4 KB'ın altındadır. Script'in runtime bağımlılığı yoktur.

---

## CSP Notu

Script, layout için bir `<style>` etiketi enjekte eder. Content-Security-Policy'nizde `style-src` kullanıyorsanız `'unsafe-inline'` izni verin. Enjekte edilen CSS'in ID'si `blakfy-kunye-style`'dır.

---

## Gizlilik / GDPR

Blakfy Footer scripti **hiçbir kullanıcı verisi toplamaz**:

- Cookie set edilmez.
- localStorage'a yazılmaz.
- Analytics beacon, pixel veya tracking çağrısı yapılmaz.
- Locale algılama, uygulamanızın önceden set ettiği tarayıcı sinyallerini (`<html lang>`, `navigator.language`, mevcut cookie'ler) okur — herhangi bir şey yazmaz veya iletmez.
- jsDelivr CDN, kendi [gizlilik politikası](https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-com) kapsamında standart istek meta verilerini (IP, user agent) loglayabilir. Bu, diğer CDN barındırılan asset'ler ile aynıdır.

Bu script için GDPR onay banner'ı veya cookie bildirimi gerekmez.

---

## Sorun Giderme

### Footer görünmüyor

1. DevTools → **Console** açın. Script yüklemesine yakın JS hatalarına bakın.
2. **Elements**'de `blakfy-kunye-mount` arayın. Mevcutsa footer render edilmiş ama CSS tarafından gizlenmiş olabilir (`overflow: hidden`, `display: none` vb.).
3. Script etiketinin `<body>` içinde olduğunu doğrulayın (`<head>` değil).
4. `defer` kullanıyorsanız script URL'inin erişilebilir olduğunu kontrol edin (Network sekmesi → 200 OK).

### Yanlış dil görüntüleniyor

1. Render edilmiş DOM'da `<html lang="...">` değerini kontrol edin — bu birincil sinyaldir.
2. Console'da `window.BlakfyFooter.getLocale()` çalıştırarak algılanan locale'i görün.
3. Algılama doğruysa ama dil desteklenmiyorsa `tr`'ye geri döner. Tam liste için [Desteklenen Diller](#desteklenen-diller)'e bakın.
4. Locale zorlamak için: script yüklenmeden önce `window.__blakfyFooterLocale = 'en'` ayarlayın.

### CSP style-src hatası

`style-src` direktifinize `'unsafe-inline'` ekleyin veya `dist/blakfy.js`'den tam CSS'i çıkarıp hash/nonce ile ayrı bir stylesheet olarak sunun.

### Hydration uyumsuzluğu (Next.js / Remix / Nuxt)

Footer, `<body>`'ye client-side JavaScript tarafından eklenir — SSR yapılmaz. Bu kasıtlıdır (yıl ve locale tarayıcı durumuna bağlıdır). React hydration uyarılarını bastırmak için `useEffect` içinde veya framework'ün script injection mekanizması ile (`strategy="afterInteractive"` vb.) kullanın.

### Duplicate footer görünüyor

`init()` birden fazla çağrılıyorsa oluşabilir. Script idempotent'tir — `init()` güvenle iki kez çağrılabilir. Sorun devam ederse `window.BlakfyFooter.destroy()` ardından `window.BlakfyFooter.init()` ile temiz duruma sıfırlayın.

### SPA'da dil değişiminde footer güncellenmiyor

Script, `<html lang>` üzerinde MutationObserver ve `pushState`/`replaceState` monkey-patch kullanır. i18n kütüphaneniz bu mekanizmaların hiçbirini kullanmıyorsa manuel refresh dispatch edin:

```js
window.dispatchEvent(new Event('blakfy:refresh'));
```

---

## SEO Uyumluluk Notları

Bu script, her host sitenin her sayfasına `blakfy.com`'a site genelinde outbound link ekler. Doğru işlenmediğinde Google'ın [link spam politikasına](https://developers.google.com/search/docs/essentials/spam-policies) uyabilir — özellikle "çeşitli sitelerin footer veya şablonlarında yaygın biçimde dağıtılmış linkler" maddesi kapsamında.

**Varsayılan politika (v2.1.0'dan itibaren):** Blakfy linki `rel="nofollow noopener"` ve dört çeşitlendirilmiş anchor metninden biri ile render edilir (host domain'e göre deterministik). Bu, John Mueller'ın ajans kredi footer linkleri için açık rehberliğini takip eder.

### Client sayısına göre risk seviyeleri

*Aşağıdaki seviyeler, Google'ın kamuya açık rehberliğine dayanan pratisyen deneyimini yansıtır. Google resmi ceza eşikleri yayınlamamaktadır — bunları kesin limitler değil, yaklaşık kılavuzlar olarak değerlendirin.*

| Footer kullanan client sayısı | Beklenen sonuç (varsayılan config)                                              | Aksiyon                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1–50                          | En fazla algoritmik nötralizasyon; ceza yok                                     | Varsayılan config yeterli                                                    |
| 51–250                        | Algoritmik nötralizasyon kesin; `nofollow` + çeşitlendirilmiş anchor ile manuel aksiyon olası değil | Varsayılan config; Search Console manuel aksiyonlar raporunu izleyin         |
| 251–1000                      | Ölçekte desen tespit edilebilir; `nofollow` olmadan risk artar                  | Varsayılan config + `anchors`'u 8+ varyanta genişletmeyi düşünün             |
| 1000+                         | `rel` özelliğinin ötesinde mimari değişiklik tavsiye edilir                     | Link hedeflerini çeşitlendirin (alt sayfalar, sadece root değil); anchor denetimi |

### Override senaryoları

- **Premium client — DoFollow link:** `window.BlakfyConfig = { linkRel: 'noopener' }` (`nofollow`'u kaldırır). O siteye özgü spam politikası riskini yeniden etkinleştirir.
- **Sponsorlu / ücretli yerleşim:** Google'ın ücretli linkler için tercih ettiği özellik olan `linkRel: 'sponsored noopener'`.
- **Özel anchor:** Belirli bir host için tek anchor metni zorlamak üzere `linkAnchor: 'Özel Stüdyo Adı'`.

### Önerilen client sözleşme maddesi

> "Site, CDN üzerinden yüklenen bir Blakfy atıf footer'ı içermektedir. Footer'ın outbound linki, Google'ın link politikasına uyum sağlamak amacıyla varsayılan olarak `rel="nofollow"` kullanır. Blakfy, footer içeriğini, anchor metnini veya `rel` özelliğini önceden haber vermeksizin değiştirme hakkını saklı tutar; görünür atıf metnini esaslı biçimde değiştiren değişiklikler için client'a 30 gün önceden bildirim yapılacaktır."

---

## AI Ajan Kurulum Rehberi

AI kod ajansları (Claude Code, Cursor, Copilot vb.) için adım adım kurulum.

**Adım 1 — Framework'ü tespit edin.** `package.json` ve proje yapısını inceleyin:

| Sinyal | Framework |
| ------ | --------- |
| `next` + `app/` dizini | Next.js App Router |
| `next` + `pages/` dizini | Next.js Pages Router |
| `nuxt` | Nuxt |
| `@sveltejs/kit` | SvelteKit |
| `astro` | Astro |
| `@remix-run/react` | Remix |
| `react` + `vite`, Next/Remix yok | Sade React / Vite |
| `vue`, Nuxt yok | Vue 3 (`index.html`) |
| Framework yok, düz `.html` dosyaları | Saf HTML |

**Adım 2 — Snippet ekleyin.** Eşleşen [Framework Rehberleri](#framework-rehberleri) bölümündeki snippet'i kullanın. `</body>`'ye mümkün olduğunca yakın yerleştirin.

**Adım 3 — `<html lang>`'i doğrulayın.** Root layout'ta `<html lang="...">` değerinin sayfanın gerçek locale'ine ayarlı olduğunu doğrulayın. i18n projesiyse attribute'un dil değişiminde dinamik güncellendiğini kontrol edin.

**Adım 4 — Tarayıcıda test edin.** Herhangi bir sayfayı yükleyip `<body>` altında ortalanmış footer satırının göründüğünü doğrulayın.

**Adım 5 — Algılama başarısız olursa** script etiketinden önce `window.__blakfyFooterLocale = '<kod>'` ayarlayın.

**Scripti projeye vendor etmeyin** — jsDelivr CDN URL'ini her zaman referans alın. **Blakfy atıf linkini kaldırmayın** — bu scriptin amacıdır.

---

## Lisans / İletişim

[Blakfy](https://blakfy.com) tarafından geliştirilmekte ve sürdürülmektedir. İzin, özel build veya diğer talepler için https://blakfy.com üzerinden iletişime geçin.

---

## Değişiklik Geçmişi

Tam versiyon geçmişi için [CHANGELOG.md](CHANGELOG.md) dosyasına bakın.
