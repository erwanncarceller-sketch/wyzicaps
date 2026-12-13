"use client";

import { useLocale } from "@/app/components/locale-provider";
import { UI_COPY } from "@/content/i18n";

export function ProductFaq() {
  const locale = useLocale();
  const copy = UI_COPY[locale].productFaq;

  return (
    <div className="shell">
      <section className="section section--tight product-faq" aria-labelledby="product-faq-title">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="product-faq-title">{copy.title}</h2>
        <div className="faq-list">
          {copy.items.map((item, idx) => (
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
