import type { Lang } from "@/content/lang";
export const href = (lang: Lang, path: string) => `/${lang}${path === "/" ? "" : path}`;
/** A WhatsApp chat with the message already written; nothing leaves the visitor's phone until they press send. */
export const wa = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
export const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
