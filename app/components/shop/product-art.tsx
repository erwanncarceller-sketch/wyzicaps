import Image from "next/image";
import type { ReactNode } from "react";
import { DEFAULT_LOCALE, UI_COPY, type Locale } from "@/content/i18n";
import type { Product } from "@/content/product-helpers";

const ABYSS = "#070B14";
const NIGHT = "#0E1A2B";
const PARCHMENT = "#F0E6D2";

export type ArtVariant = "card" | "page" | "caption" | "cart" | "zoom";

type ProductArtProps = {
  product: Pick<Product, "slug" | "name" | "art" | "photo">;
  /** true en carte (décoratif), false sur la fiche (image informative). */
  decorative?: boolean;
  /** true : fond transparent, pour poser l'illustration sur une scène. */
  bare?: boolean;
  /** Préfixe des identifiants SVG : un même produit peut apparaître plusieurs fois sur une page. */
  variant?: ArtVariant;
  /** Illustration imprimée sur un tableau (même origine). Sans elle, le tableau montre un dégradé. */
  image?: string;
  locale?: Locale;
};

type Colors = readonly [string, string, string];
type Motif = Product["art"]["motif"];

function rgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function mix(hex: string, other: string, amount: number): string {
  const a = rgb(hex);
  const b = rgb(other);
  return `#${a.map((channel, index) => Math.round(channel + (b[index] - channel) * amount).toString(16).padStart(2, "0")).join("")}`;
}

const shade = (hex: string, amount: number) => mix(hex, "#000000", amount);
const tint = (hex: string, amount: number) => mix(hex, "#FFFFFF", amount);

function isLight(hex: string): boolean {
  const [r, g, b] = rgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
}

type KeyProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  legend?: string;
  legendColor: string;
  size?: number;
  glow?: string;
  center?: boolean;
};

/** Touche vue de face : jupe, flancs, dessus creusé, reflet et légende en haut à gauche. */
function Key({ x, y, w, h, color, legend, legendColor, size, glow, center = false }: KeyProps) {
  const top = h - 13;
  const fontSize = size ?? Math.min(13, Math.max(8, w / 3.2));
  return (
    <g filter={glow ? `url(#${glow})` : undefined}>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={shade(color, 0.45)} />
      <rect x={x + 2.5} y={y + 1.5} width={w - 5} height={h - 7} rx={6} fill={shade(color, 0.16)} />
      <rect x={x + 6} y={y + 3.5} width={w - 12} height={top} rx={5} fill={color} />
      <rect x={x + 8} y={y + 5} width={w - 16} height={Math.max(3, top * 0.3)} rx={3.5} fill="#FFFFFF" opacity={0.18} />
      {legend ? (
        <text
          x={center ? x + w / 2 : x + 10}
          y={center ? y + 3.5 + top / 2 + fontSize / 3 : y + 6 + fontSize}
          textAnchor={center ? "middle" : "start"}
          fontSize={fontSize}
          fontWeight={700}
          fill={legendColor}
        >
          {legend}
        </text>
      ) : null}
    </g>
  );
}

