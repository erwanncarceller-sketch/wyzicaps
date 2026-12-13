"use client";

import type { DocumentActionComponent, DocumentActionProps } from "sanity";

type ProductDocShape = {
  slug?: { current?: string };
};

export const OpenProductOnSiteAction: DocumentActionComponent = (props: DocumentActionProps) => {
  const doc = (props.draft || props.published) as ProductDocShape | null;
  const slug = doc?.slug?.current?.trim();

  if (!slug) return null;

  return {
    label: "Voir sur le site",
    onHandle: () => {
      window.open(`/boutique/${encodeURIComponent(slug)}`, "_blank", "noopener,noreferrer");
      props.onComplete();
    },
  };
};
