import { preconnect } from "react-dom";
import type { Currency, Locale } from "@/content/i18n";

export function preconnectSanityCdn() {
  preconnect("https://cdn.sanity.io", { crossOrigin: "anonymous" });
}
import { localizeProduct } from "@/content/product-i18n";
import type { ProductCopy } from "@/content/product-translations";
import {
  DEFAULT_SHIPPING_CONFIG,
  computeShippingCents,
  getFeedItemId,
  getMinPriceCents,
  getVariantMedia,
  getVariantPhoto,
  resolveVariantPricing,
  type Product,
  type ShippingRule,
} from "@/content/products";
import { SITE } from "@/content/site";

function toAbsoluteUrl(src: string | undefined, siteUrl: string): string | null {
  if (!src) return null;
  try {
    return new URL(src, siteUrl).toString();
  } catch {
    return null;
  }
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationJsonLd(siteUrl: string) {
  const cleanUrl = siteUrl.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: cleanUrl,
    logo: `${cleanUrl}/brand/wyzicaps-icon.png`,
  };
}

export function buildBreadcrumbJsonLd(items: readonly { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqJsonLd(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export type JsonLdReview = {
  readonly author: string;
  readonly rating: number;
  readonly title?: string;
  readonly body: string;
  readonly createdAt: string;
};

export function buildProductJsonLd({
  product,
  siteUrl,
  currency = "USD",
  locale,
  selectedVariantId,
  reviews,
}: {
  product: Product;
  siteUrl: string;
  currency?: Currency;
  locale?: Locale;
  selectedVariantId?: string;
  reviews?: readonly JsonLdReview[];
}) {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, "");
  const productUrl = `${cleanSiteUrl}/boutique/${product.slug}`;
  const buildVariantUrl = (variantId?: string) => {
    const params = new URLSearchParams();
    if (variantId) params.set("pack", variantId);
    if (locale && locale !== "en") params.set("lang", locale);
    if (currency === "EUR") params.set("currency", "eur");
    const qs = params.toString();
    return qs ? `${productUrl}?${qs}` : productUrl;
  };

  const imageSet = new Set<string>();
  const addImage = (src: string | undefined) => {
    const abs = toAbsoluteUrl(src, cleanSiteUrl);
    if (abs) imageSet.add(abs);
  };

  addImage(product.photo);
  for (const media of product.photos ?? []) {
    if (media.kind !== "video") addImage(media.src);
  }
  for (const variant of product.variants ?? []) {
    for (const media of variant.media ?? []) {
      if (media.kind !== "video") addImage(media.src);
    }
  }

  const variants = product.variants ?? [];
  const selectedVariant = selectedVariantId
    ? variants.find((v) => v.id === selectedVariantId)
    : undefined;
  const variantPrices = variants.map((v) => resolveVariantPricing(product, v, currency).priceCents);
  const offers = selectedVariant
    ? {
        "@type": "Offer",
        sku: `${product.slug}-${selectedVariant.id}`,
        name: selectedVariant.label,
        price: (resolveVariantPricing(product, selectedVariant, currency).priceCents / 100).toFixed(2),
        priceCurrency: currency,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        url: buildVariantUrl(selectedVariant.id),
      }
    : variants.length > 1
      ? {
          "@type": "AggregateOffer",
          priceCurrency: currency,
          lowPrice: (Math.min(...variantPrices) / 100).toFixed(2),
          highPrice: (Math.max(...variantPrices) / 100).toFixed(2),
          offerCount: variants.length,
          availability: "https://schema.org/InStock",
          offers: variants.map((v, idx) => ({
            "@type": "Offer",
            sku: `${product.slug}-${v.id}`,
            name: v.label,
            price: (variantPrices[idx] / 100).toFixed(2),
            priceCurrency: currency,
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            url: buildVariantUrl(v.id),
          })),
        }
      : {
          "@type": "Offer",
          sku: variants[0] ? `${product.slug}-${variants[0].id}` : product.slug,
          price: (
            (variants[0]
              ? resolveVariantPricing(product, variants[0], currency).priceCents
              : getMinPriceCents(product, currency)) / 100
          ).toFixed(2),
          priceCurrency: currency,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          url: buildVariantUrl(variants[0]?.id),
        };

  const reviewCount = reviews?.length ?? 0;
  const ratingValue =
    reviewCount > 0 && reviews
      ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviewCount).toFixed(1)
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description.join(" ") || product.tagline,
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: SITE.name,
    },
    url: productUrl,
    ...(imageSet.size > 0 ? { image: [...imageSet] } : {}),
    offers,
    ...(reviewCount > 0 && ratingValue && reviews
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue,
            reviewCount,
            bestRating: "5",
            worstRating: "1",
          },
          review: reviews.slice(0, 10).map((item) => ({
            "@type": "Review",
            author: {
              "@type": "Person",
              name: item.author,
            },
            datePublished: item.createdAt.slice(0, 10),
            ...(item.title ? { name: item.title } : {}),
            reviewBody: item.body,
            reviewRating: {
              "@type": "Rating",
              ratingValue: String(item.rating),
              bestRating: "5",
              worstRating: "1",
            },
          })),
        }
      : {}),
  };
}

