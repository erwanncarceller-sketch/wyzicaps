"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale } from "@/app/components/locale-provider";
import { UI_COPY } from "@/content/i18n";

/**
 * Scène animée (fondu entre personnages, particules).
 * - WCAG 2.2.2 : un mouvement automatique de plus de 5 secondes doit pouvoir être mis en pause (bouton).
 * - Économie : l'animation s'arrête d'elle-même quand la scène sort de l'écran ou que l'onglet est caché (data-idle).
 * - Chargement : les images des scènes suivantes ne sont demandées qu'après le chargement de la page (data-ready).
 * Sous prefers-reduced-motion, rien ne bouge et le bouton est masqué.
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
  const locale = useLocale();
  const copy = UI_COPY[locale].hero;
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setReady(true), 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0 });
    observer.observe(node);
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section
      ref={ref}
      className={className}
      aria-labelledby={labelledBy}
      data-stage=""
      data-universe={universe}
      data-ready={ready ? "" : undefined}
      data-paused={paused ? "true" : undefined}
      data-idle={!onScreen || !tabVisible ? "" : undefined}
    >
      {children}
      <button className="hero__pause" type="button" onClick={() => setPaused((value) => !value)}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
          {paused ? <path d="M4 2.5 13 8 4 13.5Z" fill="currentColor" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />}
        </svg>
        {paused ? copy.resume : copy.pause}
      </button>
    </section>
  );
}
