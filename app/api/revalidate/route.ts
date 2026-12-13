import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET?.trim();
  const provided =
    request.headers.get("x-revalidate-secret")?.trim() ||
    new URL(request.url).searchParams.get("secret")?.trim() ||
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();

  if (!secret || provided !== secret) {
    return NextResponse.json({ revalidated: false, error: "Unauthorized" }, { status: 401 });
  }

  revalidateTag("products", { expire: 0 });
  revalidateTag("settings", { expire: 0 });
  return NextResponse.json({ revalidated: true, tags: ["products", "settings"], now: Date.now() });
}
