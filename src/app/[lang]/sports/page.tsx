import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { boardData } from "@/lib/board-data";
import { meta } from "@/lib/meta";
import Court from "@/components/Court";
import { Next, PageHero } from "@/components/Parts";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.sports, lang); return meta(lang, "/sports", p.meta, p.desc); }

export default async function Sports({ params }: P) {
  const { lang } = await params, p = pick(pages.sports, lang);
  return (
    <>
      <PageHero film="sports" title={p.title} line={p.line} facts={p.facts} edge="line" />
      <section className="sec dark"><div className="wrap"><Court lang={lang} t={p.court} d={boardData(lang)} /></div></section>
      <Next lang={lang} id="cantine" />
    </>
  );
}
