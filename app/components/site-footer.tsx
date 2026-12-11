import Link from "next/link";
import { BrandMark } from "@/app/components/brand-mark";
import { SITE } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <BrandMark />
            <p>{SITE.tagline}</p>
            <p className="site-footer__demo">Boutique de démonstration : aucun paiement, aucune commande réelle.</p>
          </div>
          <nav aria-label="Boutique">
            <h2>Boutique</h2>
            <ul>
              <li><Link href="/boutique">Toute la boutique</Link></li>
              <li><Link href="/panier">Panier</Link></li>
            </ul>
          </nav>
          <nav aria-label="Maison">
            <h2>Maison</h2>
            <ul>
              <li><Link href="/a-propos">À propos</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Informations légales">
            <h2>Légal</h2>
            <ul>
              <li><Link href="/mentions-legales">Mentions légales</Link></li>
              <li><Link href="/confidentialite">Confidentialité</Link></li>
            </ul>
          </nav>
        </div>
        <p className="site-footer__copy">© {new Date().getFullYear()} {SITE.name}</p>
      </div>
    </footer>
  );
}

