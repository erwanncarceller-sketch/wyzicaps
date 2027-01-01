export type TrackingConfig = {
  readonly gtmId?: string;
  readonly googleAdsId?: string;
  readonly googleAdsPurchaseLabel?: string;
  readonly ga4Id?: string;
  readonly metaPixelId?: string;
};

export type ConsentChoice = "granted" | "denied";

export type TrackingItem = {
  readonly id: string;
  readonly name: string;
  readonly variant?: string;
  readonly price: number;
  readonly quantity: number;
};

export const DEFAULT_GTM_ID = "GTM-W55CM3WP";
export const DEFAULT_GOOGLE_ADS_ID = "AW-18633461676";
export const DEFAULT_GOOGLE_ADS_PURCHASE_LABEL = "Db5cCNbP7ssdEKyfkLVF";
export const DEFAULT_GA4_ID = "G-T4KTGYBJWM";
export const DEFAULT_META_PIXEL_ID = "2288038491755101";
export const CONSENT_COOKIE = "wyzicaps_consent";
export const CONSENT_CHANGE_EVENT = "wyzicaps:consent-changed";
export const OPEN_CONSENT_EVENT = "wyzicaps:open-cookie-settings";
export const TRACKED_ORDERS_KEY = "wyzicaps:tracked_orders:v1";
export const GTAG_SCRIPT_BASE = "https://www.googletagmanager.com/gtag/js";
export const GTM_SCRIPT_BASE = "https://www.googletagmanager.com/gtm.js";
export const META_PIXEL_SCRIPT = "https://connect.facebook.net/en_US/fbevents.js";

const GTAG_SCRIPT_ATTR = "data-wyzicaps-gtag";
const GTM_SCRIPT_ATTR = "data-wyzicaps-gtm";
const META_SCRIPT_ATTR = "data-wyzicaps-meta";
const FBCLID_SESSION_KEY = "wyzicaps:fbclid:v1";

function capturePendingFbclid(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const param = new URLSearchParams(window.location.search).get("fbclid")?.trim();
    if (param && /^[A-Za-z0-9._-]{8,250}$/.test(param)) {
      const payload = JSON.stringify({ fbclid: param, ts: Date.now() });
      window.sessionStorage.setItem(FBCLID_SESSION_KEY, payload);
      return `fb.1.${Date.now()}.${param}`;
    }
    const raw = window.sessionStorage.getItem(FBCLID_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { fbclid?: unknown; ts?: unknown };
    if (
      typeof parsed.fbclid === "string" &&
      /^[A-Za-z0-9._-]{8,250}$/.test(parsed.fbclid) &&
      typeof parsed.ts === "number"
    ) {
      return `fb.1.${parsed.ts}.${parsed.fbclid}`;
    }
  } catch {
    // sessionStorage indisponible.
  }
  return null;
}

function persistFbcCookieIfGranted(fbc: string | null): void {
  if (!fbc || typeof document === "undefined") return;
  const hasFbc = document.cookie.split(";").some((c) => c.trim().startsWith("_fbc="));
  if (!hasFbc) {
    document.cookie = `_fbc=${fbc}; max-age=7776000; path=/; samesite=lax`;
  }
}

type GtagFn = (...args: unknown[]) => void;

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
    fbq?: FbqFn;
    _fbq?: FbqFn;
    __wyzicapsGtagIds?: string[];
    __wyzicapsGtagConsentInitialized?: boolean;
    __wyzicapsMetaPixelId?: string;
  }
}

export function sanitizeGtmId(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().toUpperCase();
  return /^GTM-[A-Z0-9_-]{4,20}$/.test(trimmed) ? trimmed : undefined;
}

export function sanitizeGoogleAdsId(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().toUpperCase();
  return /^AW-[A-Z0-9_-]{5,25}$/.test(trimmed) ? trimmed : undefined;
}

export function sanitizeGa4Id(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().toUpperCase();
  return /^G-[A-Z0-9_-]{5,25}$/.test(trimmed) ? trimmed : undefined;
}

