"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "@/app/components/locale-provider";
import type { ProductReview } from "@/app/lib/reviews";
import { UI_COPY, type Locale } from "@/content/i18n";

type ProductReviewsProps = {
  productSlug: string;
  productName: string;
  initialReviews: readonly ProductReview[];
  locale?: Locale;
};

const DATE_LOCALES: Record<"en" | "fr" | "de", string> = {
  en: "en-US",
  fr: "fr-FR",
  de: "de-DE",
};

function StarGlyphs({ rating, ariaLabel }: { rating: number; ariaLabel: string }) {
  const filled = Math.min(5, Math.max(1, Math.round(rating)));
  return (
    <span className="review-stars" role="img" aria-label={ariaLabel}>
      {"★".repeat(filled)}
      <span className="review-stars__empty" aria-hidden="true">
        {"★".repeat(5 - filled)}
      </span>
    </span>
  );
}

export function ProductReviews({
  productSlug,
  productName,
  initialReviews,
  locale: localeProp,
}: ProductReviewsProps) {
  const contextLocale = useLocale();
  const locale = localeProp ?? contextLocale;
  const copy = UI_COPY[locale].reviews;
  const count = initialReviews.length;
  const average =
    count > 0 ? Number((initialReviews.reduce((sum, item) => sum + item.rating, 0) / count).toFixed(1)) : 0;
  const summary = { count, average };

  const [formOpen, setFormOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setFeedback(null);

    const trimmedAuthor = author.trim();
    const trimmedBody = body.trim();
    if (trimmedAuthor.length < 2 || trimmedBody.length < 10 || rating < 1 || rating > 5) {
      setFeedback({ kind: "error", message: copy.errorInvalid });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug,
          rating,
          author: trimmedAuthor,
          title: title.trim(),
          body: trimmedBody,
          email: email.trim(),
          website,
          locale,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        verifiedPurchase?: boolean;
        error?: string;
      };

      if (!res.ok) {
        const message =
          data.error === "rate_limited"
            ? copy.errorRateLimit
            : data.error === "invalid_fields" || data.error === "invalid_product"
              ? copy.errorInvalid
              : copy.errorGeneric;
        setFeedback({ kind: "error", message });
        return;
      }

      setFeedback({ kind: "success", message: copy.successMessage(Boolean(data.verifiedPurchase)) });
      setAuthor("");
      setTitle("");
      setBody("");
      setEmail("");
      setRating(5);
      setFormOpen(false);
    } catch {
      setFeedback({ kind: "error", message: copy.errorGeneric });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="shell">
      <section id="reviews" className="section section--tight product-reviews" aria-labelledby="product-reviews-title">
        <div className="product-reviews__header">
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 id="product-reviews-title">{copy.title}</h2>
            {summary.count > 0 ? (
              <p className="product-reviews__summary">
                <StarGlyphs rating={summary.average} ariaLabel={copy.starsAria(summary.average)} />
                <span>{copy.summaryText(summary.average, summary.count)}</span>
              </p>
            ) : (
              <p className="product-reviews__empty">{copy.emptyText}</p>
            )}
          </div>
          <button
            type="button"
            className="button secondary"
            aria-expanded={formOpen}
            aria-controls="review-form"
            onClick={() => {
              setFormOpen((open) => !open);
              setFeedback(null);
            }}
          >
            {formOpen ? copy.toggleClose : copy.toggleOpen}
          </button>
        </div>

        {feedback ? (
          <p
            className={`product-reviews__feedback product-reviews__feedback--${feedback.kind}`}
            role="status"
            aria-live="polite"
          >
            {feedback.message}
          </p>
        ) : null}

        {formOpen ? (
          <form id="review-form" className="review-form" onSubmit={handleSubmit} noValidate>
            <div className="review-form__honeypot" aria-hidden="true">
              <label htmlFor="review-website">Website</label>
              <input
                id="review-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="review-form__rating">
              <span id="review-rating-label" className="review-form__label">
                {copy.ratingLabel}
              </span>
              <div className="review-rating-picker" role="radiogroup" aria-labelledby="review-rating-label">
                {[1, 2, 3, 4, 5].map((value) => {
                  const selected = value === rating;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={copy.starLabel(value)}
                      className={`review-star-btn${value <= rating ? " is-active" : ""}`}
                      onClick={() => setRating(value)}
                    >
                      ★
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="review-form__grid">
              <label className="review-form__field">
                <span className="review-form__label">{copy.authorLabel}</span>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={50}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder={copy.authorPlaceholder}
                />
              </label>
              <label className="review-form__field">
                <span className="review-form__label">{copy.titleLabel}</span>
                <input
                  type="text"
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={copy.titlePlaceholder}
                />
              </label>
            </div>

            <label className="review-form__field">
              <span className="review-form__label">{copy.bodyLabel}</span>
              <textarea
                required
                rows={4}
                minLength={10}
                maxLength={1200}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={copy.bodyPlaceholder}
              />
            </label>

            <label className="review-form__field">
              <span className="review-form__label">{copy.emailLabel}</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.emailPlaceholder}
                autoComplete="email"
              />
            </label>

            <div className="review-form__actions">
              <button type="submit" className="button" disabled={submitting}>
                {submitting ? copy.submitting : copy.submit}
              </button>
            </div>
          </form>
        ) : null}

        {initialReviews.length > 0 ? (
          <ul className="review-list" aria-label={productName}>
            {initialReviews.map((review) => (
              <li key={review.id} className="review-card">
                <div className="review-card__top">
                  <StarGlyphs rating={review.rating} ariaLabel={copy.starsAria(review.rating)} />
                  {review.verifiedPurchase ? (
                    <span className="review-card__verified">{copy.verifiedBadge}</span>
                  ) : null}
                </div>
                {review.title ? <h3 className="review-card__title">{review.title}</h3> : null}
                <p className="review-card__body">{review.body}</p>
                <p className="review-card__meta">
                  <strong>{review.author}</strong>
                  <time dateTime={review.createdAt}>
                    {new Intl.DateTimeFormat(DATE_LOCALES[locale], { dateStyle: "medium" }).format(
                      new Date(review.createdAt)
                    )}
                  </time>
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </div>
  );
}
