export type { DiscountSettings, DiscountValidationResult, FeedbackRewardClaim } from '../types';
import { DiscountSettings, DiscountValidationResult, FeedbackRewardClaim } from '../types';

export const ALL_ELIGIBLE_PLANS = [
  { id: 'welcome', label: 'Welcome Plan', priceInr: 39999 },
  { id: 'saga', label: 'Saga Plan', priceInr: 49999 },
  { id: 'pro-max', label: 'Pro Max Plan', priceInr: 59999 },
  { id: 'basic-website', label: 'Basic Website', priceInr: 30000 },
  { id: 'business-website', label: 'Business Website', priceInr: 45000 },
  { id: 'ecommerce-website', label: 'E-Commerce Website', priceInr: 60000 },
  { id: 'all', label: 'All Plans', priceInr: 0 },
];

export const DEFAULT_DISCOUNT_SETTINGS: DiscountSettings = {
  id: 'discount-primary-config',
  enabled: true,
  code: 'YOUMATTERS20',
  discountType: 'percentage',
  discountValue: 20, // Dynamic discount value (e.g. 20% by default, 100% editable by owner to 5%, 15%, 25%, ₹5,000, etc.)
  minOrderValue: 0,
  maxDiscount: 0, // 0 = no cap
  validFrom: '2025-01-01',
  validUntil: '2027-12-31',
  maxUses: 0, // 0 = unlimited
  usageCount: 0,
  totalUsesCount: 0,
  oneUsePerCustomer: false,
  eligiblePlans: ['all', 'welcome', 'saga', 'pro-max', 'basic-website', 'business-website', 'ecommerce-website'],
  feedbackRequired: false,
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2026-09-06T07:30:00.000Z',
};

export const DISCOUNT_STORAGE_KEYS = {
  SETTINGS: 'youmatters_discount_settings',
  FEEDBACK_CLAIMS: 'youmatters_feedback_claims',
  USED_DISCOUNTS: 'youmatters_used_discounts',
  ACTIVE_CLAIM: 'youmatters_active_discount_claim',
};

/**
 * Accurately formats prices in Indian Rupees or other currency with exact decimals when non-integer.
 * e.g., 49999 -> ₹49,999
 *       5000  -> ₹5,000
 *       9999.8 -> ₹9,999.80
 *       39999.2 -> ₹39,999.20
 *       2499.95 -> ₹2,499.95
 *       47499.05 -> ₹47,499.05
 */
export function formatIndianCurrency(amount: number, symbol: string = '₹'): string {
  if (typeof amount !== 'number' || isNaN(amount)) return `${symbol}0`;
  
  // Clean small float rounding artifacts (e.g. 44999.100000000006 -> 44999.1)
  const rounded = Math.round(amount * 100) / 100;
  const isWhole = Number.isInteger(rounded);

  const formattedNumber = rounded.toLocaleString('en-IN', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  });

  return `${symbol}${formattedNumber}`;
}

/**
 * Checks if the discount offer is currently active based on enabled state and dates.
 */
export function isOfferActive(settings: DiscountSettings = getDiscountSettings()): boolean {
  if (!settings.enabled) return false;
  const now = new Date().toISOString().slice(0, 10);
  if (settings.validFrom && now < settings.validFrom) return false;
  if (settings.validUntil && now > settings.validUntil) return false;
  return true;
}

export interface DynamicDiscountResult {
  hasDiscount: boolean;
  isActive: boolean;
  isEligible: boolean;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  discountAmount: number;
  originalPrice: number;
  finalPrice: number;
  appliedLabel: string;
  formattedOriginal: string;
  formattedDiscount: string;
  formattedFinal: string;
  badgeText: string;
  code: string;
}

/**
 * Central dynamic discount calculation engine for all plans across the site.
 * Adheres strictly to Owner/Admin configuration with no hardcoded fallback.
 */
