# Blakfy Footer

Multilingual footer/künye script that auto-detects the page language and renders a copyright + Blakfy attribution. Single drop-in script, zero configuration, served from jsDelivr CDN with auto-update on every push.

## Hızlı Kurulum (Quick Install)

Add this single line right before `</body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

The legacy URL `https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/footer.js` continues to work for backwards compatibility (it is now a build output, identical content to `dist/blakfy.js`).

## Next.js — App Router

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

## Next.js — Pages Router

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

Or in `pages/_document.tsx` inside `<body>` after `<NextScript />`.

## Next.js i18n / next-intl

No setup required — the script auto-detects locale from `<html lang>`, `__NEXT_DATA__.locale`, `next.router.locale`, URL path (`/tr/...`), cookies (`NEXT_LOCALE`, `i18next`), and more. Just make sure `<html lang>` is set correctly. The footer re-renders automatically when the language changes (MutationObserver on `<html lang>`, plus `pushState`/`replaceState`/`popstate` patches for client-side navigation).

## Vue / Nuxt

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

For plain Vue 3 (Vite), add the `<script>` to `index.html` before `</body>`.

## Vanilla HTML

```html
<!DOCTYPE html>
<html lang="en">
  <head>...</head>
  <body>
    <!-- your content -->
    <script
      src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
      defer
    ></script>
  </body>
</html>
```

## Manuel Locale Override

If automatic detection picks the wrong locale (e.g. you serve a TR page but `navigator.language` returns `en-US`), set the override before the script loads:

```html
<script>window.__blakfyFooterLocale = 'tr';</script>
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

This is the highest-priority detection source.

## Custom Refresh Trigger

If your app changes locale through a mechanism the script can't observe (e.g. a state-store update with no `<html lang>` change and no URL change), dispatch a custom event:

```js
window.dispatchEvent(new Event('blakfy:refresh'));
```

The footer will re-detect the locale and re-render.

## Public API

After load, `window.BlakfyFooter` exposes:

| Method      | Description                                                  |
| ----------- | ------------------------------------------------------------ |
| `init()`    | Inject styles + render footer + attach observers (idempotent)|
| `destroy()` | Remove footer, styles, and detach all observers              |
| `refresh()` | Re-detect locale and re-render                               |
| `getLocale()` | Returns the currently active locale code                   |
| `version`   | Script version string (`"2.1.0"`)                            |

Legacy globals are preserved: `window.initBlakfyFooter`, `window.getBlakfyFooterLocale`.

## Configuration (window.BlakfyConfig)

All configuration is optional. Set `window.BlakfyConfig` **before** the script loads to override defaults:

```html
<script>
  window.BlakfyConfig = {
    linkRel: 'nofollow noopener',         // outbound link rel attribute
    linkAnchor: null,                     // null = auto diversification (recommended)
    trackingParam: '?ref=blakfy-footer',  // appended to https://blakfy.com URL for analytics
    anchors: ['Blakfy', 'Blakfy Studio', 'Site by Blakfy', 'Tasarım: Blakfy']
  };
</script>
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

| Field           | Default                                                                | Purpose                                                                                                                                                |
| --------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `linkRel`       | `'nofollow noopener'`                                                  | `rel` attribute on the Blakfy link. See **SEO Compliance Notes** below for guidance.                                                                   |
| `linkAnchor`    | `null` (auto)                                                          | Force a specific anchor text. When `null`, the script picks one deterministically from `anchors` based on the domain (same site → same anchor always). |
| `trackingParam` | `''`                                                                   | URL suffix appended to `https://blakfy.com` (e.g. `?ref=...&utm_source=...`) so referral traffic from the footer is measurable.                        |
| `anchors`       | `['Blakfy', 'Blakfy Studio', 'Site by Blakfy', 'Tasarım: Blakfy']`     | Pool used for anchor diversification. Domain hash mod array length picks the anchor — minimizes site-wide pattern footprint without random drift.      |

## Desteklenen Diller (Supported Languages)

19 languages: `tr`, `en`, `de`, `fr`, `zh`, `he`, `ja`, `ru`, `ar`, `es`, `it`, `pt`, `ko`, `hi`, `nl`, `pl`, `id`, `vi`, `th`. Falls back to `tr` if the detected locale is unsupported.

## CSP Notu

