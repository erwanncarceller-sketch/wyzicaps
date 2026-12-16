"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  CURRENCY_COOKIE,
  DEFAULT_CURRENCY,
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  defaultCurrencyForLocale,
  type Currency,
  type Locale,
} from "@/content/i18n";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  currency: Currency;
  setCurrency: (next: Currency) => void;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  currency: DEFAULT_CURRENCY,
  setCurrency: () => {},
});

export function LocaleProvider({
  initialLocale,
  initialCurrency,
  children,
}: {
  initialLocale: Locale;
  initialCurrency?: Currency;
  children: ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [currency, setCurrency] = useState<Currency>(
    initialCurrency ?? defaultCurrencyForLocale(initialLocale)
  );
  const pendingRefreshRef = useRef(false);
  const syncedSearchRef = useRef<string | null>(null);

  useEffect(() => {
    const search = window.location.search;
    if (!search || syncedSearchRef.current === search) return;
    syncedSearchRef.current = search;

    const params = new URLSearchParams(search);
    const rawLang = params.get("lang")?.trim().toLowerCase();
    const rawCurrency = params.get("currency")?.trim().toUpperCase();
    const urlLocale: Locale | undefined =
      rawLang === "en" || rawLang === "fr" || rawLang === "de" ? rawLang : undefined;
    const urlCurrency: Currency | undefined =
      rawCurrency === "USD" || rawCurrency === "EUR" ? rawCurrency : undefined;
    if (!urlLocale && !urlCurrency) return;

    const nextLocale = urlLocale ?? locale;
    const nextCurrency = urlCurrency ?? (urlLocale ? defaultCurrencyForLocale(urlLocale) : currency);
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    document.cookie = `${CURRENCY_COOKIE}=${nextCurrency}; path=/; max-age=31536000; samesite=lax`;
    if (nextLocale !== locale || nextCurrency !== currency) {
      queueMicrotask(() => {
        setLocale(nextLocale);
        setCurrency(nextCurrency);
        router.refresh();
      });
    }
  }, [locale, currency, router]);

  useEffect(() => {
    document.documentElement.lang = locale;
    if (pendingRefreshRef.current) {
      pendingRefreshRef.current = false;
      document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
      document.cookie = `${CURRENCY_COOKIE}=${currency}; path=/; max-age=31536000; samesite=lax`;
      router.refresh();
    }
  }, [locale, currency, router]);

  function selectLocale(next: Locale) {
    if (next === locale) return;
    pendingRefreshRef.current = true;
    setLocale(next);
    setCurrency(defaultCurrencyForLocale(next));
  }

  function selectCurrency(next: Currency) {
    if (next === currency) return;
    pendingRefreshRef.current = true;
    setCurrency(next);
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale: selectLocale, currency, setCurrency: selectCurrency }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext).locale;
}

export function useCurrency(): Currency {
  return useContext(LocaleContext).currency;
}

export function useLocaleState(): LocaleContextValue {
  return useContext(LocaleContext);
}
