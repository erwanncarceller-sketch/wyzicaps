"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { DEFAULT_LOCALE, LOCALE_COOKIE, type Locale } from "@/content/i18n";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
});

export function LocaleProvider({ initialLocale, children }: { initialLocale: Locale; children: ReactNode }) {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const pendingRefreshRef = useRef(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    if (pendingRefreshRef.current) {
      pendingRefreshRef.current = false;
      document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
      router.refresh();
    }
  }, [locale, router]);

  function selectLocale(next: Locale) {
    if (next === locale) return;
    pendingRefreshRef.current = true;
    setLocale(next);
  }

  return <LocaleContext.Provider value={{ locale, setLocale: selectLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext).locale;
}

export function useLocaleState(): LocaleContextValue {
  return useContext(LocaleContext);
}