export function sanitizeConversionLabel(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return /^[A-Za-z0-9_-]{4,40}$/.test(trimmed) ? trimmed : undefined;
}

export function sanitizeMetaPixelId(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return /^\d{8,20}$/.test(trimmed) ? trimmed : undefined;
}

export function hasActiveTrackers(config: TrackingConfig): boolean {
  return Boolean(config.gtmId || config.googleAdsId || config.ga4Id || config.metaPixelId);
}

export function getGtmScriptSrc(gtmId: string): string {
  return `${GTM_SCRIPT_BASE}?id=${encodeURIComponent(gtmId)}`;
}

export function buildGoogleConsentBootstrapScript(
  gtmId?: string,
  googleAdsId?: string,
  ga4Id?: string
): string {
  const gtmLoader = gtmId
    ? [
        `window.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});`,
        `if(!document.querySelector('script[data-wyzicaps-gtm="true"]')){`,
        `var s=document.createElement("script");`,
        `s.async=true;`,
        `s.src=${JSON.stringify(getGtmScriptSrc(gtmId))};`,
        `s.setAttribute("data-wyzicaps-gtm","true");`,
        `document.head.appendChild(s);`,
        `}`,
      ].join("")
    : "";
  const primaryGtagId = googleAdsId || ga4Id;
  const gtagIds = [googleAdsId, ga4Id].filter((id): id is string => Boolean(id));
  const gtagLoader = primaryGtagId
    ? [
        `if(!document.querySelector('script[data-wyzicaps-gtag="true"]')){`,
        `var g=document.createElement("script");`,
        `g.async=true;`,
        `g.src=${JSON.stringify(`${GTAG_SCRIPT_BASE}?id=${encodeURIComponent(primaryGtagId)}`)};`,
        `g.setAttribute("data-wyzicaps-gtag","true");`,
        `document.head.appendChild(g);`,
        `}`,
        `window.__wyzicapsGtagIds=window.__wyzicapsGtagIds||[];`,
        ...gtagIds.map(
          (id) =>
            `if(window.__wyzicapsGtagIds.indexOf(${JSON.stringify(id)})===-1){window.__wyzicapsGtagIds.push(${JSON.stringify(id)});window.gtag("config",${JSON.stringify(id)});}`
        ),
      ].join("")
    : "";
  return [
    `window.dataLayer=window.dataLayer||[];`,
    `window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};`,
    `if(!window.__wyzicapsGtagConsentInitialized){`,
    `window.__wyzicapsGtagConsentInitialized=true;`,
    `window.gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",wait_for_update:500});`,
    `window.gtag("js",new Date());`,
    `}`,
    gtmLoader,
    gtagLoader,
  ].join("");
}

export function readStoredConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const cookies = document.cookie.split(";");
  for (const rawCookie of cookies) {
    const [k, v] = rawCookie.trim().split("=");
    if (k === CONSENT_COOKIE) {
      if (v === "granted" || v === "denied") return v;
      return null;
    }
  }
  return null;
}

export function writeStoredConsent(choice: ConsentChoice): void {
  if (typeof document === "undefined") return;
  document.cookie = `${CONSENT_COOKIE}=${choice}; max-age=15552000; path=/; samesite=lax`;
}

