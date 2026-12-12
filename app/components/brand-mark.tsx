import { SITE } from "@/content/site";
/** Logo : touche vue de dessus, « W » Parchemin, et un trait partagé entre l'Or (League of Legends) et le Rouge (Valorant). */
export function BrandMark({ showName = true }: { showName?: boolean }) {
  return (
    <span className="brand-mark">
      <svg className="brand-mark__key" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect x="5" y="5" width="54" height="54" rx="12" fill="#0E1A2B" stroke="#F0E6D2" strokeWidth="2.5" />
        <rect x="12" y="10" width="40" height="34" rx="8" fill="none" stroke="#F0E6D2" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M18.5 19 l5.5 16 l8 -10 l8 10 l5.5 -16" fill="none" stroke="#F0E6D2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 51 h15" stroke="#C8AA6E" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M34 51 h15" stroke="#FF4655" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      {showName ? (
        <span className="brand-mark__name">
          Wyzi<span>Caps</span>
        </span>
      ) : (
        <span className="sr-only">{SITE.name}</span>
      )}
    </span>
  );
}
