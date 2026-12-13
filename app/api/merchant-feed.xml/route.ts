import { getCatalog } from "@/app/lib/catalog";
import type { Locale } from "@/content/i18n";
import { buildMerchantFeedXml } from "@/lib/seo";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const langParam = url.searchParams.get("lang")?.toLowerCase();
  const locale: Locale = langParam === "fr" || langParam === "de" ? langParam : "en";

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || url.origin).replace(/\/+$/, "");
  const { products, translations } = await getCatalog();

  const xml = buildMerchantFeedXml({
    products,
    translations,
    siteUrl,
    locale,
  });

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
