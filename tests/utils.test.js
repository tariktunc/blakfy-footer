import { describe, it, expect } from 'vitest';
import { escapeAttr, escapeHtml, sanitizeTrackingParam } from '../src/utils.js';

describe('escapeAttr', () => {
  it('escapes double quotes', () => {
    expect(escapeAttr('"hello"')).toBe('&quot;hello&quot;');
  });

  it('escapes single quotes', () => {
    expect(escapeAttr("it's")).toBe('it&#x27;s');
  });

  it('escapes ampersand first to prevent double-encoding', () => {
    expect(escapeAttr('a&b')).toBe('a&amp;b');
    expect(escapeAttr('a&amp;b')).toBe('a&amp;amp;b');
  });

  it('escapes angle brackets', () => {
    expect(escapeAttr('<script>')).toBe('&lt;script&gt;');
  });

  it('returns empty string for non-string input', () => {
    expect(escapeAttr(null)).toBe('');
    expect(escapeAttr(undefined)).toBe('');
    expect(escapeAttr(42)).toBe('');
  });

  it('does not alter safe strings', () => {
    expect(escapeAttr('hello-world_2025')).toBe('hello-world_2025');
  });
});

describe('escapeHtml', () => {
  it('escapes & < >', () => {
    expect(escapeHtml('<b>a & b</b>')).toBe('&lt;b&gt;a &amp; b&lt;/b&gt;');
  });

  it('does not escape single or double quotes (text node context)', () => {
    expect(escapeHtml('"hello" it\'s')).toBe('"hello" it\'s');
  });

  it('returns empty string for non-string input', () => {
    expect(escapeHtml(null)).toBe('');
  });
});

describe('sanitizeTrackingParam', () => {
  it('accepts a valid query string', () => {
    expect(sanitizeTrackingParam('?ref=blakfy-footer')).toBe('?ref=blakfy-footer');
  });

  it('accepts a valid query with utm params', () => {
    expect(sanitizeTrackingParam('?ref=footer&utm_source=web')).toBe('?ref=footer&utm_source=web');
  });

  it('accepts a path-based param', () => {
    expect(sanitizeTrackingParam('/studio')).toBe('/studio');
  });

  it('rejects an empty string', () => {
    expect(sanitizeTrackingParam('')).toBe('');
  });

  it('rejects null and undefined', () => {
    expect(sanitizeTrackingParam(null)).toBe('');
    expect(sanitizeTrackingParam(undefined)).toBe('');
  });

  it('rejects a param containing double quotes (attribute injection)', () => {
    expect(sanitizeTrackingParam('" onclick="alert(1)')).toBe('');
  });

  it('rejects javascript: scheme', () => {
    expect(sanitizeTrackingParam('javascript:alert(1)')).toBe('');
  });

  it('rejects a param that changes the URL origin', () => {
    expect(sanitizeTrackingParam('@evil.com/path')).toBe('');
  });

  it('rejects a param without leading ? / or #', () => {
    expect(sanitizeTrackingParam('ref=foo')).toBe('');
  });

  it('rejects a param containing spaces', () => {
    expect(sanitizeTrackingParam('?ref=hello world')).toBe('');
  });
});
