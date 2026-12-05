import { siteConfig } from "@/config/siteConfig";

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
  name?: string;
  business?: string;
  phone?: string;
  email?: string;
  location?: string;
  message?: string;
};

export function itemKey(id: string, size?: string, color?: string) {
  return [id, size ?? "", color ?? ""].join("|");
}

export function buildQuoteMessage(items: QuoteItem[], c: Customer = {}) {
  const lines: string[] = [];
  lines.push(`Hi ${siteConfig.name}! Pa-quote po ng mga sumusunod:`);
  lines.push("");
  items.forEach((it, i) => {
    const opts = [it.size, it.color].filter(Boolean).join(", ");
    lines.push(`${i + 1}. ${it.name}${opts ? ` (${opts})` : ""} — ${it.qty} ${it.unit}${it.qty > 1 && !/s$/.test(it.unit) ? "s" : ""}`);
  });
  const info = [
    c.name && `Name: ${c.name}`,
    c.business && `Business: ${c.business}`,
    c.phone && `Contact: ${c.phone}`,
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
  lines.push("Salamat po!");
  return lines.join("\n");
}

export function mailtoLink(body: string, subject = `Quote request — ${siteConfig.name}`) {
  return `mailto:${siteConfig.formRecipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Viber forward link — opens Viber with the text ready to send. */
export function viberShareLink(body: string) {
  return `viber://forward?text=${encodeURIComponent(body)}`;
}
