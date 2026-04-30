import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { MOUNT_ID, STYLE_ID } from '../src/render.js';

const BLAKFY_URL_RE = /href="https:\/\/blakfy\.com([^"]*)"/;

function getFooterHref() {
  const mount = document.getElementById(MOUNT_ID);
  if (!mount) return null;
  const m = mount.innerHTML.match(BLAKFY_URL_RE);
  return m ? 'https://blakfy.com' + (m[1] || '') : null;
}

beforeEach(async () => {
  document.getElementById(MOUNT_ID)?.remove();
  document.getElementById(STYLE_ID)?.remove();
  delete window.BlakfyConfig;
  delete window.__blakfyFooterLocale;
  delete window.BlakfyFooter;
  Object.defineProperty(window, 'location', {
    value: {
      hostname: 'example.com',
      pathname: '/',
      search: '',
      href: 'https://example.com/',
      host: 'example.com',
    },
    writable: true,
    configurable: true,
  });
  document.documentElement.removeAttribute('lang');
  vi.resetModules();
  await import('../src/index.js');
  window.BlakfyFooter?.init();
});

afterEach(() => {
  window.BlakfyFooter?.destroy();
  document.getElementById(MOUNT_ID)?.remove();
  document.getElementById(STYLE_ID)?.remove();
});

describe('public refresh()', () => {
  it('re-renders when locale is unchanged but BlakfyConfig.trackingParam changes', () => {
    const hrefBefore = getFooterHref();
    expect(hrefBefore).toBe('https://blakfy.com');

    window.BlakfyConfig = { trackingParam: '?ref=test' };
    window.BlakfyFooter.refresh();

    const hrefAfter = getFooterHref();
    expect(hrefAfter).toBe('https://blakfy.com?ref=test');
  });

  it('re-renders when locale is unchanged but BlakfyConfig.linkAnchor changes', () => {
    window.BlakfyConfig = { linkAnchor: 'Custom Agency' };
    window.BlakfyFooter.refresh();
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.innerHTML).toContain('Custom Agency');
  });

  it('strips a malicious trackingParam on refresh', () => {
    window.BlakfyConfig = { trackingParam: 'javascript:alert(1)' };
    window.BlakfyFooter.refresh();
    const hrefAfter = getFooterHref();
    expect(hrefAfter).toBe('https://blakfy.com');
    expect(document.getElementById(MOUNT_ID).innerHTML).not.toContain('javascript:');
  });

  it('re-renders when called twice with different configs', () => {
    window.BlakfyConfig = { trackingParam: '?ref=first' };
    window.BlakfyFooter.refresh();
    expect(getFooterHref()).toBe('https://blakfy.com?ref=first');

    window.BlakfyConfig = { trackingParam: '?ref=second' };
    window.BlakfyFooter.refresh();
    expect(getFooterHref()).toBe('https://blakfy.com?ref=second');
  });
});

describe('public API', () => {
  it('exposes version 2.2.0', () => {
    expect(window.BlakfyFooter.version).toBe('2.2.0');
  });

  it('getLocale() returns a string', () => {
    expect(typeof window.BlakfyFooter.getLocale()).toBe('string');
  });

  it('destroy() removes the mount element', () => {
    window.BlakfyFooter.destroy();
    expect(document.getElementById(MOUNT_ID)).toBeNull();
  });

  it('init() after destroy() re-appends the footer', () => {
    window.BlakfyFooter.destroy();
    window.BlakfyFooter.init();
    expect(document.getElementById(MOUNT_ID)).not.toBeNull();
  });
});
