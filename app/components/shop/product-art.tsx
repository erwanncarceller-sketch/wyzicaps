import type { ReactNode } from "react";
import type { Product } from "@/content/products";

const ABYSS = "#070B14";
const NIGHT = "#0E1A2B";
const PARCHMENT = "#F0E6D2";
const STEEL = "#C9CED6";

export type ArtVariant = "card" | "page" | "caption" | "cart";

type ProductArtProps = {
  product: Pick<Product, "slug" | "name" | "art">;
  /** true en carte (décoratif), false sur la fiche (image informative). */
  decorative?: boolean;
  /** true : fond transparent, pour poser l'illustration sur une scène. */
  bare?: boolean;
  /** Préfixe des identifiants SVG : un même produit peut apparaître plusieurs fois sur une page. */
  variant?: ArtVariant;
};

type Colors = readonly [string, string, string];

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

function SetArt({ colors, mods, accent, glowId }: { colors: Colors; mods: string; accent: boolean | "escape"; glowId: string }) {
  const [key, legend, glow] = colors;
  const accentLegend = isLight(glow) ? ABYSS : PARCHMENT;
  const modLegend = isLight(mods) ? (isLight(legend) ? ABYSS : legend) : isLight(legend) ? legend : PARCHMENT;
  const escape = accent ? { color: glow, legendColor: accentLegend, glow: glowId } : { color: mods, legendColor: modLegend };
  const enter = accent === true ? { color: glow, legendColor: accentLegend, glow: glowId } : { color: mods, legendColor: modLegend };
  return (
    <g transform="rotate(-7 200 150)">
      <rect x={34} y={66} width={332} height={158} rx={16} fill={mix(NIGHT, glow, 0.14)} stroke={glow} strokeOpacity={0.45} strokeWidth={1.5} />
      <rect x={40} y={72} width={320} height={146} rx={12} fill={shade(mix(NIGHT, glow, 0.1), 0.35)} />
      <Key x={46} y={78} w={44} h={42} legend="Échap" size={8.5} {...escape} />
      {["A", "Z", "E", "R", "T", "Y"].map((letter, index) => (
        <Key key={letter} x={96 + index * 42} y={78} w={38} h={42} color={key} legend={letter} legendColor={legend} />
      ))}
      <Key x={46} y={124} w={58} h={42} color={mods} legend="Maj" legendColor={modLegend} size={10} />
      {["Q", "S", "D", "F", "G"].map((letter, index) => (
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

function KeycapArt({ colors, motif, glowId }: { colors: Colors; motif?: Product["art"]["motif"]; glowId: string }) {
  const [key, legend, glow] = colors;
  return (
    <g transform="translate(200 154)">
      <ellipse cx={0} cy={86} rx={122} ry={14} fill="#000000" opacity={0.45} />
      <path d="M-112 64 L-86 -70 Q-83 -84 -68 -84 L68 -84 Q83 -84 86 -70 L112 64 Q114 80 98 80 L-98 80 Q-114 80 -112 64 Z" fill={shade(key, 0.4)} />
      <path d="M-104 60 L-80 -66 Q-78 -76 -66 -76 L66 -76 Q78 -76 80 -66 L104 60 Z" fill={shade(key, 0.16)} />
      <rect x={-72} y={-74} width={144} height={114} rx={18} fill={key} opacity={motif === "poro" ? 0.92 : 1} />
      <ellipse cx={0} cy={-17} rx={60} ry={45} fill={shade(key, 0.07)} opacity={0.8} />
      {motif === "poro" ? <Poro /> : null}
      {motif === "hex" ? (
        <>
          <HexCrystal legend={legend} glow={glow} glowId={glowId} />
          <text x={-56} y={-48} fontSize={16} fontWeight={700} fill={legend}>↵</text>
        </>
      ) : null}
      {motif === "blade" ? <Shuriken legend={legend} glowId={glowId} base={key} /> : null}
      {!motif ? (
        <text x={0} y={-6} textAnchor="middle" fontSize={30} fontWeight={800} fill={legend}>
          Échap
        </text>
      ) : null}
      {motif === "poro" ? <rect x={-72} y={-74} width={144} height={114} rx={18} fill={glow} opacity={0.16} /> : null}
      <rect x={-64} y={-68} width={128} height={28} rx={13} fill="#FFFFFF" opacity={0.2} />
    </g>
  );
}

function SpacebarArt({ colors, glowId }: { colors: Colors; glowId: string }) {
  const [key, legend] = colors;
  return (
    <g transform="translate(200 158) rotate(-5)">
      <ellipse cx={0} cy={56} rx={180} ry={12} fill="#000000" opacity={0.45} />
      <rect x={-178} y={-48} width={356} height={98} rx={16} fill={shade(key, 0.45)} />
      <rect x={-172} y={-46} width={344} height={86} rx={14} fill={shade(key, 0.16)} />
      <rect x={-160} y={-41} width={320} height={66} rx={12} fill={key} />
      <rect x={-152} y={-37} width={304} height={18} rx={8} fill="#FFFFFF" opacity={0.16} />
      <rect x={-140} y={-10} width={280} height={3} rx={1.5} fill={legend} filter={`url(#${glowId})`} />
      <path d="M0 -20 L9 -8.5 L0 3 L-9 -8.5 Z" fill={legend} />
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

function ToolArt({ colors, accent, motif, glowId }: { colors: Colors; accent: boolean; motif?: Product["art"]["motif"]; glowId: string }) {
  const [handle, trim, glow] = colors;
  if (motif === "vial") {
    return (
      <g>
        <g transform="translate(160 156)">
          <ellipse cx={0} cy={96} rx={78} ry={10} fill="#000000" opacity={0.45} />
          <path d="M-16 -66 h32 v34 l40 70 q10 22 -12 30 h-88 q-22 -8 -12 -30 l40 -70 Z" fill={tint(handle, 0.12)} opacity={0.55} stroke={tint(handle, 0.5)} strokeWidth={2} />
          <path d="M-42 20 h84 l14 24 q8 18 -10 24 h-92 q-18 -6 -10 -24 Z" fill={glow} filter={`url(#${glowId})`} />
          <circle cx={-14} cy={40} r={5} fill={tint(glow, 0.6)} />
          <circle cx={10} cy={28} r={3.5} fill={tint(glow, 0.6)} />
          <circle cx={22} cy={48} r={4} fill={tint(glow, 0.6)} />
          <rect x={-20} y={-82} width={40} height={18} rx={5} fill={trim} />
          <path d="M-10 -52 v40" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={4} strokeLinecap="round" />
        </g>
        <g transform="rotate(28 300 150)">
          <rect x={286} y={60} width={16} height={130} rx={8} fill={trim} />
          <rect x={284} y={180} width={20} height={22} rx={4} fill={STEEL} />
          <path d="M286 202 q8 34 8 40 q0 -6 8 -40 Z" fill={tint(glow, 0.2)} />
        </g>
      </g>
    );
  }
  return (
    <g transform="rotate(-16 200 150)">
      <ellipse cx={210} cy={214} rx={150} ry={12} fill="#000000" opacity={0.4} />
      <path d="M214 140 C262 92 330 96 350 138" fill="none" stroke={STEEL} strokeWidth={5} strokeLinecap="round" />
      <path d="M214 160 C262 208 330 204 350 162" fill="none" stroke={STEEL} strokeWidth={5} strokeLinecap="round" />
      <path d="M350 138 q10 12 0 24" fill="none" stroke={STEEL} strokeWidth={5} strokeLinecap="round" />
      <rect x={60} y={124} width={156} height={52} rx={26} fill={shade(handle, 0.3)} />
      <rect x={60} y={124} width={156} height={44} rx={22} fill={handle} />
      <rect x={74} y={130} width={128} height={12} rx={6} fill="#FFFFFF" opacity={0.18} />
      <rect x={196} y={118} width={18} height={64} rx={5} fill={trim} />
      {accent ? <circle cx={108} cy={148} r={10} fill={glow} filter={`url(#${glowId})`} /> : null}
    </g>
  );
}

function MatArt({ colors, label, glowId }: { colors: Colors; label?: string; glowId: string }) {
  const [mat, ink, glow] = colors;
  return (
    <g transform="rotate(-6 200 150)">
      <rect x={24} y={74} width={352} height={168} rx={16} fill={shade(mat, 0.35)} />
      <rect x={24} y={70} width={352} height={164} rx={16} fill={mat} />
      {[
        "M60 100 l26 26 M86 100 l-26 26 M73 96 v34",
        "M300 196 l20 20 M320 196 l-20 20 M310 192 v28",
        "M330 92 l14 14 M344 92 l-14 14"
      ].map((d) => (
        <path key={d} d={d} stroke="#FFFFFF" strokeOpacity={0.65} strokeWidth={2} strokeLinecap="round" />
      ))}
      <rect x={34} y={80} width={332} height={144} rx={10} fill="none" stroke={ink} strokeOpacity={0.4} strokeWidth={1.5} strokeDasharray="5 6" />
      <rect x={96} y={116} width={176} height={74} rx={9} fill={ink} />
      {Array.from({ length: 4 }, (_, row) => (
        <path key={row} d={`M108 ${132 + row * 15} H260`} stroke={glow} strokeOpacity={0.5} strokeWidth={8} strokeDasharray="10 4" />
      ))}
      <rect x={298} y={126} width={36} height={54} rx={17} fill={ink} />
      <path d="M316 132 v12" stroke={glow} strokeWidth={3} strokeLinecap="round" filter={`url(#${glowId})`} />
      {label ? (
        <text x={44} y={222} fontSize={12} fontWeight={700} fill={ink} className="product-art__mono">
          {label}
        </text>
      ) : null}
    </g>
  );
}

function CableArt({ colors, accent, glowId }: { colors: Colors; accent: boolean; glowId: string }) {
  const [wire, copper, glow] = colors;
  const coil = "M66 160 H104 C104 116 146 116 146 160 C146 204 188 204 188 160 C188 116 230 116 230 160 C230 204 272 204 272 160 H326";
  return (
    <g transform="rotate(-6 200 150)">
      <path d={coil} fill="none" stroke={shade(wire, 0.35)} strokeWidth={12} strokeLinecap="round" />
      <path d={coil} fill="none" stroke={wire} strokeWidth={8} strokeLinecap="round" />
      <path d={coil} fill="none" stroke="#FFFFFF" strokeOpacity={0.3} strokeWidth={2} strokeLinecap="round" transform="translate(0 -2)" />
      <rect x={24} y={138} width={46} height={44} rx={9} fill={copper} />
      <rect x={30} y={144} width={8} height={32} rx={3} fill={shade(copper, 0.3)} />
      <rect x={44} y={144} width={8} height={32} rx={3} fill={shade(copper, 0.3)} />
      <rect x={322} y={146} width={50} height={28} rx={8} fill={shade(copper, 0.25)} />
      <rect x={368} y={152} width={14} height={16} rx={4} fill={STEEL} />
      {accent ? <circle cx={60} cy={160} r={5} fill={glow} filter={`url(#${glowId})`} /> : null}
    </g>
  );
}

function renderArt(product: ProductArtProps["product"], glowId: string): ReactNode {
  const { kind, colors, accent = false, motif, label } = product.art;
  switch (kind) {
    case "set":
      return <SetArt colors={colors} mods={product.art.mods ?? mix(colors[0], colors[1], 0.32)} accent={accent} glowId={glowId} />;
    case "keycap":
      return <KeycapArt colors={colors} motif={motif} glowId={glowId} />;
    case "spacebar":
      return <SpacebarArt colors={colors} glowId={glowId} />;
    case "numpad":
      return <NumpadArt colors={colors} accent={accent === true} glowId={glowId} />;
    case "tool":
      return <ToolArt colors={colors} accent={accent === true} motif={motif} glowId={glowId} />;
    case "mat":
      return <MatArt colors={colors} label={label} glowId={glowId} />;
    case "cable":
      return <CableArt colors={colors} accent={accent === true} glowId={glowId} />;
  }
}

export function ProductArt({ product, decorative = false, bare = false, variant = "card" }: ProductArtProps) {
  const uid = `${product.slug}-${variant}`;
  const glow = product.art.colors[2];
  const a11y = decorative
    ? ({ "aria-hidden": true, focusable: "false" } as const)
    : ({ role: "img", "aria-label": `Illustration : ${product.name}` } as const);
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
      </defs>
      {bare ? null : (
        <>
          <rect width={400} height={300} fill={`url(#${uid}-bg)`} />
          <circle cx={200} cy={150} r={126} fill="none" stroke={glow} strokeOpacity={0.22} strokeWidth={1.5} strokeDasharray="2 9" />
        </>
      )}
      {renderArt(product, `${uid}-glow`)}
    </svg>
  );
}
