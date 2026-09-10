import { DEFAULT_MEDIA } from './images';

export interface ServiceVideoItem {
  id: string;
  serviceId: 'branding' | 'web-dev' | 'social-media' | 'performance-marketing' | 'creative-content' | 'digital-growth' | 'business-systems' | string;
  serviceNumber: string;
  serviceTitle: string;
  videoTitle: string;
  shortDescription: string;
  videoUrl: string;
  poster?: string;
  duration?: string;
  topicsCovered: string[];
  badge?: string;
  active: boolean;
  createdAt: number;
  isDefault?: boolean;
}

/**
 * Default Agency Masterclass Videos for each of the six core services.
 * Fully aligned with the prompt requirements and topics.
 */
export const DEFAULT_SERVICE_VIDEOS: ServiceVideoItem[] = [
  {
    id: 'sv-branding',
    serviceId: 'branding',
    serviceNumber: '01',
    serviceTitle: 'BRANDING',
    videoTitle: 'EXECUTIVE OVERVIEW // BRAND IDENTITY & STRATEGY',
    shortDescription:
      'Discover how YOUMATTERS builds iconic, unassailable market positioning. We combine deep strategic architecture, distinctive visual identity, precision logo systems, and complete master guidelines to make your brand the category leader.',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1600&auto=format&fit=crop',
    duration: '03:15',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: [
      'Brand identity',
      'Positioning',
      'Visual identity',
      'Logo systems',
      'Brand guidelines',
      'Messaging',
      'Creative direction',
    ],
    active: true,
    createdAt: 1700000001000,
    isDefault: true,
  },
  {
    id: 'sv-web-dev',
    serviceId: 'web-dev',
    serviceNumber: '02',
    serviceTitle: 'WEBSITE DEVELOPMENT',
    videoTitle: 'ENGINEERING BRIEFING // FULL-STACK DIGITAL EXPERIENCES',
    shortDescription:
      'A deep dive into our digital craft. We engineer bespoke, sub-second React platforms with fluid micro-interactions, conversion-optimized user journeys, and uncompromising full-stack performance across all screen viewports.',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
    duration: '03:45',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: [
      'Premium responsive websites',
      'UI/UX',
      'Digital experiences',
      'Conversion-focused development',
      'Full-stack development',
      'React',
    ],
    active: true,
    createdAt: 1700000002000,
    isDefault: true,
  },
  {
    id: 'sv-social-media',
    serviceId: 'social-media',
    serviceNumber: '03',
    serviceTitle: 'SOCIAL MEDIA MARKETING',
    videoTitle: 'AUDIENCE ENGINE // STRATEGY & COMMUNITY EXPANSION',
    shortDescription:
      'Learn how YOUMATTERS transforms social channels into high-retention cultural ecosystems. From bespoke editorial narratives and high-fidelity feed production to data-backed campaign planning and active community growth.',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1600&auto=format&fit=crop',
    duration: '02:50',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: [
      'Content strategy',
      'Social media management',
      'Creative production',
      'Campaigns',
      'Audience growth',
      'Community management',
    ],
    active: true,
    createdAt: 1700000003000,
    isDefault: true,
  },
  {
    id: 'sv-performance-marketing',
    serviceId: 'performance-marketing',
    serviceNumber: '04',
    serviceTitle: 'PERFORMANCE MARKETING',
    videoTitle: 'PAID ACQUISITION // SCALE & CONVERSION OPTIMIZATION',
    shortDescription:
      'An analytical breakdown of our ROI-first performance engine. We deploy surgical Meta and Google Ads campaigns, precision multivariate hook testing, retargeting funnels, and conversion rate optimization to aggressively lower CAC and scale revenue.',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
    duration: '03:30',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: [
      'Meta Ads',
      'Google Ads',
      'Lead generation',
      'Retargeting',
      'Conversion optimization',
    ],
    active: true,
    createdAt: 1700000004000,
    isDefault: true,
  },
  {
    id: 'sv-creative-content',
    serviceId: 'creative-content',
    serviceNumber: '05',
    serviceTitle: 'CREATIVE CONTENT',
    videoTitle: 'VISUAL ASSETS // REELS & ADVERTISING CREATIVES',
    shortDescription:
      'Explore how we produce commercial-grade visual narratives that stop the scroll. We conceive bespoke campaign concepts, cinematic short-form Reels, high-impact ad creatives, promotional graphics, and compelling storytelling that converts.',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1600&auto=format&fit=crop',
    duration: '03:10',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: [
      'Reels',
      'Advertising creatives',
      'Campaign concepts',
      'Promotional graphics',
      'Visual storytelling',
    ],
    active: true,
    createdAt: 1700000005000,
    isDefault: true,
  },
  {
    id: 'sv-ai-integration',
    serviceId: 'digital-growth', // connected to service ID 06
    serviceNumber: '06',
    serviceTitle: 'AI INTEGRATION & AUTOMATION',
    videoTitle: 'SYSTEM ARCHITECTURE // INTELLIGENT BUSINESS AUTOMATION',
    shortDescription:
      'A comprehensive walkthrough of our intelligent automation solutions. We construct custom AI workflows, intelligent lead routing pipelines, real-time CRM synchronizations, and automated business systems that multiply team leverage and revenue.',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=1600&auto=format&fit=crop',
    duration: '04:00',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: [
      'Custom AI workflows',
      'Lead routing',
      'CRM integration',
      'Business automation',
      'Intelligent brand operations',
    ],
    active: true,
    createdAt: 1700000006000,
    isDefault: true,
  },
  {
    id: 'sv-business-systems',
    serviceId: 'business-systems',
    serviceNumber: '07',
    serviceTitle: 'BUSINESS SYSTEMS',
    videoTitle: 'CUSTOMIZED CRM DEVELOPMENT // PVT LTD ENTERPRISE PLATFORM',
    shortDescription:
      'Custom CRM systems built for PVT LTD companies to manage employees, customers, leads, operations, workflows and business data from one centralized platform.',
    videoUrl: DEFAULT_MEDIA.heroVideo,
    poster: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1600&auto=format&fit=crop',
    duration: '03:40',
    badge: 'OFFICIAL SERVICE BRIEFING',
    topicsCovered: [
      'Custom CRM architecture',
      'Employee management',
      'Attendance & leave tracking',
      'Customer & lead management',
      'Sales pipeline',
      'Task & project management',
      'Internal workflows',
      'Role-based access',
      'Admin & owner dashboards',
      'Reports & analytics',
      'Business automation',
      'Centralized company data',
    ],
    active: true,
    createdAt: 1700000007000,
    isDefault: true,
  },
];

