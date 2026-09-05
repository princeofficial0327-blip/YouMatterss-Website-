import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { COUNTRIES_PRICING, DEFAULT_COUNTRY, CountryPricingConfig, formatPrice, getPlanPrices } from '../config/pricing';

interface CurrencyContextType {
  selectedCountry: string;
  countryConfig: CountryPricingConfig;
  setCountry: (countryCode: string) => void;
  availableCountries: CountryPricingConfig[];
  planPrices: ReturnType<typeof getPlanPrices>;
  formatAmount: (amount: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | null>(null);

const STORAGE_KEY = 'youmatters_user_selected_country';

function getInitialCountry(): string {
  try {
    // Only use country if explicitly chosen by user via selector
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && COUNTRIES_PRICING[saved]) {
      return saved;
    }
    // Default to India (INR) as the official baseline currency
    return DEFAULT_COUNTRY;
  } catch {
    return DEFAULT_COUNTRY;
  }
}

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCountry, setSelectedCountryState] = useState<string>(getInitialCountry);

  const setCountry = useCallback((code: string) => {
    if (COUNTRIES_PRICING[code]) {
      setSelectedCountryState(code);
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // ignore
      }
    }
  }, []);

  const countryConfig = COUNTRIES_PRICING[selectedCountry] || COUNTRIES_PRICING[DEFAULT_COUNTRY];
  const availableCountries = Object.values(COUNTRIES_PRICING);
  const planPrices = getPlanPrices(selectedCountry);

  const formatAmount = useCallback(
    (amount: number) => formatPrice(amount, countryConfig),
    [countryConfig]
  );

  return (
    <CurrencyContext.Provider
      value={{
        selectedCountry,
        countryConfig,
        setCountry,
        availableCountries,
        planPrices,
        formatAmount,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
