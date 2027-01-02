import Link from "next/link";
import { BrandMark } from "@/app/components/brand-mark";
import { CartLink } from "@/app/components/cart/cart-link";
import { LanguageSwitcher } from "@/app/components/language-switcher";
import { PromoBanner } from "@/app/components/promo-banner";
import { SiteSearch } from "@/app/components/site-search";
import { getLocale } from "@/app/lib/locale-server";
import { UI_COPY } from "@/content/i18n";
import { getPageCopy, PAGES } from "@/content/pages";
import { isPromoBannerActive } from "@/content/promo";
import { SITE } from "@/content/site";

const navPages = PAGES.filter((page) => page.nav);

export async function SiteHeader({ current }: { current: string }) {
  const locale = await getLocale();
  const copy = UI_COPY[locale];
  const showPromo = isPromoBannerActive();

  return (
    <>
      {showPromo ? <PromoBanner /> : null}
      <header className="site-header">
        <div className="site-header__inner shell">
          <Link className="site-header__brand" href="/" aria-label={`${SITE.name}, ${copy.nav.homeAria}`}>
            <BrandMark />
          </Link>
          <nav className="site-header__nav" aria-label={copy.nav.mainAria}>
            {navPages.map((page) => {
              const active = current === page.route || (page.route !== "/" && current.startsWith(`${page.route}/`));
              const label = getPageCopy(page.route, locale)?.label ?? page.label;
              return (
                <Link
                  key={page.route}
                  href={page.route}
                  aria-current={current === page.route ? "page" : undefined}
                  data-active={active || undefined}
                  data-universe={page.universe}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <LanguageSwitcher />
          <SiteSearch />
          <CartLink />
        </div>
      </header>
    </>
  );
}
