import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";
export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#34456B",
          color: "#F7F2E9"
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase", opacity: 0.8 }}>Boutique de démonstration</div>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, marginTop: 24 }}>{SITE.name}</div>
        <div style={{ width: 160, height: 10, background: "#FF6B4A", marginTop: 32 }} />
        <div style={{ fontSize: 36, marginTop: 32 }}>{SITE.tagline}</div>
      </div>
    ),
    size
  );
}