function SetArt({ colors, mods, accent, glowId, locale }: { colors: Colors; mods: string; accent: boolean | "escape"; glowId: string; locale: Locale }) {
  const [key, legend, glow] = colors;
  const accentLegend = isLight(glow) ? ABYSS : PARCHMENT;
  const modLegend = isLight(mods) ? (isLight(legend) ? ABYSS : legend) : isLight(legend) ? legend : PARCHMENT;
  const escape = accent ? { color: glow, legendColor: accentLegend, glow: glowId } : { color: mods, legendColor: modLegend };
  const enter = accent === true ? { color: glow, legendColor: accentLegend, glow: glowId } : { color: mods, legendColor: modLegend };
  const escLegend = locale === "fr" ? "Échap" : "Esc";
  const shiftLegend = locale === "fr" ? "Maj" : "Shift";
  const row1 = locale === "fr" ? ["A", "Z", "E", "R", "T", "Y"] : locale === "de" ? ["Q", "W", "E", "R", "T", "Z"] : ["Q", "W", "E", "R", "T", "Y"];
  const row2 = locale === "fr" ? ["Q", "S", "D", "F", "G"] : ["A", "S", "D", "F", "G"];
  return (
    <g transform="rotate(-7 200 150)">
      <rect x={34} y={66} width={332} height={158} rx={16} fill={mix(NIGHT, glow, 0.14)} stroke={glow} strokeOpacity={0.45} strokeWidth={1.5} />
      <rect x={40} y={72} width={320} height={146} rx={12} fill={shade(mix(NIGHT, glow, 0.1), 0.35)} />
      <Key x={46} y={78} w={44} h={42} legend={escLegend} size={8.5} {...escape} />
      {row1.map((letter, index) => (
        <Key key={letter} x={96 + index * 42} y={78} w={38} h={42} color={key} legend={letter} legendColor={legend} />
      ))}
      <Key x={46} y={124} w={58} h={42} color={mods} legend={shiftLegend} legendColor={modLegend} size={10} />
      {row2.map((letter, index) => (
        <Key key={letter} x={110 + index * 42} y={124} w={38} h={42} color={key} legend={letter} legendColor={legend} />
      ))}
      <Key x={320} y={124} w={34} h={88} legend="↵" size={13} {...enter} />
      <Key x={46} y={170} w={46} h={42} color={mods} legend="Ctrl" legendColor={modLegend} size={9.5} />
      <Key x={98} y={170} w={40} h={42} color={mods} legend="Alt" legendColor={modLegend} size={9.5} />
      <Key x={144} y={170} w={170} h={42} color={key} legendColor={legend} />
    </g>
  );
}

function Poro() {
  return (
    <g transform="translate(0 -14)">
      {[
        [0, -24, 13],
        [-22, -12, 12],
        [22, -12, 12],
        [-27, 8, 11],
        [27, 8, 11],
        [0, 22, 14]
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#FFFFFF" />
      ))}
      <circle r={30} fill="#FFFFFF" />
      <path d="M-14 -28 q-6 -15 -17 -17 q9 8 7 19 Z" fill="#C9A27A" />
      <path d="M14 -28 q6 -15 17 -17 q-9 8 -7 19 Z" fill="#C9A27A" />
      <circle cx={-10} cy={-4} r={5.5} fill="#1B2433" />
      <circle cx={10} cy={-4} r={5.5} fill="#1B2433" />
      <circle cx={-8.2} cy={-5.8} r={1.8} fill="#FFFFFF" />
      <circle cx={11.8} cy={-5.8} r={1.8} fill="#FFFFFF" />
      <path d="M-8 8 q8 6 16 0" fill="none" stroke="#1B2433" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M-4 10 q4 12 8 0 Z" fill="#F07A8C" />
    </g>
  );
}

function HexCrystal({ legend, glow, glowId }: { legend: string; glow: string; glowId: string }) {
  return (
    <g transform="translate(0 -16)">
      <circle r={38} fill="none" stroke={legend} strokeWidth={6} />
      <circle r={31} fill={shade(glow, 0.6)} />
      {[45, 135, 225, 315].map((angle) => (
        <circle key={angle} cx={38 * Math.cos((angle * Math.PI) / 180)} cy={38 * Math.sin((angle * Math.PI) / 180)} r={3.5} fill={tint(legend, 0.35)} />
      ))}
      <path d="M0 -26 L22 -13 L22 13 L0 26 L-22 13 L-22 -13 Z" fill={glow} filter={`url(#${glowId})`} />
      <path d="M0 -26 L22 -13 L0 0 L-22 -13 Z" fill={tint(glow, 0.5)} opacity={0.85} />
      <path d="M0 0 L22 13 L0 26 Z" fill={shade(glow, 0.3)} opacity={0.75} />
    </g>
  );
}

function Shuriken({ legend, glowId, base }: { legend: string; glowId: string; base: string }) {
  return (
    <g transform="translate(0 -16) rotate(18)">
      <path d="M0 -38 L8 -8 L38 0 L8 8 L0 38 L-8 8 L-38 0 L-8 -8 Z" fill={legend} filter={`url(#${glowId})`} />
      <circle r={8} fill={base} />
      <circle r={3.2} fill={legend} />
    </g>
  );
}

