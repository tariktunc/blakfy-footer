const DEFAULT_ANCHORS = ['Blakfy', 'Blakfy Studio', 'Site by Blakfy', 'Tasarım: Blakfy'];

const DEFAULTS = {
  linkRel: 'nofollow noopener',
  linkAnchor: null,
  trackingParam: '',
  anchors: DEFAULT_ANCHORS,
};

function getConfig() {
  if (typeof window === 'undefined') return { ...DEFAULTS };
  const user = window.BlakfyConfig || {};
  return {
    linkRel: typeof user.linkRel === 'string' ? user.linkRel : DEFAULTS.linkRel,
    linkAnchor: typeof user.linkAnchor === 'string' && user.linkAnchor.length > 0 ? user.linkAnchor : null,
    trackingParam: typeof user.trackingParam === 'string' ? user.trackingParam : DEFAULTS.trackingParam,
    anchors: Array.isArray(user.anchors) && user.anchors.length > 0 ? user.anchors : DEFAULTS.anchors,
  };
}

function pickAnchor(domain, config) {
  if (config.linkAnchor) return config.linkAnchor;
  const seed = domain || '';
  let sum = 0;
  for (let i = 0; i < seed.length; i++) sum += seed.charCodeAt(i);
  const idx = sum % config.anchors.length;
  return config.anchors[idx];
}

export { getConfig, pickAnchor, DEFAULTS };
