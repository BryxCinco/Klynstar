"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { answer, QUICK_QUESTIONS, type Lang, type Reply } from "@/lib/chatbot";
import type { Product } from "@/lib/products";
import { viberChatLink } from "@/lib/quote";
import { QuickAddButton } from "./AddToQuote";
import { IconArrow, IconChat, IconClose, IconDownload, IconList, IconMessenger, IconMic, IconPhone, IconViber } from "./Icons";
import { ProductArt } from "./ProductArt";
import { ProductDialog } from "./ProductDialog";
import { useQuote } from "./QuoteProvider";
import { useSpeech } from "./useSpeech";

/** `typed`: the typing animation has finished, so reopening the chat does not replay it. */
type Message = { typed?: boolean } & ({ from: "bot"; question?: string } | { from: "me"; text: string });
const SHOWN = 3;
const LANG_KEY = "klynstar-chat-lang";
const WELCOMED_KEY = "klynstar-welcomed";
const UI = {
  en: { name: "English", close: "Close chat", placeholder: "e.g. do you have mops?", input: "Your question", send: "Send question", listening: "Listening… speak now.", mic: "Ask by voice", stop: "Stop listening", all: "Show all" },
  tl: { name: "Tagalog", close: "Isara ang chat", placeholder: "Hal. may mop ba kayo?", input: "Ang tanong ninyo", send: "I-send ang tanong", listening: "Nakikinig… magsalita na po.", mic: "Magtanong gamit ang boses", stop: "Itigil ang pakikinig", all: "Ipakita lahat" },
} satisfies Record<Lang, Record<string, string>>;

// Storage can be blocked (private mode, in-app browsers); the chat still works without it.
const read = (s: "localStorage" | "sessionStorage", k: string) => {
  try {
    return window[s].getItem(k);
  } catch {
    return null;
  }
};
const write = (s: "localStorage" | "sessionStorage", k: string, v: string) => {
  try {
    window[s].setItem(k, v);
  } catch {}
};

