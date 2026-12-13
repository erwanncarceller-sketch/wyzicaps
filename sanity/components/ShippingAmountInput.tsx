"use client";

import { useState, type ChangeEvent } from "react";
import { set, unset, type NumberInputProps } from "sanity";

type PresetOption = { label: string; cents: number };

type ShippingInputOptions = {
  currencySymbol?: "$" | "€";
  presets?: PresetOption[];
};

function formatAmount(cents: number | undefined): string {
  if (typeof cents !== "number" || !Number.isFinite(cents)) return "";
  return (cents / 100).toFixed(2);
}

/**
 * Saisie d'un montant de livraison (en $ ou €) dans Sanity Studio tout en stockant des centimes.
 */
export function ShippingAmountInput(props: NumberInputProps) {
  const { value, onChange, readOnly, elementProps, schemaType } = props;
  const opts = (schemaType.options ?? {}) as ShippingInputOptions;
  const symbol = opts.currencySymbol ?? "$";
  const presets = opts.presets ?? [];

  const [editingDraft, setEditingDraft] = useState<string | null>(null);
  const displayValue = editingDraft ?? formatAmount(value);

  const handleFocus = () => {
    setEditingDraft(formatAmount(value));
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
      <span style={{ fontWeight: 600 }}>{symbol}</span>
      {presets.map((preset) => (
        <button
          key={`${preset.label}-${preset.cents}`}
          type="button"
          disabled={readOnly}
          onClick={() => applyPreset(preset.cents)}
          style={presetButtonStyle}
        >
          {preset.label}
        </button>
      ))}
      {typeof value === "number" && (
        <span style={{ fontSize: 12, opacity: 0.65 }}>= {value} centimes</span>
      )}
    </div>
  );
}
