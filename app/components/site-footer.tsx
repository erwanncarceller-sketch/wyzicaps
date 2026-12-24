import Link from "next/link";
import { BrandMark } from "@/app/components/brand-mark";
import { CookiePreferencesLink } from "@/app/components/cookie-preferences-link";
import { FAN_ART_ENABLED } from "@/app/lib/fan-art";
import { getLocale } from "@/app/lib/locale-server";
import { UI_COPY } from "@/content/i18n";
import { LEGAL } from "@/content/legal";
import { SITE } from "@/content/site";

export async function SiteFooter() {
  const locale = await getLocale();
  const copy = UI_COPY[locale];

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <BrandMark />
            <p>{copy.siteTagline}</p>
            <p className="site-footer__demo">{copy.footer.demoNotice}</p>
            <p className="site-footer__demo">
              <a href={`mailto:${LEGAL.publisher.email}`}>{LEGAL.publisher.email}</a>
              <br />
              WyZiCorp · {LEGAL.publisher.postalAddress}
            </p>
          </div>
          <nav aria-label={copy.nav.shopAria}>
            <h2>{copy.footer.shopTitle}</h2>
            <ul>
              <li><Link href="/boutique">{copy.footer.allShop}</Link></li>
              <li><Link href="/panier">{copy.footer.cart}</Link></li>
            </ul>
          </nav>
          <nav aria-label={copy.nav.universesAria}>
            <h2>{copy.footer.universesTitle}</h2>
            <ul>
              <li><Link href="/league-of-legends">League of Legends</Link></li>
              <li><Link href="/valorant">Valorant</Link></li>
            </ul>
          </nav>
          <nav aria-label={copy.nav.legalAria}>
            <h2>{copy.footer.legalTitle}</h2>
            <ul>
              <li><Link href="/about">{copy.footer.about}</Link></li>
              <li><Link href="/contact">{copy.footer.contact}</Link></li>
              <li><Link href="/cgv#shipping">{copy.footer.shippingPolicy}</Link></li>
              <li><Link href="/cgv#returns">{copy.footer.returnPolicy}</Link></li>
              <li><Link href="/cgv">{copy.footer.terms}</Link></li>
              <li><Link href="/mentions-legales">{copy.footer.legalNotice}</Link></li>
              <li><Link href="/confidentialite">{copy.footer.privacy}</Link></li>
              <li><CookiePreferencesLink label={copy.footer.cookieSettings} /></li>
            </ul>
          </nav>
        </div>
        <div className="site-footer__legal">
          <p className="site-footer__copy">© {new Date().getFullYear()} {SITE.name}</p>
          <p className="site-footer__riot">{copy.footer.riotDisclaimer(SITE.name, FAN_ART_ENABLED)}</p>
        </div>
      </div>
    </footer>
  );
}