export const SERVICE_VIDEOS_STORAGE_KEY = 'youmatters_service_videos_config_v1';
export const SERVICE_VIDEOS_UPDATE_EVENT = 'youmatters-service-videos-update';

/**
 * Migration & validation helper for service video items
 */
function normalizeServiceVideo(raw: any, index: number): ServiceVideoItem {
  return {
    id: raw.id || `sv-${Date.now()}-${index}`,
    serviceId: raw.serviceId || 'branding',
    serviceNumber: raw.serviceNumber || '01',
    serviceTitle: raw.serviceTitle || 'SERVICE',
    videoTitle: raw.videoTitle || 'SERVICE BRIEFING',
    shortDescription: raw.shortDescription || '',
    videoUrl: raw.videoUrl || DEFAULT_MEDIA.heroVideo,
    poster: raw.poster || '',
    duration: raw.duration || '03:00',
    topicsCovered: Array.isArray(raw.topicsCovered) ? raw.topicsCovered : [],
    badge: raw.badge || 'OFFICIAL SERVICE BRIEFING',
    active: raw.active !== undefined ? Boolean(raw.active) : true,
    createdAt: raw.createdAt || Date.now() - index * 1000,
    isDefault: Boolean(raw.isDefault),
  };
}

/**
 * Retrieve ALL service videos from localStorage or fall back to defaults.
 */
