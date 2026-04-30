# Blakfy Footer

Multilingual footer/attribution script that auto-detects the page language and renders a copyright + Blakfy attribution line. Single drop-in `<script>` tag, zero configuration, served from jsDelivr CDN — every push to `main` propagates automatically to all host sites within ~12 hours.

> **Turkish docs:** [README.tr.md](README.tr.md)

---

## Table of Contents

1. [Quick Install](#quick-install)
2. [Framework Guides](#framework-guides)
   - [Next.js — App Router](#nextjs--app-router)
   - [Next.js — Pages Router](#nextjs--pages-router)
   - [Next.js i18n / next-intl](#nextjs-i18n--next-intl)
   - [Vue / Nuxt](#vue--nuxt)
   - [SvelteKit](#sveltekit)
   - [Astro](#astro)
   - [Remix](#remix)
   - [Plain React / Vite](#plain-react--vite)
   - [Vanilla HTML](#vanilla-html)
3. [Pinned Version Guide](#pinned-version-guide)
4. [Manual Locale Override](#manual-locale-override)
5. [Custom Refresh Trigger](#custom-refresh-trigger)
6. [Public API](#public-api)
7. [Configuration (window.BlakfyConfig)](#configuration-windowblakfyconfig)
8. [Supported Languages](#supported-languages)
9. [Browser Compatibility](#browser-compatibility)
10. [Dark Mode](#dark-mode)
11. [Bundle Size](#bundle-size)
12. [CSP Note](#csp-note)
13. [Privacy / GDPR](#privacy--gdpr)
14. [Troubleshooting](#troubleshooting)
15. [SEO Compliance Notes](#seo-compliance-notes)
16. [AI Agent Installation Guide](#ai-agent-installation-guide)
17. [License / Contact](#license--contact)

---

## Quick Install

Add this single line right before `</body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

The legacy URL `https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/footer.js` continues to work for backwards compatibility.

---

## Framework Guides

### Next.js — App Router

`app/layout.tsx`:

```tsx
import Script from 'next/script';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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

Or in `pages/_document.tsx` inside `<body>` after `<NextScript />`.

### Next.js i18n / next-intl

No setup required. The script auto-detects locale from `<html lang>`, `__NEXT_DATA__.locale`, `next.router.locale`, URL path (`/tr/...`), cookies (`NEXT_LOCALE`, `i18next`), and more. Ensure `<html lang>` is set correctly and is dynamic when the locale changes — the footer re-renders automatically via MutationObserver on `<html lang>` and patches to `pushState`/`replaceState`/`popstate`.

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

For plain Vue 3 (Vite), add the `<script>` to `index.html` before `</body>`.

### SvelteKit

`src/app.html` (the root HTML template):

```html
<body data-sveltekit-preload-data="hover">
  <div style="display: contents">%sveltekit.body%</div>
  <script
    src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
    defer
  ></script>
</body>
```

If your app uses `i18n` (e.g. `svelte-i18n` or Paraglide), set `<html lang={$locale}>` in `app.html` or a layout component. The script reacts to `lang` attribute changes automatically.

### Astro

`src/layouts/BaseLayout.astro`:

```astro
---
// your frontmatter
---
<html lang={Astro.currentLocale ?? 'en'}>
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

Use `is:inline` to prevent Astro from bundling or tree-shaking the external script tag.

### Remix

`app/root.tsx`:

```tsx
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from '@remix-run/react';

export default function App() {
  return (
    <html lang="en">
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

### Plain React / Vite

`index.html` (Vite project root):

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My App</title>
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

### Vanilla HTML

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

---

## Pinned Version Guide

By default, the CDN URL uses `@main` — every push to the `main` branch propagates to all host sites within ~12 hours (jsDelivr cache TTL). This is intentional so SEO and legal updates reach all deployments automatically.

If you need to lock to a specific release:

```html
<!-- Pin to major version (receives minor/patch updates, not breaking changes) -->
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@v2/dist/blakfy.min.js" defer></script>

<!-- Pin to exact version (frozen — no automatic updates) -->
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@v2.1.0/dist/blakfy.min.js" defer></script>
```

**Recommendation:** use `@main` unless you have a specific reason to freeze. The `@main` URL is the safest choice for SEO compliance — Google's link policies evolve, and pinning prevents you from receiving policy-related `rel` attribute updates.

---

## Manual Locale Override

If automatic detection picks the wrong locale, set the override before the script loads:

```html
<script>window.__blakfyFooterLocale = 'tr';</script>
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

This is the highest-priority detection source and overrides all other signals.

---

## Custom Refresh Trigger

If your app changes locale through a mechanism the script cannot observe (e.g. a state-store update with no `<html lang>` change and no URL change), dispatch a custom event:

```js
window.dispatchEvent(new Event('blakfy:refresh'));
```

The footer re-detects the locale and re-renders immediately.

---

## Public API

After load, `window.BlakfyFooter` exposes:

| Method        | Description                                                   |
| ------------- | ------------------------------------------------------------- |
| `init()`      | Inject styles + render footer + attach observers (idempotent) |
| `destroy()`   | Remove footer, styles, and detach all observers               |
| `refresh()`   | Re-detect locale and re-render                                |
| `getLocale()` | Returns the currently active locale code                      |
| `version`     | Script version string (`"2.2.0"`)                             |

Legacy globals are preserved: `window.initBlakfyFooter`, `window.getBlakfyFooterLocale`.

TypeScript types are available in [`types/blakfy-footer.d.ts`](types/blakfy-footer.d.ts).

---

## Configuration (window.BlakfyConfig)

All configuration is optional. Set `window.BlakfyConfig` **before** the script loads to override defaults:

```html
<script>
  window.BlakfyConfig = {
    linkRel: 'nofollow noopener',         // outbound link rel attribute
    linkAnchor: null,                     // null = auto diversification (recommended)
    trackingParam: '?ref=blakfy-footer',  // appended to https://blakfy.com for analytics
    anchors: ['Blakfy', 'Blakfy Studio', 'Site by Blakfy', 'Tasarım: Blakfy']
  };
</script>
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

| Field           | Default                                                                 | Purpose                                                                                                                                                |
| --------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `linkRel`       | `'nofollow noopener'`                                                   | `rel` attribute on the Blakfy link. See **SEO Compliance Notes** below.                                                                                |
| `linkAnchor`    | `null` (auto)                                                           | Force a specific anchor text. When `null`, the script picks one deterministically from `anchors` based on the domain (same site → same anchor always). |
| `trackingParam` | `''`                                                                    | URL suffix appended to `https://blakfy.com` (e.g. `?ref=...&utm_source=...`) so referral traffic is measurable in analytics.                          |
| `anchors`       | `['Blakfy', 'Blakfy Studio', 'Site by Blakfy', 'Tasarım: Blakfy']`      | Pool used for anchor diversification. Domain hash mod array length picks the anchor — minimizes site-wide pattern footprint without random drift.      |

---

## Supported Languages

19 languages: `tr`, `en`, `de`, `fr`, `zh`, `he`, `ja`, `ru`, `ar`, `es`, `it`, `pt`, `ko`, `hi`, `nl`, `pl`, `id`, `vi`, `th`.

Falls back to `tr` if the detected locale is not in this list.

---

## Browser Compatibility

Requires ES6+ (arrow functions, template literals, `const`/`let`, `URLSearchParams`, `MutationObserver`). Supported by all modern evergreen browsers:

| Browser           | Minimum version |
| ----------------- | --------------- |
| Chrome / Edge     | 51+             |
| Firefox           | 54+             |
| Safari            | 10+             |
| Samsung Internet  | 5+              |

**IE 11 is not supported.** If you need IE 11 support, run the script through Babel or use a transpiled build.

---

## Dark Mode

The footer automatically adapts to the user's system color scheme via a CSS `@media (prefers-color-scheme: dark)` rule — no configuration required.

| Scheme     | Text color |
| ---------- | ---------- |
| Light mode | `#666`     |
| Dark mode  | `#999`     |

The color switches instantly when the OS-level preference changes, with no JavaScript involved. If your site applies its own dark mode via a CSS class (e.g. `.dark` on `<html>`), the footer's media-query color will still follow the OS preference independently. You can override the color with a CSS rule targeting `#blakfy-kunye-mount` at higher specificity if needed.

---

## Bundle Size

| File                  | Raw     | Gzip    |
| --------------------- | ------- | ------- |
| `dist/blakfy.js`      | 15.1 KB | ~4.4 KB |
| `dist/blakfy.min.js`  | 9.3 KB  | ~3.5 KB |

The minified + gzip cost is under 4 KB. The script has zero runtime dependencies.

---

## CSP Note

The script injects a `<style>` tag for layout. If your Content-Security-Policy uses `style-src`, allow `'unsafe-inline'` (or hash/nonce the injected style — see `dist/blakfy.js` for the exact CSS block). The inline `style` attributes on the footer's `<a>` tags also require `'unsafe-inline'` for `style-src-attr`.

---

## Privacy / GDPR

The Blakfy Footer script collects **no user data**:

- No cookies are set.
- No local storage is written.
- No analytics beacons, pixels, or tracking calls are made.
- Locale detection reads existing browser signals (`<html lang>`, `navigator.language`, cookies your app already set) — it does not write or transmit anything.
- The jsDelivr CDN may log standard request metadata (IP, user agent) per its own [privacy policy](https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-com). This is identical to any other CDN-hosted asset.

No GDPR consent banner or cookie notice is required for this script.

---

## Troubleshooting

### Footer not appearing

1. Open DevTools → **Console**. Look for JavaScript errors near the script load.
2. Check **Elements** — search for `blakfy-kunye-mount`. If present, the footer rendered but may be hidden by CSS (`overflow: hidden`, `z-index`, `display: none` on `body`).
3. Confirm the script tag is inside `<body>`, not `<head>` (the script appends to `document.body`).
4. If using `defer`, ensure the script URL is reachable (network tab → 200 OK).

### Wrong language displayed

1. Check `<html lang="...">` in the rendered DOM — this is the primary signal.
2. Open Console and run `window.BlakfyFooter.getLocale()` to see what locale was detected.
3. If detection is correct but unsupported, it falls back to `tr`. See [Supported Languages](#supported-languages) for the full list.
4. To force a locale: set `window.__blakfyFooterLocale = 'en'` before the script loads.

### CSP style-src error

Add `'unsafe-inline'` to your `style-src` directive, or extract the exact CSS from `dist/blakfy.js` and serve it as a separate stylesheet with a hash/nonce. The injected CSS ID is `blakfy-kunye-style`.

### Hydration mismatch (Next.js / Remix / Nuxt)

The footer is appended to `<body>` by client-side JavaScript — it is not SSR'd. This is intentional (year and locale depend on browser state). To suppress React hydration warnings, wrap the script in a `useEffect` or use the framework's script injection mechanism (`next/script` with `strategy="afterInteractive"`, Nuxt's `useHead`, etc.) rather than rendering a `<Script>` component in JSX.

### Duplicate footer appearing

This happens if `init()` is called more than once before the DOM is fully ready (e.g. conflicting `DOMContentLoaded` listeners). The script is idempotent — calling `init()` twice is safe. If you see duplicates, check that the `<script>` tag is not included in both a layout file and a page-level component. Running `window.BlakfyFooter.destroy()` then `window.BlakfyFooter.init()` will reset to a clean state.

### Footer not updating on locale switch (SPA)

The script observes `<html lang>` via MutationObserver and patches `pushState`/`replaceState`. If your i18n library changes locale through neither mechanism, dispatch a manual refresh:

```js
window.dispatchEvent(new Event('blakfy:refresh'));
```

---

## SEO Compliance Notes

This script injects a site-wide outbound link to `blakfy.com` on every page of every host site. Without proper handling, that pattern can match Google's [link spam policy](https://developers.google.com/search/docs/essentials/spam-policies) — specifically the "widely distributed links in the footers or templates of various sites" clause.

**Default policy (since v2.1.0):** the Blakfy link is rendered with `rel="nofollow noopener"` and one of four diversified anchor texts (deterministic per host domain). This follows John Mueller's stated guidance on agency credit footer links: *"You can put the link, but definitely put a nofollow rule for those links."* `nofollow` is not a dampening factor for the host site (Mueller, 2022) — referral traffic, brand visibility, and click-through behavior are unaffected; only PageRank credit is withheld.

### Risk tiers by client count

*The following tiers are based on practitioner experience and publicly available Google guidance. Google does not publish official penalty thresholds — treat these as approximate guidelines, not hard limits.*

| Clients deploying this footer | Expected outcome (default config)                                                              | Action                                                                       |
| ----------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1–50                          | Algorithmic neutralization at most; no penalty                                                 | Default config is sufficient                                                 |
| 51–250                        | Algorithmic neutralization certain; manual action unlikely with `nofollow` + diversified anchors | Default config; monitor Search Console manual actions report                 |
| 251–1000                      | Pattern is detectable at scale; manual action risk rises without `nofollow`                    | Default config + consider expanding `anchors` to 8+ variants                 |
| 1000+                         | Architectural change advisable beyond `rel` attribute alone                                    | Diversify link targets (sub-pages, not just `blakfy.com` root); audit anchors |

### Override scenarios

- **Premium client — DoFollow link:** `window.BlakfyConfig = { linkRel: 'noopener' }` (drops `nofollow`). Re-enables spam policy risk for that specific site.
- **Sponsored / paid placement:** `linkRel: 'sponsored noopener'` per Google's preferred attribute for paid links.
- **Custom anchor:** `linkAnchor: 'Custom Studio Name'` to force a single anchor text on that host.

### Suggested client agreement clause

> "The site includes a Blakfy attribution footer loaded from a CDN. The footer's outbound link uses `rel="nofollow"` by default to comply with Google's link policy. Blakfy reserves the right to modify the footer's content, anchor text, or `rel` attribute without prior notice; client will receive 30 days advance notice for changes that materially alter the visible attribution text."

---

## AI Agent Installation Guide

Step-by-step for AI coding agents (Claude Code, Cursor, Copilot, etc.) installing this footer in a target project.

**Step 1 — Detect the framework.** Inspect `package.json` and project layout:

| Signal | Framework |
| ------ | --------- |
| `next` in deps + `app/` directory | Next.js App Router |
| `next` in deps + `pages/` directory | Next.js Pages Router |
| `nuxt` in deps | Nuxt |
| `@sveltejs/kit` in deps | SvelteKit |
| `astro` in deps | Astro |
| `@remix-run/react` in deps | Remix |
| `react` + `vite` in deps, no Next/Remix | Plain React / Vite |
| `vue` without Nuxt | Vue 3 (use `index.html`) |
| No framework, plain `.html` files | Vanilla HTML |

**Step 2 — Insert the snippet** from the matching [Framework Guide](#framework-guides) section. Place it as close to `</body>` as possible so it loads after main content.

**Step 3 — Verify `<html lang>`.** Open the root layout and confirm `<html lang="...">` is set to the page's actual locale. For i18n projects, confirm the attribute is dynamic and updates on locale switch — the script reacts to `MutationObserver` changes on `<html lang>`.

**Step 4 — Test in browser.** Load any page and confirm a centered footer line appears at the bottom of `<body>`. Switch locale (if applicable) and confirm the text updates without a full page reload.

**Step 5 — If detection fails**, set `window.__blakfyFooterLocale = '<code>'` before the script tag (see [Manual Locale Override](#manual-locale-override)).

**Do not** vendor the script into the project — always reference the jsDelivr CDN URL so updates propagate automatically. **Do not** remove the Blakfy attribution link — it is the script's purpose.

---

## License / Contact

Developed and maintained by [Blakfy](https://blakfy.com). For permissions, custom builds, or inquiries, contact via https://blakfy.com.

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for full version history.
