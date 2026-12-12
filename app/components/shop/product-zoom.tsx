"use client";

import Image from "next/image";
import type { CSSProperties, KeyboardEvent, MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { ProductArt } from "@/app/components/shop/product-art";
import type { Product, Universe } from "@/content/products";

type ProductZoomProps = {
  product: Pick<Product, "slug" | "name" | "art" | "photo" | "photos">;
  image?: string;
  universe: Universe;
};

function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export function ProductZoom({ product, image, universe }: ProductZoomProps) {
  const gallery = product.photos && product.photos.length > 0 ? product.photos : null;
  const hasMultiple = (gallery?.length ?? 0) > 1;

  const [open, setOpen] = useState(false);
  const [deepZoom, setDeepZoom] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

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

  function handleMouseMove(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = clampPercent(((event.clientX - rect.left) / rect.width) * 100);
    const y = clampPercent(((event.clientY - rect.top) / rect.height) * 100);
    setOrigin({ x, y });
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
            aria-label={`Afficher la vidéo de ${product.name} en grand`}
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
            <span>Agrandir</span>
          </button>
        </div>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          className="product-zoom__trigger"
          onClick={() => setOpen(true)}
          aria-label={`Zoomer sur ${product.name}`}
          aria-haspopup="dialog"
        >
          {activePhoto ? (
            <Image
              className="product-art product-art--photo product-art--gallery"
              src={activePhoto.src}
              alt={`Photo du produit : ${product.name} — ${activePhoto.label}`}
              width={activePhoto.width}
              height={activePhoto.height}
              unoptimized
              decoding="async"
              priority={activeIndex === 0}
            />
          ) : (
            <ProductArt product={product} bare variant="page" image={image} />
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
            <span>Zoomer</span>
          </span>
        </button>
      )}

      {hasMultiple && gallery ? (
        <div className="product-zoom__thumbs" role="group" aria-label={`Médias de ${product.name}`}>
          {gallery.map((item, index) => {
            const thumbSrc = item.kind === "video" ? (item.poster ?? product.photo ?? item.src) : item.src;
            return (
              <button
                key={item.src}
                type="button"
                className={index === activeIndex ? "product-zoom__thumb is-active" : "product-zoom__thumb"}
                aria-pressed={index === activeIndex}
                aria-label={`${item.label} (${index + 1} sur ${gallery.length})`}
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
        aria-label={`Aperçu agrandi : ${product.name}`}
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
                    {deepZoom ? "Zoom ×1" : "Zoom ×2"}
                  </button>
                ) : null}
                <button
                  type="button"
                  className="product-zoom__close"
                  aria-label="Fermer l’aperçu agrandi"
                  onClick={closeDialog}
                >
                  Fermer ✕
                </button>
              </div>
            </div>
            <div className="product-zoom__stage">
              {hasMultiple ? (
                <button
                  type="button"
                  className="product-zoom__nav"
                  aria-label="Média précédent"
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
                  aria-label={deepZoom ? "Réduire le zoom" : "Zoomer ×2 sur l’image"}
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
                      <ProductArt product={product} bare decorative variant="zoom" image={image} />
                    )}
                  </span>
                </button>
              )}
              {hasMultiple ? (
                <button
                  type="button"
                  className="product-zoom__nav"
                  aria-label="Média suivant"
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
                aria-label={`Choisir un média de ${product.name}`}
              >
                {gallery.map((item, index) => {
                  const thumbSrc = item.kind === "video" ? (item.poster ?? product.photo ?? item.src) : item.src;
                  return (
                    <button
                      key={item.src}
                      type="button"
                      className={index === activeIndex ? "product-zoom__thumb is-active" : "product-zoom__thumb"}
                      aria-pressed={index === activeIndex}
                      aria-label={`${item.label} (${index + 1} sur ${gallery.length})`}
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
              {isVideo
                ? "Utilisez les flèches ← / → pour changer de média · Échap pour fermer"
                : "Cliquez sur l’image pour zoomer ×2 · Échap pour fermer"}
            </p>
          </>
        ) : null}
      </dialog>
    </>
  );
}
