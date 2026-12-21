"use client";

import { useEffect, useRef } from "react";
import { useQuote } from "./QuoteProvider";
import { useT } from "./Language";
import { QuoteView } from "./QuoteView";
import { IconClose } from "./Icons";

/** The quote list in a native <dialog>: a full-height sheet on phones, a centered window on larger screens. */
export function QuoteDialog() {
  const { isOpen, closeList } = useQuote();
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      onClose={closeList}
      onClick={(e) => e.target === ref.current && closeList()}
      aria-labelledby="quote-dialog-title"
      className="m-0 mt-auto h-[94dvh] max-h-none w-full max-w-none overflow-hidden rounded-t-3xl bg-paper p-0 text-ink shadow-[var(--shadow-3d-hover)] backdrop:bg-ink/60 backdrop:backdrop-blur-sm sm:m-auto sm:h-auto sm:max-h-[90dvh] sm:max-w-5xl sm:rounded-3xl"
    >
      <div className="flex h-full flex-col sm:max-h-[90dvh]">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line bg-white px-5 py-3 sm:px-7">
          <h2 id="quote-dialog-title" className="display-title text-2xl">Quote list</h2>
          <button type="button" onClick={closeList} className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-forest hover:bg-cream" aria-label={t("Close quote list", "Isara ang quote list")}>
            <IconClose className="h-6 w-6" />
          </button>
        </div>
        <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 pb-10 sm:p-7">
          <QuoteView />
        </div>
      </div>
    </dialog>
  );
}
