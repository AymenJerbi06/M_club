import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { meta } from "@/lib/meta";
import Dish from "@/components/Dish";
import { Next, PageHero } from "@/components/Parts";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.cantine, lang); return meta(lang, "/cantine", p.meta, p.desc); }

export default async function Cantine({ params }: P) {
  const { lang } = await params, p = pick(pages.cantine, lang);
  return (
    <>
      <PageHero film="cantine" title={p.title} line={p.line} facts={p.facts} edge="napkin" />
      <section className="sec light"><div className="wrap"><Dish t={p.time} unit={ui.minutes[lang]} few={lang === "ar" ? "دقائق" : ui.minutes[lang]} /></div></section>
      <Next lang={lang} id="gym" />
    </>
  );
}
