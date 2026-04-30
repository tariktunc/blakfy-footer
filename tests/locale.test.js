import { describe, it, expect, beforeEach } from 'vitest';
import { normalizeLocale, detectLocale } from '../src/locale.js';

describe('normalizeLocale', () => {
  it('returns default locale for null input', () => {
    expect(normalizeLocale(null)).toBe('tr');
  });

  it('returns default locale for undefined', () => {
    expect(normalizeLocale(undefined)).toBe('tr');
  });

  it('returns default locale for empty string', () => {
    expect(normalizeLocale('')).toBe('tr');
  });

  it('normalises uppercase to lowercase', () => {
    expect(normalizeLocale('EN')).toBe('en');
    expect(normalizeLocale('DE')).toBe('de');
  });

  it('normalises underscore separator to hyphen', () => {
    expect(normalizeLocale('en_US')).toBe('en');
  });

  it('strips region tag for supported base locale', () => {
    expect(normalizeLocale('en-US')).toBe('en');
    expect(normalizeLocale('zh-TW')).toBe('zh');
    expect(normalizeLocale('ar-SA')).toBe('ar');
  });

  it('returns exact match when full tag exists', () => {
    expect(normalizeLocale('tr')).toBe('tr');
    expect(normalizeLocale('he')).toBe('he');
  });

  it('falls back to tr for unknown locale', () => {
    expect(normalizeLocale('xx')).toBe('tr');
    expect(normalizeLocale('xyz-ZZ')).toBe('tr');
  });
});

describe('detectLocale — priority order', () => {
  beforeEach(() => {
    delete window.__blakfyFooterLocale;
    document.documentElement.removeAttribute('lang');
    delete window.__NEXT_DATA__;
  });

  it('uses window.__blakfyFooterLocale as highest priority', () => {
    window.__blakfyFooterLocale = 'de';
    document.documentElement.setAttribute('lang', 'fr');
    expect(detectLocale()).toBe('de');
  });

  it('falls back to html lang attribute', () => {
    document.documentElement.setAttribute('lang', 'fr');
    expect(detectLocale()).toBe('fr');
  });

  it('returns default locale when no signal is present', () => {
    // jsdom sets navigator.language = 'en' by default — stub it out so we can
    // test the true fallback path where no browser signal is available.
    vi.stubGlobal('navigator', { language: null, languages: [] });
    expect(detectLocale()).toBe('tr');
    vi.unstubAllGlobals();
  });

  it('normalises html lang region tag', () => {
    document.documentElement.setAttribute('lang', 'en-GB');
    expect(detectLocale()).toBe('en');
  });

  it('reads from URL path segment', () => {
    Object.defineProperty(window, 'location', {
      value: { hostname: 'example.com', pathname: '/en/page', search: '', href: 'https://example.com/en/page' },
      writable: true,
      configurable: true,
    });
    expect(detectLocale()).toBe('en');
    Object.defineProperty(window, 'location', {
      value: { hostname: 'example.com', pathname: '/', search: '', href: 'https://example.com/' },
      writable: true,
      configurable: true,
    });
  });
});
