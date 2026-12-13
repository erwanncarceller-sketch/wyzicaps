"use client";

import { useLocaleState } from "@/app/components/locale-provider";
import { LOCALE_OPTIONS, UI_COPY } from "@/content/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale, currency, setCurrency } = useLocaleState();
  const copy = UI_COPY[locale];
  const nextCurrency = currency === "USD" ? "EUR" : "USD";
  const symbol = currency === "USD" ? "$" : "€";

  return (
    <div className="header-switchers">
      <div className="lang-switcher" role="group" aria-label={copy.nav.langAria}>
        {LOCALE_OPTIONS.map((opt) => {
          const active = locale === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className="lang-switcher__btn"
              lang={opt.id}
              title={opt.name}
              aria-label={opt.name}
              aria-pressed={active}
              onClick={() => setLocale(opt.id)}
            >
              {opt.short}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className="currency-btn"
        aria-label={`${copy.nav.currencyAria}: ${currency}`}
        title={`${currency} → ${nextCurrency}`}
        onClick={() => setCurrency(nextCurrency)}
      >
        <span className="currency-btn__sym" aria-hidden="true">{symbol}</span>
        <span className="currency-btn__code">{currency}</span>
      </button>
    </div>
  );
}
