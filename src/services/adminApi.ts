// YOUMATTERS Admin and CMS API Client
// Handles authentication, cookie credentials, and server communication

export interface AdminUser {
  username: string;
  role: string;
}

export interface SessionStatus {
  authenticated: boolean;
  user?: AdminUser;
  expiresAt?: number;
}

// Global token cache in memory & sessionStorage for resilient iframe / cross-origin preview support
let cachedSessionToken: string | null = null;
try {
  if (typeof window !== 'undefined' && window.sessionStorage) {
    cachedSessionToken = window.sessionStorage.getItem('ym_admin_session_token');
  }
} catch (e) {
  // Graceful fallback
}

// Global helper for fetch with credentials
async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string }> {
  try {
    const authHeaders: Record<string, string> = {};
    if (cachedSessionToken) {
      authHeaders['Authorization'] = `Bearer ${cachedSessionToken}`;
      authHeaders['x-admin-token'] = cachedSessionToken;
    }

    const res = await fetch(endpoint, {
      ...options,
      credentials: 'include', // Ensures HttpOnly cookie is included
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
        ...options.headers,
      },
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return {
        success: false,
        error: (data && data.error) || `Request failed with status ${res.status}`,
      };
    }

    return {
      success: true,
      data,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Network error occurred.',
    };
  }
}

export const adminApi = {
  // Authentication
  async login(username: string, password: string): Promise<{ success: boolean; user?: AdminUser; error?: string }> {
    const res = await apiRequest<{ success: boolean; token?: string; user?: AdminUser; error?: string }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    if (!res.success) {
      return { success: false, error: res.error };
    }

    if (res.data?.token) {
      cachedSessionToken = res.data.token;
      try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
          window.sessionStorage.setItem('ym_admin_session_token', res.data.token);
        }
      } catch (e) {
        // Safe fallback
      }
    }

    return { success: true, user: res.data?.user };
  },

  async checkSession(): Promise<SessionStatus> {
    const res = await apiRequest<SessionStatus>('/api/admin/session', {
      method: 'GET',
    });
    if (res.success && res.data?.authenticated) {
      return res.data;
    }
    return { authenticated: false };
  },

  async logout(): Promise<boolean> {
    const res = await apiRequest('/api/admin/logout', {
      method: 'POST',
    });
    cachedSessionToken = null;
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.removeItem('ym_admin_session_token');
      }
    } catch (e) {
      // Safe fallback
    }
    return res.success;
  },

  // Public Content Fetching
  async getAllContent() {
    return apiRequest('/api/content/all');
  },

  async getDiscountsConfig() {
    return apiRequest('/api/discounts/config');
  },

  // Owner Protected CMS Operations
  async updateDiscounts(config: any) {
    return apiRequest('/api/admin/discounts/config', {
      method: 'POST',
      body: JSON.stringify(config),
    });
  },

  async enableDiscount() {
    return apiRequest('/api/admin/discounts/enable', {
      method: 'POST',
    });
  },

  async disableDiscount() {
    return apiRequest('/api/admin/discounts/disable', {
      method: 'POST',
    });
  },

  async resetDiscount() {
    return apiRequest('/api/admin/discounts/reset', {
      method: 'POST',
    });
  },

  async updatePricing(pricing: any) {
    return apiRequest('/api/admin/pricing', {
      method: 'POST',
      body: JSON.stringify(pricing),
    });
  },

  async saveServiceVideo(video: any) {
    return apiRequest('/api/admin/service-videos', {
      method: 'POST',
      body: JSON.stringify(video),
    });
  },

  async deleteServiceVideo(id: string) {
    return apiRequest(`/api/admin/service-videos/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  async reorderServiceVideos(videos: any[]) {
    return apiRequest('/api/admin/service-videos/reorder', {
      method: 'POST',
      body: JSON.stringify({ videos }),
    });
  },

  async saveVideoTestimonial(item: any) {
    return apiRequest('/api/admin/video-testimonials', {
      method: 'POST',
      body: JSON.stringify(item),
    });
  },

  async deleteVideoTestimonial(id: string) {
    return apiRequest(`/api/admin/video-testimonials/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  async updateFounder(founder: any) {
    return apiRequest('/api/admin/founder', {
      method: 'POST',
      body: JSON.stringify(founder),
    });
  },

  async updateBusinessInfo(businessInfo: any) {
    return apiRequest('/api/admin/business-info', {
      method: 'POST',
      body: JSON.stringify(businessInfo),
    });
  },

  async updateSocialLinks(socials: any) {
    return apiRequest('/api/admin/social-links', {
      method: 'POST',
      body: JSON.stringify(socials),
    });
  },

  async updateWebsiteContent(content: any) {
    return apiRequest('/api/admin/website-content', {
      method: 'POST',
      body: JSON.stringify(content),
    });
  },

  async uploadMedia(base64Data: string, fileName?: string) {
    return apiRequest('/api/admin/upload-media', {
      method: 'POST',
      body: JSON.stringify({ base64Data, fileName }),
    });
  },
};
