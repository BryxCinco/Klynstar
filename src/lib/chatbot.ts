import { siteConfig } from "@/config/siteConfig";
import type { Both, Lang } from "./lang";
import { getCategory, products, type Product } from "./products";

/** Preset answers and catalog search. Runs in the browser: no AI service, and nothing the customer types is sent anywhere. (Voice input is separate: see useSpeech.) */
type Draft<T> = {
  text: T;
  products?: Product[];
  /** Show the Viber / Messenger / call buttons. */
  contact?: boolean;
  link?: { href: string; label: T; download?: boolean };
  openList?: boolean;
};
export type Reply = Draft<string>;

export const QUICK_QUESTIONS: Record<Lang, string[]> = {
  en: ["How do I order?", "How much are your products?", "Where do you deliver?", "Do you issue receipts?", "Talk to the team"],
  tl: ["Paano mag-order?", "Magkano ang presyo?", "Saan kayo nagde-deliver?", "May resibo ba?", "Kausapin ang team"],
};

const WELCOME: Both = {
  en: "Hello! This chat gives automatic answers to quick questions. Pick one below, type, or say what you need.",
  tl: "Hello po! Automatic na sagot ito para sa mabilis na tanong. Pumili sa ibaba, isulat, o sabihin ang hanap ninyo.",
};

const free = siteConfig.freeDeliveryMinimum;
const hours = (lang: Lang) => siteConfig.hours.map((h) => `${h.days[lang]}: ${h.time[lang]}`).join("\n");
const clean = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

const METRO = /\b(metro manila|ncr|manila|quezon city|qc|makati|taguig|bgc|pasig|mandaluyong|san juan|pasay|paranaque|las pinas|muntinlupa|alabang|marikina|caloocan|malabon|navotas|valenzuela|pateros|cubao|ortigas)\b/;
const MINIMUM = /\b(bulacan|laguna|cavite)\b/;
const ELSEWHERE = /\b(pampanga|rizal|antipolo|batangas|quezon province|lucena|tarlac|nueva ecija|bataan|zambales|subic|clark|pangasinan|baguio|la union|ilocos|bicol|palawan|cebu|iloilo|bacolod|davao|visayas|mindanao|probinsya|province)\b/;
/** In the "Brands we carry" strip but not in the online catalog. */
const BRANDS: [RegExp, string][] = [[/\blysol\b/, "Lysol"], [/\bzonrox\b/, "Zonrox"], [/\bglade\b/, "Glade"], [/\bgreen ?cross\b/, "Green Cross"]];

