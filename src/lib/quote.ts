import { siteConfig } from "@/config/siteConfig";
import type { Lang } from "./lang";

export type QuoteItem = {
  key: string;
  id: string;
  name: string;
  size?: string;
  color?: string;
  unit: string;
  qty: number;
};

export type Customer = {
  /** Business is the default: most of our buyers are companies. */
  buyer?: "business" | "personal";
  name?: string;
  business?: string;
  businessType?: string;
  frequency?: string;
  phone?: string;
  email?: string;
  location?: string;
  message?: string;
};

/** "5 boxes", "1 pc" */
export function quantity(qty: number, unit: string) {
  return `${qty} ${unit}${qty === 1 ? "" : /x$/.test(unit) ? "es" : "s"}`;
}

export function itemKey(id: string, size?: string, color?: string) {
  return [id, size ?? "", color ?? ""].join("|");
}

export function buildQuoteMessage(items: QuoteItem[], c: Customer = {}, lang: Lang = "en") {
  const lines: string[] = [];
  lines.push(`Hi ${siteConfig.name}! ${lang === "tl" ? "Pa-quote po ng mga sumusunod" : "Please send a quote for the following"}:`);
  lines.push("");
  items.forEach((it, i) => {
    const opts = [it.size, it.color].filter(Boolean).join(", ");
    lines.push(`${i + 1}. ${it.name}${opts ? ` (${opts})` : ""} — ${quantity(it.qty, it.unit)}`);
  });
  const isBusiness = c.buyer !== "personal";
  const info = [
    isBusiness && c.business && `Company: ${c.business}`,
    isBusiness && c.businessType && `Type of business: ${c.businessType}`,
    isBusiness && c.frequency && `Order schedule: ${c.frequency}`,
    c.name && `${isBusiness && c.business ? "Contact person" : "Name"}: ${c.name}`,
    c.phone && `Contact number: ${c.phone}`,
    c.email && `Email: ${c.email}`,
    c.location && `Delivery area: ${c.location}`,
  ].filter(Boolean) as string[];
  if (info.length) {
    lines.push("");
    lines.push(...info);
  }
  if (c.message) {
    lines.push("");
    lines.push(`Notes: ${c.message}`);
  }
  lines.push("");
  lines.push(lang === "tl" ? "Salamat po!" : "Thank you!");
  return lines.join("\n");
}

export function mailtoLink(body: string, subject = `Quote request — ${siteConfig.name}`) {
  return `mailto:${siteConfig.formRecipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Gmail in the browser: works on computers with no email app set up. */
export function gmailLink(body: string, subject = `Quote request — ${siteConfig.name}`) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.formRecipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Opens a Viber chat with Klynstar, with the text as a draft where Viber supports it. */
export function viberChatLink(body: string) {
  return `${siteConfig.messaging.viber}&draft=${encodeURIComponent(body)}`;
}

/** Viber forward link — opens Viber with the text ready to send. */
export function viberShareLink(body: string) {
  return `viber://forward?text=${encodeURIComponent(body)}`;
}
