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
          backgroundColor: "#070B14",
          backgroundImage: "linear-gradient(135deg, #070B14 0%, #0E1A2B 55%, #1B3A4A 100%)",
          color: "#F0E6D2",
          border: "12px solid #C8AA6E"
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, textTransform: "uppercase", color: "#0AC8B9" }}>Keycaps inspirées de League of Legends</div>
        <div style={{ fontSize: 112, fontWeight: 700, lineHeight: 1.05, marginTop: 24 }}>{SITE.name}</div>
        <div style={{ width: 180, height: 6, background: "#C8AA6E", marginTop: 32 }} />
        <div style={{ fontSize: 38, marginTop: 32, color: "#C8AA6E" }}>{SITE.tagline}</div>
        <div style={{ fontSize: 22, marginTop: 40, color: "#B8B3A8" }}>Boutique de démonstration, projet de fan non affilié à Riot Games.</div>
      </div>
    ),
    size
  );
}