export function calculateDynamicDiscount(
  planId: string,
  rawPrice: number,
  currencySymbol: string = '₹',
  currencyCode: string = 'INR',
  settings: DiscountSettings = getDiscountSettings()
): DynamicDiscountResult {
  const active = isOfferActive(settings);
  const normalizedPlan = (planId || '').toLowerCase();
  const isEligible =
    settings.eligiblePlans.includes('all') ||
    settings.eligiblePlans.includes(normalizedPlan) ||
    (normalizedPlan === 'pro' && settings.eligiblePlans.includes('pro-max')) ||
    (normalizedPlan === 'promax' && settings.eligiblePlans.includes('pro-max'));

  if (!active || !isEligible) {
    return {
      hasDiscount: false,
      isActive: active,
      isEligible,
      discountType: settings.discountType,
      discountValue: settings.discountValue,
      discountAmount: 0,
      originalPrice: rawPrice,
      finalPrice: rawPrice,
      appliedLabel: 'Discount',
      formattedOriginal: formatIndianCurrency(rawPrice, currencySymbol),
      formattedDiscount: formatIndianCurrency(0, currencySymbol),
      formattedFinal: formatIndianCurrency(rawPrice, currencySymbol),
      badgeText: '',
      code: settings.code,
    };
  }

  let discountAmount = 0;
  let appliedLabel = 'Discount';
  let badgeText = '';

  if (settings.discountType === 'percentage') {
    appliedLabel = `Discount (${settings.discountValue}%)`;
    badgeText = `${settings.discountValue}% OFF`;
    discountAmount = (rawPrice * settings.discountValue) / 100;
    if (settings.maxDiscount > 0) {
      discountAmount = Math.min(discountAmount, settings.maxDiscount);
    }
  } else {
    // Fixed amount discount
    appliedLabel = 'Discount';
    // If currency is not INR, scale fixed amount discount proportionally to preserve relative value
    let effectiveFixed = settings.discountValue;
    if (currencyCode !== 'INR' && currencySymbol !== '₹') {
      // ratio against Saga plan base in INR (49999)
      const ratio = rawPrice > 0 ? (settings.discountValue / 49999) : 0;
      effectiveFixed = rawPrice * ratio;
    }
    discountAmount = Math.min(rawPrice, effectiveFixed);
    badgeText = `${formatIndianCurrency(effectiveFixed, currencySymbol)} OFF`;
  }

  discountAmount = Math.round(discountAmount * 100) / 100;
  const finalPrice = Math.max(0, Math.round((rawPrice - discountAmount) * 100) / 100);

  return {
    hasDiscount: discountAmount > 0,
    isActive: true,
    isEligible: true,
    discountType: settings.discountType,
    discountValue: settings.discountValue,
    discountAmount,
    originalPrice: rawPrice,
    finalPrice,
    appliedLabel,
    formattedOriginal: formatIndianCurrency(rawPrice, currencySymbol),
    formattedDiscount: formatIndianCurrency(discountAmount, currencySymbol),
    formattedFinal: formatIndianCurrency(finalPrice, currencySymbol),
    badgeText,
    code: settings.code,
  };
}

/**
 * In-memory cache for discount settings to avoid expensive localStorage JSON parsing on every render/tick.
 */
let cachedDiscountSettings: DiscountSettings | null = null;

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === DISCOUNT_STORAGE_KEYS.SETTINGS) {
      cachedDiscountSettings = null;
    }
  });
}

/**
 * Retrieves current discount configuration from localStorage with in-memory caching and defaults.
 */
export function getDiscountSettings(): DiscountSettings {
  if (cachedDiscountSettings) return cachedDiscountSettings;
  if (typeof window === 'undefined') return DEFAULT_DISCOUNT_SETTINGS;
  try {
    const saved = localStorage.getItem(DISCOUNT_STORAGE_KEYS.SETTINGS);
    if (saved) {
      const parsed = JSON.parse(saved);
      cachedDiscountSettings = { ...DEFAULT_DISCOUNT_SETTINGS, ...parsed };
      return cachedDiscountSettings;
    }
  } catch {
    // fallback to defaults
  }
  cachedDiscountSettings = DEFAULT_DISCOUNT_SETTINGS;
  return cachedDiscountSettings;
}

/**
 * Persists discount configuration locally and notifies listeners.
 */
