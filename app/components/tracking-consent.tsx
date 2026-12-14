"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTracking } from "@/app/components/catalog-provider";
import { useLocale } from "@/app/components/locale-provider";
import { UI_COPY } from "@/content/i18n";
import {
  OPEN_CONSENT_EVENT,
  ensureGoogleConsentMode,
  ensureMetaPixel,
  hasActiveTrackers,
  readStoredConsent,
  trackPageView,
  writeStoredConsent,
  type ConsentChoice,
} from "@/lib/tracking";

const CONSENT_CHANGE_EVENT = "wyzicaps:consent-changed";

function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, callback);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
}

export function TrackingConsent() {
  const locale = useLocale();
  const pathname = usePathname();
  const config = useTracking();
  const copy = UI_COPY[locale].cookies;

  const consent = useSyncExternalStore(
    subscribeConsent,
    readStoredConsent,
    () => "unresolved" as const
  );
  const [manualOpen, setManualOpen] = useState(false);
  const lastTrackedPathRef = useRef<string | null>(null);

  const trackersActive = hasActiveTrackers(config);
  const effectiveConsent: ConsentChoice | null = consent === "unresolved" ? null : consent;
  const visible = manualOpen || (trackersActive && consent === null);

  useEffect(() => {
    function handleOpen() {
      setManualOpen(true);
    }
    window.addEventListener(OPEN_CONSENT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!visible) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && manualOpen) {
        setManualOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible, manualOpen]);

  useEffect(() => {
    if (!trackersActive || consent === "unresolved") return;
    ensureGoogleConsentMode(config, effectiveConsent);
    ensureMetaPixel(config, effectiveConsent);
  }, [trackersActive, config, consent, effectiveConsent]);

  useEffect(() => {
    if (!trackersActive || consent === "unresolved" || !pathname) return;
    if (lastTrackedPathRef.current === null) {
      lastTrackedPathRef.current = pathname;
      return;
    }
    if (lastTrackedPathRef.current !== pathname) {
      lastTrackedPathRef.current = pathname;
      trackPageView(pathname, config, effectiveConsent);
    }
  }, [trackersActive, config, consent, effectiveConsent, pathname]);

  if (!visible) return null;

  function choose(choice: ConsentChoice) {
    writeStoredConsent(choice);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
    setManualOpen(false);
  }

  return (
    <aside
      className="cookie-banner"
      role="dialog"
      aria-label={copy.dialogAria}
      aria-live="polite"
    >
      <div className="cookie-banner__body">
        <p className="cookie-banner__title">{copy.title}</p>
        <p className="cookie-banner__text">
          {trackersActive ? copy.body : copy.noTrackersNote}
        </p>
        {effectiveConsent ? (
          <p className="cookie-banner__status">
            {copy.statusLabel}{" "}
            <strong>
              {effectiveConsent === "granted" ? copy.statusGranted : copy.statusDenied}
            </strong>
          </p>
        ) : null}
      </div>
      <div className="cookie-banner__actions">
        <button
          type="button"
          className="cookie-banner__btn cookie-banner__btn--primary"
          onClick={() => choose("granted")}
        >
          {copy.acceptAll}
        </button>
        <button
          type="button"
          className="cookie-banner__btn cookie-banner__btn--secondary"
          onClick={() => choose("denied")}
        >
          {copy.rejectAll}
        </button>
        <Link className="cookie-banner__link" href="/confidentialite" onClick={() => setManualOpen(false)}>
          {copy.privacyLink}
        </Link>
        {manualOpen ? (
          <button
            type="button"
            className="cookie-banner__close"
            onClick={() => setManualOpen(false)}
          >
            {copy.close}
          </button>
        ) : null}
      </div>
    </aside>
  );
}
