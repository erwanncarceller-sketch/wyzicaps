import { useId } from "react";
import { SITE } from "@/content/site";

/** Logo WyZiCaps : touche mécanique 3D avec monogramme WZ et double barre Or (LoL) / Rouge (Valorant). */
export function BrandMark({ showName = true }: { showName?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `wz-z-${uid}`;
  const dishId = `wz-dish-${uid}`;

  return (
    <span className="brand-mark">
      <svg className="brand-mark__key" width={38} height={38} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4C684" />
            <stop offset="52%" stopColor="#C8AA6E" />
            <stop offset="100%" stopColor="#FF4655" />
          </linearGradient>
          <linearGradient id={dishId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#162944" />
            <stop offset="100%" stopColor="#0C1728" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="58" height="58" rx="13" fill="#070B14" stroke="#F0E6D2" strokeOpacity="0.88" strokeWidth="2.2" />
        <rect x="6.5" y="5.5" width="51" height="51" rx="10.5" fill="#0E1A2B" />
        <rect x="10.5" y="8.5" width="43" height="35" rx="8" fill={`url(#${dishId})`} stroke="#F0E6D2" strokeOpacity="0.32" strokeWidth="1.25" />
        <path d="M16 11.5 h32" stroke="#F0E6D2" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M15 18 l3.8 15.5 l4.6 -10.5 l4.6 10.5 l3.8 -15.5" fill="none" stroke="#F0E6D2" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M35.5 18 H48.5 L35.5 33.5 H48.5" fill="none" stroke={`url(#${gradId})`} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 50.5 h16" stroke="#C8AA6E" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M34 50.5 h16" stroke="#FF4655" strokeWidth="3.4" strokeLinecap="round" />
      </svg>
      {showName ? (
        <span className="brand-mark__name">
          Wy<span className="brand-mark__z">Z</span>i<span className="brand-mark__caps">Caps</span>
        </span>
      ) : (
        <span className="sr-only">{SITE.name}</span>
      )}
    </span>
  );
}
