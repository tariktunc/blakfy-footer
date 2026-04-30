export {};

declare global {
  interface Window {
    /**
     * Blakfy Footer public API.
     * Available after the script has loaded.
     */
    BlakfyFooter: BlakfyFooterAPI;

    /**
     * Optional configuration object. Must be set *before* the script loads.
     */
    BlakfyConfig?: BlakfyFooterConfig;

    /**
     * Highest-priority locale override. Must be set *before* the script loads.
     * Example: `window.__blakfyFooterLocale = 'en';`
     */
    __blakfyFooterLocale?: string;

    /** @deprecated Use `window.BlakfyFooter.init()` */
    initBlakfyFooter: () => void;

    /** @deprecated Use `window.BlakfyFooter.getLocale()` */
    getBlakfyFooterLocale: () => string;
  }
}

export interface BlakfyFooterAPI {
  /**
   * Inject styles, render the footer, and attach observers.
   * Safe to call multiple times (idempotent).
   */
  init(): void;

  /**
   * Remove the footer, remove injected styles, and detach all observers.
   */
  destroy(): void;

  /**
   * Re-detect the current locale and re-render the footer.
   * Equivalent to dispatching `new Event('blakfy:refresh')`.
   */
  refresh(): void;

  /**
   * Returns the locale code currently in use (e.g. `"tr"`, `"en"`, `"de"`).
   */
  getLocale(): BlakfyLocale;

  /**
   * Script version string (e.g. `"2.1.0"`).
   */
  readonly version: '2.2.0' | string;
}

export interface BlakfyFooterConfig {
  /**
   * `rel` attribute on the Blakfy attribution link.
   * @default 'nofollow noopener'
   */
  linkRel?: string;

  /**
   * Force a specific anchor text for the Blakfy link.
   * When `null`, the script picks deterministically from `anchors` based on the domain.
   * @default null
   */
  linkAnchor?: string | null;

  /**
   * URL suffix appended to `https://blakfy.com` (e.g. `'?ref=my-site'`).
   * Useful for measuring referral traffic in analytics.
   * @default ''
   */
  trackingParam?: string;

  /**
   * Pool of anchor texts used for deterministic diversification.
   * Domain hash mod array length selects the anchor — same domain always gets the same anchor.
   * @default ['Blakfy', 'Blakfy Studio', 'Site by Blakfy', 'Tasarım: Blakfy']
   */
  anchors?: string[];
}

/**
 * Supported locale codes. Falls back to `'tr'` for unrecognised values.
 */
export type BlakfyLocale =
  | 'tr'
  | 'en'
  | 'de'
  | 'fr'
  | 'zh'
  | 'he'
  | 'ja'
  | 'ru'
  | 'ar'
  | 'es'
  | 'it'
  | 'pt'
  | 'ko'
  | 'hi'
  | 'nl'
  | 'pl'
  | 'id'
  | 'vi'
  | 'th'
  | string;
