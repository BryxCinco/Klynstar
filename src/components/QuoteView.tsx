"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { buildQuoteMessage, gmailLink, mailtoLink, viberChatLink, type Customer } from "@/lib/quote";
import { useQuote } from "./QuoteProvider";
import { ProductArt } from "./ProductArt";
import { getProduct } from "@/lib/products";
import { IconCheck, IconList, IconMail, IconMessenger, IconMinus, IconPlus, IconTrash, IconViber } from "./Icons";

const BUSINESS_TYPES = ["Office or building", "Hotel or resort", "Restaurant or canteen", "School", "Clinic or hospital", "Cleaning or manpower agency", "Seller or store", "Condo or property management", "Factory or warehouse", "Other"];
const FREQUENCIES = ["One-time order", "Weekly", "Monthly", "Quarterly", "Not sure yet"];

type Status = { kind: "idle" | "sending" | "sent" | "error"; msg?: string };

export function QuoteView() {
  const { items, ready, setQty, remove, clear, closeList, lastSent, markSent, reorder } = useQuote();
  const [c, setC] = useState<Customer>({ buyer: "business" });
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [choosing, setChoosing] = useState(false);
  const [sentVia, setSentVia] = useState(false);
  const sendRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!choosing) return;
    sendRef.current?.focus({ preventScroll: true });
    sendRef.current?.scrollIntoView({ block: "start" });
  }, [choosing]);

  const message = buildQuoteMessage(items, c);
  // Closing the dialog returns focus to its opener, so scroll to the catalog only after that.
  const browse = () => {
    closeList();
    setTimeout(() => document.getElementById("products")?.scrollIntoView(), 50);
  };
  const startNew = () => {
    clear();
    setChoosing(false);
    setSentVia(false);
  };
  const onSend = () => {
    markSent();
    setSentVia(true);
  };
  const isBusiness = c.buyer !== "personal";
  const update = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setC((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (isBusiness && !c.business?.trim()) e.business = "Please enter your company name, or choose Personal.";
    if (!c.name?.trim()) e.name = isBusiness ? "Please enter a contact person." : "Please enter your name.";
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
      // No form backend: the customer sends the request themselves, so let them pick a way that works on their device.
      setChoosing(true);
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
      markSent();
      clear();
    } catch {
      setStatus({ kind: "error", msg: "Sending failed. Please try Viber, Messenger or call us instead." });
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      {/* LIST */}
      <section aria-labelledby="list-h">
        <div className="flex items-center justify-between">
          <h3 id="list-h" className="display-title text-2xl">Your list {ready && items.length > 0 && <span className="text-moss">({items.length})</span>}</h3>
          {items.length > 0 && <button type="button" onClick={clear} className="min-h-10 text-sm font-semibold text-muted hover:text-forest">Clear all</button>}
        </div>

        {!ready ? (
          <div className="mt-4 h-40 animate-pulse rounded-[var(--radius-card)] bg-cream" />
        ) : items.length === 0 ? (
          <div className="mt-4 rounded-[var(--radius-card)] border border-dashed border-line bg-white p-8 text-center">
            <IconList className="mx-auto h-10 w-10 text-sage" />
            <p className="mt-3 font-display text-2xl text-forest">Empty pa ang list mo</p>
            <p className="mx-auto mt-1 max-w-xs text-muted">Browse the catalog and tap “Add to Quote”. Or just tell us what you need in the form.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {lastSent && <button type="button" onClick={reorder} className="btn-primary">Order again ({lastSent.items.length} {lastSent.items.length === 1 ? "item" : "items"})</button>}
              <button type="button" onClick={browse} className={lastSent ? "btn-secondary" : "btn-primary"}>Browse products</button>
            </div>
            {lastSent && <p className="mt-3 text-[13px] text-muted">Your last list was from {new Date(lastSent.date).toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" })}.</p>}
          </div>
        ) : (
          <ul className="card-3d mt-4 divide-y divide-line">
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
                      <button type="button" onClick={() => remove(it.key)} className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-cream hover:text-forest" aria-label={`Remove ${it.name}`}><IconTrash className="h-5 w-5" /></button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {items.length > 0 && !choosing && <div className="card-3d mt-6 p-5">
          <p className="font-semibold text-forest">Quick send, no form needed</p>
          <p className="mt-1 text-sm text-muted">Send your list straight to us through:</p>
          <SendOptions message={message} onSend={onSend} />
          {sentVia && <NewList onClick={startNew} />}
        </div>}
      </section>

      {/* FORM */}
      <section aria-labelledby="form-h">
        {choosing && (
          <div className="card-3d p-5 sm:p-7">
            <h3 ref={sendRef} tabIndex={-1} className="display-title scroll-mt-6 text-2xl focus:outline-none">One last step: send it to us</h3>
            <p className="mt-1 text-sm text-muted">Your request is ready but not sent yet. Choose how to send it.</p>
            <SendOptions message={message} onSend={onSend} />
            {sentVia && items.length > 0 && <NewList onClick={startNew} />}
            <label htmlFor="quote-text" className="label mt-5">Your request</label>
            <textarea id="quote-text" readOnly rows={9} value={message} onFocus={(e) => e.target.select()} className="field py-3" />
            <button type="button" onClick={() => setChoosing(false)} className="mt-3 min-h-10 text-sm font-semibold text-moss hover:text-forest">Edit my details</button>
          </div>
        )}
        <form onSubmit={submit} noValidate hidden={choosing} className="card-3d p-5 sm:p-7">
          <h3 id="form-h" className="display-title text-2xl">Send quote request</h3>
          <p className="mt-1 text-sm text-muted">We&apos;ll reply with your quotation and delivery schedule within business hours.</p>
          <div className="mt-6 grid gap-4">
            <fieldset>
              <legend className="label">This quote is for</legend>
              <div className="grid grid-cols-2 gap-1 rounded-full bg-cream p-1">
                {(["business", "personal"] as const).map((b) => (
                  <label key={b} className={`relative grid min-h-11 cursor-pointer place-items-center rounded-full text-[15px] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-moss ${c.buyer === b ? "bg-forest text-white" : "text-muted hover:text-ink"}`}>
                    <input type="radio" name="buyer" value={b} checked={c.buyer === b} onChange={() => setC((v) => ({ ...v, buyer: b }))} className="sr-only" />
                    {b === "business" ? "Business" : "Personal"}
                  </label>
                ))}
              </div>
            </fieldset>
            {isBusiness && (
              <>
                <Field id="business" label="Company name *" error={errors.business}>
                  <input id="business" autoComplete="organization" className="field" value={c.business ?? ""} onChange={update("business")} aria-invalid={!!errors.business} aria-describedby={errors.business ? "business-err" : undefined} />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="businessType" label="Type of business">
                    <select id="businessType" className="field" value={c.businessType ?? ""} onChange={update("businessType")}>
                      <option value="">Choose one</option>
                      {BUSINESS_TYPES.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field id="frequency" label="How often you order">
                    <select id="frequency" className="field" value={c.frequency ?? ""} onChange={update("frequency")}>
                      <option value="">Choose one</option>
                      {FREQUENCIES.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                </div>
              </>
            )}
            <Field id="name" label={isBusiness ? "Contact person *" : "Your name *"} error={errors.name}>
              <input id="name" autoComplete="name" className="field" value={c.name ?? ""} onChange={update("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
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
            {status.kind === "sending" ? "Sending…" : `${siteConfig.formEndpoint ? "Send" : "Prepare"} quote request${items.length ? ` (${items.length} ${items.length === 1 ? "item" : "items"})` : ""}`}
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

function NewList({ onClick }: { onClick: () => void }) {
  return (
    <div className="mt-4 rounded-xl bg-cream p-4 text-sm">
      <p>Already sent it? Start a new list. You can bring this one back anytime with “Order again”.</p>
      <button type="button" onClick={onClick} className="btn-secondary mt-3 !min-h-11">Start a new list</button>
    </div>
  );
}

/** Ways to send the message. Viber and Messenger also copy it, in case the app opens without the text. */
function SendOptions({ message, onSend }: { message: string; onSend: () => void }) {
  const [note, setNote] = useState("");
  const copy = async (ok: string) => {
    try {
      await navigator.clipboard.writeText(message);
      setNote(ok);
    } catch {
      setNote(`Couldn't copy your list. You can call or text us at ${siteConfig.contact.mobile}.`);
    }
  };
  return (
    <>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <a href={viberChatLink(message)} onClick={() => { onSend(); copy(`List copied. Paste it in Viber if the chat is empty. No Viber here? Message ${siteConfig.contact.mobile} from your phone.`); }} className="btn bg-[#7360F2] !px-3 text-white hover:bg-[#6450e6]"><IconViber className="h-5 w-5" /> Viber</a>
        <a href={siteConfig.messaging.messenger} target="_blank" rel="noopener noreferrer" onClick={() => { onSend(); copy("List copied. Paste it in the Messenger chat."); }} className="btn bg-[#0A7CFF] !px-3 text-white hover:bg-[#0a6fe6]"><IconMessenger className="h-5 w-5 shrink-0" /> Messenger</a>
        <a href={gmailLink(message)} onClick={onSend} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-3"><IconMail className="h-5 w-5" /> Gmail</a>
        <a href={mailtoLink(message)} onClick={onSend} className="btn-secondary !px-3"><IconMail className="h-5 w-5" /> Email app</a>
      </div>
      <button type="button" onClick={() => { onSend(); copy("List copied. Paste it in any chat or email."); }} className="mt-2 min-h-10 text-sm font-semibold text-moss hover:text-forest">Copy list as text</button>
      <p role="status" className="text-sm text-moss">{note}</p>
    </>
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
