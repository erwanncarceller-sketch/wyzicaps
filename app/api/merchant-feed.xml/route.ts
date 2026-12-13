import { getCatalog, getShippingConfig } from "@/app/lib/catalog";
import { defaultCurrencyForLocale, type Currency, type Locale } from "@/content/i18n";
import { buildMerchantFeedXml } from "@/lib/seo";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const langParam = url.searchParams.get("lang")?.toLowerCase();
  const locale: Locale = langParam === "fr" || langParam === "de" ? langParam : "en";
  const currencyParam = url.searchParams.get("currency")?.toLowerCase();
  const currency: Currency =
    currencyParam === "usd"
      ? "USD"
      : currencyParam === "eur"
        ? "EUR"
        : defaultCurrencyForLocale(locale);

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || url.origin).replace(/\/+$/, "");
  const [{ products, translations }, shippingConfig] = await Promise.all([
    getCatalog(),
    getShippingConfig(),
  ]);

  const xml = buildMerchantFeedXml({
    products,
    translations,
    siteUrl,
    locale,
    currency,
    shippingRule: shippingConfig[currency],
  });

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
    },
  });
}