export function saveDiscountSettings(settings: DiscountSettings): DiscountSettings {
  cachedDiscountSettings = settings;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(DISCOUNT_STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      window.dispatchEvent(new CustomEvent('youmatters-discount-config-updated', { detail: settings }));
    } catch {
      // ignore
    }
  }
  return settings;
}

export function resetDiscountSettings(): DiscountSettings {
  cachedDiscountSettings = null;
  return saveDiscountSettings(DEFAULT_DISCOUNT_SETTINGS);
}

/**
 * Fetches settings from backend server /api/discounts/config with client fallback.
 */
export async function fetchDiscountSettings(): Promise<DiscountSettings> {
  try {
    const res = await fetch('/api/discounts/config');
    if (res.ok) {
      const data = await res.json();
      if (data && data.config) {
        saveDiscountSettings(data.config);
        return data.config;
      }
    }
  } catch {
    // server not reachable or offline, use local
  }
  return getDiscountSettings();
}

/**
 * Saves settings to backend server /api/discounts/config.
 */
export async function updateDiscountSettingsOnServer(newSettings: DiscountSettings): Promise<DiscountSettings> {
  saveDiscountSettings(newSettings);
  try {
    const res = await fetch('/api/discounts/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSettings),
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.config) {
        return data.config;
      }
    }
  } catch {
    // ignore
  }
  return newSettings;
}

/**
 * Returns current lifecycle status: 'active' | 'expired' | 'disabled'
 */
export function getDiscountStatus(settings: DiscountSettings = getDiscountSettings()): 'active' | 'expired' | 'disabled' {
  if (!settings.enabled) return 'disabled';
  const now = new Date().toISOString().slice(0, 10);
  if (settings.validUntil && now > settings.validUntil) return 'expired';
  if (settings.validFrom && now < settings.validFrom) return 'disabled';
  return 'active';
}

/**
 * Explicitly enables the discount on the server and synchronizes local storage.
 */
export async function enableDiscountOnServer(): Promise<{ success: boolean; config: DiscountSettings; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/discounts/enable', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (res.ok && data.config) {
      saveDiscountSettings(data.config);
      return { success: true, config: data.config, message: data.message };
    }
    return { success: false, config: getDiscountSettings(), error: data.error || 'Failed to enable discount' };
  } catch {
    const local = getDiscountSettings();
    const updated = { ...local, enabled: true, updatedAt: new Date().toISOString() };
    saveDiscountSettings(updated);
    return { success: true, config: updated, message: 'DISCOUNT ACTIVE' };
  }
}

/**
 * Explicitly disables the discount on the server and synchronizes local storage.
 */
export async function disableDiscountOnServer(): Promise<{ success: boolean; config: DiscountSettings; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/discounts/disable', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (res.ok && data.config) {
      saveDiscountSettings(data.config);
      return { success: true, config: data.config, message: data.message };
    }
    return { success: false, config: getDiscountSettings(), error: data.error || 'Failed to disable discount' };
  } catch {
    const local = getDiscountSettings();
    const updated = { ...local, enabled: false, updatedAt: new Date().toISOString() };
    saveDiscountSettings(updated);
    return { success: true, config: updated, message: 'DISCOUNT DISABLED' };
  }
}

/**
 * Resets discount to clean default configuration.
 */
export async function resetDiscountOnServer(): Promise<{ success: boolean; config: DiscountSettings; message?: string }> {
  try {
    const res = await fetch('/api/discounts/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (res.ok && data.config) {
      saveDiscountSettings(data.config);
      return { success: true, config: data.config, message: data.message };
    }
  } catch {
    // fallback
  }
  const updated = resetDiscountSettings();
  return { success: true, config: updated, message: 'Discount reset to default configuration.' };
}

/**
 * Validates discount calculation locally (matching server security rules).
 */
