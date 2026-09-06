// Centralized Editable Offer & Discount Configuration for YOUMATTERS
// Synchronized directly with the Dynamic Discount Engine (src/config/discountConfig.ts)
// Single source of truth: Owner/Admin configuration in discountConfig.ts

import {
  getDiscountSettings,
  saveDiscountSettings,
  updateDiscountSettingsOnServer,
  calculateDynamicDiscount,
  isOfferActive as isDiscountOfferActive,
  formatIndianCurrency,
} from './discountConfig';
import { DiscountSettings } from '../types';

export interface OfferConfig {
  OFFER_END_DATE: string; // ISO string e.g. '2026-09-30T23:59:59.000Z'
  OFFER_TYPE: 'percentage' | 'fixed';
  OFFER_VALUE: number; // Configured dynamically by owner (e.g. 5, 15, 20, 25, 5000, 10000)
  OFFER_CODE: string;
  OFFER_ENABLED: boolean;
  OFFER_ELIGIBLE_PLANS: string[];
  OFFER_TITLE: string;
  OFFER_SUBTITLE: string;
  OFFER_DESCRIPTION: string;
  OFFER_BENEFITS: string[];
}

export const DEFAULT_OFFER_CONFIG: OfferConfig = {
  OFFER_END_DATE: '2027-12-31T23:59:59.000Z',
  OFFER_TYPE: 'percentage',
  OFFER_VALUE: 20,
  OFFER_CODE: 'YOUMATTERS20',
  OFFER_ENABLED: true,
  OFFER_ELIGIBLE_PLANS: ['all', 'welcome', 'saga', 'pro-max', 'basic-website', 'business-website', 'ecommerce-website'],
  OFFER_TITLE: 'EXECUTIVE PARTNERSHIP ALLOCATION',
  OFFER_SUBTITLE: 'Automatic allocation discount deducted across all eligible digital flagship tiers.',
  OFFER_DESCRIPTION: 'Direct senior creative strategist & engineering partner allocation across all 6 plans: Marketing (WELCOME ₹39,999, SAGA ₹49,999, PRO ₹59,999) and Websites (BASIC ₹30,000, BUSINESS ₹45,000, E-COMMERCE ₹60,000).',
  OFFER_BENEFITS: [
    'Priority Sprint Queue & Guaranteed 48-Hour Onboarding Window',
    'Direct Creative Direction from Founder & Senior Strategists',
    'Dynamic allocation discount applicable across all Marketing & Website tiers',
    'Complimentary Brand Architecture & Conversion Funnel Audit',
  ],
};

export const STORAGE_KEYS = {
  OFFER_CONFIG: 'youmatters_offer_config',
  OFFER_CLAIMED: 'youmatters_offer_claimed',
};

export function getOfferConfig(): OfferConfig {
  const settings = getDiscountSettings();

  const discountText =
    settings.discountType === 'percentage'
      ? `${settings.discountValue}% Allocation Discount`
      : `${formatIndianCurrency(settings.discountValue)} Allocation Discount`;

  return {
    OFFER_END_DATE: settings.validUntil
      ? `${settings.validUntil}T23:59:59.000Z`
      : '2027-12-31T23:59:59.000Z',
    OFFER_TYPE: settings.discountType,
    OFFER_VALUE: settings.discountValue,
    OFFER_CODE: settings.code,
    OFFER_ENABLED: settings.enabled,
    OFFER_ELIGIBLE_PLANS: settings.eligiblePlans,
    OFFER_TITLE: settings.offerTitle || 'EXECUTIVE PARTNERSHIP ALLOCATION',
    OFFER_SUBTITLE:
      settings.offerSubtitle ||
      'Automatic allocation discount deducted across all eligible digital flagship tiers.',
    OFFER_DESCRIPTION:
      settings.offerDescription ||
      'Direct senior creative strategist & engineering partner allocation across all 6 plans: Marketing (WELCOME ₹39,999, SAGA ₹49,999, PRO ₹59,999) and Websites (BASIC ₹30,000, BUSINESS ₹45,000, E-COMMERCE ₹60,000).',
    OFFER_BENEFITS: settings.offerBenefits || [
      'Priority Sprint Queue & Guaranteed 48-Hour Onboarding Window',
      'Direct Creative Direction from Founder & Senior Strategists',
      `${discountText} applicable across all 6 Marketing & Website tiers`,
      'Complimentary Brand Architecture & Conversion Funnel Audit',
    ],
  };
}

