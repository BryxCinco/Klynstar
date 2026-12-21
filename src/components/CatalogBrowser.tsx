"use client";

import { useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { categories, products, type Product } from "@/lib/products";
import { ProductDialog } from "./ProductDialog";
import { ProductCard } from "./ProductCard";
import { useT } from "./Language";
import { QuoteButton } from "./QuoteButton";
import { IconClose, IconSearch } from "./Icons";

const PAGE = 12;
const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function CatalogBrowser() {
  const t = useT();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [sort, setSort] = useState("featured");
  const [shown, setShown] = useState(PAGE);
  const [selected, setSelected] = useState<Product | null>(null);
  // Follow ?category= when another part of the page (footer links) changes it.
  const urlCategory = params.get("category") ?? "all";
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync filter with URL
    setCategory(urlCategory);
  }, [urlCategory]);
  const deferred = useDeferredValue(query);

  const setCat = (id: string) => {
    setCategory(id);
    const sp = new URLSearchParams(params.toString());
    if (id === "all") sp.delete("category");
    else sp.set("category", id);
    setShown(PAGE);
    window.history.replaceState(null, "", `/${sp.size ? `?${sp}` : ""}#products`);
  };

  const results = useMemo(() => {
    const terms = normalize(deferred).split(/\s+/).filter(Boolean);
    let list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!terms.length) return true;
      const hay = normalize([p.name, p.description, p.descriptionTl, ...p.sizes, ...p.colors, categories.find((c) => c.id === p.category)?.name ?? ""].join(" "));
      return terms.every((w) => hay.includes(w));
    });
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "featured") list = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return list;
  }, [deferred, category, sort]);

  const active = categories.find((c) => c.id === category);

  return (
    <div>
      <ProductDialog product={selected} onClose={() => setSelected(null)} />
      <div className="sticky top-[72px] z-30 -mx-5 border-b border-line bg-paper/90 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-[var(--radius-card)] sm:border-0 sm:bg-white/85 sm:p-3 sm:shadow-[var(--shadow-3d)]">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <span className="sr-only">{t("Search products", "Maghanap ng product")}</span>
            <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }}
              placeholder={t("Search mop, trash bag, 3M pad…", "Hanapin: mop, walis, trash bag…")}
              className="field !rounded-full !pl-11"
              enterKeyHint="search"
            />
          </label>
          <label>
            <span className="sr-only">{t("Sort", "Ayos")}</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="field !w-auto !rounded-full !pr-8">
              <option value="featured">{t("Popular", "Sikat")}</option>
              <option value="az">A – Z</option>
            </select>
          </label>
        </div>
        <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={t("Filter by category", "Salain ayon sa kategorya")}>
          {[{ id: "all", name: t("All", "Lahat") }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              aria-pressed={category === c.id}
              className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${
                category === c.id ? "border-forest bg-forest text-white" : "border-line bg-white text-ink hover:border-forest/40"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-baseline justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          <span className="font-semibold text-forest">{results.length}</span> {results.length === 1 ? t("product", "product") : t("products", "na products")}
          {active ? <> {t("in", "sa")} <span className="font-semibold text-forest">{active.name}</span></> : null}
          {deferred ? <> {t("for", "para sa")} “{deferred}”</> : null}
        </p>
        {(category !== "all" || query) && (
          <button type="button" onClick={() => { setQuery(""); setCat("all"); }} className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-moss hover:text-forest">
            <IconClose className="h-4 w-4" /> {t("Clear", "Burahin")}
          </button>
        )}
      </div>

      {results.length ? (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {results.slice(0, shown).map((p) => <ProductCard key={p.id} product={p} onOpen={setSelected} />)}
        </div>
      ) : null}
      {results.length > shown ? (
        <div className="mt-8 flex flex-col items-center gap-2">
          <button type="button" onClick={() => setShown((n) => n + PAGE * 2)} className="btn-secondary w-full sm:w-auto">
            {t("Show more products", "Magpakita pa")} <span className="text-muted">({results.length - shown}{t(" more", " pa")})</span>
          </button>
        </div>
      ) : null}
      {results.length ? null : (
        <div className="mt-6 rounded-[var(--radius-card)] border border-dashed border-line bg-white p-10 text-center">
          <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{t("Not in the catalog?", "Wala sa catalog?")}</p>
          <p className="mx-auto mt-2 max-w-sm text-muted">{t("We can source most janitorial items. Send us a message with what you need and we'll quote it.", "Mahahanap namin ang karamihan ng gamit panlinis. I-message ang kailangan ninyo at gagawan namin ng quotation.")}</p>
          <QuoteButton className="btn-primary mt-6">{t("Ask for this item", "Itanong ang item na ito")}</QuoteButton>
        </div>
      )}
    </div>
  );
}