function getGtag(): GtagFn | null {
  if (typeof window === "undefined") return null;
  if (!window.dataLayer) window.dataLayer = [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
  return window.gtag;
}

export function ensureGoogleConsentMode(config: TrackingConfig, consent: ConsentChoice | null): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const primaryGtagId = config.googleAdsId || config.ga4Id;
  if (!primaryGtagId && !config.gtmId) return;

  const gtag = getGtag();
  if (!gtag) return;

  if (!window.__wyzicapsGtagConsentInitialized) {
    window.__wyzicapsGtagConsentInitialized = true;
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      wait_for_update: 500,
    });
    gtag("js", new Date());
  }

  if (consent === "granted" || consent === "denied") {
    gtag("consent", "update", {
      ad_storage: consent,
      ad_user_data: consent,
      ad_personalization: consent,
      analytics_storage: consent,
    });
  }

  if (config.gtmId && !document.querySelector(`script[${GTM_SCRIPT_ATTR}="true"]`)) {
    window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const gtmScript = document.createElement("script");
    gtmScript.async = true;
    gtmScript.src = getGtmScriptSrc(config.gtmId);
    gtmScript.setAttribute(GTM_SCRIPT_ATTR, "true");
    document.head.appendChild(gtmScript);
  }

  if (primaryGtagId && !document.querySelector(`script[${GTAG_SCRIPT_ATTR}="true"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `${GTAG_SCRIPT_BASE}?id=${encodeURIComponent(primaryGtagId)}`;
    script.setAttribute(GTAG_SCRIPT_ATTR, "true");
    document.head.appendChild(script);
  }

  const configured = window.__wyzicapsGtagIds ?? [];
  for (const id of [config.googleAdsId, config.ga4Id]) {
    if (id && !configured.includes(id)) {
      configured.push(id);
      gtag("config", id);
    }
  }
  window.__wyzicapsGtagIds = configured;
}

export function ensureMetaPixel(config: TrackingConfig, consent: ConsentChoice | null): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const pendingFbc = capturePendingFbclid();
  const pixelId = config.metaPixelId;
  if (!pixelId) return;

  if (consent !== "granted") {
    if (consent === "denied" && typeof window.fbq === "function") {
      window.fbq("consent", "revoke");
    }
    return;
  }

  persistFbcCookieIfGranted(pendingFbc);

  if (!window.fbq) {
    const fbqImpl: FbqFn = function fbq(...args: unknown[]) {
      if (fbqImpl.callMethod) {
        fbqImpl.callMethod(...args);
      } else {
        fbqImpl.queue?.push(args);
      }
    };
    fbqImpl.push = fbqImpl;
    fbqImpl.loaded = true;
    fbqImpl.version = "2.0";
    fbqImpl.queue = [];
    window.fbq = fbqImpl;
    if (!window._fbq) window._fbq = fbqImpl;
  }

  window.fbq("consent", "grant");

  if (!document.querySelector(`script[${META_SCRIPT_ATTR}="true"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = META_PIXEL_SCRIPT;
    script.setAttribute(META_SCRIPT_ATTR, "true");
    document.head.appendChild(script);
  }

  if (window.__wyzicapsMetaPixelId !== pixelId) {
    window.__wyzicapsMetaPixelId = pixelId;
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }
}

export function trackPageView(path: string, config: TrackingConfig, consent: ConsentChoice | null): void {
  if (typeof window === "undefined") return;
  if (window.gtag && (config.ga4Id || config.gtmId)) {
    window.gtag("event", "page_view", { page_path: path });
  }
  if (consent === "granted" && config.metaPixelId && typeof window.fbq === "function") {
    window.fbq("track", "PageView");
  }
}

function toGaItems(items: readonly TrackingItem[]) {
  return items.map((item) => ({
    item_id: item.id,
    item_name: item.name,
    ...(item.variant ? { item_variant: item.variant } : {}),
    price: Number(item.price.toFixed(2)),
    quantity: item.quantity,
  }));
}

function toMetaContents(items: readonly TrackingItem[]) {
  return items.map((item) => ({
    id: item.id,
    quantity: item.quantity,
    item_price: Number(item.price.toFixed(2)),
  }));
}

function ensureMetaReady(config?: TrackingConfig): boolean {
  if (typeof window === "undefined" || readStoredConsent() !== "granted") return false;
  ensureMetaPixel(config ?? { metaPixelId: DEFAULT_META_PIXEL_ID }, "granted");
  return typeof window.fbq === "function";
}

export function trackViewItem({
  item,
  value,
  currency,
  config,
  skipGtag = false,
}: {
  item: TrackingItem;
  value: number;
  currency: "USD" | "EUR";
  config?: TrackingConfig;
  skipGtag?: boolean;
}): void {
  if (typeof window === "undefined") return;
  if (!skipGtag && window.gtag) {
    window.gtag("event", "view_item", {
      currency,
      value: Number(value.toFixed(2)),
      items: toGaItems([item]),
    });
  }
  if (ensureMetaReady(config) && typeof window.fbq === "function") {
    window.fbq("track", "ViewContent", {
      content_ids: [item.id],
      contents: toMetaContents([item]),
      content_name: item.name,
      content_type: "product",
      value: Number(value.toFixed(2)),
      currency,
    });
  }
}

export function trackAddToCart({
  item,
  value,
  currency,
  config,
}: {
  item: TrackingItem;
  value: number;
  currency: "USD" | "EUR";
  config?: TrackingConfig;
}): void {
  if (typeof window === "undefined") return;
  if (window.gtag) {
    window.gtag("event", "add_to_cart", {
      currency,
      value: Number(value.toFixed(2)),
      items: toGaItems([item]),
    });
  }
  if (ensureMetaReady(config) && typeof window.fbq === "function") {
    window.fbq("track", "AddToCart", {
      content_ids: [item.id],
      contents: toMetaContents([item]),
      content_name: item.name,
      content_type: "product",
      value: Number(value.toFixed(2)),
      currency,
    });
  }
}

export function trackBeginCheckout({
  items,
  value,
  currency,
  config,
}: {
  items: readonly TrackingItem[];
  value: number;
  currency: "USD" | "EUR";
  config?: TrackingConfig;
}): void {
  if (typeof window === "undefined") return;
  if (window.gtag) {
    window.gtag("event", "begin_checkout", {
      currency,
      value: Number(value.toFixed(2)),
      items: toGaItems(items),
    });
  }
  if (ensureMetaReady(config) && typeof window.fbq === "function") {
    window.fbq("track", "InitiateCheckout", {
      content_ids: items.map((i) => i.id),
      contents: toMetaContents(items),
      content_type: "product",
      num_items: items.reduce((sum, i) => sum + i.quantity, 0),
      value: Number(value.toFixed(2)),
      currency,
    });
  }
}

export function trackPurchaseOnce({
  transactionId,
  items,
  value,
  currency,
  config,
}: {
  transactionId: string;
  items: readonly TrackingItem[];
  value: number;
  currency: "USD" | "EUR";
  config: TrackingConfig;
}): void {
  if (typeof window === "undefined" || !transactionId) return;

  try {
    const raw = window.localStorage.getItem(TRACKED_ORDERS_KEY);
    const seen = raw ? (JSON.parse(raw) as unknown) : [];
    const seenList = Array.isArray(seen) ? seen.filter((x): x is string => typeof x === "string") : [];
    if (seenList.includes(transactionId)) return;
    window.localStorage.setItem(TRACKED_ORDERS_KEY, JSON.stringify([...seenList.slice(-49), transactionId]));
  } catch {
    // Stockage local indisponible (navigation privée stricte).
  }

  const cleanValue = Number(value.toFixed(2));
  if (window.gtag) {
    window.gtag("event", "purchase", {
      transaction_id: transactionId,
      currency,
      value: cleanValue,
      items: toGaItems(items),
    });
    if (config.googleAdsId && config.googleAdsPurchaseLabel) {
      window.gtag("event", "conversion", {
        send_to: `${config.googleAdsId}/${config.googleAdsPurchaseLabel}`,
        value: cleanValue,
        currency,
        transaction_id: transactionId,
      });
    }
  }

  if (ensureMetaReady(config) && typeof window.fbq === "function") {
    window.fbq(
      "track",
      "Purchase",
      {
        content_ids: items.map((i) => i.id),
        contents: toMetaContents(items),
        content_type: "product",
        num_items: items.reduce((sum, i) => sum + i.quantity, 0),
        value: cleanValue,
        currency,
      },
      { eventID: transactionId }
    );
  }
}
