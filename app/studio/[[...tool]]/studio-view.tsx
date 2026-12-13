"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export function StudioView() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, backgroundColor: "#101114", overflow: "auto" }}>
      <NextStudio config={config} />
    </div>
  );
}
