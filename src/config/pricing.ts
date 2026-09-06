// Centralized Pricing Configuration for YOUMATTERS
// BASE COUNTRY IS INDIA (INR). Prices in INR are exact:
// Marketing Plans:
// - WELCOME PLAN:     ₹39,999
// - SAGA PLAN:        ₹49,999
// - PRO MAX PLAN:     ₹59,999
// Website Plans:
// - BASIC WEBSITE:    ₹30,000
// - BUSINESS WEBSITE: ₹45,000
// - E-COMMERCE WEBSITE: ₹60,000

export interface CountryPricingConfig {
  countryCode: string;
  countryName: string;
  flag: string;
  currency: string;
  symbol: string;
  // Explicit custom configured prices
  welcome: number;
  saga: number;
  proMax: number;
  basicWeb: number;
  businessWeb: number;
  ecommerceWeb: number;
  exchangeRateFromInr?: number; // fallback conversion multiplier
}

export const COUNTRIES_PRICING: Record<string, CountryPricingConfig> = {
  IN: {
    countryCode: 'IN',
    countryName: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    symbol: '₹',
    welcome: 39999,
    saga: 49999,
    proMax: 59999,
    basicWeb: 30000,
    businessWeb: 45000,
    ecommerceWeb: 60000,
  },
  US: {
    countryCode: 'US',
    countryName: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    symbol: '$',
    welcome: 549,
    saga: 699,
    proMax: 849,
    basicWeb: 429,
    businessWeb: 649,
    ecommerceWeb: 849,
    exchangeRateFromInr: 0.012,
  },
  GB: {
    countryCode: 'GB',
    countryName: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    symbol: '£',
    welcome: 449,
    saga: 569,
    proMax: 689,
    basicWeb: 349,
    businessWeb: 519,
    ecommerceWeb: 689,
    exchangeRateFromInr: 0.0094,
  },
  AE: {
    countryCode: 'AE',
    countryName: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    symbol: 'د.إ',
    welcome: 1999,
    saga: 2499,
    proMax: 2999,
    basicWeb: 1499,
    businessWeb: 2249,
    ecommerceWeb: 2999,
    exchangeRateFromInr: 0.044,
  },
  KW: {
    countryCode: 'KW',
    countryName: 'Kuwait',
    flag: '🇰🇼',
    currency: 'KWD',
    symbol: 'د.ك',
    welcome: 169,
    saga: 215,
    proMax: 260,
    basicWeb: 130,
    businessWeb: 199,
    ecommerceWeb: 260,
    exchangeRateFromInr: 0.0037,
  },
  EU: {
    countryCode: 'EU',
    countryName: 'Europe',
    flag: '🇪🇺',
    currency: 'EUR',
    symbol: '€',
    welcome: 499,
    saga: 649,
    proMax: 789,
    basicWeb: 399,
    businessWeb: 599,
    ecommerceWeb: 789,
    exchangeRateFromInr: 0.011,
  },
  CA: {
    countryCode: 'CA',
    countryName: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    symbol: 'CA$',
    welcome: 749,
    saga: 949,
    proMax: 1149,
    basicWeb: 579,
    businessWeb: 869,
    ecommerceWeb: 1149,
    exchangeRateFromInr: 0.016,
  },
  AU: {
    countryCode: 'AU',
    countryName: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    symbol: 'A$',
    welcome: 849,
    saga: 1089,
    proMax: 1299,
    basicWeb: 669,
    businessWeb: 999,
    ecommerceWeb: 1299,
    exchangeRateFromInr: 0.018,
  },
  SG: {
    countryCode: 'SG',
    countryName: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    symbol: 'S$',
    welcome: 750,
    saga: 960,
    proMax: 1160,
    basicWeb: 580,
    businessWeb: 870,
    ecommerceWeb: 1160,
    exchangeRateFromInr: 0.016,
  },
  JP: {
    countryCode: 'JP',
    countryName: 'Japan',
    flag: '🇯🇵',
    currency: 'JPY',
    symbol: '¥',
    welcome: 79999,
    saga: 99999,
    proMax: 119999,
    basicWeb: 59999,
    businessWeb: 89999,
    ecommerceWeb: 119999,
    exchangeRateFromInr: 1.8,
  },
};

