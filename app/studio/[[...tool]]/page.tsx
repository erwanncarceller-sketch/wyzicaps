import type { Metadata } from "next";
import { metadata as studioMetadata } from "next-sanity/studio";
import { StudioView } from "./studio-view";

export { viewport } from "next-sanity/studio";

export const metadata: Metadata = {
  ...studioMetadata,
  title: "WyZiCaps Studio",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <StudioView />;
}
