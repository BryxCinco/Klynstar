"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { buildQuoteMessage, mailtoLink, viberShareLink, type Customer } from "@/lib/quote";
import { useQuote } from "./QuoteProvider";
import { ProductArt } from "./ProductArt";
import { getProduct } from "@/lib/products";
import { IconCheck, IconList, IconMail, IconMessenger, IconMinus, IconPlus, IconTrash, IconViber } from "./Icons";

type Status = { kind: "idle" | "sending" | "sent" | "error" | "copied"; msg?: string };

export function QuoteView() {
  const { items, ready, setQty, remove, clear } = useQuote();
  const [c, setC] = useState<Customer>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const message = buildQuoteMessage(items, c);
  const update = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setC((v) => ({ ...v, [k]: e.target.value }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus({ kind: "copied", msg: "Copied! I-paste mo lang sa chat." });
    } catch {
      setStatus({ kind: "error", msg: "Couldn't copy automatically — please select the text manually." });
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!c.name?.trim()) e.name = "Please enter your name.";
    if (!c.phone?.trim() || c.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid contact number.";
    if (c.email && !/^\S+@\S+\.\S+$/.test(c.email)) e.email = "Please check your email address.";
    if (!items.length && !c.message?.trim()) e.message = "Add products to your list, or tell us what you need here.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    if (!siteConfig.formEndpoint) {
      window.location.assign(mailtoLink(message));
      setStatus({ kind: "sent", msg: "Your email app opened with the quote ready — just tap Send." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...c, _subject: `Quote request — ${c.name}`, items: items.map((i) => `${i.name} ${[i.size, i.color].filter(Boolean).join(" ")} x${i.qty}`).join("\n"), message }),
      });
      if (!res.ok) throw new Error();
      setStatus({ kind: "sent", msg: "Salamat! We received your request and will reply within business hours." });
      clear();
    } catch {
      setStatus({ kind: "error", msg: "Sending failed. Please try Viber, Messenger or call us instead." });
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      {/* LIST */}
      <section aria-labelledby="list-h">
        <div className="flex items-center justify-between">
          <h2 id="list-h" className="display-title text-2xl">Your list {ready && items.length > 0 && <span className="text-moss">({items.length})</span>}</h2>
          {items.length > 0 && <button type="button" onClick={clear} className="min-h-10 text-sm font-semibold text-muted hover:text-forest">Clear all</button>}
        </div>

        {!ready ? (
          <div className="mt-4 h-40 animate-pulse rounded-2xl bg-cream" />
        ) : items.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-forest/20 p-8 text-center">
            <IconList className="mx-auto h-10 w-10 text-sage" />
            <p className="mt-3 font-display text-2xl text-forest">Empty pa ang list mo</p>
            <p className="mx-auto mt-1 max-w-xs text-muted">Browse the catalog and tap “Add to Quote”. Or just tell us what you need in the form.</p>
            <Link href="/#products" className="btn-primary mt-5">Browse products</Link>
          </div>
        ) : (
          <ul className="card-3d mt-4 divide-y divide-forest/10">
            {items.map((it) => {
              const p = getProduct(it.id);
              return (
                <li key={it.key} className="flex gap-3 p-3 sm:gap-4 sm:p-4">
                  <ProductArt product={p} categoryId={p?.category} className="h-20 w-20 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug text-forest">{it.name}</p>
                    {(it.size || it.color) && <p className="text-[13px] text-muted">{[it.size, it.color].filter(Boolean).join(" · ")}</p>}
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full bg-cream shadow-[var(--shadow-inset)]">
                        <button type="button" onClick={() => setQty(it.key, it.qty - 1)} className="grid h-10 w-10 place-items-center text-forest" aria-label={`Decrease ${it.name}`}><IconMinus className="h-4 w-4" /></button>
                        <input aria-label={`Quantity of ${it.name}`} inputMode="numeric" value={it.qty} onChange={(e) => setQty(it.key, parseInt(e.target.value.replace(/\D/g, "")) || 1)} className="h-10 w-12 bg-transparent text-center font-semibold text-forest focus:outline-none" />
                        <button type="button" onClick={() => setQty(it.key, it.qty + 1)} className="grid h-10 w-10 place-items-center text-forest" aria-label={`Increase ${it.name}`}><IconPlus className="h-4 w-4" /></button>
                      </div>
                      <span className="hidden text-[13px] text-muted sm:inline">{it.unit}</span>
                      <button type="button" onClick={() => remove(it.key)} className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-sand/60 hover:text-forest" aria-label={`Remove ${it.name}`}><IconTrash className="h-5 w-5" /></button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="card-3d mt-6 p-5">
          <p className="font-semibold text-forest">Quick send — no form needed</p>
          <p className="mt-1 text-sm text-muted">Fill in your name & number on the form for faster processing, then send your list through:</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <a href={viberShareLink(message)} className="btn bg-gradient-to-b from-[#8574f5] to-[#6450e6] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_3px_0_#4a39b8]"><IconViber className="h-5 w-5" /> Viber</a>
            <a href={siteConfig.messaging.messenger} target="_blank" rel="noopener noreferrer" onClick={copy} className="btn bg-gradient-to-b from-[#2b8fff] to-[#0a6fe6] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_3px_0_#0753ad]"><IconMessenger className="h-5 w-5" /> Messenger</a>
            <a href={mailtoLink(message)} className="btn-secondary"><IconMail className="h-5 w-5" /> Email</a>
          </div>
          <p className="mt-3 text-[13px] text-muted">Messenger: we copy your list automatically — just paste it in the chat.</p>
          <button type="button" onClick={copy} className="mt-2 min-h-10 text-sm font-semibold text-moss hover:text-forest">Copy list as text</button>
        </div>
      </section>

      {/* FORM */}
      <section aria-labelledby="form-h" className="lg:sticky lg:top-32 lg:self-start">
        <form onSubmit={submit} noValidate className="card-3d p-5 sm:p-7">
          <h2 id="form-h" className="display-title text-2xl">Send quote request</h2>
          <p className="mt-1 text-sm text-muted">We&apos;ll reply with your quotation and delivery schedule within business hours.</p>
          <div className="mt-6 grid gap-4">
            <Field id="name" label="Your name *" error={errors.name}>
              <input id="name" autoComplete="name" className="field" value={c.name ?? ""} onChange={update("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
            </Field>
            <Field id="business" label="Business / company (optional)">
              <input id="business" autoComplete="organization" className="field" value={c.business ?? ""} onChange={update("business")} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label="Contact number *" error={errors.phone}>
                <input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="09XX XXX XXXX" className="field" value={c.phone ?? ""} onChange={update("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
              </Field>
              <Field id="email" label="Email (optional)" error={errors.email}>
                <input id="email" type="email" autoComplete="email" className="field" value={c.email ?? ""} onChange={update("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
              </Field>
            </div>
            <Field id="location" label="Delivery area (city / province)">
              <input id="location" autoComplete="address-level2" placeholder="e.g. Quezon City" className="field" value={c.location ?? ""} onChange={update("location")} />
            </Field>
            <Field id="message" label="Message / other items needed" error={errors.message}>
              <textarea id="message" rows={4} className="field !min-h-28 py-3" value={c.message ?? ""} onChange={update("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
            </Field>
          </div>
          <button type="submit" className="btn-primary mt-6 w-full" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "Sending…" : `Send Quote Request${items.length ? ` (${items.length} items)` : ""}`}
          </button>
          <div role="status" aria-live="polite" className="min-h-6">
            {status.msg && (
              <p className={`mt-3 flex gap-2 text-sm ${status.kind === "error" ? "text-[#9b3b2a]" : "text-moss"}`}>
                {status.kind !== "error" && <IconCheck className="h-5 w-5 shrink-0" />} {status.msg}
              </p>
            )}
          </div>
          <p className="mt-2 text-xs text-muted">We only use your details to reply to this request.</p>
        </form>
      </section>
    </div>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-[#9b3b2a]">{error}</p>}
    </div>
  );
}
