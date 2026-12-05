"use client";

import { getCategory, type Product } from "@/lib/products";
import { ProductArt } from "./ProductArt";
import { QuickAddButton } from "./AddToQuote";

export function ProductCard({ product, onOpen }: { product: Product; onOpen: (p: Product) => void }) {
  const cat = getCategory(product.category);
  const variants =
    product.sizes.length > 1 ? `${product.sizes.length} sizes` : product.colors.length > 1 ? `${product.colors.length} colors` : null;
  return (
    <article className="group card-3d lift flex flex-col bg-white p-2 sm:p-2.5">
      <button type="button" onClick={() => onOpen(product)} className="block w-full text-left" aria-label={`View ${product.name}`}>
        <ProductArt product={product} className="aspect-square rounded-lg" />
      </button>
      <div className="flex flex-1 flex-col gap-1.5 px-1 pb-1 pt-3 sm:px-1.5">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-moss sm:text-[10.5px]">{cat?.name}</p>
        <h3 className="text-[14.5px] font-bold leading-snug text-forest sm:text-[15px]">
          <button type="button" onClick={() => onOpen(product)} className="text-left decoration-sage underline-offset-4 hover:underline">
            {product.name}
          </button>
        </h3>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1 text-[11.5px] sm:text-[12px]">
          <span className="rounded-md bg-cream px-2 py-0.5 text-muted">per {product.unit}</span>
          {variants && <span className="rounded-md bg-sage/25 px-2 py-0.5 font-semibold text-forest">{variants}</span>}
        </div>
        <div className="pt-2.5"><QuickAddButton product={product} onOpen={onOpen} /></div>
      </div>
    </article>
  );
}
