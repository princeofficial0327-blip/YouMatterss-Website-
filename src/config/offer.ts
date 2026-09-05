// Centralized Editable Offer & Discount Configuration for YOUMATTERS
// This connects directly to the HURRY UP countdown and /pricing discount calculation

export interface OfferConfig {
  OFFER_END_DATE: string; // ISO string e.g. '2026-09-30T23:59:59.000Z'
  OFFER_TYPE: 'percentage' | 'fixed'; // 'percentage' (e.g. 10%) or 'fixed' (e.g. 5000)
  OFFER_VALUE: number; // 10 for 10%, or 5000 for ₹5000
  OFFER_CODE: string; // e.g. 'YOUMATTERS10'
  OFFER_ENABLED: boolean;
  OFFER_ELIGIBLE_PLANS: string[]; // List of plan IDs eligible for this offer
  OFFER_TITLE: string;
  OFFER_SUBTITLE: string;
  OFFER_DESCRIPTION: string;
  OFFER_BENEFITS: string[];
}

export const STORAGE_KEYS = {
  OFFER_CONFIG: 'youmatters_offer_config',
  OFFER_CLAIMED: 'youmatters_offer_claimed',
};

// Default initial configuration — fully editable by website owner
export const DEFAULT_OFFER_CONFIG: OfferConfig = {
  // Configured well into the future relative to current time (2026-09-05)
  OFFER_END_DATE: '2026-09-30T23:59:59.000Z',
  OFFER_TYPE: 'percentage',
  OFFER_VALUE: 10, // 10% discount
  OFFER_CODE: 'YOUMATTERS10',
  OFFER_ENABLED: true,
  OFFER_ELIGIBLE_PLANS: ['welcome', 'saga', 'pro-max', 'pro', 'basic-website', 'business-website', 'ecommerce-website'],
  OFFER_TITLE: 'EXECUTIVE PARTNERSHIP ALLOCATION',
  OFFER_SUBTITLE: 'Automatic allocation discount deducted across all eligible digital flagship tiers.',
  OFFER_DESCRIPTION: 'Direct senior creative strategist & engineering partner allocation across all 6 plans: Marketing (WELCOME ₹39,999, SAGA ₹49,999, PRO ₹59,999) and Websites (BASIC ₹30,000, BUSINESS ₹45,000, E-COMMERCE ₹60,000).',
  OFFER_BENEFITS: [
    'Priority Sprint Queue & Guaranteed 48-Hour Onboarding Window',
    'Direct Creative Direction from Founder & Senior Strategists',
    '10% Allocation Discount applicable across all 6 Marketing & Website tiers',
    'Complimentary Brand Architecture & Conversion Funnel Audit',
  ],
};

export function getOfferConfig(): OfferConfig {
  if (typeof window === 'undefined') return DEFAULT_OFFER_CONFIG;
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.OFFER_CONFIG);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...DEFAULT_OFFER_CONFIG, ...parsed };
    }
  } catch (e) {
    // fallback
  }
  return DEFAULT_OFFER_CONFIG;
}

export function saveOfferConfig(newConfig: Partial<OfferConfig>): OfferConfig {
  const current = getOfferConfig();
  const updated = { ...current, ...newConfig };
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEYS.OFFER_CONFIG, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('youmatters-offer-update', { detail: updated }));
    } catch (e) {
      // ignore
    }
  }
  return updated;
}

export function isOfferActive(config: OfferConfig = getOfferConfig()): boolean {
  if (!config.OFFER_ENABLED) return false;
  const target = new Date(config.OFFER_END_DATE).getTime();
  const now = new Date().getTime();
  return !isNaN(target) && now < target;
}

export function isOfferClaimed(): boolean {
  if (typeof window === 'undefined') return false;
  // If claimed in this session or URL has ?offer=active
  const hasParam = window.location.search.includes('offer=active') || window.location.search.includes('claim=true');
  const stored = sessionStorage.getItem(STORAGE_KEYS.OFFER_CLAIMED) === 'true';
  return hasParam || stored;
}

export function claimOffer(): void {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(STORAGE_KEYS.OFFER_CLAIMED, 'true');
    window.dispatchEvent(new CustomEvent('youmatters-offer-claimed'));
  }
}

export interface DiscountCalculation {
  originalPrice: number;
  discountAmount: number;
  finalPrice: number;
  discountPercentage: number;
  formattedOriginal: string;
  formattedDiscount: string;
  formattedFinal: string;
  isEligible: boolean;
  isActive: boolean;
  hasDiscount: boolean;
}

export function calculatePlanDiscount(
  planId: string,
  rawPrice: number,
  currencySymbol: string = '',
  currencyCode: string = 'INR',
  config: OfferConfig = getOfferConfig()
): DiscountCalculation {
  const active = isOfferActive(config);
  const eligible = active && (config.OFFER_ELIGIBLE_PLANS.includes(planId) || config.OFFER_ELIGIBLE_PLANS.includes('all'));

  let discountAmount = 0;
  let discountPercentage = 0;

  if (eligible) {
    if (config.OFFER_TYPE === 'percentage') {
      discountPercentage = config.OFFER_VALUE;
      discountAmount = Math.round((rawPrice * config.OFFER_VALUE) / 100);
    } else {
      // Fixed discount
      if (currencyCode === 'INR') {
        discountAmount = Math.min(rawPrice * 0.5, config.OFFER_VALUE);
      } else {
        // scale fixed INR discount proportionally (~1.2% in USD)
        const scale = rawPrice / 49999;
        discountAmount = Math.round(Math.min(rawPrice * 0.5, config.OFFER_VALUE * scale));
      }
      discountPercentage = Math.round((discountAmount / rawPrice) * 100);
    }
  }

  const finalPrice = Math.max(0, rawPrice - discountAmount);

  const format = (amt: number) => {
    if (currencyCode === 'INR') {
      return `${currencySymbol}${amt.toLocaleString('en-IN')}`;
    }
    if (currencyCode === 'AED') {
      return `${currencySymbol} ${amt.toLocaleString()}`;
    }
    return `${currencySymbol}${amt.toLocaleString()}`;
  };

  return {
    originalPrice: rawPrice,
    discountAmount,
    finalPrice,
    discountPercentage,
    formattedOriginal: format(rawPrice),
    formattedDiscount: format(discountAmount),
    formattedFinal: format(finalPrice),
    isEligible: eligible,
    isActive: active,
    hasDiscount: eligible && discountAmount > 0,
  };
}

export const calculateDiscount = calculatePlanDiscount;