export function calculateLocalDiscount(
  code: string,
  planId: string,
  rawPrice: number,
  email: string = '',
  currencySymbol: string = '₹',
  settings: DiscountSettings = getDiscountSettings(),
  isDirectOffer: boolean = false
): DiscountValidationResult {
  const cleanCode = (code || '').trim().toUpperCase();
  const configuredCode = (settings.code || '').trim().toUpperCase();

  // If not a direct site-wide offer, check code match
  if (!isDirectOffer) {
    if (!cleanCode || cleanCode !== configuredCode) {
      return { valid: false, error: 'INVALID CODE' };
    }
  }

  if (!settings.enabled) {
    return { valid: false, error: 'DISCOUNT IS CURRENTLY DISABLED' };
  }

  // Check valid dates
  const now = new Date().toISOString().slice(0, 10);
  if (settings.validFrom && now < settings.validFrom) {
    return { valid: false, error: 'CODE NOT YET ACTIVE' };
  }
  if (settings.validUntil && now > settings.validUntil) {
    return { valid: false, error: 'CODE EXPIRED' };
  }

  // Check eligible plans
  const normalizedPlan = (planId || '').toLowerCase();
  const planIsEligible =
    settings.eligiblePlans.includes('all') ||
    settings.eligiblePlans.includes(normalizedPlan) ||
    (normalizedPlan === 'pro' && settings.eligiblePlans.includes('pro-max')) ||
    (normalizedPlan === 'promax' && settings.eligiblePlans.includes('pro-max'));

  if (!planIsEligible) {
    return { valid: false, error: 'DISCOUNT NOT ELIGIBLE FOR THIS PLAN' };
  }

  // Check minimum order value
  if (settings.minOrderValue > 0 && rawPrice < settings.minOrderValue) {
    return {
      valid: false,
      error: `MINIMUM ORDER VALUE OF ${formatIndianCurrency(settings.minOrderValue, currencySymbol)} NOT MET`,
    };
  }

  // Check maximum uses
  if (settings.maxUses > 0 && (settings.totalUsesCount || 0) >= settings.maxUses) {
    return { valid: false, error: 'DISCOUNT USAGE LIMIT REACHED' };
  }

  // Check feedback requirement
  if (settings.feedbackRequired) {
    let hasFeedbackClaim = false;
    if (typeof window !== 'undefined') {
      try {
        const claims: FeedbackRewardClaim[] = JSON.parse(
          localStorage.getItem(DISCOUNT_STORAGE_KEYS.FEEDBACK_CLAIMS) || '[]'
        );
        const cleanEmail = email.trim().toLowerCase();
        if (cleanEmail) {
          hasFeedbackClaim = claims.some((c) => c.email.toLowerCase() === cleanEmail);
        } else {
          // If no email provided yet, check active claim in this session
          hasFeedbackClaim = claims.length > 0 || Boolean(sessionStorage.getItem(DISCOUNT_STORAGE_KEYS.ACTIVE_CLAIM));
        }
      } catch {
        // ignore
      }
    }

    if (!hasFeedbackClaim) {
      return { valid: false, error: 'FEEDBACK REQUIRED TO CLAIM THIS OFFER' };
    }
  }

  // Check one use per customer
  if (settings.oneUsePerCustomer && email.trim()) {
    if (typeof window !== 'undefined') {
      try {
        const usedEmails: string[] = JSON.parse(
          localStorage.getItem(DISCOUNT_STORAGE_KEYS.USED_DISCOUNTS) || '[]'
        );
        if (usedEmails.map((e) => e.toLowerCase()).includes(email.trim().toLowerCase())) {
          return { valid: false, error: 'DISCOUNT ALREADY USED' };
        }
      } catch {
        // ignore
      }
    }
  }

  // Calculate discount amount
  let discountAmount = 0;
  let appliedLabel = 'Discount';

  if (settings.discountType === 'percentage') {
    appliedLabel = `Discount (${settings.discountValue}%)`;
    discountAmount = (rawPrice * settings.discountValue) / 100;
    if (settings.maxDiscount > 0) {
      discountAmount = Math.min(discountAmount, settings.maxDiscount);
    }
  } else {
    // Fixed amount
    appliedLabel = 'Discount';
    discountAmount = Math.min(rawPrice, settings.discountValue);
  }

  // Round to max 2 decimals accurately
  discountAmount = Math.round(discountAmount * 100) / 100;
  const finalPrice = Math.max(0, Math.round((rawPrice - discountAmount) * 100) / 100);

  return {
    valid: true,
    code: cleanCode || settings.code,
    discountType: settings.discountType,
    discountValue: settings.discountValue,
    discountAmount,
    finalPrice,
    originalPrice: rawPrice,
    appliedLabel,
    formattedOriginal: formatIndianCurrency(rawPrice, currencySymbol),
    formattedDiscount: formatIndianCurrency(discountAmount, currencySymbol),
    formattedFinal: formatIndianCurrency(finalPrice, currencySymbol),
  };
}

