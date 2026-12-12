import Link from "next/link";
import { BrandMark } from "@/app/components/brand-mark";
import { CartLink } from "@/app/components/cart/cart-link";
import { SiteSearch } from "@/app/components/site-search";
import { PAGES } from "@/content/pages";
import { SITE } from "@/content/site";
const links = PAGES.filter((page) => page.nav).map((page) => ({ href: page.route, label: page.label, universe: page.universe }));
export function SiteHeader({ current }: { current: string }) {
  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        <Link className="site-header__brand" href="/" aria-label={`${SITE.name}, accueil`}>
          <BrandMark />
        </Link>
        <nav className="site-header__nav" aria-label="Navigation principale">
          {links.map((link) => {
            const active = current === link.href || (link.href !== "/" && current.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current === link.href ? "page" : undefined}
                data-active={active || undefined}
                data-universe={link.universe}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <SiteSearch />
        <CartLink />
      </div>
    </header>
  );
}
