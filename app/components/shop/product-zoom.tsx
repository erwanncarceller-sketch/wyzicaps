"use client";

import Image from "next/image";
import type { CSSProperties, KeyboardEvent, MouseEvent, TouchEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/app/components/locale-provider";
import { ProductArt } from "@/app/components/shop/product-art";
import { UI_COPY } from "@/content/i18n";
import type { Product, ProductMedia, Universe } from "@/content/product-helpers";

type ProductZoomProps = {
  product: Pick<Product, "slug" | "name" | "art" | "photo" | "photos">;
  media?: readonly ProductMedia[];
  image?: string;
  universe: Universe;
};

function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export function ProductZoom({ product, media, image, universe }: ProductZoomProps) {
  const locale = useLocale();
  const copy = UI_COPY[locale].product;
  const gallery =
    media && media.length > 0
      ? media
      : product.photos && product.photos.length > 0
        ? product.photos
        : null;
  const hasMultiple = (gallery?.length ?? 0) > 1;

  const [open, setOpen] = useState(false);
  const [deepZoom, setDeepZoom] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activePhoto = gallery ? gallery[activeIndex] ?? gallery[0] : null;
  const isVideo = activePhoto?.kind === "video";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function selectIndex(nextIndex: number) {
    if (!gallery || gallery.length === 0) return;
    const normalized = ((nextIndex % gallery.length) + gallery.length) % gallery.length;
    setActiveIndex(normalized);
    setDeepZoom(false);
  }

  function closeDialog() {
    setOpen(false);
    setDeepZoom(false);
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      closeDialog();
    }
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (!hasMultiple) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectIndex(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      selectIndex(activeIndex + 1);
    }
  }

  function updateOriginFromClient(element: HTMLButtonElement, clientX: number, clientY: number) {
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = clampPercent(((clientX - rect.left) / rect.width) * 100);
    const y = clampPercent(((clientY - rect.top) / rect.height) * 100);
    setOrigin({ x, y });
  }

  function handleMouseMove(event: MouseEvent<HTMLButtonElement>) {
    updateOriginFromClient(event.currentTarget, event.clientX, event.clientY);
  }

  function handleTouchMove(event: TouchEvent<HTMLButtonElement>) {
    if (!deepZoom || event.touches.length !== 1) return;
    const touch = event.touches[0];
    updateOriginFromClient(event.currentTarget, touch.clientX, touch.clientY);
  }

  function handleStageTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (deepZoom || !hasMultiple || event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleStageTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || deepZoom || !hasMultiple || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)) {
      selectIndex(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  }

  return (
    <>
      {isVideo && activePhoto ? (
        <div className="product-zoom__video-stage">
          <video
            key={activePhoto.src}
            className="product-art product-zoom__video"
            src={activePhoto.src}
            poster={activePhoto.poster}
            width={activePhoto.width}
            height={activePhoto.height}
            controls
            playsInline
            preload="metadata"
            aria-label={`${product.name} — ${activePhoto.label}`}
          />
          <button
            ref={triggerRef}
            type="button"
            className="product-zoom__video-expand"
            onClick={() => setOpen(true)}
            aria-label={copy.expandVideoAria(product.name)}
            aria-haspopup="dialog"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
            <span>{copy.expandLabel}</span>
          </button>
        </div>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          className="product-zoom__trigger"
          onClick={() => setOpen(true)}
          aria-label={copy.zoomAria(product.name)}
          aria-haspopup="dialog"
        >
          {activePhoto ? (
            <Image
              className="product-art product-art--photo product-art--gallery"
              src={activePhoto.src}
              alt={copy.photoAlt(product.name, activePhoto.label)}
              width={activePhoto.width}
              height={activePhoto.height}
              unoptimized
              decoding="async"
              priority={activeIndex === 0}
            />
          ) : (
            <ProductArt product={product} bare variant="page" image={image} locale={locale} />
          )}
          <span className="product-zoom__loupe" aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="11" y1="8" x2="11" y2="14" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
            <span>{copy.zoomLabel}</span>
          </span>
        </button>
      )}

      {hasMultiple && gallery ? (
        <div className="product-zoom__thumbs" role="group" aria-label={copy.thumbsAria(product.name)}>
          {gallery.map((item, index) => {
            const thumbSrc = item.kind === "video" ? (item.poster ?? product.photo ?? item.src) : item.src;
            return (
              <button
                key={item.src}
                type="button"
                className={index === activeIndex ? "product-zoom__thumb is-active" : "product-zoom__thumb"}
                aria-pressed={index === activeIndex}
                aria-label={copy.thumbOf(item.label, index + 1, gallery.length)}
                onClick={() => selectIndex(index)}
              >
                <Image
                  src={thumbSrc}
                  alt=""
                  width={item.width}
                  height={item.height}
                  unoptimized
                  loading="lazy"
                  decoding="async"
                />
                {item.kind === "video" ? (
                  <span className="product-zoom__play-badge" aria-hidden="true">▶</span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}

      <dialog
        ref={dialogRef}
        className="product-zoom__dialog"
        data-universe={universe}
        style={{ "--glow": product.art.colors[2] } as CSSProperties}
        aria-label={copy.dialogAria(product.name)}
        onClick={handleBackdropClick}
        onKeyDown={handleDialogKeyDown}
        onClose={() => {
          setOpen(false);
          setDeepZoom(false);
          triggerRef.current?.focus();
        }}
      >
        {open ? (
          <>
            <div className="product-zoom__bar">
              <div>
                <p className="product-zoom__title">{product.name}</p>
                {hasMultiple && gallery && activePhoto ? (
                  <p className="product-zoom__counter">
                    {activeIndex + 1} / {gallery.length} · {activePhoto.label}
                  </p>
                ) : null}
              </div>
              <div className="product-zoom__controls">
                {!isVideo ? (
                  <button
                    type="button"
                    className="product-zoom__action"
                    aria-pressed={deepZoom}
                    onClick={() => setDeepZoom((value) => !value)}
                  >
                    {copy.zoomToggle(deepZoom)}
                  </button>
                ) : null}
                <button
                  type="button"
                  className="product-zoom__close"
                  aria-label={copy.closeAria}
                  onClick={closeDialog}
                >
                  {copy.close} ✕
                </button>
              </div>
            </div>
            <div
              className="product-zoom__stage"
              onTouchStart={handleStageTouchStart}
              onTouchEnd={handleStageTouchEnd}
            >
              {hasMultiple ? (
                <button
                  type="button"
                  className="product-zoom__nav"
                  aria-label={copy.prevMedia}
                  onClick={() => selectIndex(activeIndex - 1)}
                >
                  ‹
                </button>
              ) : null}
              {isVideo && activePhoto ? (
                <div className="product-zoom__dialog-video-wrap">
                  <video
                    key={`dialog-${activePhoto.src}`}
                    className="product-zoom__video product-zoom__video--dialog"
                    src={activePhoto.src}
                    poster={activePhoto.poster}
                    width={activePhoto.width}
                    height={activePhoto.height}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${product.name} — ${activePhoto.label}`}
                  />
                </div>
              ) : (
                <button
                  type="button"
                  className={deepZoom ? "product-zoom__canvas is-zoomed" : "product-zoom__canvas"}
                  onClick={() => setDeepZoom((value) => !value)}
                  onMouseMove={handleMouseMove}
                  onTouchMove={handleTouchMove}
                  aria-label={copy.zoomToggleAria(deepZoom)}
                >
                  <span
                    className="product-zoom__media"
                    style={deepZoom ? { transformOrigin: `${origin.x}% ${origin.y}%` } : undefined}
                  >
                    {activePhoto ? (
                      <Image
                        className="product-art product-art--photo product-art--gallery"
                        src={activePhoto.src}
                        alt=""
                        aria-hidden={true}
                        width={activePhoto.width}
                        height={activePhoto.height}
                        unoptimized
                      />
                    ) : (
                      <ProductArt product={product} bare decorative variant="zoom" image={image} locale={locale} />
                    )}
                  </span>
                </button>
              )}
              {hasMultiple ? (
                <button
                  type="button"
                  className="product-zoom__nav"
                  aria-label={copy.nextMedia}
                  onClick={() => selectIndex(activeIndex + 1)}
                >
                  ›
                </button>
              ) : null}
            </div>
            {hasMultiple && gallery ? (
              <div
                className="product-zoom__thumbs product-zoom__thumbs--dialog"
                role="group"
                aria-label={copy.chooseMediaAria(product.name)}
              >
                {gallery.map((item, index) => {
                  const thumbSrc = item.kind === "video" ? (item.poster ?? product.photo ?? item.src) : item.src;
                  return (
                    <button
                      key={item.src}
                      type="button"
                      className={index === activeIndex ? "product-zoom__thumb is-active" : "product-zoom__thumb"}
                      aria-pressed={index === activeIndex}
                      aria-label={copy.thumbOf(item.label, index + 1, gallery.length)}
                      onClick={() => selectIndex(index)}
                    >
                      <Image
                        src={thumbSrc}
                        alt=""
                        width={item.width}
                        height={item.height}
                        unoptimized
                        loading="lazy"
                        decoding="async"
                      />
                      {item.kind === "video" ? (
                        <span className="product-zoom__play-badge" aria-hidden="true">▶</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
            <p className="product-zoom__hint">
              {isVideo ? copy.hintVideo : copy.hintImage}
            </p>
          </>
        ) : null}
      </dialog>
    </>
  );
}
