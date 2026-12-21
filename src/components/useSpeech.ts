import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/chatbot";

// The Web Speech API is not in TypeScript's DOM types yet, so describe only what we use.
type Recognition = {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type SpeechWindow = { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };

const TYPE: Record<Lang, string> = { en: "Type your question instead.", tl: "Isulat na lang ang tanong." };
const FAILED: Record<Lang, string> = { en: "The mic did not work.", tl: "Hindi gumana ang mic." };
const ERRORS: Record<string, Record<Lang, string>> = {
  "not-allowed": { en: "The mic is blocked. Allow it in your browser settings.", tl: "Naka-block ang mic. Payagan ito sa settings ng browser." },
  "service-not-allowed": { en: "The mic is not available in this browser.", tl: "Hindi puwede ang mic sa browser na ito." },
  "audio-capture": { en: "No mic was found.", tl: "Walang nakitang mic." },
  "no-speech": { en: "Nothing was heard. Tap the mic and speak again.", tl: "Walang narinig. Pindutin ulit ang mic at magsalita." },
  "language-not-supported": { en: "This browser does not support voice in this language.", tl: "Hindi suportado ng browser na ito ang Filipino." },
  network: { en: "The mic needs an internet connection.", tl: "Kailangan ng internet para sa mic." },
};

/** Speech to text by the browser itself (Chrome and Edge send the audio to their own speech service). Use only in client-rendered UI. */
export function useSpeech({ lang, onText, onDone }: { lang: Lang; onText: (t: string) => void; onDone: (t: string) => void }) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const rec = useRef<Recognition | null>(null);
  const w = window as unknown as SpeechWindow;
  const Speech = w.SpeechRecognition ?? w.webkitSpeechRecognition;

  // Never leave the mic on after the chat closes.
  useEffect(() => () => {
    const r = rec.current;
    if (r) {
      r.onresult = r.onerror = r.onend = null;
      r.abort();
    }
  }, []);

  const toggle = () => {
    if (!Speech) return;
    if (rec.current) return rec.current.stop();
    const r = new Speech();
    let heard = "";
    let failed = false;
    r.lang = lang === "tl" ? "fil-PH" : "en-PH";
    r.interimResults = true;
    r.onresult = (e) => {
      heard = Array.from(e.results, (x) => x[0].transcript).join(" ").trim();
      onText(heard);
    };
    r.onerror = (e) => {
      failed = true;
      if (e.error !== "aborted") setError(`${(ERRORS[e.error] ?? FAILED)[lang]} ${TYPE[lang]}`);
    };
    r.onend = () => {
      rec.current = null;
      setListening(false);
      if (heard && !failed) onDone(heard);
    };
    setError("");
    try {
      r.start();
      rec.current = r;
      setListening(true);
    } catch {
      setError(`${FAILED[lang]} ${TYPE[lang]}`);
    }
  };

  return { supported: !!Speech, listening, error, toggle };
}
