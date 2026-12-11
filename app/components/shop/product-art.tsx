import type { ReactNode } from "react";
import type { Product } from "@/content/products";

const ACCENT = "#FF6B4A";
const SLATE = "#34456B";
const PAPER = "#F7F2E9";
const INK = "#1F2233";

type ProductArtProps = {
  product: Pick<Product, "slug" | "name" | "art">;
  /** true en carte (décoratif), false sur la fiche (image informative). */
  decorative?: boolean;
};

type KeyProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  legend: string;
  legendFill: string;
  ink: string;
  label?: string;
};

function Key({ x, y, w, h, fill, legend, legendFill, ink, label }: KeyProps) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} stroke={ink} strokeOpacity={0.35} strokeWidth={1.5} />
      <rect x={x + 5} y={y + 4} width={w - 10} height={h - 11} rx={4} fill="none" stroke={ink} strokeOpacity={0.2} strokeWidth={1} />
      <text x={x + w / 2} y={y + h / 2 + 3} textAnchor="middle" fontSize={Math.min(13, w / 2.2)} fontWeight={700} fill={legendFill} fontFamily="var(--font-display)">
        {label ?? legend}
      </text>
    </g>
  );
}

function SetArt({ colors, accent }: { colors: readonly [string, string, string]; accent?: boolean }) {
  const [, key, ink] = colors;
  const dark = accent ? SLATE : key;
  const darkLegend = accent ? PAPER : ink;
  const rows = ["A", "Z", "E", "R", "T", "Y"];
  return (
    <g>
      <Key x={50} y={60} w={50} h={50} fill={accent ? ACCENT : key} legend="Échap" label="Éch" legendFill={accent ? INK : ink} ink={ink} />
      {rows.map((letter, index) => (
        <Key key={letter} x={110 + index * 40} y={60} w={36} h={50} fill={key} legend={letter} legendFill={ink} ink={ink} />
      ))}
      <Key x={50} y={120} w={70} h={50} fill={dark} legend="Maj" legendFill={darkLegend} ink={ink} />
      {["Q", "S", "D", "F", "G"].map((letter, index) => (
        <Key key={letter} x={130 + index * 40} y={120} w={36} h={50} fill={key} legend={letter} legendFill={ink} ink={ink} />
      ))}
      <Key x={330} y={120} w={20} h={110} fill={accent ? ACCENT : key} legend="↵" legendFill={accent ? INK : ink} ink={ink} />
      <Key x={50} y={180} w={50} h={50} fill={dark} legend="Ctrl" legendFill={darkLegend} ink={ink} />
      <Key x={110} y={180} w={210} h={50} fill={key} legend="" legendFill={ink} ink={ink} />
    </g>
  );
}

function KeycapArt({ colors, accent }: { colors: readonly [string, string, string]; accent?: boolean }) {
  const [, key, ink] = colors;
  const legendFill = key === ACCENT ? INK : key === SLATE ? PAPER : ink;
  return (
    <g>
      <polygon points="130,90 270,90 300,230 100,230" fill={key} stroke={ink} strokeOpacity={0.35} strokeWidth={2} strokeLinejoin="round" />
      <rect x={140} y={100} width={120} height={90} rx={10} fill="none" stroke={ink} strokeOpacity={0.25} strokeWidth={1.5} />
      <text x={200} y={155} textAnchor="middle" fontSize={26} fontWeight={800} fill={legendFill} fontFamily="var(--font-display)">
        Esc
      </text>
      {accent ? <circle cx={300} cy={80} r={8} fill={ACCENT} /> : null}
    </g>
  );
}

function SpacebarArt({ colors }: { colors: readonly [string, string, string] }) {
  const [, key, ink] = colors;
  return (
    <g>
      <rect x={40} y={110} width={320} height={90} rx={12} fill={key} stroke={ink} strokeOpacity={0.35} strokeWidth={2} />
      <rect x={52} y={120} width={296} height={62} rx={8} fill="none" stroke={ink} strokeOpacity={0.25} strokeWidth={1.5} />
      <text x={200} y={158} textAnchor="middle" fontSize={20} fontWeight={800} fill={ink} fontFamily="var(--font-display)" letterSpacing="4">
        6,25U
      </text>
    </g>
  );
}

