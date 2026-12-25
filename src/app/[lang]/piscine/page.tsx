import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { board, home } from "@/content/ui";
import { boardData } from "@/lib/board-data";
import { meta } from "@/lib/meta";
import Lanes from "@/components/Lanes";
import Levels from "@/components/Levels";
import Medals from "@/components/Medals";
import { Faq, Next, PageHero } from "@/components/Parts";
import Tapes from "@/components/Tapes";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.piscine, lang); return meta(lang, "/piscine", p.meta, p.desc); }

export default async function Piscine({ params }: P) {
  const { lang } = await params, p = pick(pages.piscine, lang), h = pick(home, lang);
  return (
    <>
      <PageHero film="pool" title={p.title} line={p.line} facts={p.facts} edge="rope" />
      <section className="sec paper"><div className="wrap"><Lanes lang={lang} t={p.lanes} d={boardData(lang)} full={board.full[lang]} /></div></section>
      <section className="sec dark rubber masters"><div className="wrap"><Medals t={p.masters} /></div></section>
      <section className="sec light"><div className="wrap"><Levels t={pick(pages.kids.levels, lang)} rtl={lang === "ar"} /></div></section>
      <Tapes tight a={p.lanes.list.map((x) => x.name)} b={h.tape2} />
      <Faq lang={lang} list={p.faq} />
      <Next lang={lang} id="hammam" />
    </>
  );
}
