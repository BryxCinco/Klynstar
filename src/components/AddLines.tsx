"use client";

import type { Line } from "@/lib/kits";
import { useQuote } from "./QuoteProvider";
import { IconPlus } from "./Icons";

/** Adds a whole set of items, then opens the list so the customer can adjust it. */
export function AddLines({ lines, children, className = "btn-primary w-full" }: { lines: Line[]; children: React.ReactNode; className?: string }) {
  const { add, openList } = useQuote();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        lines.forEach(({ product: p, size, color, qty }) => add({ id: p.id, name: p.name, unit: p.unit, size, color }, qty));
        openList();
      }}
    >
      <IconPlus className="h-5 w-5" /> {children}
    </button>
  );
}
