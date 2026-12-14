import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Catalogue WyZiCaps")
    .items([
      S.listItem()
        .title("Tarifs & Livraison")
        .child(
          S.document()
            .schemaType("storeSettings")
            .documentId("storeSettings")
            .title("Tarifs & Livraison")
        ),
      S.divider(),
      S.listItem()
        .title("À la une (Page d’accueil)")
        .child(
          S.documentList()
            .title("À la une (Page d’accueil)")
            .schemaType("product")
            .filter('_type == "product" && featured == true')
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),
      S.listItem()
        .title("League of Legends")
        .child(
          S.documentList()
            .title("League of Legends")
            .schemaType("product")
            .filter('_type == "product" && universe == "lol"')
            .defaultOrdering([{ field: "order", direction: "asc" }])
            .initialValueTemplates([S.initialValueTemplateItem("product-lol")])
        ),
      S.listItem()
        .title("Valorant")
        .child(
          S.documentList()
            .title("Valorant")
            .schemaType("product")
            .filter('_type == "product" && universe == "valorant"')
            .defaultOrdering([{ field: "order", direction: "asc" }])
            .initialValueTemplates([S.initialValueTemplateItem("product-valorant")])
        ),
      S.listItem()
        .title("Tous les produits")
        .child(
          S.documentTypeList("product")
            .title("Tous les produits")
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),
      S.listItem()
        .title("Hors stock / Masqués")
        .child(
          S.documentList()
            .title("Hors stock / Masqués")
            .schemaType("product")
            .filter('_type == "product" && inStock == false')
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),
      S.divider(),
      S.listItem()
        .title("À préparer (Payées)")
        .child(
          S.documentList()
            .title("Commandes payées à préparer")
            .schemaType("order")
            .filter('_type == "order" && status == "paid"')
            .defaultOrdering([{ field: "createdAt", direction: "desc" }])
        ),
      S.listItem()
        .title("En préparation")
        .child(
          S.documentList()
            .title("Commandes en préparation")
            .schemaType("order")
            .filter('_type == "order" && status == "processing"')
            .defaultOrdering([{ field: "createdAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Expédiées")
        .child(
          S.documentList()
            .title("Commandes expédiées")
            .schemaType("order")
            .filter('_type == "order" && status == "shipped"')
            .defaultOrdering([{ field: "createdAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Livrées")
        .child(
          S.documentList()
            .title("Commandes livrées")
            .schemaType("order")
            .filter('_type == "order" && status == "delivered"')
            .defaultOrdering([{ field: "createdAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Remboursées / Annulées")
        .child(
          S.documentList()
            .title("Remboursées / Annulées")
            .schemaType("order")
            .filter('_type == "order" && status in ["refunded", "canceled"]')
            .defaultOrdering([{ field: "createdAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Toutes les commandes")
        .child(
          S.documentTypeList("order")
            .title("Toutes les commandes")
            .defaultOrdering([{ field: "createdAt", direction: "desc" }])
        ),
      S.divider(),
      S.listItem()
        .title("Avis à modérer")
        .child(
          S.documentList()
            .title("Avis à modérer")
            .schemaType("review")
            .filter('_type == "review" && approved != true')
            .defaultOrdering([{ field: "createdAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Avis publiés")
        .child(
          S.documentList()
            .title("Avis publiés")
            .schemaType("review")
            .filter('_type == "review" && approved == true')
            .defaultOrdering([{ field: "createdAt", direction: "desc" }])
        ),
    ]);
