"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { useQuote } from "./QuoteProvider";
import { IconCheck, IconMinus, IconPlus } from "./Icons";

/** Compact button used on product cards. */
export function QuickAddButton({ product, onOpen }: { product: Product; onOpen: (p: Product) => void }) {
  const { add, has } = useQuote();
  const [flash, setFlash] = useState(false);
  const needsChoice = product.sizes.length > 1 || product.colors.length > 1;
  const added = has(product.id);

  if (needsChoice) {
    return (
      <button type="button" onClick={() => onOpen(product)} className="btn-secondary !min-h-11 w-full !px-3 text-sm">
        {added ? <><IconCheck className="h-4 w-4" /> In quote</> : <><span className="sm:hidden">Options</span><span className="hidden sm:inline">Choose options</span></>}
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
      {flash ? <><IconCheck className="h-4 w-4" /> Added!</> : added ? <><IconPlus className="h-4 w-4" /> Add 1 more</> : <><IconPlus className="h-4 w-4" /> <span className="sm:hidden">Quote</span><span className="hidden sm:inline">Add to Quote</span></>}
    </button>
  );
}

function Chips({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-moss ${value === o ? "border-forest bg-forest text-paper shadow-[inset_0_2px_4px_rgb(0_0_0/0.3)]" : "border-forest/15 bg-gradient-to-b from-white to-cream text-forest shadow-[0_2px_0_rgb(60_68_44/0.12)] hover:border-forest/40"}`}>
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
  const { add } = useQuote();
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className="space-y-6">
      {product.sizes.length > 0 && <Chips label="Size / variant" options={product.sizes} value={size} onChange={setSize} />}
      {product.colors.length > 0 && <Chips label="Color" options={product.colors} value={color} onChange={setColor} />}

      <div>
        <label htmlFor="qty" className="label">Quantity ({product.unit})</label>
        <div className="inline-flex items-center rounded-full bg-cream shadow-[var(--shadow-inset)]">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center rounded-full text-forest hover:bg-sand/60" aria-label="Decrease quantity"><IconMinus /></button>
          <input id="qty" inputMode="numeric" value={qty} onChange={(e) => setQty(Math.max(1, parseInt(e.target.value.replace(/\D/g, "")) || 1))} className="h-12 w-16 bg-transparent text-center text-lg font-semibold text-forest focus:outline-none" />
          <button type="button" onClick={() => setQty((q) => q + 1)} className="grid h-12 w-12 place-items-center rounded-full text-forest hover:bg-sand/60" aria-label="Increase quantity"><IconPlus /></button>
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
          <IconPlus /> Add to Quote List
        </button>
        {added && !onAdded && (
          <Link href="/#quote" className="btn-sage flex-1">
            <IconCheck /> Added — view list
          </Link>
        )}
      </div>
      <p role="status" className="sr-only">{added ? `${product.name} added to quote list` : ""}</p>
    </div>
  );
}
