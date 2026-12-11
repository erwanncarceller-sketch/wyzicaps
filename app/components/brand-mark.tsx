import { SITE } from "@/content/site";

/** Logo : touche stylisée « W » (Ardoise, avec un point Mandarine) suivie du mot-symbole. */
export function BrandMark({ showName = true }: { showName?: boolean }) {
  return (
    <span className="brand-mark">
      <svg className="brand-mark__key" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="14" fill="#34456B" />
        <rect x="8" y="7" width="48" height="42" rx="9" fill="none" stroke="#F7F2E9" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M14 18l7 24 11-16 11 16 7-24" fill="none" stroke="#F7F2E9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="52" cy="14" r="5" fill="#FF6B4A" />
      </svg>
      {showName ? <span className="brand-mark__name">{SITE.name}</span> : <span className="sr-only">{SITE.name}</span>}
    </span>
  );
}