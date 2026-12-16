import { createHash } from "node:crypto";
import { CONSENT_COOKIE, DEFAULT_META_PIXEL_ID, sanitizeMetaPixelId } from "@/lib/tracking";

const META_GRAPH_BASE = "https://graph.facebook.com/v21.0";

export type MetaBrowserSignals = {
  readonly consent?: "granted" | "denied";
  readonly fbp?: string;
  readonly fbc?: string;
};

export type MetaCapiOrderItem = {
  readonly id: string;
  readonly quantity: number;
  readonly unitPriceCents: number;
};

export type MetaCapiPurchaseInput = {
  readonly pixelId?: string;
  readonly eventId: string;
  readonly eventTimeSeconds: number;
  readonly eventSourceUrl: string;
  readonly currency: string;
  readonly totalCents: number;
  readonly items: readonly MetaCapiOrderItem[];
  readonly customerEmail?: string;
  readonly customerPhone?: string;
  readonly customerName?: string;
  readonly city?: string;
  readonly postalCode?: string;
  readonly country?: string;
  readonly fbp?: string;
  readonly fbc?: string;
  readonly consent?: string;
};

function sha256(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function parseCookieMap(cookieHeader: string | null): Map<string, string> {
  const map = new Map<string, string>();
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(";")) {
    const eqIndex = part.indexOf("=");
    if (eqIndex === -1) continue;
    const key = part.slice(0, eqIndex).trim();
    const val = part.slice(eqIndex + 1).trim();
    if (key) map.set(key, val);
  }
  return map;
}

export function readMetaBrowserSignals(cookieHeader: string | null): MetaBrowserSignals {
  const cookies = parseCookieMap(cookieHeader);
  const rawConsent = cookies.get(CONSENT_COOKIE);
  const consent = rawConsent === "granted" || rawConsent === "denied" ? rawConsent : undefined;
  if (consent !== "granted") {
    return consent ? { consent } : {};
  }
  const rawFbp = cookies.get("_fbp")?.trim();
  const rawFbc = cookies.get("_fbc")?.trim();
  const fbp = rawFbp && /^fb\.\d+\.\d+\.[A-Za-z0-9._-]{4,120}$/.test(rawFbp) ? rawFbp : undefined;
  const fbc = rawFbc && /^fb\.\d+\.\d+\.[A-Za-z0-9._-]{8,260}$/.test(rawFbc) ? rawFbc : undefined;
  return {
    consent,
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
  };
}

export async function sendMetaCapiPurchase(
  input: MetaCapiPurchaseInput
): Promise<{ sent: boolean; reason?: string }> {
  const token = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!token || token === "replace_me") {
    return { sent: false, reason: "token_not_configured" };
  }

  const allowUnsetConsent = process.env.META_CAPI_ALLOW_UNSET_CONSENT === "true";
  if (input.consent === "denied" || (!allowUnsetConsent && input.consent !== "granted")) {
    return { sent: false, reason: "consent_not_granted" };
  }

  const pixelId = sanitizeMetaPixelId(
    input.pixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID || DEFAULT_META_PIXEL_ID
  );
  if (!pixelId) {
    return { sent: false, reason: "invalid_pixel_id" };
  }

  const userData: Record<string, unknown> = {};
  const email = input.customerEmail?.trim().toLowerCase();
  if (email) userData.em = [sha256(email)];

  const digitsPhone = input.customerPhone?.replace(/\D/g, "") ?? "";
  if (digitsPhone.length >= 7) userData.ph = [sha256(digitsPhone)];

  const fullName = input.customerName?.trim().toLowerCase() ?? "";
  if (fullName) {
    const parts = fullName.split(/\s+/).filter(Boolean);
    if (parts[0]) userData.fn = [sha256(parts[0])];
    if (parts.length > 1) userData.ln = [sha256(parts.slice(1).join(" "))];
  }

  const city = input.city?.trim().toLowerCase().replace(/\s+/g, "");
  if (city) userData.ct = [sha256(city)];

  const zip = input.postalCode?.trim().toLowerCase().replace(/\s+/g, "");
  if (zip) userData.zp = [sha256(zip)];

  const country = input.country?.trim().toLowerCase();
  if (country && /^[a-z]{2}$/.test(country)) userData.country = [sha256(country)];

  if (input.fbp) userData.fbp = input.fbp;
  if (input.fbc) userData.fbc = input.fbc;

  const numItems = input.items.reduce((sum, item) => sum + item.quantity, 0);
  const testEventCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: "Purchase",
        event_time: input.eventTimeSeconds,
        event_id: input.eventId,
        action_source: "website",
        event_source_url: input.eventSourceUrl,
        user_data: userData,
        custom_data: {
          currency: input.currency.toUpperCase(),
          value: Number((input.totalCents / 100).toFixed(2)),
          content_type: "product",
          content_ids: input.items.map((item) => item.id),
          contents: input.items.map((item) => ({
            id: item.id,
            quantity: item.quantity,
            item_price: Number((item.unitPriceCents / 100).toFixed(2)),
          })),
          num_items: numItems,
        },
      },
    ],
    ...(testEventCode ? { test_event_code: testEventCode } : {}),
  };

  const endpoint = `${META_GRAPH_BASE}/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(token)}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    console.warn("[Meta CAPI] Purchase event rejected:", response.status, errText.slice(0, 200));
    return { sent: false, reason: `http_${response.status}` };
  }

  return { sent: true };
}
