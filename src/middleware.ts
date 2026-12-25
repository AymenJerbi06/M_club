import { NextResponse, type NextRequest } from "next/server";
import { isLang, type Lang } from "@/content/lang";

/** Addresses of the first version of the site that now live inside another page. */
const MERGED: Record<string, string> = { "/cantine/menu": "/cantine", "/training/gallery": "/training", "/facilities": "/about", "/location": "/contact" };

/** Sends an address without a language to the visitor's own: the one they chose, else the one of their phone, else French. */
export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone(), path = url.pathname.replace(/\/+$/, "") || "/", kept = req.cookies.get("mclub_lang")?.value ?? "";
  const asked = (req.headers.get("accept-language") ?? "").split(",").map((l) => l.trim().slice(0, 2).toLowerCase()).find(isLang);
  const lang: Lang = isLang(kept) ? kept : asked ?? "fr", to = MERGED[path] ?? path;
  url.pathname = `/${lang}${to === "/" ? "" : to}`;
  return NextResponse.redirect(url, 307);
}
export const config = { matcher: ["/((?!_next|fr(?:/|$)|en(?:/|$)|ar(?:/|$)|.*\\..*).*)"] };
