/**
 * ─────────────────────────────────────────────────────────────
 *  KLYNSTAR MARKETING — SITE CONFIG
 *  Lahat ng business details nandito. Edit this file only;
 *  walang naka-hardcode sa components.
 *  Items marked  // TODO  are placeholders — palitan mo.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Klynstar Marketing",
  shortName: "Klynstar",
  tagline: "Your one-stop shop for janitorial & custodial supplies",
  description:
    "Klynstar Marketing is a family-owned Philippine distributor of janitorial and custodial supplies — brooms, mops, floor pads, trash bags, bins and more for offices, hotels, restaurants, sellers and homes.",

  // Public URL of the deployed site (used for SEO, sitemap, Open Graph)
  url: "https://klynstar.example.com", // TODO: palitan ng real domain mo (e.g. https://klynstar.ph)

  contact: {
    // Shown in header, footer, contact page. First number is the "main" one.
    phones: ["(02) 8742-1473", "(02) 8782-0153"],
    mobile: "0942-093-2622",
    /** Mobile in international format, digits only — used for tel: and Viber links */
    mobileIntl: "639420932622",
    email: "klynstar_mrktng@yahoo.com",
    address: {
      street: "Street address, Barangay", // TODO
      city: "City", // TODO
      region: "Metro Manila",
      postalCode: "0000", // TODO
      country: "PH",
    },
    /** Google Maps link (optional) */
    mapUrl: "", // TODO: e.g. https://maps.app.goo.gl/xxxx
  },

  messaging: {
    /** Viber chat link. Format: viber://chat?number=%2B639XXXXXXXXX */
    viber: "viber://chat?number=%2B639420932622",
    /** Messenger link. Format: https://m.me/YourPageName */
    messenger: "https://m.me/klynstarmarketing", // TODO: palitan ng real FB page username
  },

  social: {
    facebook: "https://facebook.com/klynstarmarketing", // TODO
    instagram: "", // optional
    tiktok: "", // optional
  },

  hours: [
    { days: { en: "Monday – Friday", tl: "Lunes – Biyernes" }, time: { en: "8:00 AM – 5:00 PM", tl: "8:00 AM – 5:00 PM" } }, // TODO: confirm
    { days: { en: "Saturday", tl: "Sabado" }, time: { en: "8:00 AM – 12:00 NN", tl: "8:00 AM – 12:00 NN" } }, // TODO: confirm
    { days: { en: "Sunday & Holidays", tl: "Linggo at Holiday" }, time: { en: "Closed", tl: "Sarado" } },
  ],

  /**
   * Quote form recipient. Kung walang formEndpoint, the form opens the
   * customer's email app (mailto) addressed to this email.
   */
  formRecipientEmail: "klynstar_mrktng@yahoo.com",
  /**
   * Optional free form backend (e.g. Formspree: https://formspree.io/f/xxxxxx).
   * Leave "" to use the mailto fallback — no service needed.
   */
  formEndpoint: "",

  terms: [
    { en: "Quotations are inclusive of 12% VAT.", tl: "Kasama na ang 12% VAT sa quotation." },
    { en: "Quotations are valid for 15 days from date of offer.", tl: "Valid ang quotation nang 15 araw mula sa petsa nito." },
    { en: "FREE delivery within Metro Manila, including Quezon City, for a single minimum purchase of ₱5,000.", tl: "LIBRENG delivery sa Metro Manila, kasama ang Quezon City, para sa isang order na ₱5,000 pataas." },
    { en: "Minimum order amount applies for Bulacan, Laguna and Cavite.", tl: "May minimum order amount para sa Bulacan, Laguna at Cavite." },
    { en: "Ex-stock, subject to confirmation.", tl: "Depende sa stock at kailangan pang kumpirmahin." },
    { en: "Payment terms as agreed upon.", tl: "Ayon sa mapagkakasunduan ang paraan ng pagbabayad." },
    { en: "Quoted rates are subject to change without prior notice.", tl: "Puwedeng magbago ang presyo nang walang paunang abiso." },
  ],

  serviceArea: ["Metro Manila", "Quezon City", "Bulacan", "Laguna", "Cavite"],
  freeDeliveryMinimum: "₱5,000",
  foundedYear: "2000", // TODO: palitan ng tamang taon
} as const;

export type SiteConfig = typeof siteConfig;

export const navLinks = [
  { href: "/#home", label: { en: "Home", tl: "Home" } },
  { href: "/#kits", label: { en: "Kits", tl: "Kits" } },
  { href: "/#products", label: { en: "Products", tl: "Produkto" } },
  { href: "/#about", label: { en: "About", tl: "Tungkol" } },
  { href: "/#how", label: { en: "How to Order", tl: "Pag-order" } },
  { href: "/#faq", label: { en: "FAQ", tl: "Mga Tanong" } },
  { href: "/#quote", label: { en: "Contact", tl: "Contact" } },
] as const;
