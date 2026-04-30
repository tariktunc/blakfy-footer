import { translations, DEFAULT_LOCALE } from './translations.js';

export function normalizeLocale(raw) {
  if (!raw || typeof raw !== 'string') return DEFAULT_LOCALE;
  const lower = raw.toLowerCase().replace(/_/g, '-');
  const first = lower.split('-')[0];
  if (translations[lower]) return lower;
  if (translations[first]) return first;
  return DEFAULT_LOCALE;
}

function fromManualOverride() {
  if (typeof window === 'undefined') return null;
  return window.__blakfyFooterLocale || null;
}

function fromHtmlLang() {
  if (typeof document === 'undefined') return null;
  return document.documentElement.lang || null;
}

function fromNextData() {
  if (typeof window === 'undefined') return null;
  const nextDataLocale = window.__NEXT_DATA__ && window.__NEXT_DATA__.locale;
  const nextRouterLocale =
    window.next && window.next.router && window.next.router.locale;
  return nextDataLocale || nextRouterLocale || null;
}

function fromUrlPath() {
  if (typeof window === 'undefined') return null;
  const seg = (window.location.pathname.split('/')[1] || '').toLowerCase();
  if (/^[a-z]{2}(-[a-z]{2})?$/.test(seg)) return seg;
  return null;
}

function fromUrlQuery() {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('lang') || params.get('locale') || null;
  } catch (_) {
    return null;
  }
}

function fromCookie() {
  if (typeof document === 'undefined' || !document.cookie) return null;
  const cookies = {};
  document.cookie.split(';').forEach((c) => {
    const idx = c.indexOf('=');
    if (idx === -1) return;
    const key = c.slice(0, idx).trim();
    const val = c.slice(idx + 1).trim();
    if (key) cookies[key] = decodeURIComponent(val);
  });
  const order = ['NEXT_LOCALE', 'i18next', 'locale', 'lang'];
  for (const k of order) {
    if (cookies[k]) return cookies[k];
  }
  return null;
}

function fromLocalStorage() {
  if (typeof window === 'undefined') return null;
  try {
    const order = ['i18nextLng', 'locale', 'lang'];
    for (const k of order) {
      const val = window.localStorage.getItem(k);
      if (val) return val;
    }
  } catch (_) {
    return null;
  }
  return null;
}

function fromNavigator() {
  if (typeof navigator === 'undefined') return null;
  return (
    navigator.language ||
    (navigator.languages && navigator.languages[0]) ||
    null
  );
}

const PARSERS = [
  fromManualOverride,
  fromHtmlLang,
  fromNextData,
  fromUrlPath,
  fromUrlQuery,
  fromCookie,
  fromLocalStorage,
  fromNavigator,
];

export function detectLocale() {
  for (const parser of PARSERS) {
    let raw = null;
    try {
      raw = parser();
    } catch (_) {
      raw = null;
    }
    if (raw) return normalizeLocale(raw);
  }
  return DEFAULT_LOCALE;
}
