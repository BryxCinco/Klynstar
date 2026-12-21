import kitsData from "../../data/kits.json";
import type { Both } from "./lang";
import { getProduct, type Product } from "./products";

export type KitItem = { id: string; size?: string; color?: string; qty: number };
export type Kit = { id: string; name: Both; for: Both; items: KitItem[] };
export type Line = { product: Product; size?: string; color?: string; qty: number };

export const kits = kitsData as Kit[];

/** Matches items to the catalog. Unset options fall back to the product's first; unknown products are skipped. */
export function toLines(items: KitItem[]): Line[] {
  return items.flatMap((it) => {
    const product = getProduct(it.id);
    return product ? [{ product, size: it.size ?? product.sizes[0], color: it.color ?? product.colors[0], qty: it.qty }] : [];
  });
}

export type Site = { people: number; restrooms: number; floors: number };
const WORKDAYS = 22;
const packs = (n: number, per: number) => Math.max(1, Math.ceil(n / per));

/** Rough monthly needs for an office. These rates are shown to the customer, so update SupplyCalculator's list with them. */
export function estimateMonthly({ people, restrooms, floors }: Site): KitItem[] {
  return [
    { id: "jumbo-tissue-roll-12-rolls-box", qty: packs(people / 5, 12) },
    { id: "interfolded-paper-towel-30-box", qty: packs(people, 70) },
    { id: "trash-bags-black-100s-pack", size: "S 18x20in", qty: packs(restrooms * WORKDAYS, 100) },
    { id: "trash-bags-black-100s-pack", size: "XL 30x37in", qty: packs(floors * 2 * WORKDAYS, 100) },
    { id: "cotton-mop-head-colored-400g", qty: floors },
    { id: "microfiber-cloth-40-x-40cm", color: "Blue", qty: floors * 4 },
    { id: "rubber-gloves", color: "Yellow", qty: packs(restrooms, 2) },
  ];
}