function NumpadArt({ colors, accent }: { colors: readonly [string, string, string]; accent?: boolean }) {
  const [, key, ink] = colors;
  const legends = ["7", "8", "9", "4", "5", "6", "1", "2", "3"];
  return (
    <g>
      {legends.map((legend, index) => (
        <Key key={legend} x={110 + (index % 3) * 58} y={40 + Math.floor(index / 3) * 58} w={52} h={52} fill={key} legend={legend} legendFill={ink} ink={ink} />
      ))}
      <Key x={110} y={214} w={110} h={52} fill={key} legend="0" legendFill={ink} ink={ink} />
      <Key x={226} y={214} w={52} h={52} fill={accent ? ACCENT : key} legend="↵" legendFill={INK} ink={ink} />
      <Key x={284} y={40} w={52} h={110} fill={SLATE} legend="+" legendFill={PAPER} ink={ink} />
    </g>
  );
}

function ToolArt({ colors, accent }: { colors: readonly [string, string, string]; accent?: boolean }) {
  const [, handle, ink] = colors;
  return (
    <g>
      <rect x={70} y={120} width={130} height={60} rx={30} fill={handle} stroke={ink} strokeOpacity={0.35} strokeWidth={2} />
      <path d="M200 150 H320 M320 150 L350 120 M320 150 L350 180" fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      {accent ? <rect x={110} y={140} width={50} height={20} rx={10} fill={ACCENT} /> : null}
    </g>
  );
}

function MatArt({ colors }: { colors: readonly [string, string, string] }) {
  const [, mat, ink] = colors;
  return (
    <g>
      <rect x={30} y={70} width={340} height={160} rx={14} fill={mat} stroke={ink} strokeOpacity={0.35} strokeWidth={2} />
      <rect x={42} y={82} width={316} height={136} rx={8} fill="none" stroke={ink} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="6 6" />
      <rect x={110} y={110} width={140} height={70} rx={8} fill={PAPER} stroke={ink} strokeOpacity={0.35} strokeWidth={1.5} />
      <rect x={290} y={115} width={32} height={50} rx={14} fill={PAPER} stroke={ink} strokeOpacity={0.35} strokeWidth={1.5} />
      <text x={70} y={207} fontSize={12} fontWeight={700} fill={ink} fontFamily="var(--font-mono)">
        80 × 30 cm
      </text>
    </g>
  );
}

function CableArt({ colors, accent }: { colors: readonly [string, string, string]; accent?: boolean }) {
  const [, wire, ink] = colors;
  return (
    <g>
      <path
        d="M70 150 H110 C110 110 150 110 150 150 C150 190 190 190 190 150 C190 110 230 110 230 150 C230 190 270 190 270 150 H320"
        fill="none"
        stroke={wire}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <rect x={40} y={130} width={36} height={40} rx={6} fill={ink} />
      <rect x={316} y={134} width={40} height={32} rx={6} fill={ink} />
      {accent ? <rect x={322} y={142} width={14} height={16} rx={3} fill={ACCENT} /> : null}
    </g>
  );
}

function renderArt(kind: Product["art"]["kind"], colors: readonly [string, string, string], accent?: boolean): ReactNode {
  switch (kind) {
    case "set":
      return <SetArt colors={colors} accent={accent} />;
    case "keycap":
      return <KeycapArt colors={colors} accent={accent} />;
    case "spacebar":
      return <SpacebarArt colors={colors} />;
    case "numpad":
      return <NumpadArt colors={colors} accent={accent} />;
    case "tool":
      return <ToolArt colors={colors} accent={accent} />;
    case "mat":
      return <MatArt colors={colors} />;
    case "cable":
      return <CableArt colors={colors} accent={accent} />;
  }
}

export function ProductArt({ product, decorative = false }: ProductArtProps) {
  const { slug, name, art } = product;
  const shadeId = `${slug}-shade`;
  const a11y = decorative
    ? ({ "aria-hidden": true, focusable: "false" } as const)
    : ({ role: "img", "aria-label": `Illustration : ${name}` } as const);
  return (
    <svg className="product-art" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" {...a11y}>
      <defs>
        <linearGradient id={shadeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={art.colors[0]} />
          <stop offset="1" stopColor={art.colors[0]} stopOpacity={0.85} />
        </linearGradient>
      </defs>
      <rect width={400} height={300} fill={`url(#${shadeId})`} />
      {renderArt(art.kind, art.colors, art.accent)}
    </svg>
  );
}
