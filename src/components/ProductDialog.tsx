"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/siteConfig";
import { getCategory, type Product } from "@/lib/products";
import { viberShareLink } from "@/lib/quote";
import { useT } from "./Language";
import { ProductArt } from "./ProductArt";
import { AddToQuotePanel } from "./AddToQuote";
import { IconClose, IconTag, IconViber } from "./Icons";

/** Product details in a native <dialog> — keeps the whole site on one scroll. */
export function ProductDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (product && !d.open) d.showModal();
    if (!product && d.open) d.close();
  }, [product]);

  const cat = product ? getCategory(product.category) : null;
  const bulkMsg = product
    ? `Hi ${siteConfig.name}! ${t("Please send a bulk quote for", "Pa-quote po ng bulk order para sa")}: ${product.name}${product.sizes.length ? ` (${product.sizes.join(" / ")})` : ""}. ${t("Quantity: ___ . Thank you!", "Dami: ___ . Salamat po!")}`
    : "";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="pd-title"
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-white p-0 text-ink shadow-[var(--shadow-3d-hover)] backdrop:bg-ink/60 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-3xl sm:rounded-3xl"
    >
      {product && (
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
            <p className="truncate text-[14px] font-medium text-moss">{cat?.name}</p>
            <button type="button" onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-forest hover:bg-cream" aria-label={t("Close", "Isara")}>
              <IconClose className="h-6 w-6" />
            </button>
          </div>
          <div className="grid gap-5 overflow-y-auto p-4 sm:grid-cols-[1fr_1.15fr] sm:gap-7 sm:p-6">
            <ProductArt product={product} pad="p-[6%]" sizes="(max-width: 640px) 100vw, 360px" className="aspect-[4/3] rounded-xl sm:aspect-square" />
            <div>
              <h2 id="pd-title" className="display-title text-[28px] font-semibold leading-tight sm:text-3xl">{product.name}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{t(product.description, product.descriptionTl)}</p>
              <p className="mt-3 inline-block rounded-md bg-cream px-2.5 py-1 text-[13px] text-muted shadow-[var(--shadow-inset)]">{t("Sold per", "Bilihan: kada")} {product.unit}</p>
              <div className="mt-5"><AddToQuotePanel product={product} onAdded={onClose} /></div>
              <a href={viberShareLink(bulkMsg)} className="mt-4 flex items-center gap-2 text-sm font-bold text-moss hover:text-forest">
                <IconTag className="h-4 w-4" /> {t("Bulk order? Request a bulk quote via", "Maramihan? Humingi ng bulk quote sa")} <IconViber className="h-4 w-4" /> Viber
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
