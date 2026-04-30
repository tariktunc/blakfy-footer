import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { getConfig, pickAnchor, DEFAULTS } from '../src/config.js';

beforeEach(() => {
  delete window.BlakfyConfig;
});

afterEach(() => {
  delete window.BlakfyConfig;
});

describe('getConfig — defaults', () => {
  it('returns default linkRel when no config set', () => {
    expect(getConfig().linkRel).toBe('nofollow noopener');
  });

  it('returns null linkAnchor (auto mode) by default', () => {
    expect(getConfig().linkAnchor).toBeNull();
  });

  it('returns empty trackingParam by default', () => {
    expect(getConfig().trackingParam).toBe('');
  });

  it('returns default anchors array', () => {
    expect(getConfig().anchors).toEqual(DEFAULTS.anchors);
  });
});

describe('getConfig — user overrides', () => {
  it('overrides linkRel', () => {
    window.BlakfyConfig = { linkRel: 'noopener' };
    expect(getConfig().linkRel).toBe('noopener');
  });

  it('overrides linkAnchor with a non-empty string', () => {
    window.BlakfyConfig = { linkAnchor: 'Custom Studio' };
    expect(getConfig().linkAnchor).toBe('Custom Studio');
  });

  it('treats empty string linkAnchor as null (auto mode)', () => {
    window.BlakfyConfig = { linkAnchor: '' };
    expect(getConfig().linkAnchor).toBeNull();
  });

  it('overrides trackingParam', () => {
    window.BlakfyConfig = { trackingParam: '?ref=test' };
    expect(getConfig().trackingParam).toBe('?ref=test');
  });

  it('overrides anchors array', () => {
    window.BlakfyConfig = { anchors: ['StudioA', 'StudioB'] };
    expect(getConfig().anchors).toEqual(['StudioA', 'StudioB']);
  });

  it('ignores empty anchors array and uses default', () => {
    window.BlakfyConfig = { anchors: [] };
    expect(getConfig().anchors).toEqual(DEFAULTS.anchors);
  });

  it('ignores non-array anchors value and uses default', () => {
    window.BlakfyConfig = { anchors: 'bad' };
    expect(getConfig().anchors).toEqual(DEFAULTS.anchors);
  });
});

describe('pickAnchor', () => {
  it('returns linkAnchor directly when set', () => {
    const config = { ...DEFAULTS, linkAnchor: 'My Studio' };
    expect(pickAnchor('example.com', config)).toBe('My Studio');
  });

  it('is deterministic for the same domain', () => {
    const config = { ...DEFAULTS, linkAnchor: null };
    const a1 = pickAnchor('example.com', config);
    const a2 = pickAnchor('example.com', config);
    expect(a1).toBe(a2);
  });

  it('returns a value from the anchors pool', () => {
    const config = { ...DEFAULTS, linkAnchor: null };
    const result = pickAnchor('example.com', config);
    expect(DEFAULTS.anchors).toContain(result);
  });

  it('handles empty domain string without throwing', () => {
    const config = { ...DEFAULTS, linkAnchor: null };
    expect(() => pickAnchor('', config)).not.toThrow();
  });
});
