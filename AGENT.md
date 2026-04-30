# Blakfy Footer — AI Agent Installation Guide

This file is the canonical reference for AI coding agents (Claude Code, Cursor, Copilot, etc.) installing the Blakfy Footer in a target project. Follow the steps below in order. Do not read the full README unless you need a detail that is not here.

---

## What this script does

Appends a single centered attribution line to `<body>`:
> © 2025 yourdomain.com. All Rights Reserved. This site was created by Blakfy.

- Auto-detects page language (19 languages). No configuration required.
- Re-renders automatically when `<html lang>` changes (MutationObserver).
- Loaded from jsDelivr CDN — one `<script>` tag, nothing to vendor.

**CDN URL (always use this):**
```
https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js
```

---

## Step 1 — Detect framework

Run this in the project root to identify the framework:

```bash
cat package.json | grep -E '"next"|"nuxt"|"astro"|"@sveltejs/kit"|"@remix-run/react"|"vue"|"vite"' | head -5
ls -d app pages src/routes src/app 2>/dev/null
```

| package.json signal | directory signal | Framework |
|---|---|---|
| `"next"` | `app/` exists | **Next.js App Router** |
| `"next"` | `pages/` exists | **Next.js Pages Router** |
| `"nuxt"` | — | **Nuxt** |
| `"@sveltejs/kit"` | — | **SvelteKit** |
| `"astro"` | — | **Astro** |
| `"@remix-run/react"` | — | **Remix** |
| `"react"` + `"vite"` (no Next/Remix) | — | **Plain React / Vite** |
| `"vue"` (no Nuxt) | — | **Vue 3** |
| no framework | `.html` files | **Vanilla HTML** |

---

## Step 2 — Find the root layout file

| Framework | File to edit |
|---|---|
| Next.js App Router | `app/layout.tsx` (or `.jsx`) |
| Next.js Pages Router | `pages/_app.tsx` (or `.jsx`) |
| Nuxt | `nuxt.config.ts` |
| SvelteKit | `src/app.html` |
| Astro | `src/layouts/BaseLayout.astro` (or whichever layout wraps all pages) |
| Remix | `app/root.tsx` (or `.jsx`) |
| Plain React / Vite | `index.html` (project root) |
| Vue 3 | `index.html` (project root) |
| Vanilla HTML | every `.html` file, or the shared template |

---

## Step 3 — Insert the snippet

Place the script tag **as close to `</body>` as possible**, after main content.

### Next.js App Router (`app/layout.tsx`)
```tsx
import Script from 'next/script';
// Inside <body>, after {children}:
<Script
  src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
  strategy="afterInteractive"
/>
```

### Next.js Pages Router (`pages/_app.tsx`)
```tsx
import Script from 'next/script';
// Inside the return, after <Component {...pageProps} />:
<Script
  src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js"
  strategy="afterInteractive"
/>
```

### Nuxt (`nuxt.config.ts`)
```ts
export default defineNuxtConfig({
  app: {
    head: {
      script: [{
        src: 'https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js',
        defer: true,
        tagPosition: 'bodyClose',
      }],
    },
  },
});
```

### SvelteKit (`src/app.html`)
```html
<!-- Before </body> -->
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

### Astro (root layout)
```astro
<!-- Before </body>, use is:inline to prevent Astro from bundling it -->
<script is:inline src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

### Remix (`app/root.tsx`)
```tsx
// Before </body>, after <Scripts />:
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer />
```

### Plain React / Vite or Vue 3 (`index.html`)
```html
<!-- Before </body> -->
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

### Vanilla HTML
```html
<!-- Before </body> on every page (or in a shared template) -->
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

---

## Step 4 — Verify `<html lang>`

Open the root layout and check that `<html lang="...">` is set to the correct locale.

```bash
# Quick check — should return a lang="..." attribute
grep -r 'html lang' app/layout.tsx pages/_document.tsx src/app.html index.html nuxt.config.ts 2>/dev/null | head -5
```

- **Static site:** `<html lang="en">` (or the project's locale) is sufficient.
- **i18n project:** The `lang` attribute must be dynamic and update when the user switches language. The script watches it via MutationObserver — no other wiring is needed.
- **If `lang` is missing or wrong:** add/fix it in the root layout. This is the primary locale signal.

---

## Step 5 — Verify installation

Load a page in a browser (or ask the user to confirm):

1. A centered line appears at the very bottom of `<body>`, styled as `color: #666; font-size: 14px`.
2. Open DevTools Console and run: `window.BlakfyFooter.getLocale()` — should return the expected locale code (e.g. `"en"`, `"tr"`).
3. If the project has language switching, switch locale and confirm the footer text updates without a page reload.

---

## Fallback — if locale detection picks the wrong language

Set the override **before** the script tag:

```html
<script>window.__blakfyFooterLocale = 'en';</script>
<script src="https://cdn.jsdelivr.net/gh/tariktunc/blakfy-footer@main/dist/blakfy.min.js" defer></script>
```

Replace `'en'` with the correct locale code. Supported codes: `tr en de fr zh he ja ru ar es it pt ko hi nl pl id vi th`.

---

## Fallback — if footer does not update on SPA navigation

```js
// Call this whenever your app changes locale through a state store
// (i.e. when neither <html lang> nor the URL changes)
window.dispatchEvent(new Event('blakfy:refresh'));
```

---

## Rules

- **Never** copy the script file into the project — always use the CDN URL.
- **Never** remove the Blakfy attribution link — it is the purpose of this script.
- **Never** add the script to `<head>` — it appends to `document.body` and must load after the DOM exists.
- **Do not** wrap the script in a React component that renders on the server — use the framework's client-only script injection.

---

## Public API (for verification / testing)

```js
window.BlakfyFooter.getLocale()  // → "en"
window.BlakfyFooter.version      // → "2.2.0"
window.BlakfyFooter.refresh()    // re-detect locale + re-render
window.BlakfyFooter.destroy()    // remove footer + styles
window.BlakfyFooter.init()       // re-inject (after destroy)
```

---

Full documentation: [README.md](README.md)