/** Le Spike de Valorant : corps hexagonal, trois broches, cœur rouge lumineux. */
function Spike({ legend, glow, glowId, base }: { legend: string; glow: string; glowId: string; base: string }) {
  return (
    <g transform="translate(0 -12)">
      <path d="M-14 -34 v-12 M0 -34 v-17 M14 -34 v-12" stroke={legend} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M-24 -34 L24 -34 L34 0 L24 32 L-24 32 L-34 0 Z" fill={shade(base, 0.25)} stroke={legend} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-16 -26 L16 -26 M-16 24 L16 24" stroke={legend} strokeOpacity={0.45} strokeWidth={2} />
      <path d="M0 -19 L13 0 L0 19 L-13 0 Z" fill={glow} filter={`url(#${glowId})`} />
      <path d="M0 -19 L13 0 L0 0 Z" fill={tint(glow, 0.45)} opacity={0.8} />
    </g>
  );
}

/** Flèche de reconnaissance et son onde sonar. */
function ReconArrow({ legend, glow, glowId }: { legend: string; glow: string; glowId: string }) {
  return (
    <g transform="translate(0 -14) rotate(-32)">
      <circle r={34} fill="none" stroke={glow} strokeOpacity={0.55} strokeWidth={2} strokeDasharray="4 6" />
      <circle r={20} fill="none" stroke={glow} strokeOpacity={0.85} strokeWidth={2.5} />
      <path d="M-46 0 H30" stroke={legend} strokeWidth={5} strokeLinecap="round" />
      <path d="M-46 0 l-9 -9 M-46 0 l-9 9 M-38 0 l-9 -9 M-38 0 l-9 9" stroke={legend} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M28 -11 L48 0 L28 11 Z" fill={glow} filter={`url(#${glowId})`} />
    </g>
  );
}

function KeycapArt({ colors, motif, glowId, locale }: { colors: Colors; motif?: Motif; glowId: string; locale: Locale }) {
  const [key, legend, glow] = colors;
  const translucent = motif === "poro" || motif === "spike";
  return (
    <g transform="translate(200 154)">
      <ellipse cx={0} cy={86} rx={122} ry={14} fill="#000000" opacity={0.45} />
      <path d="M-112 64 L-86 -70 Q-83 -84 -68 -84 L68 -84 Q83 -84 86 -70 L112 64 Q114 80 98 80 L-98 80 Q-114 80 -112 64 Z" fill={shade(key, 0.4)} />
      <path d="M-104 60 L-80 -66 Q-78 -76 -66 -76 L66 -76 Q78 -76 80 -66 L104 60 Z" fill={shade(key, 0.16)} />
      <rect x={-72} y={-74} width={144} height={114} rx={18} fill={key} opacity={translucent ? 0.92 : 1} />
      <ellipse cx={0} cy={-17} rx={60} ry={45} fill={shade(key, 0.07)} opacity={0.8} />
      {motif === "poro" ? <Poro /> : null}
      {motif === "hex" ? (
        <>
          <HexCrystal legend={legend} glow={glow} glowId={glowId} />
          <text x={-56} y={-48} fontSize={16} fontWeight={700} fill={legend}>↵</text>
        </>
      ) : null}
      {motif === "blade" ? <Shuriken legend={legend} glowId={glowId} base={key} /> : null}
      {motif === "spike" ? <Spike legend={legend} glow={glow} glowId={glowId} base={key} /> : null}
      {motif === "arrow" ? (
        <>
          <ReconArrow legend={legend} glow={glow} glowId={glowId} />
          <text x={-56} y={-48} fontSize={16} fontWeight={700} fill={legend}>↵</text>
        </>
      ) : null}
      {!motif || motif === "chevron" ? (
        <text x={0} y={-6} textAnchor="middle" fontSize={30} fontWeight={800} fill={legend}>
          {locale === "fr" ? "Échap" : "Esc"}
        </text>
      ) : null}
      {translucent ? <rect x={-72} y={-74} width={144} height={114} rx={18} fill={glow} opacity={0.14} /> : null}
      <rect x={-64} y={-68} width={128} height={28} rx={13} fill="#FFFFFF" opacity={0.2} />
    </g>
  );
}

