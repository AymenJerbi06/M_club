export const LANGS = ["fr", "en", "ar"] as const;
export type Lang = (typeof LANGS)[number];
/** One sentence in the three languages of the site. */
export type T3 = { fr: string; en: string; ar: string };
export const t = (fr: string, en: string, ar: string): T3 => ({ fr, en, ar });

type Picked<X> = X extends T3 ? string : X extends readonly (infer U)[] ? Picked<U>[] : X extends object ? { [K in keyof X]: Picked<X[K]> } : X;

/** French puts a space before : ; ? ! and inside « »; it must never be the place where a line breaks. Same for a number and its unit. */
const tidy = (s: string, lang: Lang) => (lang === "fr" ? s.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0") : s).replace(/(\d) (DT|TND|%|min|kg|ans)(?![\p{L}])/gu, "$1\u00a0$2");

/** Keeps one language of a whole block of content. */
export function pick<X>(x: X, lang: Lang): Picked<X> {
  if (Array.isArray(x)) return x.map((v) => pick(v, lang)) as Picked<X>;
  if (x && typeof x === "object") {
    const o = x as Record<string, unknown>;
    if (typeof o.fr === "string" && typeof o.ar === "string" && typeof o.en === "string") return tidy(o[lang] as string, lang) as Picked<X>;
    return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, pick(v, lang)])) as Picked<X>;
  }
  return x as Picked<X>;
}

export const isLang = (l: string): l is Lang => (LANGS as readonly string[]).includes(l);
export const dirOf = (l: Lang) => (l === "ar" ? "rtl" : "ltr");
export const langName: Record<Lang, string> = { fr: "Français", en: "English", ar: "العربية" };
export const langShort: Record<Lang, string> = { fr: "FR", en: "EN", ar: "عر" };
/** The colon after a label: French sets it apart with a space that never breaks. */
export const colon = (l: Lang) => (l === "fr" ? "\u00a0:" : ":");
/** Arabic counts change with the number: one, two, 3 to 10, then the singular again. */
export const arCount = (n: number, [one, two, few, many]: [string, string, string, string]) => (n === 1 ? one : n === 2 ? two : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : many}`);