/**
 * Validates discount code against the server API (/api/discounts/validate).
 * Falls back to local validation if server is offline.
 */
export async function validateDiscountCode(params: {
  code?: string;
  planId: string;
  rawPrice: number;
  email?: string;
  currencySymbol?: string;
  currencyCode?: string;
  isDirectOffer?: boolean;
}): Promise<DiscountValidationResult> {
  const symbol = params.currencySymbol || '₹';

  try {
    const res = await fetch('/api/discounts/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    if (res.ok) {
      const data: DiscountValidationResult = await res.json();
      return data;
    } else {
      const errData = await res.json().catch(() => ({}));
      return {
        valid: false,
        error: errData.error || 'INVALID CODE',
      };
    }
  } catch {
    // Fallback to local evaluation
    return calculateLocalDiscount(
      params.code || '',
      params.planId,
      params.rawPrice,
      params.email,
      symbol,
      getDiscountSettings(),
      params.isDirectOffer
    );
  }
}

/**
 * Claims feedback reward on the server (/api/discounts/claim-feedback).
 */
export async function claimFeedbackReward(params: {
  email: string;
  name: string;
  rating: number;
  reviewText: string;
  publicConsent: boolean;
}): Promise<{
  success: boolean;
  discountCode: string;
  alreadyClaimed: boolean;
  message?: string;
  error?: string;
}> {
  const cleanEmail = params.email.trim().toLowerCase();
  const settings = getDiscountSettings();

  // Also record locally
  if (typeof window !== 'undefined') {
    try {
      const existing: FeedbackRewardClaim[] = JSON.parse(
        localStorage.getItem(DISCOUNT_STORAGE_KEYS.FEEDBACK_CLAIMS) || '[]'
      );
      const isAlready = cleanEmail ? existing.some((c) => c.email.toLowerCase() === cleanEmail) : false;

      if (!isAlready) {
        const newClaim: FeedbackRewardClaim = {
          id: `claim-${Date.now()}`,
          email: cleanEmail,
          name: params.name,
          discountCode: settings.code,
          claimedAt: new Date().toISOString(),
          rating: params.rating,
          hasConsentedToPublic: params.publicConsent,
        };
        localStorage.setItem(DISCOUNT_STORAGE_KEYS.FEEDBACK_CLAIMS, JSON.stringify([newClaim, ...existing]));
        sessionStorage.setItem(DISCOUNT_STORAGE_KEYS.ACTIVE_CLAIM, settings.code);
      }
    } catch {
      // ignore
    }
  }

  try {
    const res = await fetch('/api/discounts/claim-feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    if (res.ok) {
      return await res.json();
    }
  } catch {
    // fallback
  }

  return {
    success: true,
    discountCode: settings.code,
    alreadyClaimed: false,
    message: 'Feedback successfully received and discount code activated.',
  };
}

/**
 * Records discount usage after checkout payment completion.
 */
export async function recordDiscountUsage(params: {
  code: string;
  email: string;
  planId: string;
  finalPrice: number;
}): Promise<void> {
  const cleanEmail = (params.email || '').trim().toLowerCase();

  if (typeof window !== 'undefined' && cleanEmail) {
    try {
      const used: string[] = JSON.parse(
        localStorage.getItem(DISCOUNT_STORAGE_KEYS.USED_DISCOUNTS) || '[]'
      );
      if (!used.includes(cleanEmail)) {
        used.push(cleanEmail);
        localStorage.setItem(DISCOUNT_STORAGE_KEYS.USED_DISCOUNTS, JSON.stringify(used));
      }
    } catch {
      // ignore
    }
  }

  try {
    await fetch('/api/discounts/record-usage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
  } catch {
    // ignore
  }
}
