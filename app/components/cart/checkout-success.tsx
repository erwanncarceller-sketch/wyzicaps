"use client";

import Link from "next/link";
import { useEffect } from "react";
import { clear } from "@/app/components/cart/cart-store";
import { useCatalog, useTracking } from "@/app/components/catalog-provider";
import { useLocale } from "@/app/components/locale-provider";
import type { OrderAddressRecord, OrderItemRecord } from "@/app/lib/order-emails";
import { UI_COPY, formatLocalizedPrice, parseCurrency } from "@/content/i18n";
import { getFeedItemId } from "@/content/product-helpers";
import { hasActiveTrackers, trackPurchaseOnce } from "@/lib/tracking";

export type CheckoutSuccessProps = {
  paid: boolean;
  status?: string;
  orderNumber?: string;
  orderRef?: string;
  subtotalCents?: number;
  shippingCents?: number;
  totalCents?: number;
  currency?: string;
  email?: string;
  customerName?: string;
  customerPhone?: string;
  shippingAddress?: OrderAddressRecord;
  items?: OrderItemRecord[];
  carrier?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  invoiceNumber?: string;
  invoicePdfUrl?: string;
  invoiceHostedUrl?: string;
  hasSessionParam: boolean;
};

const STEP_ORDER = ["paid", "processing", "shipped", "delivered"] as const;

