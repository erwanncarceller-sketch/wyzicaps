import Image from "next/image";
import { SITE } from "@/content/site";

/** Logo WyZiCaps : touche mécanique WZ (Option A) et logotype WyZiCaps. */
export function BrandMark({ showName = true }: { showName?: boolean }) {
  return (
    <span className="brand-mark">
      <Image
        className="brand-mark__key"
        src="/brand/wyzicaps-icon-192.png"
        alt=""
        aria-hidden="true"
        width={38}
        height={38}
        unoptimized
        priority
      />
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
