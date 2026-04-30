// OWASP XSS Prevention — Rule #2: attribute context
export function escapeAttr(s) {
  return (typeof s === 'string' ? s : '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// OWASP XSS Prevention — Rule #1: HTML text node context
export function escapeHtml(s) {
  return (typeof s === 'string' ? s : '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Allowlist-based validation for user-supplied tracking params (e.g. '?ref=foo').
// Rejects anything that could break the href attribute or inject a scheme.
// Returns '' for invalid input — never throws.
export function sanitizeTrackingParam(raw) {
  if (!raw || typeof raw !== 'string') return '';
  // Must begin with ?, /, or # and contain only URL-safe characters
  const SAFE = /^[/?#][A-Za-z0-9\-._~:@!$&'()*+,;=%#/?[\]]*$/;
  if (!SAFE.test(raw)) return '';
  // Paranoia: reject any scheme-like prefix (e.g. 'javascript:')
  if (/^[a-zA-Z][a-zA-Z0-9+\-.]*:/.test(raw)) return '';
  // Verify the composed URL parses correctly and stays on the expected origin
  try {
    const url = new URL('https://blakfy.com' + raw);
    if (url.origin !== 'https://blakfy.com') return '';
  } catch {
    return '';
  }
  return raw;
}

export const RTL_LOCALES = new Set(['ar', 'he']);