const INTENTS: { test: RegExp; reply: Draft<Both> }[] = [
  { test: /\b(kausap\w*|tao|agent|human|tawag\w*|call|contact\w*|viber|messenger|number|numero|email|team)\b/, reply: { text: { en: "Sure. Choose how you want to reach us.", tl: "Sige po, piliin kung saan ninyo kami gustong kausapin." }, contact: true } },
  { test: /\b(resibo|receipts?|invoices?|vat|bir)\b/, reply: { text: { en: "Yes. Quotations already include 12% VAT, and we issue official receipts or invoices for businesses.", tl: "Opo. Kasama na ang 12% VAT sa quotation, at nagbibigay kami ng official receipt o invoice para sa mga negosyo." } } },
  { test: /\b(bayad\w*|magbayad|pay|payments?|gcash|maya|bank|cash|cod|terms|net ?\d+|utang|cheque|check|e wallet)\b/, reply: { text: { en: "There is no online payment on this website. Payment is usually by cash, bank transfer or e-wallet, as agreed. Regular business clients can discuss terms with us.", tl: "Walang bayad online sa website. Karaniwang cash, bank transfer o e-wallet, ayon sa mapagkakasunduan. Puwedeng pag-usapan ang terms para sa regular na business clients." }, contact: true } },
  { test: /\b(wholesale|bulk|maramihan|pakyaw|resellers?|discounts?|tawad|negosyo)\b/, reply: { text: { en: "Yes, sellers and businesses that buy in bulk get wholesale rates. Add the items and quantities to your quote list, then send it to us for a quotation.", tl: "Opo, may wholesale rate para sa sellers at negosyong bumibili nang maramihan. Ilagay sa quote list ang items at dami, tapos i-send sa amin para makuwenta." }, openList: true } },
  { test: /\b(valid\w*|expire\w*)\b/, reply: { text: { en: "Quotations are valid for 15 days from the date of offer. Rates may change and items are subject to stock.", tl: "Valid ang quotation nang 15 araw mula sa petsa nito. Puwedeng magbago ang presyo at depende pa sa stock." } } },
  { test: /\b(catalog|catalogue|pdf|brochure|listahan)\b/, reply: { text: { en: "Here is our full catalog with photos.", tl: "Narito ang buong catalog na may mga litrato." }, link: { href: "/klynstar-catalog.pdf", label: { en: "Download catalog (PDF)", tl: "I-download ang catalog (PDF)" }, download: true } } },
  { test: /\b(kits?|packages?|set up|bagong opisina|new office)\b/, reply: { text: { en: "We have ready-made kits for offices, restaurants, hotels and restrooms. One tap adds everything to your quote list.", tl: "May ready-made kits kami para sa office, restaurant, hotel at restroom. Isang pindot, pasok lahat sa quote list." }, link: { href: "/#kits", label: { en: "See the kits", tl: "Tingnan ang kits" } } } },
  { test: /\b(ilan|gaano karami|how many|calculator|estimate|kwenta|kuwenta|monthly|month|buwan)\b/, reply: { text: { en: "Use the calculator: enter your people, restrooms and floors to see estimated supplies for one month.", tl: "Gamitin ang calculator: ilagay ang bilang ng tao, restroom at floor para makita ang tantyang supplies sa isang buwan." }, link: { href: "/#calculator", label: { en: "Open the calculator", tl: "Buksan ang calculator" } } } },
  { test: /\b(oras|bukas|open|opening|hours|schedule|sarado|closed?|sabado|linggo|saturday|sunday)\b/, reply: { text: { en: `Our hours:\n${hours("en")}`, tl: `Oras namin:\n${hours("tl")}` }, contact: true } },
  { test: /\b(order\w*|umorder|buy|bumili|bibili|quotes?|quotation|paano|pano|how)\b/, reply: { text: { en: "1. Tap “Add to Quote” on the items you need.\n2. Open your quote list and set the quantities.\n3. Send it by Viber, Messenger or email.\n4. We reply with your quotation, stock and delivery schedule.", tl: "1. Pindutin ang “Idagdag” sa mga kailangan ninyo.\n2. Buksan ang quote list at ayusin ang dami.\n3. I-send sa Viber, Messenger o email.\n4. Sasagot kami ng quotation, stock at delivery schedule." }, openList: true } },
  { test: /\b(salamat|thanks|thank you|ty)\b/, reply: { text: { en: "You're welcome! Message us anytime you need something else.", tl: "Walang anuman po! Mag-message lang kung may kailangan pa kayo." } } },
  { test: /^(hi|hello|hey|kumusta|kamusta|good (morning|afternoon|evening)|magandang \w+)\b/, reply: { text: { en: "Hello! What are you looking for? Type a product, for example “mop” or “trash bag”.", tl: "Hello po! Ano ang hanap ninyo? Isulat ang product, halimbawa “mop” o “trash bag”." } } },
];

const PRICE = /\b(magkano|presyo|price|prices|pricing|hm|how much|cost|rate|rates)\b/;
const DELIVERY = /\b(deliver\w*|nagdedeliver|nagde|hatid|shipping|ship|padala|lalamove|lugar|area)\b/;

/** Filipino words for things in the catalog. */
const SYNONYMS: Record<string, string> = {
  walis: "broom", tambo: "soft broom", tingting: "stick broom", lampaso: "mop", basahan: "rug", pamunas: "cloth", trapo: "cloth", timba: "pail", balde: "pail",
  tabo: "dipper", basurahan: "bin", basura: "trash", guwantes: "glove", gwantes: "glove", bota: "boots", tisyu: "tissue", eskoba: "brush", iskoba: "brush",
  inidoro: "toilet", cr: "toilet", bintana: "window", garbage: "trash", trashbag: "trash bag", trashbags: "trash bag", sponge: "scotch", sabon: "soap", vacuum: "vacuum", karpet: "matting",
};
const WORDS = products.map((p) => ({ p, name: clean(p.name).split(" "), cat: clean(getCategory(p.category)?.name ?? "").split(" ") }));
const singular = (w: string) => (w.length > 3 ? w.replace(/(?<=[sx])es$|(?<!s)s$/, "") : w);