export const DEFAULT_COUNTRY = 'IN';

export function formatPrice(amount: number, config: CountryPricingConfig): string {
  if (config.currency === 'INR') {
    return `${config.symbol}${amount.toLocaleString('en-IN')}`;
  }
  if (config.currency === 'AED') {
    return `${config.symbol} ${amount.toLocaleString()}`;
  }
  return `${config.symbol}${amount.toLocaleString()}`;
}

export function getPlanPrices(countryCode: string) {
  const config = COUNTRIES_PRICING[countryCode] || COUNTRIES_PRICING[DEFAULT_COUNTRY];
  return {
    config,
    welcome: {
      raw: config.welcome,
      formatted: formatPrice(config.welcome, config),
    },
    saga: {
      raw: config.saga,
      formatted: formatPrice(config.saga, config),
    },
    proMax: {
      raw: config.proMax,
      formatted: formatPrice(config.proMax, config),
    },
    basicWeb: {
      raw: config.basicWeb,
      formatted: formatPrice(config.basicWeb, config),
    },
    businessWeb: {
      raw: config.businessWeb,
      formatted: formatPrice(config.businessWeb, config),
    },
    ecommerceWeb: {
      raw: config.ecommerceWeb,
      formatted: formatPrice(config.ecommerceWeb, config),
    },
  };
}

export function getPlanDetailsById(planId: string, countryCode: string) {
  const prices = getPlanPrices(countryCode);
  switch (planId.toLowerCase()) {
    case 'welcome':
    case 'welcome-plan':
      return {
        id: 'welcome',
        nameKey: 'welcomeName' as const,
        subtitleKey: 'welcomeSubtitle' as const,
        rawPrice: prices.welcome.raw,
        formattedPrice: prices.welcome.formatted,
        badgeKey: 'entryBadge' as const,
      };
    case 'saga':
    case 'saga-plan':
      return {
        id: 'saga',
        nameKey: 'sagaName' as const,
        subtitleKey: 'sagaSubtitle' as const,
        rawPrice: prices.saga.raw,
        formattedPrice: prices.saga.formatted,
        badgeKey: 'popularBadge' as const,
      };
    case 'promax':
    case 'pro-max':
    case 'pro_max':
    case 'pro-max-plan':
    case 'pro':
    case 'pro-plan':
    case 'pro_plan':
      return {
        id: 'pro-max',
        nameKey: 'proMaxName' as const,
        subtitleKey: 'proMaxSubtitle' as const,
        rawPrice: prices.proMax.raw,
        formattedPrice: prices.proMax.formatted,
        badgeKey: 'flagshipBadge' as const,
      };
    case 'basic-website':
    case 'basic_website':
      return {
        id: 'basic-website',
        nameKey: 'basicWebName' as const,
        subtitleKey: 'basicWebSubtitle' as const,
        rawPrice: prices.basicWeb.raw,
        formattedPrice: prices.basicWeb.formatted,
        badgeKey: 'entryBadge' as const,
      };
    case 'business-website':
    case 'business_website':
      return {
        id: 'business-website',
        nameKey: 'businessWebName' as const,
        subtitleKey: 'businessWebSubtitle' as const,
        rawPrice: prices.businessWeb.raw,
        formattedPrice: prices.businessWeb.formatted,
        badgeKey: 'popularBadge' as const,
      };
    case 'ecommerce-website':
    case 'ecommerce_website':
      return {
        id: 'ecommerce-website',
        nameKey: 'ecommerceWebName' as const,
        subtitleKey: 'ecommerceWebSubtitle' as const,
        rawPrice: prices.ecommerceWeb.raw,
        formattedPrice: prices.ecommerceWeb.formatted,
        badgeKey: 'flagshipBadge' as const,
      };
    default:
      return {
        id: 'saga',
        nameKey: 'sagaName' as const,
        subtitleKey: 'sagaSubtitle' as const,
        rawPrice: prices.saga.raw,
        formattedPrice: prices.saga.formatted,
        badgeKey: 'popularBadge' as const,
      };
  }
}
