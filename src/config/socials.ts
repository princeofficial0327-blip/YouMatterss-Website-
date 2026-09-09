/**
 * =========================================================================
 * CENTRALIZED SOCIAL MEDIA CONFIGURATION FOR YOUMATTERS
 * =========================================================================
 *
 * This centralized configuration area controls the official social media
 * handles and outbound destination URLs across the YOUMATTERS website.
 *
 * You can edit these handles and URLs in two ways:
 * 1. IN CODE: Directly edit the `DEFAULT_SOCIAL_CONFIG` object below.
 * 2. IN BROWSER: Click the "EDIT SOCIAL LINKS" button in the footer to
 *    update them live without editing code manually. Changes are saved
 *    to browser storage and reflected across the entire website.
 */

export interface SocialPlatformConfig {
  name: string;
  handle: string;
  url: string;
  ariaLabel: string;
}

export interface SocialLinksConfig {
  instagram: SocialPlatformConfig;
  facebook: SocialPlatformConfig;
  linkedin: SocialPlatformConfig;
}

export const SOCIAL_STORAGE_KEY = 'youmatters_social_links_config';
export const SOCIAL_UPDATE_EVENT = 'youmatters-socials-update';

/**
 * Centralized Editable Configuration Object for Social Links
 * Edit the handles and destination URLs below:
 */
export const DEFAULT_SOCIAL_CONFIG: SocialLinksConfig = {
  instagram: {
    name: 'Instagram',
    handle: '@yourhandle',
    url: 'https://instagram.com/yourhandle',
    ariaLabel: 'Instagram',
  },
  facebook: {
    name: 'Facebook',
    handle: 'yourhandle',
    url: 'https://facebook.com/yourhandle',
    ariaLabel: 'Facebook',
  },
  linkedin: {
    name: 'LinkedIn',
    handle: 'yourhandle',
    url: 'https://linkedin.com/company/yourhandle',
    ariaLabel: 'LinkedIn',
  },
};

/**
 * Returns active social configuration.
 * Reads saved custom values from localStorage if available,
 * otherwise falls back to DEFAULT_SOCIAL_CONFIG.
 */
export function getSocialConfig(): SocialLinksConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_SOCIAL_CONFIG;
  }
  try {
    const raw = localStorage.getItem(SOCIAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        instagram: { ...DEFAULT_SOCIAL_CONFIG.instagram, ...(parsed.instagram || {}) },
        facebook: { ...DEFAULT_SOCIAL_CONFIG.facebook, ...(parsed.facebook || {}) },
        linkedin: { ...DEFAULT_SOCIAL_CONFIG.linkedin, ...(parsed.linkedin || {}) },
      };
    }
  } catch (error) {
    console.warn('Failed to parse saved social config:', error);
  }
  return DEFAULT_SOCIAL_CONFIG;
}

/**
 * Saves updated social configuration to localStorage and broadcasts the update event.
 */
export function saveSocialConfig(updated: SocialLinksConfig): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SOCIAL_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(SOCIAL_UPDATE_EVENT, { detail: updated }));
  } catch (error) {
    console.error('Failed to save social config:', error);
  }
}

export function resetSocialConfig(): void {
  saveSocialConfig(DEFAULT_SOCIAL_CONFIG);
}

/**
 * Fetches latest social configuration from server persistent database
 * and updates local cache/subscribers.
 */
export async function fetchSocialConfigFromServer(): Promise<SocialLinksConfig> {
  try {
    const res = await fetch('/api/content/social-links');
    if (res.ok) {
      const data = await res.json();
      if (data && data.socials) {
        saveSocialConfig(data.socials);
        return data.socials;
      }
    }
  } catch (err) {
    // Graceful fallback to cached or default
  }
  return getSocialConfig();
}
