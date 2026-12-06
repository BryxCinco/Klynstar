"use client";

import { getCategory, type Product } from "@/lib/products";
import { ProductArt } from "./ProductArt";
import { QuickAddButton } from "./AddToQuote";

export function ProductCard({ product, onOpen }: { product: Product; onOpen: (p: Product) => void }) {
  const cat = getCategory(product.category);
  const variants =
    product.sizes.length > 1 ? `${product.sizes.length} sizes` : product.colors.length > 1 ? `${product.colors.length} colors` : null;
  return (
    <article className="group card-3d lift flex flex-col overflow-hidden p-2">
      <button type="button" onClick={() => onOpen(product)} className="block w-full overflow-hidden rounded-[14px] text-left" aria-label={`View ${product.name}`}>
        <ProductArt product={product} className="aspect-square rounded-[14px]" />
      </button>
      <div className="flex flex-1 flex-col gap-1 px-2 pb-2 pt-4">
        <p className="text-[12.5px] font-medium text-moss">{cat?.name}</p>
        <h3 className="text-[15px] font-semibold leading-snug text-ink sm:text-[16px]">
          <button type="button" onClick={() => onOpen(product)} className="text-left decoration-sage underline-offset-4 hover:underline">
            {product.name}
          </button>
        </h3>
        <p className="mt-auto pt-2 text-[13px] text-muted">
          per {product.unit}{variants && <> <span aria-hidden="true">/</span> {variants}</>}
        </p>
        <div className="pt-3"><QuickAddButton product={product} onOpen={onOpen} /></div>
      </div>
    </article>
  );
}
