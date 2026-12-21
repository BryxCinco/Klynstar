"use client";

import { useQuote } from "./QuoteProvider";

/** Opens the quote list from anywhere, including server components. */
export function QuoteButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const { openList } = useQuote();
  return <button type="button" onClick={openList} className={className} aria-haspopup="dialog">{children}</button>;
}
