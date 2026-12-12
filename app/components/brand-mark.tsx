import { SITE } from "@/content/site";
/** Logo : touche hexagonale cerclée d'Or, « W » Parchemin et rune turquoise, suivie du mot-symbole. */
export function BrandMark({ showName = true }: { showName?: boolean }) {
  return (
    <span className="brand-mark">
      <svg className="brand-mark__key" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <path d="M32 3 L57 17.5 V46.5 L32 61 L7 46.5 V17.5 Z" fill="#0E1A2B" stroke="#C8AA6E" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M32 9.5 L51.5 20.75 V43.25 L32 54.5 L12.5 43.25 V20.75 Z" fill="none" stroke="#C8AA6E" strokeOpacity="0.4" strokeWidth="1" />
        <path d="M18.5 25 l5.5 16.5 l8 -10.5 l8 10.5 l5.5 -16.5" fill="none" stroke="#F0E6D2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 13 l3.2 3.2 l-3.2 3.2 l-3.2 -3.2 Z" fill="#0AC8B9" />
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
