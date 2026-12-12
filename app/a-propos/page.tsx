import { CardGrid } from "@/app/components/patterns/card-grid";
import { SectionBlock } from "@/app/components/patterns/section-block";
import { SiteHeader } from "@/app/components/site-header";
import { pageMetadata } from "@/content/pages";
import { SITE } from "@/content/site";
export const metadata = pageMetadata("/a-propos");
const commitments = [
  { title: "Fidélité", text: "Chaque création part d’un champion ou d’un agent : sa palette, ses matières, son caractère. Nous gardons l’esprit, pas le déguisement." },
  { title: "Précision", text: "Matière, épaisseur, profil et disposition sont écrits sur chaque fiche. Rien n’est laissé à deviner." },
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
          <p className="lead">{SITE.name} est un atelier imaginaire, né entre deux parties classées : et si chaque champion, et chaque agent, avait son clavier ?</p>
        </div>
        <section className="prose" aria-labelledby="histoire-title">
          <h2 id="histoire-title">Une histoire inventée</h2>
          <p>Tout a commencé sur un coin de bureau, avec un extracteur, un tapis de feutre et une Échap rose néon qui ne ressemblait à aucune autre. Nous avons voulu des touches qui racontent un champion sans crier, et des fiches qui disent précisément ce que l’on achète.</p>
          <p>Ce site est une boutique de démonstration. Les produits, les prix et les engagements sont fictifs : aucun paiement n’est possible et aucune commande n’est enregistrée.</p>
        </section>
        <section className="prose" aria-labelledby="methode-title">
          <h2 id="methode-title">La méthode</h2>
          <p>Côté League of Legends, chaque création part d’une région de Runeterra et d’un champion ; côté Valorant, d’un rôle et d’un agent. Puis une palette réduite, un matériau choisi pour sa tenue, un profil expliqué en une phrase. Le PBT pour la durée, l’ABS pour le son, la résine et l’aluminium pour les touches qui se remarquent.</p>
          <p>Les tableaux prolongent l’univers de League of Legends au mur : toiles tendues sur châssis ou plaques d’aluminium, prêtes à accrocher au-dessus du bureau.</p>
        </section>
        <section className="prose" aria-labelledby="fan-title">
          <h2 id="fan-title">Un projet de fan</h2>
          <p>{SITE.name} n’est ni affilié à Riot Games ni approuvé par Riot Games. League of Legends, Valorant, leurs personnages, leurs lieux et leurs illustrations appartiennent à Riot Games, Inc. Les illustrations affichées dans cette démo servent uniquement à un usage local et non commercial.</p>
        </section>
        <SectionBlock id="engagements" title="Nos engagements">
          <CardGrid items={commitments} />
        </SectionBlock>
      </main>
    </>
  );
}
