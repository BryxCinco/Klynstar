"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LANG_NAMES, type Both, type Lang } from "@/lib/lang";
import { IconClose } from "./Icons";

const LANG_KEY = "klynstar-lang";
const ASKED_KEY = "klynstar-lang-asked";
const listeners = new Set<() => void>();
let current: Lang | null = null;

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};
const getLang = (): Lang => {
  if (!current) {
    // Storage can be blocked (private mode, in-app browsers); the site then starts in English.
    try {
      current = localStorage.getItem(LANG_KEY) === "tl" ? "tl" : "en";
    } catch {
      current = "en";
    }
  }
  return current;
};
export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
  listeners.forEach((fn) => fn());
}

/** The language of the whole site. The server always renders English. */
export const useLang = () => useSyncExternalStore(subscribe, getLang, () => "en" as const);

/** For client components: t("English", "Tagalog") */
export function useT() {
  const lang = useLang();
  return (en: string, tl: string) => (lang === "tl" ? tl : en);
}

/** Text in the chosen language, also usable inside server components. */
export function T({ en, tl }: Both) {
  return useLang() === "tl" ? tl : en;
}

/** Switches to the other language. */
export function LanguageButton({ className = "", short = false }: { className?: string; short?: boolean }) {
  const other: Lang = useLang() === "tl" ? "en" : "tl";
  return (
    <button type="button" onClick={() => setLang(other)} lang={other === "tl" ? "fil" : "en"} aria-label={other === "tl" ? "Palitan ang wika: Tagalog" : "Change language: English"} className={className}>
      {short ? <><span className="xl:hidden">{other === "tl" ? "TL" : "EN"}</span><span className="hidden xl:inline">{LANG_NAMES[other]}</span></> : LANG_NAMES[other]}
    </button>
  );
}

const asked = () => {
  try {
    return !!sessionStorage.getItem(ASKED_KEY);
  } catch {
    return false;
  }
};
const markAsked = () => {
  try {
    sessionStorage.setItem(ASKED_KEY, "1");
  } catch {}
};

/** Asks for the site language once per visit, 3 seconds in. */
export function LanguagePrompt() {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang === "tl" ? "fil" : "en-PH";
  }, [lang]);

  useEffect(() => {
    if (asked()) return;
    const timer = setInterval(() => {
      // Never on top of something the visitor already opened or is typing in.
      if (document.querySelector("dialog[open], #mobile-nav") || document.activeElement?.matches("input, textarea, select")) return;
      clearInterval(timer);
      markAsked();
      setOpen(true);
    }, 3000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  if (!open) return null;
  const close = () => dialog.current?.close();
  return (
    <dialog
      ref={dialog}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === dialog.current && close()}
      aria-labelledby="lang-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-paper p-0 text-ink shadow-[var(--shadow-3d-hover)] backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative px-6 pb-7 pt-12 text-center sm:px-8 sm:pb-8">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-cream"><IconClose className="h-5 w-5" /></button>
        <h2 id="lang-title" className="display-title text-3xl">Welcome to Klynstar</h2>
        <p className="mt-3 text-base">Choose the language for this website.</p>
        <p lang="fil" className="mt-1 text-[15px] text-muted">Pumili ng wika para sa website.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {(["en", "tl"] as const).map((l) => (
            <button key={l} type="button" lang={l === "tl" ? "fil" : "en"} onClick={() => { setLang(l); close(); }} className="btn-primary !min-h-14 text-base">{LANG_NAMES[l]}</button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
