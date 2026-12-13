import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "@/app/lib/locale-server";
import { UI_COPY } from "@/content/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: UI_COPY[locale].notFound.title, robots: { index: false, follow: false } };
}

export default async function NotFound() {
  const locale = await getLocale();
  const copy = UI_COPY[locale].notFound;
  return (
    <main className="legal-page shell" id="contenu" tabIndex={-1}>
      <p className="eyebrow">{copy.eyebrow}</p>
      <h1>{copy.title}</h1>
      <p className="lead">{copy.lead}</p>
      <Link className="button" href="/">{copy.backHome}</Link>
    </main>
  );
}