export function ChatBot() {
  const [view, setView] = useState<"closed" | "welcome" | "chat">("closed");
  const [lang, setLang] = useState<Lang>("tl");
  const [messages, setMessages] = useState<Message[]>([{ from: "bot" }]);

  const pick = (l: Lang) => {
    setLang(l);
    write("localStorage", LANG_KEY, l);
  };
  const openChat = () => {
    if (read("localStorage", LANG_KEY) === "en") setLang("en");
    write("sessionStorage", WELCOMED_KEY, "1");
    setView("chat");
  };

  // Welcome the visitor once per visit, 3 seconds in, but never on top of something they already opened or are typing in.
  useEffect(() => {
    if (read("sessionStorage", WELCOMED_KEY)) return;
    const timer = setInterval(() => {
      if (read("sessionStorage", WELCOMED_KEY)) return clearInterval(timer);
      if (document.querySelector("dialog[open]") || document.activeElement?.matches("input, textarea, select")) return;
      clearInterval(timer);
      write("sessionStorage", WELCOMED_KEY, "1");
      setView("welcome");
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <button type="button" onClick={openChat} aria-label="Open chat" className="btn-primary !fixed bottom-4 right-4 z-50 !h-14 !pl-4 !pr-5 shadow-[var(--shadow-lift)] sm:bottom-6 sm:right-6">
        <IconChat className="h-6 w-6" />
        <span className="text-[15px] font-semibold">Chat</span>
      </button>
      {view === "welcome" && <Welcome onPick={(l) => { pick(l); setView("chat"); }} onClose={() => setView("closed")} />}
      {view === "chat" && <ChatScreen lang={lang} setLang={pick} messages={messages} setMessages={setMessages} onClose={() => setView("closed")} />}
    </>
  );
}

function Welcome({ onPick, onClose }: { onPick: (l: Lang) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      aria-labelledby="welcome-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-paper p-0 text-ink shadow-[var(--shadow-3d-hover)] backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 text-center sm:p-8">
        <h2 id="welcome-title" className="display-title text-3xl">Welcome to Klynstar</h2>
        <p className="mt-3 text-base">Need help finding supplies? Choose a language to start a chat.</p>
        <p lang="fil" className="mt-1 text-[15px] text-muted">May hinahanap po ba kayo? Pumili ng wika para magsimula ng chat.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {(["en", "tl"] as const).map((l) => (
            <button key={l} type="button" onClick={() => onPick(l)} className="btn-primary !min-h-14 text-base">{UI[l].name}</button>
          ))}
        </div>
        <button type="button" onClick={() => dialog.current?.close()} className="mt-3 min-h-11 px-4 text-[15px] font-semibold text-moss hover:text-forest">Just browsing</button>
      </div>
    </dialog>
  );
}

/** Full-screen chat over a see-through, blurred view of the page. */
function ChatScreen({ lang, setLang, messages, setMessages, onClose }: { lang: Lang; setLang: (l: Lang) => void; messages: Message[]; setMessages: React.Dispatch<React.SetStateAction<Message[]>>; onClose: () => void }) {
  const { openList } = useQuote();
  const ui = UI[lang];
  const [text, setText] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question) return;
    setMessages((m) => [...m.map((x) => ({ ...x, typed: true })), { from: "me", text: question }, { from: "bot", question }]);
    setText("");
  };
  const speech = useSpeech({ lang, onText: setText, onDone: ask });

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  // Bring the newest question to the top so a long answer is read from its start.
  useEffect(() => {
    const mine = log.current?.querySelectorAll<HTMLElement>("[data-me]");
    const last = mine?.[mine.length - 1];
    if (last && log.current) log.current.scrollTop = last.offsetTop - 12;
  }, [messages]);

  const done = (i: number) => setMessages((m) => m.map((x, j) => (j === i ? { ...x, typed: true } : x)));
  // One message types at a time, in order.
  const current = messages.findIndex((m) => !m.typed);
  const idle = current === -1;

  return (
    <>
      <dialog
        ref={dialog}
        onClose={onClose}
        aria-labelledby="chat-title"
        lang={lang === "tl" ? "fil" : "en"}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-forest-deep/70 p-0 text-ink backdrop-blur-md backdrop:bg-transparent"
      >
        <div className="mx-auto flex h-full max-w-3xl flex-col">
          <div className="flex shrink-0 items-center justify-between py-3 pl-5 pr-3 text-white">
            <h2 id="chat-title" className="font-display text-xl font-semibold">Klynstar chat</h2>
            <div className="flex items-center gap-1">
              <div className="flex rounded-full bg-white/15 p-1" role="group" aria-label="Language">
                {(["en", "tl"] as const).map((l) => (
                  <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} disabled={speech.listening} className={`min-h-10 rounded-full px-3 text-sm font-semibold ${lang === l ? "bg-white text-forest" : "text-white hover:bg-white/15"}`}>{UI[l].name}</button>
                ))}
              </div>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={ui.close} className="grid h-12 w-12 place-items-center rounded-full hover:bg-white/15"><IconClose className="h-6 w-6" /></button>
            </div>
          </div>

          <div ref={log} role="log" aria-label="Chat messages" className="relative flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain [scrollbar-color:rgb(255_255_255/.45)_transparent] [scrollbar-width:thin] px-4 pb-6 pt-2 text-base leading-relaxed sm:px-5">
            {messages.map((m, i) => {
              if (!idle && i > current) return null;
              const reply = m.from === "bot" ? answer(m.question, lang) : null;
              return m.from === "me" ? (
                <p key={i} data-me className="max-w-[85%] self-end break-words rounded-2xl rounded-br-md bg-tan px-4 py-2.5">
                  <Typed text={m.text} done={m.typed} onDone={() => done(i)} max={400} />
                </p>
              ) : (
                <div key={i} className="w-full max-w-[94%] self-start sm:max-w-[80%]">
                  <p className="w-fit whitespace-pre-line rounded-2xl rounded-bl-md bg-white/90 px-4 py-2.5">
                    <Typed text={reply!.text} done={m.typed} onDone={() => done(i)} />
                  </p>
                  {m.typed && <Extras reply={reply!} showAll={ui.all} question={m.question} onOpen={setSelected} openList={openList} close={() => dialog.current?.close()} />}
                </div>
              );
            })}
            {/* Wrapped inside the conversation: a sideways row cannot be scrolled with a mouse. */}
            {idle && (
              <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label="Quick questions">
                {QUICK_QUESTIONS[lang].map((q) => (
                  <button key={q} type="button" onClick={() => ask(q)} className="min-h-11 rounded-full border border-white/45 bg-forest-deep/40 px-4 text-[15px] font-medium text-white hover:bg-forest-deep/70">{q}</button>
                ))}
              </div>
            )}
          </div>

          <div className="shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:px-5">
            <p role="status" className="px-2 text-sm text-white empty:hidden [&:not(:empty)]:pb-2">{speech.listening ? ui.listening : speech.error}</p>
            <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex gap-2">
              <input aria-label={ui.input} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder={ui.placeholder} enterKeyHint="send" autoComplete="off" className="field min-w-0 flex-1 !rounded-full !text-base" />
              {speech.supported && (
                <button
                  type="button"
                  onClick={speech.toggle}
                  aria-pressed={speech.listening}
                  aria-label={speech.listening ? ui.stop : ui.mic}
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${speech.listening ? "bg-red-700 text-white motion-safe:animate-pulse" : "bg-white text-forest hover:bg-cream"}`}
                >
                  <IconMic className="h-6 w-6" />
                </button>
              )}
              <button type="submit" aria-label={ui.send} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-tan text-forest hover:bg-sage"><IconArrow className="h-5 w-5" /></button>
            </form>
          </div>
        </div>
      </dialog>
      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </>
  );
}

/** Types the text out, taking at most `max` ms. The untyped part keeps its space so nothing jumps. */
function Typed({ text, done, onDone, max = 1600 }: { text: string; done?: boolean; onDone: () => void; max?: number }) {
  const [n, setN] = useState(0);
  const finish = useRef(onDone);
  useEffect(() => {
    finish.current = onDone;
  });
  useEffect(() => {
    if (done) return;
    const total = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Math.min(max, text.length * 28);
    const start = performance.now();
    const timer = setInterval(() => {
      const part = total ? (performance.now() - start) / total : 1;
      setN(Math.ceil(text.length * Math.min(1, part)));
      if (part < 1) return;
      clearInterval(timer);
      finish.current();
    }, 24);
    return () => clearInterval(timer);
  }, [text, done, max]);

  if (done) return text;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, n)}
        <span className="relative"><span className="absolute left-0.5 top-[0.15em] h-[1em] w-0.5 bg-current" /></span>
        <span className="opacity-0">{text.slice(n)}</span>
      </span>
    </>
  );
}

function Extras({ reply, showAll, question, onOpen, openList, close }: { reply: Reply; showAll: string; question?: string; onOpen: (p: Product) => void; openList: () => void; close: () => void }) {
  const [all, setAll] = useState(false);
  const m = siteConfig.messaging;
  const pill = "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-forest hover:border-forest/40";
  const list = reply.products ?? [];
  return (
    <>
      {list.length > 0 && (
        <ul className="mt-2 divide-y divide-line rounded-2xl bg-white shadow-[var(--shadow-3d)]">
          {(all ? list : list.slice(0, SHOWN)).map((p) => (
            <li key={p.id} className="flex items-center gap-3 p-3">
              <ProductArt product={p} sizes="64px" pad="p-1" className="h-16 w-16 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <button type="button" onClick={() => onOpen(p)} className="text-left text-[14.5px] font-semibold leading-snug text-forest hover:underline">{p.name}</button>
                <div className="mt-2"><QuickAddButton product={p} onOpen={onOpen} /></div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-2 flex flex-wrap gap-2 empty:hidden">
        {!all && list.length > SHOWN && <button type="button" onClick={() => setAll(true)} className={pill}>{showAll} ({list.length})</button>}
        {(reply.openList || list.length > 0) && <button type="button" onClick={openList} className={pill}><IconList className="h-5 w-5" /> Quote list</button>}
        {reply.link && (
          <a href={reply.link.href} download={reply.link.download} onClick={reply.link.download ? undefined : close} className={pill}>
            {reply.link.download && <IconDownload className="h-5 w-5" />} {reply.link.label}
          </a>
        )}
        {reply.contact && (
          <>
            <a href={question && !Object.values(QUICK_QUESTIONS).flat().includes(question) ? viberChatLink(question) : m.viber} className={pill}><IconViber className="h-5 w-5" /> Viber</a>
            <a href={m.messenger} target="_blank" rel="noopener noreferrer" className={pill}><IconMessenger className="h-5 w-5" /> Messenger</a>
            <a href={`tel:+${siteConfig.contact.mobileIntl}`} className={pill}><IconPhone className="h-5 w-5" /> {siteConfig.contact.mobile}</a>
          </>
        )}
      </div>
    </>
  );
}