export function saveOfferConfig(newConfig: Partial<OfferConfig>): OfferConfig {
  const currentSettings = getDiscountSettings();

  const updatedSettings: DiscountSettings = {
    ...currentSettings,
    ...(newConfig.OFFER_ENABLED !== undefined ? { enabled: newConfig.OFFER_ENABLED } : {}),
    ...(newConfig.OFFER_TYPE ? { discountType: newConfig.OFFER_TYPE } : {}),
    ...(newConfig.OFFER_VALUE !== undefined ? { discountValue: Number(newConfig.OFFER_VALUE) } : {}),
    ...(newConfig.OFFER_CODE ? { code: newConfig.OFFER_CODE.trim().toUpperCase() } : {}),
    ...(newConfig.OFFER_END_DATE ? { validUntil: newConfig.OFFER_END_DATE.slice(0, 10) } : {}),
    ...(newConfig.OFFER_ELIGIBLE_PLANS ? { eligiblePlans: newConfig.OFFER_ELIGIBLE_PLANS } : {}),
    ...(newConfig.OFFER_TITLE ? { offerTitle: newConfig.OFFER_TITLE } : {}),
    ...(newConfig.OFFER_SUBTITLE ? { offerSubtitle: newConfig.OFFER_SUBTITLE } : {}),
    ...(newConfig.OFFER_DESCRIPTION ? { offerDescription: newConfig.OFFER_DESCRIPTION } : {}),
    ...(newConfig.OFFER_BENEFITS ? { offerBenefits: newConfig.OFFER_BENEFITS } : {}),
  };

  saveDiscountSettings(updatedSettings);
  updateDiscountSettingsOnServer(updatedSettings);

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEYS.OFFER_CONFIG, JSON.stringify(newConfig));
      window.dispatchEvent(new CustomEvent('youmatters-offer-update', { detail: newConfig }));
    } catch {
      // ignore
    }
  }

  return getOfferConfig();
}

export function isOfferActive(config?: OfferConfig): boolean {
  if (config) {
    if (!config.OFFER_ENABLED) return false;
    const target = new Date(config.OFFER_END_DATE).getTime();
    const now = new Date().getTime();
    return !isNaN(target) && now < target;
  }
  return isDiscountOfferActive();
}

export function isOfferClaimed(): boolean {
  if (typeof window === 'undefined') return false;
  const hasParam =
    window.location.search.includes('offer=active') ||
    window.location.search.includes('claim=true');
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
  currencySymbol: string = '₹',
  currencyCode: string = 'INR',
  _config?: OfferConfig
): DiscountCalculation {
  const result = calculateDynamicDiscount(planId, rawPrice, currencySymbol, currencyCode);

  const discountPercentage =
    result.originalPrice > 0 ? Math.round((result.discountAmount / result.originalPrice) * 100) : 0;

  return {
    originalPrice: result.originalPrice,
    discountAmount: result.discountAmount,
    finalPrice: result.finalPrice,
    discountPercentage,
    formattedOriginal: result.formattedOriginal,
    formattedDiscount: result.formattedDiscount,
    formattedFinal: result.formattedFinal,
    isEligible: result.isEligible,
    isActive: result.isActive,
    hasDiscount: result.hasDiscount,
  };
}

export const calculateDiscount = calculatePlanDiscount;
