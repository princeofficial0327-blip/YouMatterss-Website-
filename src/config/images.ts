/**
 * Centralized Image & Media Configuration System for YOUMATTERS
 *
 * Provides a unified, easily editable configuration for all key media assets across
 * the website. Supports real-time client-side image replacement, uploading,
 * positioning, zooming, and resetting via localStorage.
 */

export interface ImageConfig {
  src: string;
  alt: string;
  objectPosition?: string;
  zoom?: number;
}

// Default Fallback Assets (dark luxury architectural presets)
export const DEFAULT_MEDIA = {
  heroVideo: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4',
  heroPoster: '',
  founderDefault: '', // Pure placeholder or user-uploaded
};

export const STORAGE_KEYS = {
  FOUNDER_PHOTO: 'youmatters_founder_photo',
  FOUNDER_NAME: 'youmatters_founder_name',
  FOUNDER_POSITION: 'youmatters_founder_position',
  FOUNDER_ZOOM: 'youmatters_founder_zoom',
  OFFER_END_DATE: 'youmatters_offer_end_date',
};

// Centralized Image Registry
export const IMAGES_CONFIG = {
  founder: {
    getPhoto: (): string | null => {
      if (typeof window === 'undefined') return null;
      const stored = localStorage.getItem(STORAGE_KEYS.FOUNDER_PHOTO);
      return stored && stored.trim() !== '' ? stored.trim() : null;
    },
    setPhoto: (base64OrUrl: string) => {
      if (typeof window !== 'undefined') {
        if (!base64OrUrl || base64OrUrl.trim() === '') {
          localStorage.removeItem(STORAGE_KEYS.FOUNDER_PHOTO);
        } else {
          localStorage.setItem(STORAGE_KEYS.FOUNDER_PHOTO, base64OrUrl.trim());
        }
        window.dispatchEvent(new Event('youmatters-image-update'));
      }
    },
    removePhoto: () => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.FOUNDER_PHOTO);
        window.dispatchEvent(new Event('youmatters-image-update'));
      }
    },
    getPosition: (): string => {
      if (typeof window === 'undefined') return 'center';
      return localStorage.getItem(STORAGE_KEYS.FOUNDER_POSITION) || 'center';
    },
    setPosition: (position: string) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.FOUNDER_POSITION, position);
        window.dispatchEvent(new Event('youmatters-image-update'));
      }
    },
    getZoom: (): number => {
      if (typeof window === 'undefined') return 1;
      const val = localStorage.getItem(STORAGE_KEYS.FOUNDER_ZOOM);
      return val ? parseFloat(val) : 1;
    },
    setZoom: (zoom: number) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.FOUNDER_ZOOM, zoom.toString());
        window.dispatchEvent(new Event('youmatters-image-update'));
      }
    },
  },

  heroMedia: {
    videoUrl: DEFAULT_MEDIA.heroVideo,
  },

  serviceVideos: {
    storageKey: 'youmatters_service_videos_config_v1',
    updateEvent: 'youmatters-service-videos-update',
  },

  projects: {
    'lumina-dynamics': {
      title: 'LUMINA DYNAMICS',
      category: 'Branding',
      shapeType: 'geometry',
    },
    'hyperion-cloud': {
      title: 'HYPERION CLOUD',
      category: 'Websites',
      shapeType: 'matrix',
    },
    'velocity-media': {
      title: 'VELOCITY MEDIA',
      category: 'Social',
      shapeType: 'waves',
    },
    'aegis-ventures': {
      title: 'AEGIS VENTURES',
      category: 'Campaigns',
      shapeType: 'blocks',
    },
    'strata-systems': {
      title: 'STRATA SYSTEMS',
      category: 'Websites',
      shapeType: 'spheres',
    },
    'vertex-collective': {
      title: 'VERTEX COLLECTIVE',
      category: 'Branding',
      shapeType: 'geometry',
    },
  },
};

/**
 * Editable Offer Countdown Date Configuration
 * Default: 7 days from initial session or editable in code/localStorage
 */
export const getOfferEndDate = (): string => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(STORAGE_KEYS.OFFER_END_DATE);
    if (saved) return saved;
  }
  // Default target: End of Q3 2026 or rolling 7-day high-urgency luxury countdown
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 4);
  targetDate.setHours(23, 59, 59, 999);
  return targetDate.toISOString();
};

export const setOfferEndDate = (dateIso: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.OFFER_END_DATE, dateIso);
    window.dispatchEvent(new Event('youmatters-offer-update'));
  }
};

/**
 * Fetches founder profile from server persistent database and updates local storage
 */
export async function fetchFounderProfileFromServer(): Promise<any> {
  try {
    const res = await fetch('/api/content/founder');
    if (res.ok) {
      const data = await res.json();
      if (data && data.founder) {
        const f = data.founder;
        if (typeof window !== 'undefined') {
          if (f.name) localStorage.setItem(STORAGE_KEYS.FOUNDER_NAME, f.name);
          if (f.photo && typeof f.photo === 'string' && f.photo.trim() !== '') {
            localStorage.setItem(STORAGE_KEYS.FOUNDER_PHOTO, f.photo.trim());
          } else {
            localStorage.removeItem(STORAGE_KEYS.FOUNDER_PHOTO);
          }
          if (f.objectPosition) localStorage.setItem(STORAGE_KEYS.FOUNDER_POSITION, f.objectPosition);
          if (f.zoomLevel) localStorage.setItem(STORAGE_KEYS.FOUNDER_ZOOM, f.zoomLevel.toString());
          window.dispatchEvent(new Event('youmatters-image-update'));
        }
        return f;
      }
    }
  } catch (err) {
    // Graceful fallback
  }
  return null;
}
