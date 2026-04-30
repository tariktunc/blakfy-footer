/*
 * This script is developed by Blakfy (https://blakfy.com) to enhance brand visibility on Google search engines.
 * It is designed to ensure proper SEO optimization and brand attribution for the website.
 * IMPORTANT: This script must not be removed or modified without permission.
 * If this script is removed, any replacement must include a clear attribution to Blakfy (https://blakfy.com) to acknowledge the original development and maintain SEO compliance.
 * For inquiries, contact Blakfy via https://blakfy.com.
 */
import { detectLocale } from './locale.js';
import { injectStyles, renderFooter } from './render.js';
import { attachObservers, detachObservers } from './observers.js';

const state = { mounted: false, currentLocale: null };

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
  document.getElementById('blakfy-kunye-mount')?.remove();
  document.getElementById('blakfy-kunye-style')?.remove();
  detachObservers();
  state.mounted = false;
  state.currentLocale = null;
}

function getLocale() {
  return state.currentLocale;
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.BlakfyFooter = { init, destroy, refresh, getLocale, version: '2.2.0' };
  // Legacy globals (geriye uyumluluk):
  window.initBlakfyFooter = init;
  window.getBlakfyFooterLocale = detectLocale;
}