function findProducts(q: string): Product[] {
  const terms = [...new Set(q.split(" ").flatMap((w) => (SYNONYMS[w] ?? w).split(" ")).map(singular))].filter((t) => t.length > 1);
  const hit = (words: string[], t: string) => words.some((w) => singular(w) === t);
  // Only words the catalog knows count, so "may mop ba kayo" searches for "mop".
  const known = terms.filter((t) => !/^(per|for|with|no|and|of|in|do|you|have)$/.test(t) && /[a-z]/.test(t) && WORDS.some((w) => hit(w.name, t)));
  if (!known.length) return [];
  const scored = WORDS.map(({ p, name, cat }) => ({ p, n: known.filter((t) => hit(name, t)).length, c: known.filter((t) => hit(cat, t)).length }));
  const best = Math.max(...scored.map((s) => s.n));
  return scored.filter((s) => s.n === best).sort((a, b) => b.c - a.c || Number(!!b.p.featured) - Number(!!a.p.featured)).map((s) => s.p);
}

function reply(input: string): Draft<Both> {
  const q = clean(input);
  const brand = BRANDS.find(([re]) => re.test(q))?.[1];
  const found = findProducts(q);
  const metro = METRO.test(q);
  const minimum = MINIMUM.test(q);

  if (brand) return { text: { en: `We carry ${brand}, but it is not in the online catalog yet. Message us for available sizes, stock and price.`, tl: `May dala kaming ${brand}, pero wala pa ito sa online catalog. I-message kami para sa available na sizes, stock at presyo.` }, contact: true };
  // "Quezon Province" is not Quezon City, so an outside area wins.
  if (ELSEWHERE.test(q)) return { text: { en: "That is outside our regular delivery area. Message us to check if we can deliver there.", tl: "Wala po iyan sa regular naming delivery area. I-message kami para malaman kung kayang i-deliver." }, contact: true };
  if (DELIVERY.test(q) || ((metro || minimum) && !found.length)) {
    if (metro) return { text: { en: `Yes, we deliver there. Delivery is FREE in Metro Manila, including Quezon City, for a single order of ${free} and up.`, tl: `Opo, nagde-deliver kami riyan. FREE delivery sa Metro Manila, kasama ang Quezon City, para sa isang order na ${free} pataas.` } };
    if (minimum) return { text: { en: "Yes, we deliver there, with a minimum order amount. Message us for the exact amount.", tl: "Opo, nagde-deliver kami riyan, pero may minimum order amount. I-message kami para sa eksaktong halaga." }, contact: true };
    return { text: { en: `Delivery is FREE in Metro Manila, including Quezon City, for a single order of ${free} and up. We also deliver to Bulacan, Laguna and Cavite with a minimum order amount.`, tl: `FREE delivery sa Metro Manila, kasama ang Quezon City, para sa isang order na ${free} pataas. Nagde-deliver din kami sa Bulacan, Laguna at Cavite na may minimum order amount.` } };
  }
  if (PRICE.test(q)) {
    const en = "Prices depend on quantity, delivery area and current supplier cost, so we prepare a quotation for each order.";
    const tl = "Depende ang presyo sa dami, delivery area at kasalukuyang supplier cost, kaya gumagawa kami ng quotation para sa bawat order.";
    return found.length
      ? { text: { en: `${en} Add what you need to your quote list and send it to us:`, tl: `${tl} Idagdag ang kailangan ninyo sa quote list at i-send sa amin:` }, products: found }
      : { text: { en: `${en} Make a quote list and send it to us.`, tl: `${tl} Gumawa ng quote list at i-send sa amin.` }, openList: true };
  }
  if (found.length === 1) return { text: { en: "This matches in our catalog:", tl: "Ito po ang tugma sa catalog namin:" }, products: found };
  if (found.length) return { text: { en: `We found ${found.length} matches in our catalog:`, tl: `Ito po ang ${found.length} na tugma sa catalog namin:` }, products: found };
  if (/\b(location|address|located)\b/.test(q)) return { text: { en: "Please message or call our team for the exact address.", tl: "Para sa eksaktong address, i-message o tawagan po muna ang team namin." }, contact: true };
  return (
    INTENTS.find((i) => i.test.test(q))?.reply ?? {
      text: { en: "I can't answer that one. Try typing a product, such as “broom” or “trash bag”, or ask our team.", tl: "Hindi ko po masagot iyan. Subukang isulat ang product, tulad ng “walis” o “trash bag”, o itanong sa team namin." },
      contact: true,
    }
  );
}

/** Answers a question in the chosen language, whichever language it was asked in. No question = the greeting. */
export function answer(question: string | undefined, lang: Lang): Reply {
  if (question === undefined) return { text: WELCOME[lang] };
  const r = reply(question);
  return { ...r, text: r.text[lang], link: r.link && { ...r.link, label: r.link.label[lang] } };
}
