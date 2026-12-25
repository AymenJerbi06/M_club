"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLang, type Lang } from "@/content/lang";
import { href } from "@/lib/href";
import { Arrow } from "@/components/Icon";

const T: Record<Lang, [string, string, string]> = {
  fr: ["Cette page a sauté la séance.", "L'adresse n'existe pas, ou elle a changé.", "Retour à l'accueil"],
  en: ["This page skipped its session.", "The address does not exist, or it has changed.", "Back to the home page"],
  ar: ["هذه الصفحة غابت عن الحصّة.", "العنوان غير موجود أو تغيّر.", "العودة إلى الرئيسية"],
};
export default function NotFound() {
  const l = (usePathname() ?? "").split("/")[1], lang: Lang = isLang(l) ? l : "fr", [a, b, c] = T[lang];
  return <section className="dark rubber"><div className="wrap nf"><img src="/tex/plate.webp" alt="" width={900} height={900} /><h1 className="h2">{a}</h1><p className="lead">{b}</p><Link className="btn yel" href={href(lang, "/")}>{c}<Arrow /></Link></div></section>;
}