export function buildMerchantFeedXml({
  products,
  translations,
  siteUrl,
  locale,
  currency = "USD",
  shippingRule = DEFAULT_SHIPPING_CONFIG[currency],
}: {
  products: readonly Product[];
  translations: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
  siteUrl: string;
  locale: Locale;
  currency?: Currency;
  shippingRule?: ShippingRule;
}): string {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, "");
  const shippingCountries =
    currency === "USD" ? ["US"] : locale === "de" ? ["DE"] : ["FR"];

  const itemXmlParts: string[] = [];

  for (const raw of products) {
    const product = localizeProduct(raw, locale, translations);
    const productUrl = `${cleanSiteUrl}/boutique/${raw.slug}`;
    const variants = product.variants && product.variants.length > 0
      ? product.variants
      : [
          {
            id: "default",
            label: product.layout || product.name,
            priceCents: product.priceCents,
            includes: product.includes,
            media: product.photos,
          },
        ];

    const isMultiVariant = variants.length > 1;

    for (const variant of variants) {
      const id = getFeedItemId(product, variant.id);
      const primaryPhoto = toAbsoluteUrl(getVariantPhoto(product, variant), cleanSiteUrl);
      if (!primaryPhoto) continue;

      const mediaList = getVariantMedia(product, variant)
        .filter((m) => m.kind !== "video")
        .map((m) => toAbsoluteUrl(m.src, cleanSiteUrl))
        .filter((u): u is string => Boolean(u && u !== primaryPhoto));

      const additionalImagesXml = mediaList
        .slice(0, 4)
        .map((u) => `      <g:additional_image_link>${escapeXml(u)}</g:additional_image_link>`)
        .join("\n");

      const urlParams = new URLSearchParams();
      if (isMultiVariant) urlParams.set("pack", variant.id);
      if (locale !== "en") urlParams.set("lang", locale);
      if (currency === "EUR") urlParams.set("currency", "eur");
      const variantQuery = urlParams.toString();
      const variantUrl = variantQuery ? `${productUrl}?${variantQuery}` : productUrl;
      const baseTitle = isMultiVariant ? `${product.name} (${variant.label})` : product.name;
      const suffix = locale === "fr" ? "Keycaps PBT Custom" : "Custom PBT Keycaps";
      const profileTag = product.profile ? ` ${product.profile}` : "";
      const title = `${baseTitle} — ${suffix}${profileTag}`.slice(0, 150);
      const baseDescription = product.description.join(" ") || product.tagline;
      const unofficialNotice =
        locale === "fr"
          ? "Jeu de touches personnalisé non officiel inspiré par la communauté — produit non licencié, non affilié ni approuvé par Riot Games."
          : locale === "de"
            ? "Inoffizielles, von Fans inspiriertes Custom-Keycap-Set — kein offizielles Lizenzprodukt, nicht mit Riot Games verbunden oder unterstützt."
            : "Unofficial fan-inspired custom keycap set — not an official licensed product and not affiliated with or endorsed by Riot Games.";
      const description = `${baseDescription} ${unofficialNotice}`.trim().slice(0, 5000);
      const resolvedPrice = resolveVariantPricing(product, variant, currency);
      const shippingCents = computeShippingCents(resolvedPrice.priceCents, shippingRule);
      const regularCents = resolvedPrice.compareAtCents ?? resolvedPrice.priceCents;
      const salePriceXml = resolvedPrice.compareAtCents
        ? `      <g:sale_price>${(resolvedPrice.priceCents / 100).toFixed(2)} ${currency}</g:sale_price>\n`
        : "";

      const shippingXml = shippingCountries
        .map(
          (country) =>
            `      <g:shipping>\n        <g:country>${country}</g:country>\n        <g:service>Standard</g:service>\n        <g:price>${(shippingCents / 100).toFixed(2)} ${currency}</g:price>\n      </g:shipping>`
        )
        .join("\n");

      const itemGroupLine = isMultiVariant
        ? `      <g:item_group_id>${escapeXml(raw.slug)}</g:item_group_id>\n`
        : "";

      const isLargePack = variant.id === "pack-30" || /\b30\b/.test(variant.label);
      const universeLabel = raw.universe === "lol" || raw.universe === "valorant" ? raw.universe : "custom";
      const packLabel = isLargePack ? "30-keys" : "12-14-keys";
      const discountPercent = resolvedPrice.discountPercent ?? 0;
      const promoLabel = discountPercent > 0 ? `promo-${discountPercent}pct` : "standard";
      const productType = `Custom Mechanical Keycaps > ${
        universeLabel === "lol"
          ? "MOBA Edition"
          : universeLabel === "valorant"
            ? "Tactical FPS Edition"
            : "Custom Edition"
      } > ${isLargePack ? "30-Key Set" : "12-14 Key Set"}`;

      itemXmlParts.push(`    <item>
      <g:id>${escapeXml(id)}</g:id>
${itemGroupLine}      <g:title>${escapeXml(title)}</g:title>
      <g:description>${escapeXml(description)}</g:description>
      <g:link>${escapeXml(variantUrl)}</g:link>
      <g:image_link>${escapeXml(primaryPhoto)}</g:image_link>
${additionalImagesXml ? `${additionalImagesXml}\n` : ""}      <g:availability>in_stock</g:availability>
      <g:condition>new</g:condition>
      <g:price>${(regularCents / 100).toFixed(2)} ${currency}</g:price>
${salePriceXml}      <g:brand>${escapeXml(SITE.name)}</g:brand>
      <g:identifier_exists>false</g:identifier_exists>
      <g:google_product_category>Electronics &gt; Electronics Accessories &gt; Computer Accessories &gt; Keyboard &amp; Mouse Accessories</g:google_product_category>
      <g:product_type>${escapeXml(productType)}</g:product_type>
      <g:material>PBT</g:material>
      <g:custom_label_0>${escapeXml(universeLabel)}</g:custom_label_0>
      <g:custom_label_1>${escapeXml(packLabel)}</g:custom_label_1>
      <g:custom_label_2>${escapeXml(promoLabel)}</g:custom_label_2>
${shippingXml}
    </item>`);
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(SITE.name)} (${locale.toUpperCase()})</title>
    <link>${escapeXml(cleanSiteUrl)}</link>
    <description>${escapeXml(SITE.description)}</description>
${itemXmlParts.join("\n")}
  </channel>
</rss>
`;
}
