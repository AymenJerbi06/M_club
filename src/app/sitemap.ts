import type { MetadataRoute } from "next";
import { LANGS } from "@/content/lang";
import { href } from "@/lib/href";
import { PATHS, SITE } from "@/lib/meta";

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((p) => LANGS.map((l) => ({ url: SITE + href(l, p), alternates: { languages: Object.fromEntries(LANGS.map((x) => [x, SITE + href(x, p)])) } })));
}