function SpacebarArt({ colors, motif, glowId }: { colors: Colors; motif?: Motif; glowId: string }) {
  const [key, legend] = colors;
  return (
    <g transform="translate(200 158) rotate(-5)">
      <ellipse cx={0} cy={56} rx={180} ry={12} fill="#000000" opacity={0.45} />
      <rect x={-178} y={-48} width={356} height={98} rx={16} fill={shade(key, 0.45)} />
      <rect x={-172} y={-46} width={344} height={86} rx={14} fill={shade(key, 0.16)} />
      <rect x={-160} y={-41} width={320} height={66} rx={12} fill={key} />
      <rect x={-152} y={-37} width={304} height={18} rx={8} fill="#FFFFFF" opacity={0.16} />
      {motif === "chevron" ? (
        <g fill="none" stroke={legend} strokeWidth={5} strokeLinecap="square" strokeLinejoin="miter" filter={`url(#${glowId})`}>
          <path d="M-30 -22 L-14 -8 L-30 6" />
          <path d="M-8 -22 L8 -8 L-8 6" />
          <path d="M14 -22 L30 -8 L14 6" />
          <path d="M-140 -8 H-48 M48 -8 H140" strokeWidth={3} />
        </g>
      ) : (
        <>
          <rect x={-140} y={-10} width={280} height={3} rx={1.5} fill={legend} filter={`url(#${glowId})`} />
          <path d="M0 -20 L9 -8.5 L0 3 L-9 -8.5 Z" fill={legend} />
        </>
      )}
    </g>
  );
}

function NumpadArt({ colors, accent, glowId }: { colors: Colors; accent: boolean; glowId: string }) {
  const [key, legend, glow] = colors;
  const mods = mix(key, glow, 0.35);
  const accentLegend = isLight(glow) ? ABYSS : PARCHMENT;
  const legends = ["7", "8", "9", "4", "5", "6", "1", "2", "3"];
  return (
    <g transform="rotate(-6 200 150)">
      <rect x={92} y={32} width={220} height={224} rx={16} fill={mix(NIGHT, glow, 0.14)} stroke={glow} strokeOpacity={0.45} strokeWidth={1.5} />
      {legends.map((label, index) => (
        <Key key={label} x={104 + (index % 3) * 50} y={44 + Math.floor(index / 3) * 50} w={46} h={46} color={key} legend={label} legendColor={legend} size={13} />
      ))}
      <Key x={104} y={194} w={96} h={46} color={key} legend="0" legendColor={legend} size={13} />
      <Key x={204} y={194} w={46} h={46} color={key} legend="." legendColor={legend} size={13} />
      <Key x={254} y={44} w={46} h={96} color={mods} legend="+" legendColor={PARCHMENT} size={14} />
      <Key x={254} y={144} w={46} h={96} color={accent ? glow : mods} legend="↵" legendColor={accent ? accentLegend : PARCHMENT} size={14} glow={accent ? glowId : undefined} />
    </g>
  );
}

