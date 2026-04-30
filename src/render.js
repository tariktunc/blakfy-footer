import { translations, DEFAULT_LOCALE } from './translations.js';
import { getConfig, pickAnchor } from './config.js';

const STYLE_ID = 'blakfy-kunye-style';
const MOUNT_ID = 'blakfy-kunye-mount';

const CSS = `
#blakfy-kunye-mount{text-align:center;padding:10px;color:#666;font-size:14px;font-family:inherit;width:100%;box-sizing:border-box}
#blakfy-kunye-mount a{color:inherit;text-decoration:none}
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
  const href = 'https://blakfy.com' + (trackingParam || '');
  return `<a href="${href}" target="_blank" rel="${rel}" style="color:inherit;text-decoration:none">${anchor}</a>`;
}

function renderFooter(locale) {
  if (typeof document === 'undefined' || !document.body) return;

  const existing = document.getElementById(MOUNT_ID);
  if (existing) existing.remove();

  const config = getConfig();
  const year = new Date().getFullYear();
  const domain = window.location.hostname.replace(/^www\./, '');
  const homeUrl = 'https://' + domain;
  const anchor = pickAnchor(domain, config);
  const blakfyLink = buildBlakfyLink(anchor, config.linkRel, config.trackingParam);

  const template = translations[locale] || translations[DEFAULT_LOCALE];
  const content = template({ year, domain, homeUrl, blakfyLink });

  const div = document.createElement('div');
  div.id = MOUNT_ID;
  div.innerHTML = content;
  document.body.appendChild(div);
}

export { injectStyles, renderFooter, MOUNT_ID, STYLE_ID };
