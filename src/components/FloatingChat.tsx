"use client";

import { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { IconChat, IconClose, IconMessenger, IconPhone, IconViber } from "./Icons";

export function FloatingChat() {
  const [open, setOpen] = useState(false);
  const m = siteConfig.messaging;
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div id="chat-options" className="card-3d w-64 overflow-hidden p-2 shadow-[var(--shadow-3d-hover)]">
          <p className="px-3 pb-1 pt-2 text-sm font-semibold text-forest">Chat with us — mabilis kami sumagot!</p>
          <a href={m.viber} className="flex min-h-12 items-center gap-3 rounded-xl px-3 hover:bg-cream">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#7360F2] text-white"><IconViber className="h-5 w-5" /></span>
            <span className="font-medium">Viber</span>
          </a>
          <a href={m.messenger} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-xl px-3 hover:bg-cream">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0A7CFF] text-white"><IconMessenger className="h-5 w-5" /></span>
            <span className="font-medium">Messenger</span>
          </a>
          <a href={`tel:+${siteConfig.contact.mobileIntl}`} className="flex min-h-12 items-center gap-3 rounded-xl px-3 hover:bg-cream">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-moss text-white"><IconPhone className="h-5 w-5" /></span>
            <span className="font-medium">Call {siteConfig.contact.mobile}</span>
          </a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-options"
        aria-label={open ? "Close chat options" : "Chat with us on Viber or Messenger"}
        className="btn-primary !h-14 !pl-4 !pr-5 shadow-[var(--shadow-lift)]"
      >
        {open ? <IconClose className="h-6 w-6" /> : <IconChat className="h-6 w-6" />}
        <span className="text-[15px] font-semibold">{open ? "Close" : "Chat"}</span>
      </button>
    </div>
  );
}
