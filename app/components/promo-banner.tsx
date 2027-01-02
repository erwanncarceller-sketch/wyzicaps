"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/app/components/locale-provider";
import { PROMO_BANNER } from "@/content/promo";

const DISMISS_KEY = `wyzicaps:promo-dismissed:${PROMO_BANNER.code}`;
const DISMISS_EVENT = "wyzicaps:promo-dismissed";

function subscribeDismissed(onChange: () => void): () => void {
  window.addEventListener(DISMISS_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(DISMISS_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getDismissedSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export function PromoBanner() {
  const locale = useLocale();
  const copy = PROMO_BANNER.copy[locale];
  const dismissed = useSyncExternalStore(subscribeDismissed, getDismissedSnapshot, () => false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (dismissed) return null;

  async function handleCopy() {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROMO_BANNER.code);
        ok = true;
      }
    } catch {
      // Fallback ci-dessous.
    }
    if (!ok) {
      try {
        const input = document.createElement("textarea");
        input.value = PROMO_BANNER.code;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
  }

  function handleDismiss() {
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // sessionStorage indisponible.
    }
    window.dispatchEvent(new Event(DISMISS_EVENT));
  }

  return (
    <div className="promo-banner" role="region" aria-label={copy.regionAria}>
      <div className="promo-banner__inner shell">
        <p className="promo-banner__text">
          <span className="promo-banner__badge">{copy.badge}</span>
          {copy.message}
        </p>
        <button
          type="button"
          className="promo-banner__code"
          data-copied={copied || undefined}
          onClick={handleCopy}
          aria-label={copy.copyAria}
        >
          <svg
            viewBox="0 0 16 16"
            width="13"
            height="13"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            {copied ? (
              <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <>
                <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5" />
                <path d="M3 10.5V4a1 1 0 011-1h6.5" strokeLinecap="round" />
              </>
            )}
          </svg>
          <span>{copied ? copy.copiedLabel : PROMO_BANNER.code}</span>
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? copy.copiedLabel : ""}
        </span>
        <button
          type="button"
          className="promo-banner__close"
          onClick={handleDismiss}
          aria-label={copy.dismissAria}
        >
          ×
        </button>
      </div>
    </div>
  );
}