/** Tableau accroché : ombre portée, cadre (toile sombre ou aluminium), illustration et format. */
function TableauArt({ colors, label, image, uid, glowId, bare }: { colors: Colors; label?: string; image?: string; uid: string; glowId: string; bare: boolean }) {
  const [frame, ink, glow] = colors;
  const metal = isLight(frame);
  return (
    <g>
      {bare ? null : <ellipse cx={200} cy={58} rx={150} ry={70} fill={glow} opacity={0.12} filter={`url(#${glowId})`} />}
      <rect x={66} y={62} width={278} height={170} rx={3} fill="#000000" opacity={0.5} filter={`url(#${glowId})`} />
      <rect x={56} y={50} width={288} height={176} rx={metal ? 3 : 2} fill={frame} />
      {metal ? null : <rect x={338} y={52} width={6} height={174} fill={shade(frame, 0.5)} />}
      {image ? (
        <image href={image} x={62} y={56} width={276} height={164} preserveAspectRatio="xMidYMid slice" />
      ) : (
        <>
          <rect x={62} y={56} width={276} height={164} fill={`url(#${uid}-print)`} />
          <path d="M200 98 L224 138 L200 178 L176 138 Z" fill="none" stroke={ink} strokeWidth={3} />
          <path d="M200 116 L213 138 L200 160 L187 138 Z" fill={glow} filter={`url(#${glowId})`} />
        </>
      )}
      {metal ? <rect x={62} y={56} width={276} height={164} fill={`url(#${uid}-gloss)`} /> : null}
      {label ? (
        <text x={200} y={258} textAnchor="middle" fontSize={10} fontWeight={700} fill={ink} className="product-art__mono">
          {label}
        </text>
      ) : null}
    </g>
  );
}

function renderArt(product: ProductArtProps["product"], uid: string, image: string | undefined, bare: boolean, locale: Locale): ReactNode {
  const { kind, colors, accent = false, motif, label } = product.art;
  const glowId = `${uid}-glow`;
  switch (kind) {
    case "set":
      return <SetArt colors={colors} mods={product.art.mods ?? mix(colors[0], colors[1], 0.32)} accent={accent} glowId={glowId} locale={locale} />;
    case "keycap":
      return <KeycapArt colors={colors} motif={motif} glowId={glowId} locale={locale} />;
    case "spacebar":
      return <SpacebarArt colors={colors} motif={motif} glowId={glowId} />;
    case "numpad":
      return <NumpadArt colors={colors} accent={accent === true} glowId={glowId} />;
    case "tableau":
      return <TableauArt colors={colors} label={label} image={image} uid={uid} glowId={glowId} bare={bare} />;
  }
}

export function ProductArt({ product, decorative = false, bare = false, variant = "card", image, locale = DEFAULT_LOCALE }: ProductArtProps) {
  const copy = UI_COPY[locale].product;
  if (product.photo) {
    return (
      <Image
        className={`product-art product-art--photo product-art--photo-${variant}`}
        src={product.photo}
        alt={decorative ? "" : copy.photoAlt(product.name)}
        aria-hidden={decorative ? true : undefined}
        width={1024}
        height={768}
        unoptimized
        loading={variant === "page" ? undefined : "lazy"}
        decoding="async"
        priority={variant === "page"}
      />
    );
  }
  const uid = `${product.slug}-${variant}`;
  const glow = product.art.colors[2];
  const a11y = decorative
    ? ({ "aria-hidden": true, focusable: "false" } as const)
    : ({ role: "img", "aria-label": copy.illustrationAlt(product.name) } as const);
  return (
    <svg className="product-art" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" {...a11y}>
      <defs>
        <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {bare ? null : (
          <radialGradient id={`${uid}-bg`} cx="50%" cy="38%" r="72%">
            <stop offset="0" stopColor={mix(NIGHT, glow, 0.3)} />
            <stop offset="0.62" stopColor={NIGHT} />
            <stop offset="1" stopColor={ABYSS} />
          </radialGradient>
        )}
        {product.art.kind === "tableau" ? (
          <>
            <linearGradient id={`${uid}-print`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={mix(NIGHT, glow, 0.55)} />
              <stop offset="1" stopColor={ABYSS} />
            </linearGradient>
            <linearGradient id={`${uid}-gloss`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.22} />
              <stop offset="0.45" stopColor="#FFFFFF" stopOpacity={0} />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity={0.06} />
            </linearGradient>
          </>
        ) : null}
      </defs>
      {bare ? null : (
        <>
          <rect width={400} height={300} fill={`url(#${uid}-bg)`} />
          <circle cx={200} cy={150} r={126} fill="none" stroke={glow} strokeOpacity={0.22} strokeWidth={1.5} strokeDasharray="2 9" />
        </>
      )}
      {renderArt(product, uid, image, bare, locale)}
    </svg>
  );
}