export const getServiceVideos = (): ServiceVideoItem[] => {
  if (typeof window === 'undefined') return DEFAULT_SERVICE_VIDEOS;
  try {
    const raw = localStorage.getItem(SERVICE_VIDEOS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(normalizeServiceVideo);
      }
    }
  } catch (err) {
    console.error('Failed to parse service videos from localStorage:', err);
  }
  return DEFAULT_SERVICE_VIDEOS;
};

/**
 * Retrieve all videos assigned to a specific service ID (e.g. 'branding')
 */
export const getVideosForService = (serviceId: string): ServiceVideoItem[] => {
  const all = getServiceVideos();
  return all.filter((v) => v.serviceId === serviceId);
};

/**
 * Retrieve the active primary video for a service, or the first available video
 */
export const getActiveVideoForService = (serviceId: string): ServiceVideoItem | null => {
  const videos = getVideosForService(serviceId);
  const active = videos.find((v) => v.active);
  if (active) return active;
  return videos[0] || null;
};

/**
 * Persist videos to localStorage and notify all components in real-time
 */
export const saveServiceVideos = (videos: ServiceVideoItem[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SERVICE_VIDEOS_STORAGE_KEY, JSON.stringify(videos));
    window.dispatchEvent(new CustomEvent(SERVICE_VIDEOS_UPDATE_EVENT, { detail: videos }));
  } catch (err) {
    console.error('Failed to save service videos to localStorage:', err);
  }
};

/**
 * Add a new video to a service
 */
export const addServiceVideo = (
  video: Omit<ServiceVideoItem, 'id' | 'createdAt'>
): ServiceVideoItem => {
  const all = getServiceVideos();
  const newItem: ServiceVideoItem = {
    ...video,
    id: `sv-${video.serviceId}-${Date.now()}`,
    createdAt: Date.now(),
  };
  const updated = [...all, newItem];
  saveServiceVideos(updated);
  return newItem;
};

/**
 * Update an existing service video
 */
export const updateServiceVideo = (
  id: string,
  updates: Partial<Omit<ServiceVideoItem, 'id' | 'createdAt'>>
): ServiceVideoItem | null => {
  const all = getServiceVideos();
  const index = all.findIndex((v) => v.id === id);
  if (index === -1) return null;

  const updatedItem: ServiceVideoItem = {
    ...all[index],
    ...updates,
  };
  const updatedList = [...all];
  updatedList[index] = updatedItem;
  saveServiceVideos(updatedList);
  return updatedItem;
};

/**
 * Delete a service video
 */
export const deleteServiceVideo = (id: string): boolean => {
  const all = getServiceVideos();
  const filtered = all.filter((v) => v.id !== id);
  if (filtered.length === all.length) return false;
  saveServiceVideos(filtered);
  return true;
};

/**
 * Toggle enable/disable status
 */
export const toggleServiceVideo = (id: string): boolean => {
  const all = getServiceVideos();
  const index = all.findIndex((v) => v.id === id);
  if (index === -1) return false;
  all[index].active = !all[index].active;
  saveServiceVideos([...all]);
  return all[index].active;
};

/**
 * Reset all service videos to the official default presets
 */
export const resetServiceVideosToDefault = (): ServiceVideoItem[] => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(SERVICE_VIDEOS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(SERVICE_VIDEOS_UPDATE_EVENT, { detail: DEFAULT_SERVICE_VIDEOS }));
  }
  return DEFAULT_SERVICE_VIDEOS;
};

/**
 * Fetches service videos from server persistent repository
 */
export async function fetchServiceVideosFromServer(): Promise<ServiceVideoItem[]> {
  try {
    const res = await fetch('/api/content/service-videos');
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.videos) && data.videos.length > 0) {
        saveServiceVideos(data.videos);
        return data.videos;
      }
    }
  } catch (err) {
    // Graceful fallback
  }
  return getServiceVideos();
}
