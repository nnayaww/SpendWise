import React, { createContext, useContext, useMemo, useState } from "react";

export type CurrencyCode = "USD" | "GHS" | "EUR" | "NGN";

export type Currency = { code: CurrencyCode; name: string; symbol: string };

export const CURRENCIES: Currency[] = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "GHS", name: "Ghanaian Cedi", symbol: "₵" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "NGN", name: "Nigerian Naira", symbol: "₦" },
];

// Rates are relative to USD as base. These are illustrative only.
const RATES: Record<CurrencyCode, number> = {
  USD: 1,
  GHS: 15, // approx example
  EUR: 0.92,
  NGN: 1600,
};

export type CurrencyContextValue = {
  currency: Currency;
  code: CurrencyCode;
  setCode: (code: CurrencyCode) => void;
  /** Convert from base amount (USD) to current currency numeric value */
  convert: (amount: number) => number;
  /** Format a base amount (USD) in the active currency, e.g. $1,234.56 */
  format: (amount: number, options?: { maximumFractionDigits?: number }) => string;
};

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export const CurrencyProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [code, setCode] = useState<CurrencyCode>("USD");

  const value = useMemo<CurrencyContextValue>(() => {
    const currency = CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];

    const convert = (amount: number) => {
      const rate = RATES[code] ?? 1;
      return amount * rate;
    };

    const format = (amount: number, options?: { maximumFractionDigits?: number }) => {
      const numeric = convert(amount);
      const fraction =
        options?.maximumFractionDigits !== undefined ? options.maximumFractionDigits : 2;

      try {
        return new Intl.NumberFormat(undefined, {
          style: "currency",
          currency: currency.code,
          maximumFractionDigits: fraction,
        }).format(numeric);
      } catch {
        // Fallback if Intl or currency code unsupported in some environment
        const rounded = numeric.toFixed(fraction);
        return `${currency.symbol}${rounded}`;
      }
    };

    return {
      currency,
      code,
      setCode,
      convert,
      format,
    };
  }, [code]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};

export const useCurrency = (): CurrencyContextValue => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return ctx;
};