function safeHttpsHref(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function CheckoutSuccess({
  paid,
  status = "paid",
  orderNumber,
  orderRef,
  subtotalCents,
  shippingCents,
  totalCents,
  currency,
  email,
  customerName,
  customerPhone,
  shippingAddress,
  items = [],
  carrier,
  trackingNumber,
  trackingUrl,
  invoiceNumber,
  invoicePdfUrl,
  invoiceHostedUrl,
  hasSessionParam,
}: CheckoutSuccessProps) {
  const locale = useLocale();
  const tracking = useTracking();
  const { products: catalogProducts } = useCatalog();
  const orderCurrency = currency ? parseCurrency(currency, locale) : "EUR";
  const copy = UI_COPY[locale].checkoutSuccess;

  useEffect(() => {
    if (paid || hasSessionParam) {
      clear();
    }
  }, [paid, hasSessionParam]);

  useEffect(() => {
    const transactionId = orderNumber || orderRef;
    if (!paid || !transactionId || typeof totalCents !== "number" || !hasActiveTrackers(tracking)) {
      return;
    }
    trackPurchaseOnce({
      transactionId,
      items: items.map((item) => {
        const matched = item.slug ? catalogProducts.find((p) => p.slug === item.slug) : undefined;
        const id = matched
          ? getFeedItemId(matched, item.variantId)
          : item.slug && item.variantId
            ? `${item.slug}-${item.variantId}`
            : item.slug || item.name || "item";
        return {
          id,
          name: item.name || "Keycap set",
          variant: item.variantLabel,
          price: (item.unitPriceCents ?? 0) / 100,
          quantity: item.qty ?? 1,
        };
      }),
      value: totalCents / 100,
      currency: orderCurrency,
      config: tracking,
    });
  }, [paid, orderNumber, orderRef, totalCents, orderCurrency, items, tracking, catalogProducts]);

  const invoiceHref = safeHttpsHref(invoicePdfUrl) || safeHttpsHref(invoiceHostedUrl);
  const trackingHref = safeHttpsHref(trackingUrl);
  const displayRef = orderNumber || (orderRef ? orderRef : undefined);
  const stepIndex = STEP_ORDER.indexOf(status as (typeof STEP_ORDER)[number]);
  const isRefundedOrCanceled = status === "refunded" || status === "canceled";

  return (
    <section className="section">
      <div className="section-heading section--tight">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="lead">{paid ? copy.lead : copy.fallbackLead}</p>
      </div>

      {paid || items.length > 0 || displayRef ? (
        <div className="order-card">
          <div className="order-card__head">
            <div>
              {displayRef ? (
                <p className="order-card__ref">
                  <strong>{copy.referenceLabel} :</strong> #{displayRef}
                </p>
              ) : null}
              {invoiceNumber ? (
                <p className="order-card__meta">
                  {copy.invoiceNumberLabel} : {invoiceNumber}
                </p>
              ) : null}
              {email ? (
                <p className="order-card__meta">
                  {copy.emailLabel} : {email}
                </p>
              ) : null}
            </div>
            <div className="order-card__actions">
              {invoiceHref ? (
                <a className="button" href={invoiceHref} target="_blank" rel="noopener noreferrer">
                  {copy.downloadInvoice}
                </a>
              ) : null}
            </div>
          </div>

          {isRefundedOrCanceled ? (
            <p className="order-card__alert">
              {status === "refunded" ? copy.otherStatus.refunded : copy.otherStatus.canceled}
            </p>
          ) : (
            <ol className="order-steps" aria-label={copy.eyebrow}>
              {STEP_ORDER.map((stepKey, idx) => {
                const reached = stepIndex >= idx || (stepIndex === -1 && idx === 0);
                const current = stepIndex === idx || (stepIndex === -1 && idx === 0);
                return (
                  <li
                    key={stepKey}
                    className={`order-step${reached ? " is-done" : ""}${current ? " is-current" : ""}`}
                  >
                    <span className="order-step__dot" aria-hidden="true">
                      {idx + 1}
                    </span>
                    <span>{copy.steps[stepKey]}</span>
                  </li>
                );
              })}
            </ol>
          )}

          {carrier || trackingNumber || trackingHref ? (
            <div className="order-tracking">
              <h2>{copy.trackingTitle}</h2>
              <p>
                {carrier ? (
                  <span>
                    <strong>{copy.carrierLabel} :</strong> {carrier}
                    {" · "}
                  </span>
                ) : null}
                {trackingNumber ? (
                  <span>
                    <strong>{copy.trackingNumberLabel} :</strong> <code>{trackingNumber}</code>
                  </span>
                ) : null}
              </p>
              {trackingHref ? (
                <a className="button" href={trackingHref} target="_blank" rel="noopener noreferrer">
                  {copy.trackPackage}
                </a>
              ) : null}
            </div>
          ) : null}

          <div className="order-grid">
            {items.length > 0 ? (
              <div className="order-panel">
                <h2>{copy.itemsTitle}</h2>
                <ul className="order-items">
                  {items.map((item, idx) => {
                    const qty = item.qty ?? 1;
                    const lineTotal = (item.unitPriceCents ?? 0) * qty;
                    return (
                      <li key={`${item.slug || item.name || "item"}-${idx}`} className="order-items__row">
                        <div>
                          <strong>
                            {qty}× {item.name || "Keycap set"}
                          </strong>
                          {item.variantLabel ? <span className="order-items__sub">{item.variantLabel}</span> : null}
                        </div>
                        <span>{formatLocalizedPrice(lineTotal, locale, orderCurrency)}</span>
                      </li>
                    );
                  })}
                </ul>
                <dl className="order-totals">
                  {typeof subtotalCents === "number" ? (
                    <div>
                      <dt>{copy.subtotalLabel}</dt>
                      <dd>{formatLocalizedPrice(subtotalCents, locale, orderCurrency)}</dd>
                    </div>
                  ) : null}
                  {typeof shippingCents === "number" ? (
                    <div>
                      <dt>{copy.shippingLabel}</dt>
                      <dd>{shippingCents === 0 ? copy.freeShipping : formatLocalizedPrice(shippingCents, locale, orderCurrency)}</dd>
                    </div>
                  ) : null}
                  {typeof totalCents === "number" ? (
                    <div className="order-totals__grand">
                      <dt>{copy.totalLabel}</dt>
                      <dd>{formatLocalizedPrice(totalCents, locale, orderCurrency)}</dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            ) : null}

            {shippingAddress || customerName || customerPhone ? (
              <div className="order-panel">
                <h2>{copy.shippingAddressTitle}</h2>
                <address className="order-address">
                  {customerName ? <div><strong>{customerName}</strong></div> : null}
                  {shippingAddress?.line1 ? <div>{shippingAddress.line1}</div> : null}
                  {shippingAddress?.line2 ? <div>{shippingAddress.line2}</div> : null}
                  {shippingAddress?.postalCode || shippingAddress?.city ? (
                    <div>
                      {[shippingAddress.postalCode, shippingAddress.city].filter(Boolean).join(" ")}
                    </div>
                  ) : null}
                  {shippingAddress?.country ? <div>{shippingAddress.country}</div> : null}
                  {customerPhone ? <div>{customerPhone}</div> : null}
                </address>
              </div>
            ) : null}
          </div>

          <div className="order-card__footer">
            <Link className="button" href="/boutique">
              {copy.backToShop}
            </Link>
          </div>
        </div>
      ) : (
        <div className="empty">
          <p>{copy.fallbackLead}</p>
          <Link className="button" href="/boutique">
            {copy.backToShop}
          </Link>
        </div>
      )}
    </section>
  );
}
