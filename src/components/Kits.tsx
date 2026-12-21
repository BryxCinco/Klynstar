import { kits, toLines } from "@/lib/kits";
import { quantity } from "@/lib/quote";
import { AddLines } from "./AddLines";
import { T } from "./Language";
import { ProductArt } from "./ProductArt";

export function Kits() {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {kits.map((kit) => {
        const lines = toLines(kit.items);
        // Some products share one photo, so preview only distinct ones.
        const preview = lines.filter((l, i) => lines.findIndex((o) => o.product.image === l.product.image) === i).slice(0, 4);
        return (
          <li key={kit.id} className="card-3d flex flex-col p-5 sm:p-7">
            <h3 className="display-title text-2xl"><T {...kit.name} /></h3>
            <p className="mt-1 text-[15px] text-muted"><T {...kit.for} /></p>
            <div className="mt-5 grid grid-cols-4 gap-2" aria-hidden="true">
              {preview.map((l) => <ProductArt key={l.product.id} product={l.product} sizes="140px" className="aspect-square rounded-xl" />)}
            </div>
            <details className="group mt-4">
              <summary className="flex min-h-11 cursor-pointer items-center text-[15px] font-semibold text-moss hover:text-forest">
                <span className="group-open:hidden"><T en={`See all ${lines.length} items`} tl={`Tingnan ang ${lines.length} items`} /></span>
                <span className="hidden group-open:inline"><T en="Hide items" tl="Itago ang items" /></span>
              </summary>
              <ul className="divide-y divide-line border-t border-line text-[15px]">
                {lines.map((l) => (
                  <li key={l.product.id} className="flex justify-between gap-4 py-2.5">
                    <span>{l.product.name}{l.product.sizes.length > 1 && <span className="text-muted">, {l.size}</span>}</span>
                    <span className="shrink-0 text-muted">{quantity(l.qty, l.product.unit)}</span>
                  </li>
                ))}
              </ul>
            </details>
            <div className="mt-auto pt-5"><AddLines lines={lines}><T en="Add kit to quote list" tl="Idagdag ang kit sa quote list" /></AddLines></div>
          </li>
        );
      })}
    </ul>
  );
}