The script injects a `<style>` tag for layout. If your Content-Security-Policy uses `style-src`, allow `'unsafe-inline'` (or hash/nonce the injected style — see `dist/blakfy.js` for the exact CSS block). The inline `style` attributes on the footer's `<a>` tags also require either `'unsafe-inline'` for `style-src-attr` or removal via custom build.

## AI Agent Installation Guide

Step-by-step for AI coding agents (Claude Code, Cursor, etc.) installing this footer in a target project.

**Step 1 — Detect the framework.** Inspect `package.json` and project layout:

- `next` in dependencies + `app/` directory → Next.js App Router
- `next` in dependencies + `pages/` directory → Next.js Pages Router
- `nuxt` in dependencies → Nuxt
- `vue` without Nuxt → Vue (use `index.html`)
- No framework, plain `.html` files → Vanilla HTML

**Step 2 — Insert the snippet** from the matching section above. Place it as close to `</body>` as possible so it loads after main content. Use `strategy="afterInteractive"` (Next.js) or `defer` (vanilla/Vue) to avoid blocking render.

**Step 3 — Verify `<html lang>`.** Open the root layout (`app/layout.tsx`, `_document.tsx`, `nuxt.config.ts`, or `index.html`) and confirm `<html lang="...">` is set to the page's actual locale. If the project uses i18n, ensure the lang attribute is dynamic and updates on locale switch — the script reacts to MutationObserver changes on `<html lang>`.

**Step 4 — Test in browser.** Load any page and confirm a centered footer line appears at the bottom of `<body>`. Switch locale (if applicable) and confirm the text updates without a full page reload. If detection fails, set `window.__blakfyFooterLocale = '<code>'` before the script loads (see Manual Locale Override).

**Do not** vendor the script into the project — always reference the jsDelivr CDN URL so updates propagate automatically. **Do not** remove the Blakfy attribution link — it is the script's purpose.

## SEO Compliance Notes

This script injects a site-wide outbound link to `blakfy.com` on every page of every host site. Without proper handling, that pattern can match Google's [link spam policy](https://developers.google.com/search/docs/essentials/spam-policies) — specifically the "widely distributed links in the footers or templates of various sites" clause.

**Default policy (since v2.1.0):** the Blakfy link is rendered with `rel="nofollow noopener"` and one of four diversified anchor texts (deterministic per host domain). This follows John Mueller's stated guidance on agency credit footer links: *"You can put the link, but definitely put a nofollow rule for those links."* `nofollow` is **not a dampening factor** (Mueller, 2022) — referral traffic, brand visibility, and click-through behavior are unaffected; only PageRank credit is withheld, and AI search citation patterns are driven by brand mentions, not raw backlinks (Ahrefs 2025 study, ~3:1 ratio).

### Risk tiers by client count

| Clients deploying this footer | Expected outcome (default config)                                                       | Action                                                                       |
| ----------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1–50                          | Algorithmic neutralization at most; no penalty                                          | Default config is sufficient                                                 |
| 51–250                        | Algorithmic neutralization certain; manual action unlikely with `nofollow` + diversified anchors | Default config; monitor Search Console manual actions report                 |
| 251–1000                      | Pattern is detectable at scale; manual action becomes a real possibility without `nofollow` | Default config + consider expanding `anchors` to 8+ variants                 |
| 1000+                         | Architectural change advisable beyond `rel` attribute alone                             | Diversify link targets (sub-pages, not just `blakfy.com` root); audit anchors |

### Override scenarios

- **Premium client wants a DoFollow link:** set `window.BlakfyConfig = { linkRel: 'noopener' }` to drop `nofollow`. Use sparingly — this re-enables the spam policy risk for that specific site.
- **Sponsored / paid placement disclosure:** set `linkRel: 'sponsored noopener'` per Google's preferred attribute for paid links.
- **Custom anchor for a specific deployment:** set `linkAnchor: 'Custom Studio Name'` to force a single anchor text on that host.

### Suggested client agreement clause

> "The site includes a Blakfy attribution footer loaded from a CDN. The footer's outbound link uses `rel="nofollow"` by default to comply with Google's link policy. Blakfy reserves the right to modify the footer's content, anchor text, or `rel` attribute without prior notice; client will receive 30 days advance notice for changes that materially alter the visible attribution text."

## Lisans / İletişim

Developed and maintained by [Blakfy](https://blakfy.com). For permissions, custom builds, or inquiries, contact via https://blakfy.com.
