"use client";

import { useState, type ChangeEvent } from "react";
import { set, unset, type NumberInputProps } from "sanity";

function formatEuros(cents: number | undefined): string {
  if (typeof cents !== "number" || !Number.isFinite(cents)) return "";
  return (cents / 100).toFixed(2);
}

/**
 * Saisie de prix en euros dans Sanity Studio tout en stockant priceCents en centimes.
 */
export function PriceEurosInput(props: NumberInputProps) {
  const { value, onChange, readOnly, elementProps } = props;
  const [editingDraft, setEditingDraft] = useState<string | null>(null);
  const displayValue = editingDraft ?? formatEuros(value);

  const handleFocus = () => {
    setEditingDraft(formatEuros(value));
  };

  const handleBlur = () => {
    setEditingDraft(null);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    setEditingDraft(raw);

    if (raw.trim() === "") {
      onChange(unset());
      return;
    }

    const parsed = Number(raw.replace(",", "."));
    if (Number.isFinite(parsed) && parsed >= 0) {
      onChange(set(Math.round(parsed * 100)));
    }
  };

  const applyPreset = (cents: number) => {
    if (readOnly) return;
    setEditingDraft(null);
    onChange(set(cents));
  };

  const presetButtonStyle = {
    background: "rgba(134, 144, 160, 0.14)",
    color: "inherit",
    border: "1px solid rgba(134, 144, 160, 0.35)",
    borderRadius: 4,
    padding: "4px 10px",
    fontSize: 12,
    fontWeight: 600,
    cursor: readOnly ? "not-allowed" : "pointer",
  } as const;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <input
        {...elementProps}
        type="number"
        min="0"
        step="0.01"
        inputMode="decimal"
        value={displayValue}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        readOnly={readOnly}
        style={{
          background: "transparent",
          color: "inherit",
          border: "1px solid rgba(134, 144, 160, 0.35)",
          borderRadius: 4,
          padding: "6px 10px",
          width: 110,
          fontSize: 14,
        }}
      />
      <span style={{ fontWeight: 600 }}>€</span>
      <button type="button" disabled={readOnly} onClick={() => applyPreset(2900)} style={presetButtonStyle}>
        29 €
      </button>
      <button type="button" disabled={readOnly} onClick={() => applyPreset(4900)} style={presetButtonStyle}>
        49 €
      </button>
      {typeof value === "number" && (
        <span style={{ fontSize: 12, opacity: 0.65 }}>= {value} centimes</span>
      )}
    </div>
  );
}
