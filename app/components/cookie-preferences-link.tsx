"use client";

import { OPEN_CONSENT_EVENT } from "@/lib/tracking";

export function CookiePreferencesLink({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="footer-link-btn"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      {label}
    </button>
  );
}
