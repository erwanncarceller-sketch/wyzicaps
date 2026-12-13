import { cookies } from "next/headers";
import {
  CURRENCY_COOKIE,
  LOCALE_COOKIE,
  parseCurrency,
  parseLocale,
  type Currency,
  type Locale,
} from "@/content/i18n";

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  return parseLocale(store.get(LOCALE_COOKIE)?.value);
}

export async function getCurrency(locale?: Locale): Promise<Currency> {
  const store = await cookies();
  const resolvedLocale = locale ?? parseLocale(store.get(LOCALE_COOKIE)?.value);
  return parseCurrency(store.get(CURRENCY_COOKIE)?.value, resolvedLocale);
}
