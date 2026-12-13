"use client";

export function PrintButton({ label = "Imprimer / Enregistrer PDF" }: { label?: string }) {
  return (
    <button type="button" className="button button--buy no-print" onClick={() => window.print()}>
      {label}
    </button>
  );
}
