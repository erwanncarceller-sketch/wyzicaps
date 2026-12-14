import { cache } from "react";
import { client } from "@/sanity/lib/client";

export type ProductReview = {
  readonly id: string;
  readonly productSlug: string;
  readonly author: string;
  readonly rating: number;
  readonly title?: string;
  readonly body: string;
  readonly verifiedPurchase: boolean;
  readonly locale?: "en" | "fr" | "de";
  readonly createdAt: string;
};

export type ReviewSummary = {
  readonly count: number;
  readonly average: number;
};

type SanityReviewRow = {
  _id?: string;
  productSlug?: string;
  author?: string;
  rating?: number;
  title?: string;
  body?: string;
  verifiedPurchase?: boolean;
  locale?: string;
  createdAt?: string;
};

export function summarizeReviews(reviews: readonly ProductReview[]): ReviewSummary {
  if (reviews.length === 0) return { count: 0, average: 0 };
  const total = reviews.reduce((sum, item) => sum + item.rating, 0);
  return {
    count: reviews.length,
    average: Number((total / reviews.length).toFixed(1)),
  };
}

export const getProductReviews = cache(async (slug: string): Promise<ProductReview[]> => {
  if (!slug) return [];
  try {
    const rows = await client
      .withConfig({ useCdn: true })
      .fetch<SanityReviewRow[]>(
        `*[_type == "review" && productSlug == $slug && approved == true] | order(createdAt desc)[0...50]{
          _id,
          productSlug,
          author,
          rating,
          title,
          body,
          verifiedPurchase,
          locale,
          createdAt
        }`,
        { slug },
        { next: { tags: ["reviews", `reviews-${slug}`], revalidate: 60 } }
      );

    if (!Array.isArray(rows)) return [];

    const mapped: ProductReview[] = [];
    for (const row of rows) {
      if (!row._id || !row.author || !row.body || typeof row.rating !== "number") continue;
      const clampedRating = Math.min(5, Math.max(1, Math.round(row.rating)));
      const locale =
        row.locale === "en" || row.locale === "fr" || row.locale === "de" ? row.locale : undefined;
      mapped.push({
        id: row._id,
        productSlug: row.productSlug || slug,
        author: row.author.trim(),
        rating: clampedRating,
        ...(row.title?.trim() ? { title: row.title.trim() } : {}),
        body: row.body.trim(),
        verifiedPurchase: Boolean(row.verifiedPurchase),
        ...(locale ? { locale } : {}),
        createdAt: row.createdAt || new Date().toISOString(),
      });
    }
    return mapped;
  } catch (err) {
    console.warn("[Sanity] Reviews fallback:", err instanceof Error ? err.message : err);
    return [];
  }
});
