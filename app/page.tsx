import Link from "next/link";
import { ProductArt } from "@/app/components/shop/product-art";
import { ProductCard } from "@/app/components/shop/product-card";
import { SiteHeader } from "@/app/components/site-header";
import { pageMetadata } from "@/content/pages";
import { CATEGORIES, PRODUCTS, getProduct } from "@/content/products";
import { SITE } from "@/content/site";

export const metadata = pageMetadata("/");

const commitments = [
  { title: "Fabriquées avec soin", text: "Chaque jeu est contrôlé touche par touche : alignement des légendes, épaisseur, jeu dans la tige." },
  { title: "Matériaux annoncés", text: "PBT, ABS, résine ou aluminium : la matière et l’épaisseur figurent sur chaque fiche, sans approximation." },
  { title: "Retours sous 30 jours", text: "Une touche ne vous convient pas ? Elle repart chez nous (promesse fictive, comme tout le reste de cette démo)." }
] as const;

const profiles = [
  { name: "Cherry", text: "Bas et régulier, le profil des claviers de bureau modernes." },
  { name: "OEM", text: "Un peu plus haut que Cherry, légèrement incliné : le profil des claviers d’origine." },
  { name: "XDA", text: "Plat et uniforme, avec de larges dessus pour une frappe douce." },
  { name: "SA", text: "Haut et sculpté, pour la frappe rétro et un son plus rond." },
  { name: "MT3", text: "Très creusé et profond, pour un toucher marqué." }
] as const;

export default function HomePage() {
  const hero = getProduct("brume");
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 4);
  return (
    <>
      <SiteHeader current="/" />
      <main id="contenu" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow">Atelier de touches de clavier</p>
            <h1 id="hero-title">{SITE.tagline}</h1>
            <p className="lead">Jeux de touches, touches uniques et accessoires pour claviers mécaniques. Une sélection courte, décrite avec précision.</p>
            <div className="actions">
              <Link className="button button--buy" href="/boutique">Découvrir la boutique</Link>
              <Link className="button secondary" href="/a-propos">Connaître l’atelier</Link>
            </div>
          </div>
          {hero ? (
            <div className="hero__visual"><ProductArt product={hero} decorative /></div>
          ) : null}
        </section>

        <section className="section shell" aria-labelledby="categories-title">
          <div className="section-heading">
            <p className="eyebrow">Catégories</p>
            <h2 id="categories-title">Trois façons de changer de clavier</h2>
          </div>
          <ul className="category-grid">
            {CATEGORIES.map((category) => (
              <li key={category.id} className="category-card">
                <h3>{category.label}</h3>
                <p>{category.blurb}</p>
                <Link href="/boutique">Voir la boutique<span className="sr-only"> : {category.label}</span></Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="section shell" aria-labelledby="selection-title">
          <div className="section-heading">
            <p className="eyebrow">Sélection</p>
            <h2 id="selection-title">Sélection de l’atelier</h2>
          </div>
          <ul className="product-grid product-grid--four">
            {featured.map((product) => <li key={product.slug}><ProductCard product={product} /></li>)}
          </ul>
        </section>

        <section className="section shell" aria-labelledby="commitments-title">
          <div className="section-heading">
            <p className="eyebrow">Engagements</p>
            <h2 id="commitments-title">Trois promesses simples</h2>
          </div>
          <ul className="commitments">
            {commitments.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section shell" aria-labelledby="profiles-title">
          <div className="section-heading">
            <p className="eyebrow">Conseils</p>
            <h2 id="profiles-title">Quel profil choisir ?</h2>
            <p className="lead">Le profil est la forme et la hauteur des touches. Il change la frappe plus que la couleur.</p>
          </div>
          <dl className="profile-list">
            {profiles.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="cta shell" aria-labelledby="cta-title">
          <h2 id="cta-title">Un doute sur la compatibilité ?</h2>
          <p>Tous nos jeux vont sur des switches à tige MX. Écrivez-nous, nous vous répondons avec le modèle de votre clavier en tête.</p>
          <Link className="button button--buy" href="/contact">Écrire à l’atelier</Link>
        </section>
      </main>
    </>
  );
}
