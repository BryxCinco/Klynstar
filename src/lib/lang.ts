export type Lang = "en" | "tl";
/** One text in both site languages. */
export type Both = Record<Lang, string>;
export const LANG_NAMES: Both = { en: "English", tl: "Tagalog" };
