import type { Metadata } from "next";
import { LANGS, type Lang } from "@/content/lang";
import { href } from "./href";

export const SITE = "https://m-club-two.vercel.app";
export const PATHS = ["/", "/training", "/piscine", "/spa", "/classes", "/coaches", "/kids", "/sports", "/cantine", "/events", "/membership", "/about", "/contact"];

export function meta(lang: Lang, path: string, title: string, description: string): Metadata {
  return {
    title, description,
    alternates: { canonical: href(lang, path), languages: { ...Object.fromEntries(LANGS.map((l) => [l, href(l, path)])), "x-default": href("fr", path) } },
    openGraph: { title, description, url: href(lang, path), siteName: "M Club Fitness & Spa", locale: { fr: "fr_TN", en: "en", ar: "ar_TN" }[lang], type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
  };
}
