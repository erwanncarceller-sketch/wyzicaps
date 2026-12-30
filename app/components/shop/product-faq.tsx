"use client";

import { useShipping } from "@/app/components/catalog-provider";
import { useCurrency, useLocale } from "@/app/components/locale-provider";
import { UI_COPY, buildProductFaqItems, type Currency, type Locale } from "@/content/i18n";

export function ProductFaq({
  currency: currencyProp,
  locale: localeProp,
}: { currency?: Currency; locale?: Locale } = {}) {
  const contextLocale = useLocale();
  const locale = localeProp ?? contextLocale;
  const contextCurrency = useCurrency();
  const activeCurrency = currencyProp ?? contextCurrency;
  const shippingConfig = useShipping();
  const copy = UI_COPY[locale].productFaq;
  const items = buildProductFaqItems(locale, activeCurrency, shippingConfig[activeCurrency]);

  return (
    <div className="shell">
      <section className="section section--tight product-faq" aria-labelledby="product-faq-title">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="product-faq-title">{copy.title}</h2>
        <div className="faq-list">
          {items.map((item, idx) => (
            <details key={item.question} className="faq-item" open={idx === 0}>
              <summary className="faq-item__q">{item.question}</summary>
              <p className="faq-item__a">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
