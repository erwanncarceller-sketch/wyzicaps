import type { MetadataRoute } from "next";
import { getCatalogProducts } from "@/app/lib/catalog";
import { PAGES } from "@/content/pages";

const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!indexable) return [];
  const products = await getCatalogProducts();
  const routes = [
    ...PAGES.map((page) => page.route),
    ...products.map((product) => `/boutique/${product.slug}`),
    "/about",
    "/contact",
    "/mentions-legales",
    "/cgv",
    "/confidentialite",
  ];
  const now = new Date();
  return routes.map((route) => ({ url: new URL(route, siteUrl).toString(), lastModified: now }));
}
