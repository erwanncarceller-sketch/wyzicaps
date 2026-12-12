"use client";
import { useState, type ReactNode } from "react";

/**
 * Scène animée (fondu entre personnages, particules) : WCAG 2.2.2 impose de pouvoir mettre en pause
 * un mouvement automatique de plus de 5 secondes. Sous prefers-reduced-motion, rien ne bouge et le bouton est masqué.
 */
export function HeroStage({
  labelledBy,
  className = "hero",
  universe,
  children
}: {
  labelledBy: string;
  className?: string;
  universe?: "lol" | "valorant";
  children: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <section className={className} aria-labelledby={labelledBy} data-universe={universe} data-paused={paused ? "true" : undefined}>
      {children}
      <button className="hero__pause" type="button" onClick={() => setPaused((value) => !value)}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
          {paused ? <path d="M4 2.5 13 8 4 13.5Z" fill="currentColor" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />}
        </svg>
        {paused ? "Relancer l’animation" : "Mettre l’animation en pause"}
      </button>
    </section>
  );
}
