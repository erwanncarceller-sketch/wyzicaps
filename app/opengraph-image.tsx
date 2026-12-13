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
          borderTop: "12px solid #C8AA6E",
          borderBottom: "12px solid #FF4655"
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, textTransform: "uppercase" }}>
          <span style={{ color: "#C8AA6E" }}>League of Legends</span>
          <span style={{ color: "#B8B3A8", margin: "0 18px" }}>·</span>
          <span style={{ color: "#FF4655" }}>Valorant</span>
        </div>
        <div style={{ display: "flex", fontSize: 112, fontWeight: 700, lineHeight: 1.05, marginTop: 24 }}>
          <span>Wy</span>
          <span style={{ color: "#C8AA6E", fontWeight: 900 }}>Z</span>
          <span>i</span>
          <span style={{ color: "#B8B3A8", fontWeight: 600 }}>Caps</span>
        </div>
        <div style={{ display: "flex", marginTop: 32 }}>
          <div style={{ width: 90, height: 6, background: "#C8AA6E" }} />
          <div style={{ width: 90, height: 6, background: "#FF4655", marginLeft: 12 }} />
        </div>
        <div style={{ fontSize: 38, marginTop: 32, color: "#F0E6D2" }}>{SITE.tagline}</div>
        <div style={{ fontSize: 22, marginTop: 40, color: "#B8B3A8" }}>Demo storefront, fan project not affiliated with Riot Games.</div>
      </div>
    ),
    size
  );
}
