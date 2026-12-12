import Link from "next/link";
import { BrandMark } from "@/app/components/brand-mark";
import { FAN_ART_ENABLED } from "@/app/lib/fan-art";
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
          <nav aria-label="Univers">
            <h2>Univers</h2>
            <ul>
              <li><Link href="/league-of-legends">League of Legends</Link></li>
              <li><Link href="/valorant">Valorant</Link></li>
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
        <div className="site-footer__legal">
          <p className="site-footer__copy">© {new Date().getFullYear()} {SITE.name}</p>
          <p className="site-footer__riot">
            {SITE.name} est un projet de fan, ni affilié à Riot Games ni approuvé par Riot Games. League of Legends, Valorant, leurs
            personnages, leurs lieux et leurs illustrations sont des marques et des œuvres de Riot Games, Inc.
            {FAN_ART_ENABLED
              ? ` ${SITE.name} a été créé dans le cadre de la politique « Legal Jibber Jabber » de Riot Games, à l’aide de ressources appartenant à Riot Games. Riot Games ne cautionne ni ne sponsorise ce projet.`
              : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}
