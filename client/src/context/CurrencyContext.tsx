import React, { createContext, useContext, useState, useMemo } from "react";

export type CurrencyCode =
  | "USD"
  | "INR"
  | "EUR"
  | "GBP"
  | "CAD"
  | "AUD"
  | "JPY"
  | "AED"
  | "SGD"
  | "BRL";

export interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  name: string;
  country: string;
  flag: string;
  rate: number; // Multiplier relative to USD (USD = 1.0)
  locale: string;
  fractionDigits: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: {
    code: "USD",
    symbol: "$",
    name: "US Dollar",
    country: "United States",
    flag: "🇺🇸",
    rate: 1.0,
    locale: "en-US",
    fractionDigits: 0,
  },
  INR: {
    code: "INR",
    symbol: "₹",
    name: "Indian Rupee",
    country: "India",
    flag: "🇮🇳",
    rate: 86.5,
    locale: "en-IN",
    fractionDigits: 0,
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    name: "Euro",
    country: "European Union",
    flag: "🇪🇺",
    rate: 0.95,
    locale: "de-DE",
    fractionDigits: 0,
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    name: "British Pound",
    country: "United Kingdom",
    flag: "🇬🇧",
    rate: 0.79,
    locale: "en-GB",
    fractionDigits: 0,
  },
  CAD: {
    code: "CAD",
    symbol: "CA$",
    name: "Canadian Dollar",
    country: "Canada",
    flag: "🇨🇦",
    rate: 1.4,
    locale: "en-CA",
    fractionDigits: 0,
  },
  AUD: {
    code: "AUD",
    symbol: "A$",
    name: "Australian Dollar",
    country: "Australia",
    flag: "🇦🇺",
    rate: 1.55,
    locale: "en-AU",
    fractionDigits: 0,
  },
  JPY: {
    code: "JPY",
    symbol: "¥",
    name: "Japanese Yen",
    country: "Japan",
    flag: "🇯🇵",
    rate: 154.0,
    locale: "ja-JP",
    fractionDigits: 0,
  },
  AED: {
    code: "AED",
    symbol: "AED",
    name: "UAE Dirham",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    rate: 3.67,
    locale: "ar-AE",
    fractionDigits: 0,
  },
  SGD: {
    code: "SGD",
    symbol: "S$",
    name: "Singapore Dollar",
    country: "Singapore",
    flag: "🇸🇬",
    rate: 1.35,
    locale: "en-SG",
    fractionDigits: 0,
  },
  BRL: {
    code: "BRL",
    symbol: "R$",
    name: "Brazilian Real",
    country: "Brazil",
    flag: "🇧🇷",
    rate: 5.8,
    locale: "pt-BR",
    fractionDigits: 0,
  },
};

/**
 * Automatically detects the most appropriate regional currency
 * based on user timezone and language preferences.
 */
export function detectDefaultCurrency(): CurrencyCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("Calcutta") || tz.includes("Kolkata") || tz.includes("India")) return "INR";
    if (tz.includes("London") || tz.includes("Belfast")) return "GBP";
    if (
      tz.includes("Paris") ||
      tz.includes("Berlin") ||
      tz.includes("Rome") ||
      tz.includes("Madrid") ||
      tz.includes("Amsterdam") ||
      tz.includes("Brussels") ||
      tz.includes("Vienna") ||
      tz.includes("Dublin") ||
      tz.includes("Helsinki") ||
      tz.includes("Lisbon") ||
      tz.includes("Athens") ||
      tz.includes("Warsaw") ||
      tz.includes("Prague")
    ) {
      return "EUR";
    }
    if (
      tz.includes("Toronto") ||
      tz.includes("Vancouver") ||
      tz.includes("Montreal") ||
      tz.includes("Edmonton") ||
      tz.includes("Winnipeg")
    ) {
      return "CAD";
    }
    if (
      tz.includes("Sydney") ||
      tz.includes("Melbourne") ||
      tz.includes("Brisbane") ||
      tz.includes("Perth") ||
      tz.includes("Adelaide")
    ) {
      return "AUD";
    }
    if (tz.includes("Tokyo")) return "JPY";
    if (tz.includes("Dubai")) return "AED";
    if (tz.includes("Singapore")) return "SGD";
    if (tz.includes("Sao_Paulo") || tz.includes("Fortaleza") || tz.includes("Manaus")) return "BRL";

    const lang = (typeof navigator !== "undefined" && navigator.language ? navigator.language.toLowerCase() : "");
    if (lang.includes("-in") || lang.startsWith("hi")) return "INR";
    if (lang.includes("-gb")) return "GBP";
    if (
      lang.startsWith("de") ||
      lang.startsWith("fr") ||
      lang.startsWith("it") ||
      lang.startsWith("es") ||
      lang.startsWith("nl") ||
      lang.startsWith("el")
    ) {
      return "EUR";
    }
    if (lang.includes("-ca")) return "CAD";
    if (lang.includes("-au")) return "AUD";
    if (lang.startsWith("ja")) return "JPY";
    if (lang.includes("-ae") || lang.startsWith("ar")) return "AED";
    if (lang.includes("-sg")) return "SGD";
    if (lang.includes("-br") || lang.startsWith("pt")) return "BRL";
  } catch {
    // Fall back to USD gracefully
  }
  return "USD";
}

interface FormatPriceOptions {
  compact?: boolean;
  hideSymbol?: boolean;
  prefix?: string;
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  currencyInfo: CurrencyInfo;
  setCurrency: (code: CurrencyCode) => void;
  convertPrice: (usdAmount: number) => number;
  formatPrice: (usdAmount: number, options?: FormatPriceOptions) => string;
  availableCurrencies: CurrencyInfo[];
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("technoryn-currency") as CurrencyCode;
      if (saved && CURRENCIES[saved]) return saved;
      return detectDefaultCurrency();
    }
    return "USD";
  });

  const setCurrency = (code: CurrencyCode) => {
    if (CURRENCIES[code]) {
      setCurrencyState(code);
      if (typeof window !== "undefined") {
        localStorage.setItem("technoryn-currency", code);
      }
    }
  };

  const currencyInfo = useMemo(() => CURRENCIES[currency] || CURRENCIES.USD, [currency]);

  const convertPrice = (usdAmount: number): number => {
    if (!usdAmount || isNaN(usdAmount) || usdAmount <= 0) return 0;
    return Math.round(usdAmount * currencyInfo.rate);
  };

  const formatPrice = (usdAmount: number, options?: FormatPriceOptions): string => {
    if (!usdAmount || isNaN(usdAmount) || usdAmount <= 0) {
      return "Price unlisted";
    }

    const converted = Math.round(usdAmount * currencyInfo.rate);

    try {
      const formatter = new Intl.NumberFormat(currencyInfo.locale, {
        style: options?.hideSymbol ? "decimal" : "currency",
        currency: currencyInfo.code,
        maximumFractionDigits: currencyInfo.fractionDigits,
        notation: options?.compact ? "compact" : "standard",
      });
      const formatted = formatter.format(converted);
      return options?.prefix ? `${options.prefix} ${formatted}` : formatted;
    } catch {
      const fallback = `${currencyInfo.symbol}${converted.toLocaleString()}`;
      return options?.prefix ? `${options.prefix} ${fallback}` : fallback;
    }
  };

  const availableCurrencies = useMemo(() => Object.values(CURRENCIES), []);

  const value = {
    currency,
    currencyInfo,
    setCurrency,
    convertPrice,
    formatPrice,
    availableCurrencies,
  };

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return ctx;
}
