import { CardGrid } from "@/app/components/patterns/card-grid";
import { SectionBlock } from "@/app/components/patterns/section-block";
import { SiteHeader } from "@/app/components/site-header";
import { pageMetadata } from "@/content/pages";

export const metadata = pageMetadata("/a-propos");

const commitments = [
  { title: "Précision", text: "Matière, épaisseur, profil et disposition sont écrits sur chaque fiche. Rien n’est laissé à deviner." },
  { title: "Sobriété", text: "Une sélection courte de quatorze références : mieux vaut peu de produits bien choisis que un catalogue sans fin." },
  { title: "Écoute", text: "Un doute sur la compatibilité ? Nous répondons avec votre clavier en tête.", href: "/contact", linkLabel: "Nous écrire" }
] as const;

export default function AboutPage() {
  return (
    <>
      <SiteHeader current="/a-propos" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section">
          <p className="eyebrow">À propos</p>
          <h1>L’atelier et sa manière de faire</h1>
          <p className="lead">WyziKeyCaps est un atelier imaginaire, né d’une idée simple : un clavier se choisit comme un bon stylo.</p>
        </div>
        <section className="prose" aria-labelledby="histoire-title">
          <h2 id="histoire-title">Une histoire inventée</h2>
          <p>L’atelier est né sur un coin de bureau, avec un extracteur, un tapis de feutre et un clavier qui ne ressemblait à aucun autre. Les touches étaient belles, les descriptions vagues. Nous avons voulu faire l’inverse : des touches soignées et des fiches précises.</p>
          <p>Ce site est une boutique de démonstration. Les produits, les prix et les engagements sont fictifs : aucun paiement n’est possible et aucune commande n’est enregistrée.</p>
        </section>
        <section className="prose" aria-labelledby="methode-title">
          <h2 id="methode-title">La méthode</h2>
          <p>Chaque jeu est pensé autour d’une palette réduite, d’un matériau choisi pour sa tenue et d’un profil expliqué en une phrase. Le PBT pour la durée, l’ABS pour la douceur, la résine et l’aluminium pour les touches qui se remarquent.</p>
        </section>
        <SectionBlock id="engagements" title="Nos engagements">
          <CardGrid items={commitments} />
        </SectionBlock>
      </main>
    </>
  );
}
