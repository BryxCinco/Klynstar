import productsData from "../../data/products.json";
import categoriesData from "../../data/categories.json";

export type Product = {
  id: string;
  name: string;
  category: string;
  sizes: string[];
  colors: string[];
  unit: string;
  description: string;
  descriptionTl: string;
  /** Path inside /public (e.g. "/images/products/broom.jpg"). Empty = illustrated placeholder. */
  image: string;
  in_stock: boolean;
  featured?: boolean;
};

export type Category = { id: string; name: string; blurb: string };

/*
 * Data source. To switch to a Google Sheet later, replace these two
 * functions with a fetch() of the sheet's CSV/JSON and map the rows to
 * the Product shape above — the rest of the site doesn't need to change.
 */
export const products = productsData as Product[];
export const categories = categoriesData as Category[];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function getCategory(id: string) {
  return categories.find((c) => c.id === id);
}

export function productsInCategory(categoryId: string) {
  return products.filter((p) => p.category === categoryId);
}

export function featuredProducts() {
  return products.filter((p) => p.featured);
}
