"use client";
import type { CSSProperties, FormEvent, KeyboardEvent } from "react";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCatalog } from "@/app/components/catalog-provider";
import { useCurrency, useLocale } from "@/app/components/locale-provider";
import { CATEGORIES_COPY, UI_COPY } from "@/content/i18n";
import { getLocalizedCardPrice, localizeProduct } from "@/content/product-i18n";
import { getUniverse } from "@/content/product-helpers";
import { searchProducts } from "@/content/search";

const MAX_SUGGESTIONS = 6;
const INPUT_ID = "site-search-input";
const LIST_ID = "site-search-listbox";
const FORM_ID = "site-search-form";

type Option = { id: string; href: string; label: string; meta?: string; price?: string; glow?: string };

/**
 * Barre de recherche de l'en-tête : liste de suggestions accessible (motif combobox ARIA 1.2).
 * Flèches pour parcourir, Entrée pour ouvrir, Échap pour fermer. Sans sélection, Entrée ouvre la boutique filtrée.
 * Sur mobile, la barre se déplie depuis un bouton loupe pour ne pas alourdir l'en-tête.
 */
export function SiteSearch() {
  const router = useRouter();
  const locale = useLocale();
  const currency = useCurrency();
  const { products: catalogProducts, translations } = useCatalog();
  const copy = UI_COPY[locale].search;
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState(false);
  const [active, setActive] = useState(-1);

  const trimmed = query.trim();
  const results = useMemo(() => searchProducts(query, catalogProducts, translations), [query, catalogProducts, translations]);
  const options: Option[] = useMemo(() => {
    const list: Option[] = results.slice(0, MAX_SUGGESTIONS).map((raw) => {
      const product = localizeProduct(raw, locale, translations);
      return {
        id: product.slug,
        href: `/boutique/${product.slug}`,
        label: product.name,
        meta: `${getUniverse(product.universe).name} · ${CATEGORIES_COPY[locale][product.category].shortLabel}`,
        price: getLocalizedCardPrice(product, locale, currency),
        glow: product.art.colors[2]
      };
    });
    if (results.length > 0) {
      list.push({
        id: "tous",
        href: `/boutique?q=${encodeURIComponent(trimmed)}`,
        label: copy.allResults(results.length)
      });
    }
    return list;
  }, [copy, currency, locale, results, translations, trimmed]);

  const expanded = open && trimmed.length > 0 && options.length > 0;
  const activeId = expanded && active >= 0 ? `${LIST_ID}-${options[active]?.id}` : undefined;

  function go(href: string) {
    setOpen(false);
    setActive(-1);
    setPanel(false);
    setQuery("");
    inputRef.current?.blur();
    router.push(href);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (expanded && active >= 0) return go(options[active].href);
    go(trimmed ? `/boutique?q=${encodeURIComponent(trimmed)}` : "/boutique");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (options.length === 0) return;
      event.preventDefault();
      setOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + step + options.length + (index < 0 && step < 0 ? 1 : 0)) % options.length);
    } else if (event.key === "Escape") {
      if (expanded) {
        event.preventDefault();
        setOpen(false);
        setActive(-1);
      } else if (query) {
        setQuery("");
      } else {
        setPanel(false);
      }
    }
  }

  return (
    <div
      className="site-search"
      data-open={panel ? "" : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
          setActive(-1);
        }
      }}
    >
      <button
        className="site-search__toggle"
        type="button"
        aria-expanded={panel}
        aria-controls={FORM_ID}
        onClick={() => {
          setPanel((value) => !value);
          window.requestAnimationFrame(() => inputRef.current?.focus());
        }}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M15.5 15.5 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="sr-only">{copy.toggle}</span>
      </button>
      <form id={FORM_ID} className="site-search__form" role="search" aria-label={copy.formAria} action="/boutique" onSubmit={onSubmit}>
        <div className="site-search__field">
          <label htmlFor={INPUT_ID} className="sr-only">{copy.formAria}</label>
          <svg className="site-search__icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M15.5 15.5 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            id={INPUT_ID}
            name="q"
            type="search"
            role="combobox"
            autoComplete="off"
            spellCheck={false}
            placeholder={copy.placeholder}
            aria-autocomplete="list"
            aria-expanded={expanded}
            aria-controls={LIST_ID}
            aria-activedescendant={activeId}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
              setActive(-1);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
          />
          <ul id={LIST_ID} className="site-search__list" role="listbox" aria-label={copy.suggestionsAria} hidden={!expanded}>
            {options.map((option, index) => (
              <li
                key={option.id}
                id={`${LIST_ID}-${option.id}`}
                role="option"
                aria-selected={index === active}
                className={option.price ? "site-search__option" : "site-search__option site-search__option--all"}
                style={option.glow ? ({ "--glow": option.glow } as CSSProperties) : undefined}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActive(index)}
                onClick={() => go(option.href)}
              >
                <span className="site-search__label">{option.label}</span>
                {option.meta ? <span className="site-search__meta">{option.meta}</span> : null}
                {option.price ? <span className="site-search__price">{option.price}</span> : null}
              </li>
            ))}
          </ul>
          {open && trimmed.length > 0 && results.length === 0 ? (
            <p className="site-search__empty">{copy.empty(trimmed)}</p>
          ) : null}
        </div>
        <p className="sr-only" role="status">
          {trimmed.length > 0 ? copy.liveCount(results.length) : ""}
        </p>
      </form>
    </div>
  );
}
