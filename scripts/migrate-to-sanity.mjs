import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";
import { PRODUCT_TRANSLATIONS } from "../content/product-translations.ts";
import { PRODUCTS } from "../content/products.ts";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "5z5obt8c";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";
const token = process.env.SANITY_API_TOKEN?.trim();

if (!token) {
  console.error("SANITY_API_TOKEN missing in environment.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

const PUBLIC_DIR = path.join(process.cwd(), "public");

// 1. Fetch existing uploaded assets so re-running never duplicates images
console.log("Checking existing image assets in Sanity...");
const existingAssets = await client.fetch('*[_type == "sanity.imageAsset"]{ _id, originalFilename }');
const assetIdByFilename = new Map();
for (const a of existingAssets) {
  if (a.originalFilename && a._id) {
    assetIdByFilename.set(a.originalFilename, a._id);
  }
}
console.log(`Found ${assetIdByFilename.size} existing assets.`);

// 2. Collect unique /products/*.webp files referenced by PRODUCTS
const neededImages = new Set();
for (const p of PRODUCTS) {
  if (p.photo) neededImages.add(p.photo);
  for (const m of p.photos ?? []) {
    if (m.kind !== "video" && m.src) neededImages.add(m.src);
  }
  for (const v of p.variants ?? []) {
    for (const m of v.media ?? []) {
      if (m.kind !== "video" && m.src) neededImages.add(m.src);
    }
  }
}

const toUpload = [...neededImages].filter((src) => {
  const filename = path.basename(src);
  return !assetIdByFilename.has(filename);
});

console.log(`Total distinct product images=${neededImages.size}, missing uploads=${toUpload.length}`);

// Upload missing images with concurrency = 4
let uploadIdx = 0;
async function uploadWorker() {
  while (true) {
    const i = uploadIdx;
    uploadIdx += 1;
    if (i >= toUpload.length) break;
    const relSrc = toUpload[i];
    const absPath = path.join(PUBLIC_DIR, relSrc);
    const filename = path.basename(relSrc);
    if (!fs.existsSync(absPath)) {
      throw new Error(`Missing local image on disk: ${absPath}`);
    }
    const buf = fs.readFileSync(absPath);
    const asset = await client.assets.upload("image", buf, {
      filename,
      contentType: filename.endsWith(".webp") ? "image/webp" : undefined,
    });
    assetIdByFilename.set(filename, asset._id);
    if ((i + 1) % 20 === 0 || i + 1 === toUpload.length) {
      console.log(`[UPLOAD] ${i + 1}/${toUpload.length} (${filename})`);
    }
  }
}

await Promise.all(Array.from({ length: 4 }, () => uploadWorker()));

function imageField(src) {
  if (!src) return undefined;
  const filename = path.basename(src);
  const assetId = assetIdByFilename.get(filename);
  if (!assetId) return undefined;
  return {
    _type: "image",
    asset: { _type: "reference", _ref: assetId },
  };
}

// 3. Build product documents
const docs = PRODUCTS.map((p, index) => {
  const tr = PRODUCT_TRANSLATIONS[p.slug];
  if (!tr) throw new Error(`Missing EN/DE translations for slug: ${p.slug}`);

  const variantsSource =
    p.variants && p.variants.length > 0
      ? p.variants
      : [
          {
            id: "14-touches",
            label: "Pack 14 touches",
            keyCount: 14,
            priceCents: p.priceCents,
            layout: p.layout,
            includes: p.includes,
            media: p.photos ?? (p.photo ? [{ src: p.photo, label: "Clavier complet", width: 1024, height: 768 }] : []),
          },
        ];

  const mappedVariants = variantsSource.map((v) => {
    const imgs = (v.media ?? []).filter((m) => m.kind !== "video");
    const kbdSrc = imgs[0]?.src ?? p.photo;
    const detSrc = imgs[1]?.src;
    return {
      _key: v.id,
      _type: "packVariant",
      id: v.id,
      keyCount: v.keyCount ?? 14,
      priceCents: v.priceCents,
      ...(kbdSrc ? { keyboardImage: imageField(kbdSrc), fallbackKbdSrc: kbdSrc } : {}),
      ...(detSrc ? { detailsImage: imageField(detSrc), fallbackDetailsSrc: detSrc } : {}),
    };
  });

  const vid = p.sharedMedia?.find((m) => m.kind === "video");

  return {
    _id: `product-${p.slug}`,
    _type: "product",
    slug: { _type: "slug", current: p.slug },
    order: index + 1,
    universe: p.universe,
    category: p.category,
    figure: p.figure,
    ...(p.scene ? { scene: p.scene } : {}),
    featured: Boolean(p.featured),
    inStock: true,
    ...(p.badge ? { badge: p.badge } : {}),
    name: {
      en: tr.en.name,
      fr: p.name,
      de: tr.de.name,
    },
    tagline: {
      en: tr.en.tagline,
      fr: p.tagline,
      de: tr.de.tagline,
    },
    description: {
      en: [...tr.en.description],
      fr: [...p.description],
      de: [...tr.de.description],
    },
    material: p.material,
    ...(p.profile ? { profile: p.profile } : {}),
    compatibility: p.compatibility,
    variants: mappedVariants,
    ...(vid
      ? {
          sharedVideo: {
            src: vid.src,
            poster: vid.poster || p.photo,
            width: vid.width,
            height: vid.height,
          },
        }
      : {}),
    art: {
      kind: p.art.kind,
      colors: [...p.art.colors],
      ...(p.art.mods ? { mods: p.art.mods } : {}),
      ...(p.art.accent !== undefined ? { accent: String(p.art.accent) } : {}),
    },
  };
});

// 4. Commit in batches of 15
for (let i = 0; i < docs.length; i += 15) {
  const batch = docs.slice(i, i + 15);
  let tx = client.transaction();
  for (const doc of batch) {
    tx = tx.createOrReplace(doc);
  }
  await tx.commit();
  console.log(`[COMMIT] Products ${i + 1}-${i + batch.length}/${docs.length}`);
}

const finalCount = await client.fetch('count(*[_type == "product"])');
const assetCount = await client.fetch('count(*[_type == "sanity.imageAsset"])');
console.log(`MIGRATION COMPLETE: products=${finalCount}, imageAssets=${assetCount}`);
