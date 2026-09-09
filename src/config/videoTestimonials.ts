import { DEFAULT_MEDIA } from './images';

export interface VideoTestimonialItem {
  id: string;
  videoUrl: string;
  poster?: string;
  customerName: string;
  companyName: string;
  role: string;
  quote: string;
  metric?: string;
  tag?: string;
  active: boolean;
  createdAt?: number;
}

export const DEFAULT_VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    id: 'vt-1',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: '',
    customerName: 'FOUNDER & CEO',
    companyName: 'AUTONOMOUS LOGISTICS PLATFORM',
    role: 'CHIEF EXECUTIVE OFFICER',
    quote: 'YOUMATTERS TRANSFORMED OUR POSITIONING ENTIRELY. WE STOPPED COMPETING ON PRICE AND COMMENCED CLOSING ENTERPRISE CONTRACTS AT 3X OUR PREVIOUS VALUATION.',
    metric: '3.4X PIPELINE EXPANSION',
    tag: 'ENTERPRISE CONTRACTS',
    active: true,
    createdAt: 1700000000000,
  },
  {
    id: 'vt-2',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: '',
    customerName: 'MANAGING PARTNER',
    companyName: 'GLOBAL EARLY-STAGE FUND',
    role: 'VENTURE PARTNER',
    quote: 'THEIR CREATIVE RIGOR IS UNMATCHED. THE REBRAND AND WEB ARCHITECTURE DELIVERED A VISUAL AUTHORITY THAT IMMEDIATELY RESONATED WITH TIER-1 INSTITUTIONAL INVESTORS.',
    metric: 'SEED ROUND OVERSUBSCRIBED',
    tag: 'INVESTOR AUTHORITY',
    active: true,
    createdAt: 1700000001000,
  },
  {
    id: 'vt-3',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: '',
    customerName: 'CHIEF COMMERCIAL OFFICER',
    companyName: 'DIRECT CONSUMER COMMERCE',
    role: 'HEAD OF COMMERCIAL STRATEGY',
    quote: 'WE HAD BURNED BUDGET WITH THREE CONVENTIONAL AGENCIES WHO DELIVERED COOKIE-CUTTER ADS. YOUMATTERS BUILT A HIGH-PERFORMANCE ENGINE THAT DROPPED OUR CAC BY 42%.',
    metric: '42% REDUCTION IN CAC',
    tag: 'PERFORMANCE ENGINE',
    active: true,
    createdAt: 1700000002000,
  },
];

export const VIDEO_TESTIMONIALS_STORAGE_KEY = 'youmatters_video_testimonials_config_v2';
export const VIDEO_TESTIMONIALS_UPDATE_EVENT = 'youmatters-video-testimonials-update';

/**
 * Migration helper to ensure items have all standard fields.
 */
function normalizeItem(raw: any, index: number): VideoTestimonialItem {
  return {
    id: raw.id || `vt-${Date.now()}-${index}`,
    videoUrl: raw.videoUrl || DEFAULT_MEDIA.heroVideo,
    poster: raw.poster || '',
    customerName: raw.customerName || raw.attribution || 'VERIFIED CLIENT',
    companyName: raw.companyName || raw.role || 'COMMERCIAL PARTNER',
    role: raw.role || raw.designation || 'EXECUTIVE',
    quote: raw.quote || raw.description || '',
    metric: raw.metric || 'VERIFIED IMPACT',
    tag: raw.tag || '',
    active: raw.active !== undefined ? Boolean(raw.active) : true,
    createdAt: raw.createdAt || Date.now() - index * 1000,
  };
}

/**
 * Retrieve ALL video testimonials from localStorage or fall back to defaults.
 */
export const getVideoTestimonials = (): VideoTestimonialItem[] => {
  if (typeof window === 'undefined') return DEFAULT_VIDEO_TESTIMONIALS;
  try {
    // Check v2 first
    const rawV2 = localStorage.getItem(VIDEO_TESTIMONIALS_STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(normalizeItem);
      }
    }

    // Check v1 legacy key
    const rawV1 = localStorage.getItem('youmatters_video_testimonials_config');
    if (rawV1) {
      const parsed = JSON.parse(rawV1);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const migrated = parsed.map(normalizeItem);
        // Save to v2
        localStorage.setItem(VIDEO_TESTIMONIALS_STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch {
    // Return default on parse failure
  }
  return DEFAULT_VIDEO_TESTIMONIALS;
};

/**
 * Retrieve ONLY ACTIVE/PUBLISHED video testimonials for public viewing.
 */
export const getActiveVideoTestimonials = (): VideoTestimonialItem[] => {
  const all = getVideoTestimonials();
  return all.filter((item) => item.active !== false);
};

/**
 * Persist modified video testimonials across the entire application and notify components.
 */
export const saveVideoTestimonials = (items: VideoTestimonialItem[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(VIDEO_TESTIMONIALS_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(VIDEO_TESTIMONIALS_UPDATE_EVENT));
  } catch (err) {
    console.error('Failed to save video testimonials:', err);
  }
};

/**
 * Add a new video testimonial to the collection.
 */
export const addVideoTestimonial = (
  newEntry: Omit<VideoTestimonialItem, 'id' | 'createdAt'>
): VideoTestimonialItem => {
  const current = getVideoTestimonials();
  const created: VideoTestimonialItem = {
    ...newEntry,
    id: `vt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    createdAt: Date.now(),
    active: newEntry.active !== undefined ? newEntry.active : true,
  };
  const updated = [created, ...current];
  saveVideoTestimonials(updated);
  return created;
};

/**
 * Update a specific testimonial by ID.
 */
export const updateVideoTestimonial = (
  id: string,
  updates: Partial<VideoTestimonialItem>
) => {
  const current = getVideoTestimonials();
  const updated = current.map((item) =>
    item.id === id ? { ...item, ...updates } : item
  );
  saveVideoTestimonials(updated);
};

/**
 * Delete a specific testimonial by ID.
 */
export const deleteVideoTestimonial = (id: string) => {
  const current = getVideoTestimonials();
  const updated = current.filter((item) => item.id !== id);
  saveVideoTestimonials(updated);
};

/**
 * Toggle active status of a testimonial without deleting it.
 */
export const toggleVideoTestimonialActive = (id: string) => {
  const current = getVideoTestimonials();
  const updated = current.map((item) =>
    item.id === id ? { ...item, active: !item.active } : item
  );
  saveVideoTestimonials(updated);
};

/**
 * Move a testimonial up or down in the ordering.
 */
export const moveVideoTestimonial = (index: number, direction: 'up' | 'down') => {
  const current = [...getVideoTestimonials()];
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= current.length) return;

  const temp = current[index];
  current[index] = current[targetIndex];
  current[targetIndex] = temp;
  saveVideoTestimonials(current);
};

/**
 * Reset back to factory default video testimonials.
 */
export const resetVideoTestimonials = () => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(VIDEO_TESTIMONIALS_STORAGE_KEY);
    localStorage.removeItem('youmatters_video_testimonials_config');
    window.dispatchEvent(new Event(VIDEO_TESTIMONIALS_UPDATE_EVENT));
  } catch (err) {
    console.error('Failed to reset video testimonials:', err);
  }
};

/**
 * Fetches latest video testimonials from server persistent repository
 */
export async function fetchVideoTestimonialsFromServer(): Promise<VideoTestimonialItem[]> {
  try {
    const res = await fetch('/api/content/video-testimonials');
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
        saveVideoTestimonials(data.testimonials);
        return data.testimonials;
      }
    }
  } catch (err) {
    // Graceful fallback
  }
  return getVideoTestimonials();
}
