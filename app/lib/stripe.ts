import Stripe from "stripe";

let cachedStripe: Stripe | null = null;
let cachedKey: string | undefined;

function readStripeSecret(): string | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key || key === "replace_me") return null;
  return key;
}

export function isStripeConfigured(): boolean {
  return readStripeSecret() !== null;
}

export function getStripe(): Stripe | null {
  const key = readStripeSecret();
  if (!key) return null;
  if (!cachedStripe || cachedKey !== key) {
    cachedStripe = new Stripe(key);
    cachedKey = key;
  }
  return cachedStripe;
}
