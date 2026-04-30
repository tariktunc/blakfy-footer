let attached = false;
let htmlObserver = null;
let originalPushState = null;
let originalReplaceState = null;
let popstateHandler = null;
let refreshHandler = null;

function attachObservers(onChange, onForceRefresh) {
  if (attached) return;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  let rafId = null;
  const debouncedChange = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      try {
        onChange();
      } catch (e) {
        if (typeof console !== 'undefined') console.warn('[BlakfyFooter] refresh error:', e);
      }
    });
  };

  htmlObserver = new MutationObserver(debouncedChange);
  htmlObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang', 'dir'],
  });

  originalPushState = history.pushState;
  originalReplaceState = history.replaceState;

  history.pushState = function (...args) {
    const result = originalPushState.apply(this, args);
    queueMicrotask(debouncedChange);
    return result;
  };
  history.replaceState = function (...args) {
    const result = originalReplaceState.apply(this, args);
    queueMicrotask(debouncedChange);
    return result;
  };

  popstateHandler = debouncedChange;
  refreshHandler = onForceRefresh || debouncedChange;
  window.addEventListener('popstate', popstateHandler);
  window.addEventListener('blakfy:refresh', refreshHandler);

  attached = true;
}

function detachObservers() {
  if (!attached) return;

  if (htmlObserver) {
    htmlObserver.disconnect();
    htmlObserver = null;
  }

  if (originalPushState) {
    history.pushState = originalPushState;
    originalPushState = null;
  }
  if (originalReplaceState) {
    history.replaceState = originalReplaceState;
    originalReplaceState = null;
  }

  if (popstateHandler) {
    window.removeEventListener('popstate', popstateHandler);
    popstateHandler = null;
  }
  if (refreshHandler) {
    window.removeEventListener('blakfy:refresh', refreshHandler);
    refreshHandler = null;
  }

  attached = false;
}

export { attachObservers, detachObservers };
