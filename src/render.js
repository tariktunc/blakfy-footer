import { translations, DEFAULT_LOCALE } from './translations.js';
import { getConfig, pickAnchor } from './config.js';
import { escapeAttr, escapeHtml, sanitizeTrackingParam, RTL_LOCALES } from './utils.js';

const STYLE_ID = 'blakfy-kunye-style';
const MOUNT_ID = 'blakfy-kunye-mount';

const CSS = `
#blakfy-kunye-mount{text-align:center;padding:10px;color:#666;font-size:14px;font-family:inherit;width:100%;box-sizing:border-box;border-top:1px solid rgba(0,0,0,.08)}
#blakfy-kunye-mount a{color:inherit;text-decoration:none}
@media(prefers-color-scheme:dark){#blakfy-kunye-mount{color:#999;border-top-color:rgba(255,255,255,.08)}}
@media(max-width:768px){#blakfy-kunye-mount{font-size:10px;padding:8px}}
`;

function injectStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
}

function buildBlakfyLink(anchor, rel, trackingParam) {
  const safeSuffix = sanitizeTrackingParam(trackingParam);
  const href = escapeAttr('https://blakfy.com' + safeSuffix);
  const safeRel = escapeAttr(rel);
  const safeAnchor = escapeHtml(anchor);
  // dir="ltr" keeps Latin anchor text ('Blakfy', 'Site by Blakfy' …) correctly ordered in RTL containers.
  return `<a href="${href}" target="_blank" rel="${safeRel}" dir="ltr" style="color:inherit;text-decoration:none">${safeAnchor}</a>`;
}

function renderFooter(locale) {
  if (typeof document === 'undefined' || !document.body) return;

  const existing = document.getElementById(MOUNT_ID);
  if (existing) existing.remove();

  const config = getConfig();
  const year = new Date().getFullYear();
  const hostname = (window.location.hostname || '').replace(/^www\./, '');
  const domain = hostname || window.location.host || 'localhost';
  const homeUrl = 'https://' + (window.location.hostname || domain);
  const anchor = pickAnchor(domain, config);
  const blakfyLink = buildBlakfyLink(anchor, config.linkRel, config.trackingParam);

  const template = translations[locale] || translations[DEFAULT_LOCALE];
  const content = template({ year, domain, homeUrl, blakfyLink });

  const div = document.createElement('div');
  div.id = MOUNT_ID;
  div.setAttribute('role', 'contentinfo');
  div.setAttribute('aria-label', 'Site attribution');
  // Set explicit direction so the footer is independent of host-page bidi context.
  div.setAttribute('dir', RTL_LOCALES.has(locale) ? 'rtl' : 'ltr');
  div.innerHTML = content;
  document.body.appendChild(div);
}

export { injectStyles, renderFooter, MOUNT_ID, STYLE_ID };
