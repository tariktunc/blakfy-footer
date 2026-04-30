import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { renderFooter, injectStyles, MOUNT_ID, STYLE_ID } from '../src/render.js';

beforeEach(() => {
  document.getElementById(MOUNT_ID)?.remove();
  document.getElementById(STYLE_ID)?.remove();
  delete window.BlakfyConfig;
  Object.defineProperty(window, 'location', {
    value: { hostname: 'example.com', pathname: '/', search: '', href: 'https://example.com/', host: 'example.com' },
    writable: true,
    configurable: true,
  });
});

afterEach(() => {
  document.getElementById(MOUNT_ID)?.remove();
  document.getElementById(STYLE_ID)?.remove();
});

describe('injectStyles', () => {
  it('injects a style tag with correct id', () => {
    injectStyles();
    expect(document.getElementById(STYLE_ID)).not.toBeNull();
  });

  it('is idempotent — does not create duplicate style tags', () => {
    injectStyles();
    injectStyles();
    expect(document.querySelectorAll('#' + STYLE_ID).length).toBe(1);
  });

  it('includes dark mode color rule', () => {
    injectStyles();
    const css = document.getElementById(STYLE_ID)?.textContent ?? '';
    expect(css).toContain('prefers-color-scheme:dark');
    expect(css).toContain('#999');
  });

  it('includes separator border in light and dark mode', () => {
    injectStyles();
    const css = document.getElementById(STYLE_ID)?.textContent ?? '';
    expect(css).toContain('rgba(0,0,0,.08)');
    expect(css).toContain('rgba(255,255,255,.08)');
  });
});

describe('renderFooter', () => {
  it('appends the mount div to document.body', () => {
    renderFooter('en');
    expect(document.getElementById(MOUNT_ID)).not.toBeNull();
  });

  it('replaces existing mount without creating a duplicate', () => {
    renderFooter('en');
    renderFooter('en');
    expect(document.querySelectorAll('#' + MOUNT_ID).length).toBe(1);
  });

  it('contains a link to blakfy.com', () => {
    renderFooter('en');
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.innerHTML).toContain('blakfy.com');
  });

  it('contains the current year', () => {
    renderFooter('en');
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.innerHTML).toContain(String(new Date().getFullYear()));
  });

  it('sets dir="ltr" for LTR locales', () => {
    renderFooter('en');
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.getAttribute('dir')).toBe('ltr');
  });

  it('sets dir="rtl" for Arabic', () => {
    renderFooter('ar');
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.getAttribute('dir')).toBe('rtl');
  });

  it('sets dir="rtl" for Hebrew', () => {
    renderFooter('he');
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.getAttribute('dir')).toBe('rtl');
  });

  it('sets role="contentinfo" for accessibility', () => {
    renderFooter('en');
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.getAttribute('role')).toBe('contentinfo');
  });

  it('sets aria-label for accessibility', () => {
    renderFooter('en');
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.getAttribute('aria-label')).toBe('Site attribution');
  });

  it('renders the domain from window.location.hostname', () => {
    renderFooter('en');
    const mount = document.getElementById(MOUNT_ID);
    expect(mount.innerHTML).toContain('example.com');
  });

  it('the Blakfy link has dir="ltr"', () => {
    renderFooter('ar');
    const mount = document.getElementById(MOUNT_ID);
    const link = mount.querySelector('a[href*="blakfy.com"]');
    expect(link?.getAttribute('dir')).toBe('ltr');
  });
});
