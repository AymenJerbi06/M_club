import { pick, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { boardData } from "@/lib/board-data";
import { hour } from "@/lib/clock";
import { href } from "@/lib/href";
import { meta } from "@/lib/meta";
import Camp from "@/components/Camp";
import { Arrow } from "@/components/Icon";
import KidsWeek from "@/components/KidsWeek";
import Levels from "@/components/Levels";
import { Faq, Next, PageHero } from "@/components/Parts";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) { const { lang } = await params, p = pick(pages.kids, lang); return meta(lang, "/kids", p.meta, p.desc); }

export default async function Kids({ params }: P) {
  const { lang } = await params, p = pick(pages.kids, lang);
  return (
    <>
      <PageHero film="kids" title={p.title} line={p.line} facts={p.facts} edge="mat" />
      <section className="sec light"><div className="wrap"><KidsWeek lang={lang} t={p.week} d={boardData(lang)} /></div></section>
      <section className="sec paper"><div className="wrap"><Levels t={p.levels} rtl={lang === "ar"} /></div></section>
      <section className="sec dark rubber" id="camp"><div className="wrap"><Camp t={p.camp} from={hour("08:00", lang)} to={hour("14:00", lang)} /></div></section>
      <section className="parents"><div className="wrap"><h2 className="h2">{p.parents.title}</h2><p>{p.parents.text}</p><a className="btn ink" href={href(lang, "/classes#famille")}>{p.parents.cta}<Arrow /></a></div></section>
      <Faq lang={lang} list={p.faq} />
      <Next lang={lang} id="sports" />
    </>
  );
}
