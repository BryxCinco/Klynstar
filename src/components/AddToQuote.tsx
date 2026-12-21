"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { useQuote } from "./QuoteProvider";
import { useT } from "./Language";
import { QuoteButton } from "./QuoteButton";
import { IconCheck, IconMinus, IconPlus } from "./Icons";

/** Compact button used on product cards. */
export function QuickAddButton({ product, onOpen }: { product: Product; onOpen: (p: Product) => void }) {
  const t = useT();
  const { add, has } = useQuote();
  const [flash, setFlash] = useState(false);
  const needsChoice = product.sizes.length > 1 || product.colors.length > 1;
  const added = has(product.id);

  if (needsChoice) {
    return (
      <button type="button" onClick={() => onOpen(product)} className="btn-secondary !min-h-11 w-full !px-3 text-sm">
        {added ? <><IconCheck className="h-4 w-4" /> {t("In quote", "Nasa list na")}</> : <><span className="sm:hidden">{t("Options", "Pumili")}</span><span className="hidden sm:inline">{t("Choose options", "Pumili ng klase")}</span></>}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        add({ id: product.id, name: product.name, unit: product.unit, size: product.sizes[0], color: product.colors[0] });
        setFlash(true);
        setTimeout(() => setFlash(false), 1400);
      }}
      className={`${added || flash ? "btn-sage" : "btn-primary"} !min-h-11 w-full !px-3 text-sm`}
      aria-live="polite"
    >
      {flash ? <><IconCheck className="h-4 w-4" /> {t("Added!", "Naidagdag!")}</> : added ? <><IconPlus className="h-4 w-4" /> {t("Add 1 more", "Dagdagan ng 1")}</> : <><IconPlus className="h-4 w-4" /> <span className="sm:hidden">{t("Quote", "Idagdag")}</span><span className="hidden sm:inline">{t("Add to Quote", "Idagdag")}</span></>}
    </button>
  );
}

function Chips({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-moss ${value === o ? "border-forest bg-forest text-white" : "border-line bg-white text-ink hover:border-forest/40"}`}>
            <input type="radio" className="sr-only" name={label} value={o} checked={value === o} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Full selector used on the product detail page. */
export function AddToQuotePanel({ product, onAdded }: { product: Product; onAdded?: () => void }) {
  const t = useT();
  const { add } = useQuote();
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className="space-y-6">
      {product.sizes.length > 0 && <Chips label={t("Size / variant", "Size / klase")} options={product.sizes} value={size} onChange={setSize} />}
      {product.colors.length > 0 && <Chips label={t("Color", "Kulay")} options={product.colors} value={color} onChange={setColor} />}

      <div>
        <label htmlFor="qty" className="label">{t("Quantity", "Dami")} ({product.unit})</label>
        <div className="inline-flex items-center rounded-full bg-cream shadow-[var(--shadow-inset)]">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center rounded-full text-forest hover:bg-cream" aria-label={t("Decrease quantity", "Bawasan ang dami")}><IconMinus /></button>
          <input id="qty" inputMode="numeric" value={qty} onChange={(e) => setQty(Math.max(1, parseInt(e.target.value.replace(/\D/g, "")) || 1))} className="h-12 w-16 bg-transparent text-center text-lg font-semibold text-forest focus:outline-none" />
          <button type="button" onClick={() => setQty((q) => q + 1)} className="grid h-12 w-12 place-items-center rounded-full text-forest hover:bg-cream" aria-label={t("Increase quantity", "Dagdagan ang dami")}><IconPlus /></button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          className="btn-primary flex-1"
          onClick={() => {
            add({ id: product.id, name: product.name, unit: product.unit, size: size || undefined, color: color || undefined }, qty);
            setAdded(true);
            onAdded?.();
          }}
        >
          <IconPlus /> {t("Add to Quote List", "Idagdag sa quote list")}
        </button>
        {added && !onAdded && (
          <QuoteButton className="btn-sage flex-1">
            <IconCheck /> {t("Added. View list", "Naidagdag. Tingnan ang list")}
          </QuoteButton>
        )}
      </div>
      <p role="status" className="sr-only">{added ? `${product.name} ${t("added to quote list", "naidagdag sa quote list")}` : ""}</p>
    </div>
  );
}
