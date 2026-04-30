"use strict";
(() => {
  // src/utils.js
  function escapeAttr(s) {
    return (typeof s === "string" ? s : "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function escapeHtml(s) {
    return (typeof s === "string" ? s : "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function sanitizeTrackingParam(raw) {
    if (!raw || typeof raw !== "string") return "";
    const SAFE = /^[/?#][A-Za-z0-9\-._~:@!$&'()*+,;=%#/?[\]]*$/;
    if (!SAFE.test(raw)) return "";
    if (/^[a-zA-Z][a-zA-Z0-9+\-.]*:/.test(raw)) return "";
    try {
      const url = new URL("https://blakfy.com" + raw);
      if (url.origin !== "https://blakfy.com") return "";
    } catch {
      return "";
    }
    return raw;
  }
  var RTL_LOCALES = /* @__PURE__ */ new Set(["ar", "he"]);

  // src/translations.js
  var linkDomain = (homeUrl, domain) => `<a href="${escapeAttr(homeUrl)}" rel="noopener" style="color:inherit;text-decoration:none"><bdi>${escapeHtml(domain)}</bdi></a>`;
  var translations = {
    tr: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. T\xFCm Haklar\u0131 Sakl\u0131d\u0131r. Bu site ${blakfyLink} taraf\u0131ndan olu\u015Fturuldu.`,
    en: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. All Rights Reserved. This site was created by ${blakfyLink}.`,
    de: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. Alle Rechte vorbehalten. Diese Website wurde von ${blakfyLink} erstellt.`,
    fr: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. Tous droits r\xE9serv\xE9s. Ce site a \xE9t\xE9 cr\xE9\xE9 par ${blakfyLink}.`,
    zh: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}\u3002\u7248\u6743\u6240\u6709\u3002\u672C\u7F51\u7AD9\u7531 ${blakfyLink} \u521B\u5EFA\u3002`,
    // RTL: wrap © + year in dir="ltr" so bidi algorithm keeps them in correct order.
    // blakfyLink anchor ('Blakfy', 'Blakfy Studio' …) is Latin script — render.js adds dir="ltr" to the <a>.
    he: ({ year, domain, homeUrl, blakfyLink }) => `<span dir="ltr">\xA9 ${year}</span> ${linkDomain(homeUrl, domain)}. \u05DB\u05DC \u05D4\u05D6\u05DB\u05D5\u05D9\u05D5\u05EA \u05E9\u05DE\u05D5\u05E8\u05D5\u05EA. \u05D0\u05EA\u05E8 \u05D6\u05D4 \u05E0\u05D5\u05E6\u05E8 \u05E2\u05DC \u05D9\u05D3\u05D9 ${blakfyLink}.`,
    ja: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}\u3002\u3059\u3079\u3066\u306E\u6A29\u5229\u3092\u4FDD\u6709\u3002\u3053\u306E\u30A6\u30A7\u30D6\u30B5\u30A4\u30C8\u306F ${blakfyLink} \u306B\u3088\u3063\u3066\u4F5C\u6210\u3055\u308C\u307E\u3057\u305F\u3002`,
    ru: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. \u0412\u0441\u0435 \u043F\u0440\u0430\u0432\u0430 \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u044B. \u042D\u0442\u043E\u0442 \u0441\u0430\u0439\u0442 \u0441\u043E\u0437\u0434\u0430\u043D ${blakfyLink}.`,
    // RTL: same pattern as Hebrew.
    ar: ({ year, domain, homeUrl, blakfyLink }) => `<span dir="ltr">\xA9 ${year}</span> ${linkDomain(homeUrl, domain)}. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629. \u062A\u0645 \u0625\u0646\u0634\u0627\u0621 \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639 \u0628\u0648\u0627\u0633\u0637\u0629 ${blakfyLink}.`,
    es: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. Todos los derechos reservados. Este sitio fue creado por ${blakfyLink}.`,
    it: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. Tutti i diritti riservati. Questo sito \xE8 stato creato da ${blakfyLink}.`,
    pt: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. Todos os direitos reservados. Este site foi criado por ${blakfyLink}.`,
    ko: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. \uBAA8\uB4E0 \uAD8C\uB9AC \uBCF4\uC720. \uC774 \uC0AC\uC774\uD2B8\uB294 ${blakfyLink}\uC5D0 \uC758\uD574 \uC81C\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4.`,
    hi: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. \u0938\u0930\u094D\u0935\u093E\u0927\u093F\u0915\u093E\u0930 \u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924\u0964 \u092F\u0939 \u0938\u093E\u0907\u091F ${blakfyLink} \u0926\u094D\u0935\u093E\u0930\u093E \u092C\u0928\u093E\u0908 \u0917\u0908 \u0925\u0940\u0964`,
    nl: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. Alle rechten voorbehouden. Deze site is gemaakt door ${blakfyLink}.`,
    pl: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. Wszelkie prawa zastrze\u017Cone. Ta strona zosta\u0142a stworzona przez ${blakfyLink}.`,
    id: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. Hak Cipta Dilindungi. Situs ini dibuat oleh ${blakfyLink}.`,
    vi: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. \u0110\xE3 \u0111\u0103ng k\xFD b\u1EA3n quy\u1EC1n. Trang web n\xE0y \u0111\u01B0\u1EE3c t\u1EA1o b\u1EDFi ${blakfyLink}.`,
    th: ({ year, domain, homeUrl, blakfyLink }) => `\xA9 ${year} ${linkDomain(homeUrl, domain)}. \u0E2A\u0E07\u0E27\u0E19\u0E25\u0E34\u0E02\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C \u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C\u0E19\u0E35\u0E49\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E42\u0E14\u0E22 ${blakfyLink}`
  };
  var DEFAULT_LOCALE = "tr";

  // src/locale.js
  function normalizeLocale(raw) {
    if (!raw || typeof raw !== "string") return DEFAULT_LOCALE;
    const lower = raw.toLowerCase().replace(/_/g, "-");
    const first = lower.split("-")[0];
    if (translations[lower]) return lower;
    if (translations[first]) return first;
    return DEFAULT_LOCALE;
  }
  function fromManualOverride() {
    if (typeof window === "undefined") return null;
    return window.__blakfyFooterLocale || null;
  }
  function fromHtmlLang() {
    if (typeof document === "undefined") return null;
    return document.documentElement.lang || null;
  }
  function fromNextData() {
    if (typeof window === "undefined") return null;
    const nextDataLocale = window.__NEXT_DATA__ && window.__NEXT_DATA__.locale;
    const nextRouterLocale = window.next && window.next.router && window.next.router.locale;
    return nextDataLocale || nextRouterLocale || null;
  }
  function fromUrlPath() {
    if (typeof window === "undefined") return null;
    const seg = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (/^[a-z]{2}(-[a-z]{2})?$/.test(seg)) return seg;
    return null;
  }
  function fromUrlQuery() {
    if (typeof window === "undefined") return null;
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get("lang") || params.get("locale") || null;
    } catch {
      return null;
    }
  }
  function fromCookie() {
    if (typeof document === "undefined" || !document.cookie) return null;
    const cookies = {};
    document.cookie.split(";").forEach((c) => {
      const idx = c.indexOf("=");
      if (idx === -1) return;
      const key = c.slice(0, idx).trim();
      const val = c.slice(idx + 1).trim();
      if (key) cookies[key] = decodeURIComponent(val);
    });
    const order = ["NEXT_LOCALE", "i18next", "locale", "lang"];
    for (const k of order) {
      if (cookies[k]) return cookies[k];
    }
    return null;
  }
  function fromLocalStorage() {
    if (typeof window === "undefined") return null;
    try {
      const order = ["i18nextLng", "locale", "lang"];
      for (const k of order) {
        const val = window.localStorage.getItem(k);
        if (val) return val;
      }
    } catch {
      return null;
    }
    return null;
  }
  function fromNavigator() {
    if (typeof navigator === "undefined") return null;
    return navigator.language || navigator.languages && navigator.languages[0] || null;
  }
  var PARSERS = [
    fromManualOverride,
    fromHtmlLang,
    fromNextData,
    fromUrlPath,
    fromUrlQuery,
    fromCookie,
    fromLocalStorage,
    fromNavigator
  ];
  function detectLocale() {
    for (const parser of PARSERS) {
      let raw = null;
      try {
        raw = parser();
      } catch {
        raw = null;
      }
      if (raw) return normalizeLocale(raw);
    }
    return DEFAULT_LOCALE;
  }

  // src/config.js
  var DEFAULT_ANCHORS = ["Blakfy", "Blakfy Studio", "Site by Blakfy", "Tasar\u0131m: Blakfy"];
  var DEFAULTS = {
    linkRel: "nofollow noopener",
    linkAnchor: null,
    trackingParam: "",
    anchors: DEFAULT_ANCHORS
  };
  function getConfig() {
    if (typeof window === "undefined") return { ...DEFAULTS };
    const user = window.BlakfyConfig || {};
    return {
      linkRel: typeof user.linkRel === "string" ? user.linkRel : DEFAULTS.linkRel,
      linkAnchor: typeof user.linkAnchor === "string" && user.linkAnchor.length > 0 ? user.linkAnchor : null,
      trackingParam: typeof user.trackingParam === "string" ? user.trackingParam : DEFAULTS.trackingParam,
      anchors: Array.isArray(user.anchors) && user.anchors.length > 0 ? user.anchors : DEFAULTS.anchors
    };
  }
  function pickAnchor(domain, config) {
    if (config.linkAnchor) return config.linkAnchor;
    const seed = domain || "";
    let sum = 0;
    for (let i = 0; i < seed.length; i++) sum += seed.charCodeAt(i);
    const idx = sum % config.anchors.length;
    return config.anchors[idx];
  }

  // src/render.js
  var STYLE_ID = "blakfy-kunye-style";
  var MOUNT_ID = "blakfy-kunye-mount";
  var CSS = `
#blakfy-kunye-mount{text-align:center;padding:10px;color:#666;font-size:14px;font-family:inherit;width:100%;box-sizing:border-box;border-top:1px solid rgba(0,0,0,.08)}
#blakfy-kunye-mount a{color:inherit;text-decoration:none}
@media(prefers-color-scheme:dark){#blakfy-kunye-mount{color:#999;border-top-color:rgba(255,255,255,.08)}}
@media(max-width:768px){#blakfy-kunye-mount{font-size:10px;padding:8px}}
`;
  function injectStyles() {
    if (typeof document === "undefined") return;
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  function buildBlakfyLink(anchor, rel, trackingParam) {
    const safeSuffix = sanitizeTrackingParam(trackingParam);
    const href = escapeAttr("https://blakfy.com" + safeSuffix);
    const safeRel = escapeAttr(rel);
    const safeAnchor = escapeHtml(anchor);
    return `<a href="${href}" target="_blank" rel="${safeRel}" dir="ltr" style="color:inherit;text-decoration:none">${safeAnchor}</a>`;
  }
  function renderFooter(locale) {
    if (typeof document === "undefined" || !document.body) return;
    const existing = document.getElementById(MOUNT_ID);
    if (existing) existing.remove();
    const config = getConfig();
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const hostname = (window.location.hostname || "").replace(/^www\./, "");
    const domain = hostname || window.location.host || "localhost";
    const homeUrl = "https://" + (window.location.hostname || domain);
    const anchor = pickAnchor(domain, config);
    const blakfyLink = buildBlakfyLink(anchor, config.linkRel, config.trackingParam);
    const template = translations[locale] || translations[DEFAULT_LOCALE];
    const content = template({ year, domain, homeUrl, blakfyLink });
    const div = document.createElement("div");
    div.id = MOUNT_ID;
    div.setAttribute("role", "contentinfo");
    div.setAttribute("aria-label", "Site attribution");
    div.setAttribute("dir", RTL_LOCALES.has(locale) ? "rtl" : "ltr");
    div.innerHTML = content;
    document.body.appendChild(div);
  }

  // src/observers.js
  var attached = false;
  var htmlObserver = null;
  var originalPushState = null;
  var originalReplaceState = null;
  var popstateHandler = null;
  var refreshHandler = null;
  function attachObservers(onChange, onForceRefresh) {
    if (attached) return;
    if (typeof window === "undefined" || typeof document === "undefined") return;
    let rafId = null;
    const debouncedChange = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        try {
          onChange();
        } catch (e) {
          if (typeof console !== "undefined") console.warn("[BlakfyFooter] refresh error:", e);
        }
      });
    };
    htmlObserver = new MutationObserver(debouncedChange);
    htmlObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"]
    });
    originalPushState = history.pushState;
    originalReplaceState = history.replaceState;
    history.pushState = function(...args) {
      const result = originalPushState.apply(this, args);
      queueMicrotask(debouncedChange);
      return result;
    };
    history.replaceState = function(...args) {
      const result = originalReplaceState.apply(this, args);
      queueMicrotask(debouncedChange);
      return result;
    };
    popstateHandler = debouncedChange;
    refreshHandler = onForceRefresh || debouncedChange;
    window.addEventListener("popstate", popstateHandler);
    window.addEventListener("blakfy:refresh", refreshHandler);
    attached = true;
  }
  function detachObservers() {
    if (!attached) return;
    if (htmlObserver) {
      htmlObserver.disconnect();
      htmlObserver = null;
    }
    if (originalPushState) {
      history.pushState = originalPushState;
      originalPushState = null;
    }
    if (originalReplaceState) {
      history.replaceState = originalReplaceState;
      originalReplaceState = null;
    }
    if (popstateHandler) {
      window.removeEventListener("popstate", popstateHandler);
      popstateHandler = null;
    }
    if (refreshHandler) {
      window.removeEventListener("blakfy:refresh", refreshHandler);
      refreshHandler = null;
    }
    attached = false;
  }

  // src/index.js
  var state = { mounted: false, currentLocale: null };
  function init() {
    injectStyles();
    state.currentLocale = detectLocale();
    renderFooter(state.currentLocale);
    if (!state.mounted) {
      attachObservers(_autoRefresh, refresh);
      state.mounted = true;
    }
  }
  function refresh() {
    state.currentLocale = detectLocale();
    renderFooter(state.currentLocale);
  }
  function _autoRefresh() {
    const newLocale = detectLocale();
    if (newLocale === state.currentLocale) return;
    state.currentLocale = newLocale;
    renderFooter(state.currentLocale);
  }
  function destroy() {
    document.getElementById("blakfy-kunye-mount")?.remove();
    document.getElementById("blakfy-kunye-style")?.remove();
    detachObservers();
    state.mounted = false;
    state.currentLocale = null;
  }
  function getLocale() {
    return state.currentLocale;
  }
  if (typeof window !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
    window.BlakfyFooter = { init, destroy, refresh, getLocale, version: "2.2.0" };
    window.initBlakfyFooter = init;
    window.getBlakfyFooterLocale = detectLocale;
  }
})();
