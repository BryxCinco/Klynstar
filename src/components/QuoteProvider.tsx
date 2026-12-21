"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { itemKey, type QuoteItem } from "@/lib/quote";

type Ctx = {
  items: QuoteItem[];
  count: number;
  ready: boolean;
  add: (item: Omit<QuoteItem, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
  isOpen: boolean;
  openList: () => void;
  closeList: () => void;
};

const QuoteContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "klynstar-quote-v1";

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage once
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const add = useCallback<Ctx["add"]>((item, qty = 1) => {
    const key = itemKey(item.id, item.size, item.color);
    setItems((prev) => {
      const found = prev.find((p) => p.key === key);
      if (found) return prev.map((p) => (p.key === key ? { ...p, qty: p.qty + qty } : p));
      return [...prev, { ...item, key, qty }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) => prev.map((p) => (p.key === key ? { ...p, qty: Math.max(1, Math.min(9999, qty || 1)) } : p)));
  }, []);
  const remove = useCallback((key: string) => setItems((prev) => prev.filter((p) => p.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);
  const openList = useCallback(() => setIsOpen(true), []);
  const closeList = useCallback(() => setIsOpen(false), []);

  const value = useMemo<Ctx>(
    () => ({
      items,
      ready,
      count: items.length,
      add,
      setQty,
      remove,
      clear,
      has: (id) => items.some((i) => i.id === id),
      isOpen,
      openList,
      closeList,
    }),
    [items, ready, add, setQty, remove, clear, isOpen, openList, closeList],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}
